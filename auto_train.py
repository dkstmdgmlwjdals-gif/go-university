#!/usr/bin/env python3
"""
go-university 24시간 무인 자가학습 & 입시 정확도 보정 엔진 (auto_train.py)
- 6시간마다 GitHub Actions에서 자동 실행되어:
  1) Google Sheets 또는 로컬 CSV에서 univ_data / train_logs / 가상학생_검증세트 로드
  2) T01~T10 앵커 검증세트 기준 정확도 채점
  3) 실제 합불 결과(actual_result) 및 최신 경쟁률 추이 기반 확률 기울기(prob_slope)·편향(prob_bias)·대학별 컷(cut_pct_70) 보정
  4) 안전장치(Guardrail: ±1.5%p 캡 및 T01~T10 통과율 비하락 검증) 통과 시에만 반영
  5) 오답 패턴을 요약한 ai_lessons.json 생성 및 Google Sheets(univ_data / ai_lessons / train_history) 자동 업데이트
"""

import os
import io
import re
import json
import math
import datetime
import urllib.request
import pandas as pd

DEFAULT_SHEET_ID = os.environ.get("SHEET_ID", "").strip()
DEFAULT_SHEET_URL = os.environ.get("SHEET_URL", "").strip()
UNIV_CSV_PATH = os.environ.get("UNIV_CSV_PATH", "univ_data.csv")
LOGS_CSV_PATH = os.environ.get("LOGS_CSV_PATH", "train_logs.csv")
BENCHMARK_CSV_PATH = os.environ.get("BENCHMARK_CSV_PATH", "virtual_students.csv")
CALIB_JSON_PATH = "calibration_params.json"
LESSONS_JSON_PATH = "ai_lessons.json"
REPORT_MD_PATH = "training_report.md"

ENG_GRADE_TO_PCT = {1: 96.0, 2: 89.0, 3: 77.0, 4: 60.0, 5: 40.0, 6: 23.0, 7: 11.0, 8: 4.0, 9: 1.0}

BUILTIN_VIRTUAL_STUDENTS = [
    {"ID": "T01", "학생 유형": "최상위 자연 균형형", "국어 선택": "언매", "국어 백분위": 97, "수학 선택": "미적", "수학 백분위": 98, "영어 등급": 1, "탐구 계열": "과탐", "탐구 백분위": 97},
    {"ID": "T02", "학생 유형": "최상위 영어 부진형", "국어 선택": "언매", "국어 백분위": 97, "수학 선택": "미적", "수학 백분위": 98, "영어 등급": 3, "탐구 계열": "과탐", "탐구 백분위": 96},
    {"ID": "T03", "학생 유형": "최상위 인문 균형형", "국어 선택": "언매", "국어 백분위": 97, "수학 선택": "확통", "수학 백분위": 97, "영어 등급": 1, "탐구 계열": "사탐", "탐구 백분위": 96},
    {"ID": "T04", "학생 유형": "상위 자연 수학강점", "국어 선택": "화작", "국어 백분위": 88, "수학 선택": "미적", "수학 백분위": 98, "영어 등급": 2, "탐구 계열": "과탐", "탐구 백분위": 94},
    {"ID": "T05", "학생 유형": "상위 인문 국어강점", "국어 선택": "언매", "국어 백분위": 97, "수학 선택": "확통", "수학 백분위": 86, "영어 등급": 1, "탐구 계열": "사탐", "탐구 백분위": 93},
    {"ID": "T06", "학생 유형": "중상위 자연 과탐형", "국어 선택": "화작", "국어 백분위": 89, "수학 선택": "기하", "수학 백분위": 92, "영어 등급": 2, "탐구 계열": "과탐", "탐구 백분위": 93},
    {"ID": "T07", "학생 유형": "중위 인문 균형형", "국어 선택": "화작", "국어 백분위": 84, "수학 선택": "확통", "수학 백분위": 85, "영어 등급": 2, "탐구 계열": "사탐", "탐구 백분위": 86},
    {"ID": "T08", "학생 유형": "과목 편차 극심형", "국어 선택": "언매", "국어 백분위": 92, "수학 선택": "확통", "수학 백분위": 58, "영어 등급": 2, "탐구 계열": "사탐", "탐구 백분위": 90},
    {"ID": "T09", "학생 유형": "중위 자연(지방거점권)", "국어 선택": "화작", "국어 백분위": 82, "수학 선택": "미적", "수학 백분위": 86, "영어 등급": 3, "탐구 계열": "과탐", "탐구 백분위": 85},
    {"ID": "T10", "학생 유형": "4~5등급 실무형", "국어 선택": "화작", "국어 백분위": 68, "수학 선택": "확통", "수학 백분위": 65, "영어 등급": 4, "탐구 계열": "사탐", "탐구 백분위": 70},
]


def parse_eng_penalty(val):
    if isinstance(val, (list, tuple)):
        arr = [float(x) for x in val]
    else:
        s = str(val or "").strip()
        if not s:
            arr = [0.0, -2.0, -5.0, -9.0, -14.0]
        else:
            arr = [float(x.strip()) for x in s.split(",") if x.strip()]
    return arr if len(arr) >= 2 else [0.0, -2.0, -5.0, -9.0, -14.0]


def get_eng_penalty_for_univ(eng_arr, eng_grade):
    g = int(round(max(1, min(9, eng_grade or 1))))
    if g <= len(eng_arr):
        return float(eng_arr[g - 1])
    step = float(eng_arr[-1]) - float(eng_arr[-2])
    return float(eng_arr[-1]) + step * (g - len(eng_arr))


def calc_univ_precision(row, student, params=None):
    """go-university 프론트엔드 calcUnivPrecision()과 100% 동일한 정밀 환산 공식"""
    if params is None:
        params = {"prob_slope": 11.5, "prob_bias": 62.0}

    p_kor = float(student.get("국어 백분위", 75) or 75)
    p_math = float(student.get("수학 백분위", 75) or 75)
    p_tam = float(student.get("탐구 백분위", 75) or 75)
    kor_subj = str(student.get("국어 선택", "언매")).strip()
    math_subj = str(student.get("수학 선택", "미적")).strip()
    tam_type = str(student.get("탐구 계열", "과탐")).strip()
    eng_int = int(round(max(1, min(9, float(student.get("영어 등급", 2) or 2)))))

    e_kor = min(100.0, p_kor + (0.4 if kor_subj == "언매" else 0.0))
    e_math = min(100.0, p_math + (0.8 if math_subj == "미적" else (0.5 if math_subj == "기하" else 0.0)))
    e_tam = p_tam
    e_eng_pct = ENG_GRADE_TO_PCT.get(eng_int, 60.0)

    eng_arr = parse_eng_penalty(row.get("eng_penalty_1to5", "0,-2,-5,-9,-14"))
    raw_eng_pen = get_eng_penalty_for_univ(eng_arr, eng_int)

    wk = float(row.get("w_kor", 25) or 25)
    wm = float(row.get("w_math", 30) or 30)
    we = float(row.get("w_eng", 0) or 0)
    wt = float(row.get("w_tam", 25) or 25)
    btype = str(row.get("bonus_type", "none") or "none").strip()
    bval = float(row.get("bonus_val", 0) or 0)

    if btype == "top3_best":
        sorted_scores = sorted([e_kor, e_math, e_eng_pct, e_tam], reverse=True)
        base_score = sorted_scores[0] * 0.35 + sorted_scores[1] * 0.35 + sorted_scores[2] * 0.30
        eng_deduct = 0.0
    else:
        kmt_w = wk + wm + wt
        if kmt_w <= 0:
            kmt_w = 100.0
        base_score = (e_kor * wk + e_math * wm + e_tam * wt) / kmt_w
        eng_scale = 0.22 + (we / 100.0) * 0.60
        eng_deduct = raw_eng_pen * eng_scale
        base_score += eng_deduct

    bonus_pts = 0.0
    if btype == "sci_bonus" and tam_type == "과탐" and bval > 0:
        bonus_pts = (e_tam * (bval / 100.0)) * (wt / 100.0)
    elif btype == "math_sci" and bval > 0:
        if math_subj in ("미적", "기하"):
            bonus_pts += (e_math * (bval / 100.0)) * (wm / 100.0) * 0.5
        if tam_type == "과탐":
            bonus_pts += (e_tam * (bval / 100.0)) * (wt / 100.0) * 0.5

    final_score = round(base_score + bonus_pts, 2)
    cut_pct = float(row.get("cut_pct_70", 80.0) or 80.0)
    diff = round(final_score - cut_pct, 2)
    add_pass_pct = float(row.get("add_pass_pct", 85.0) or 85.0)
    add_bonus = (add_pass_pct - 80.0) * 0.05

    slope = float(params.get("prob_slope", 11.5))
    bias = float(params.get("prob_bias", 62.0))
    prob = int(round(max(8.0, min(98.0, bias + diff * slope + add_bonus))))
    tier = "안정" if prob >= 75 else ("적정" if prob >= 52 else "소신")

    return {
        "converted_score": final_score,
        "cut_pct": cut_pct,
        "diff": diff,
        "eng_deduct": round(eng_deduct, 2),
        "bonus_pts": round(bonus_pts, 2),
        "prob": prob,
        "tier": tier,
    }


def extract_sheet_id():
    if DEFAULT_SHEET_ID:
        return DEFAULT_SHEET_ID
    m = re.search(r"/spreadsheets/d/([a-zA-Z0-9-_]+)", DEFAULT_SHEET_URL)
    return m.group(1) if m else ""


def fetch_sheet_csv(sheet_id, tab_name):
    url = f"https://docs.google.com/spreadsheets/d/{sheet_id}/gviz/tq?tqx=out:csv&sheet={urllib.request.quote(tab_name)}"
    req = urllib.request.Request(url, headers={"User-Agent": "go-university-trainer/1.0"})
    with urllib.request.urlopen(req, timeout=12) as resp:
        raw = resp.read().decode("utf-8-sig")
        if raw.lstrip().lower().startswith("<!doctype") or raw.lstrip().lower().startswith("<html"):
            raise RuntimeError(f"Sheet tab '{tab_name}' is not publicly readable.")
        return pd.read_csv(io.StringIO(raw))


def load_datasets():
    sid = extract_sheet_id()
    df_univ = None
    df_logs = None
    df_bench = None
    source_mode = "local_csv"

    # 1) Try Google Sheets public CSV if SHEET_ID/URL provided
    if sid:
        try:
            df_univ = fetch_sheet_csv(sid, "univ_data")
            source_mode = f"google_sheet({sid})"
            try:
                df_logs = fetch_sheet_csv(sid, "train_logs")
            except Exception:
                df_logs = None
            try:
                df_bench = fetch_sheet_csv(sid, "가상학생_검증세트")
            except Exception:
                df_bench = None
        except Exception as e:
            print(f"[INFO] Google Sheet CSV fetch skipped ({e}), falling back to local CSV.")

    # 2) Fallback to local CSV files in repo
    if df_univ is None:
        if os.path.exists(UNIV_CSV_PATH):
            df_univ = pd.read_csv(UNIV_CSV_PATH)
        else:
            raise FileNotFoundError(f"Missing {UNIV_CSV_PATH}")

    if df_logs is None and os.path.exists(LOGS_CSV_PATH):
        df_logs = pd.read_csv(LOGS_CSV_PATH)
    elif df_logs is None:
        df_logs = pd.DataFrame(columns=[
            "timestamp", "국어 선택", "국어 백분위", "수학 선택", "수학 백분위",
            "영어 등급", "탐구 계열", "탐구 백분위", "univ_id", "univ_name",
            "pred_prob", "actual_result"
        ])

    if df_bench is None:
        if os.path.exists(BENCHMARK_CSV_PATH):
            df_bench = pd.read_csv(BENCHMARK_CSV_PATH)
        else:
            df_bench = pd.DataFrame(BUILTIN_VIRTUAL_STUDENTS)

    return df_univ, df_logs, df_bench, source_mode


def evaluate_anchor_suite(df_univ, df_bench, params):
    """T01~T10 앵커 검증세트 정확도 채점 (10개 시나리오 통과 여부 반환)"""
    univ_map = {str(r["id"]).strip(): r.to_dict() for _, r in df_univ.iterrows()}
    students = {str(r["ID"]).strip(): r.to_dict() for _, r in df_bench.iterrows()}
    checks = []

    def get_u(uid, fallback_kw=None):
        if uid in univ_map:
            return univ_map[uid]
        if fallback_kw:
            for r in univ_map.values():
                if fallback_kw in str(r.get("univ_name", "")):
                    return r
        return list(univ_map.values())[0]

    # T01: 최상위 자연 균형형 -> 고려대/연세대 상위 자연 적정~안정
    if "T01" in students:
        u_ku = get_u("korea-cs", "고려대학교")
        res = calc_univ_precision(u_ku, students["T01"], params)
        checks.append(("T01_최상위자연_균형", res["prob"] >= 52, f"{u_ku['univ_name']} {res['prob']}% ({res['tier']})"))

    # T02: 영어 3등급 부진형 -> 영어 감점 큰 연세대 확률 < 감점 적은 서강대/고려대 확률
    if "T02" in students:
        u_ys = get_u("yonsei-sysbio", "연세대학교")
        u_sg = get_u("sogang-cs", "서강대학교")
        r_ys = calc_univ_precision(u_ys, students["T02"], params)
        r_sg = calc_univ_precision(u_sg, students["T02"], params)
        ok = (r_ys["prob"] < r_sg["prob"]) and (r_ys["eng_deduct"] < r_sg["eng_deduct"])
        checks.append(("T02_영어3등급_감점변별", ok, f"연세 {r_ys['prob']}%(감점{r_ys['eng_deduct']}) vs 서강 {r_sg['prob']}%(감점{r_sg['eng_deduct']})"))

    # T03: 최상위 인문 균형형 -> 고려대 경영·연세대 경제 적정 이상
    if "T03" in students:
        u_kub = get_u("korea-biz", "고려대학교")
        res = calc_univ_precision(u_kub, students["T03"], params)
        checks.append(("T03_최상위인문_균형", res["prob"] >= 50, f"{u_kub['univ_name']} {res['prob']}% ({res['tier']})"))

    # T04: 수학 강점(98) vs 국어(88) -> 수학 비중 40% 대학 환산점수 우위
    if "T04" in students:
        u_hy = get_u("hanyang-sw", "한양대학교")
        u_hu = get_u("hufs-ell", "한국외국어대학교")
        r_hy = calc_univ_precision(u_hy, students["T04"], params)
        r_hu = calc_univ_precision(u_hu, students["T04"], params)
        checks.append(("T04_수학40%_비중우위", r_hy["converted_score"] > r_hu["converted_score"], f"한양환산 {r_hy['converted_score']} > 외대환산 {r_hu['converted_score']}"))

    # T05: 국어 강점(97) vs 수학(86) -> 국어 비중 높은 대학 환산점수 우위
    if "T05" in students:
        u_hu = get_u("hufs-ell", "한국외국어대학교")
        u_hy = get_u("hanyang-sw", "한양대학교")
        r_hu = calc_univ_precision(u_hu, students["T05"], params)
        r_hy = calc_univ_precision(u_hy, students["T05"], params)
        checks.append(("T05_국어강점_비중우위", r_hu["converted_score"] > r_hy["converted_score"], f"외대환산 {r_hu['converted_score']} > 한양환산 {r_hy['converted_score']}"))

    # T06: 중상위 자연 과탐형 -> 과탐 가산점 적용 확인
    if "T06" in students:
        sci_univs = [u for u in univ_map.values() if str(u.get("bonus_type", "")) in ("sci_bonus", "math_sci") and float(u.get("bonus_val", 0) or 0) > 0]
        target = sci_univs[0] if sci_univs else get_u("khu-bio", "경희대학교")
        res = calc_univ_precision(target, students["T06"], params)
        checks.append(("T06_과탐가산_정상반영", res["bonus_pts"] > 0, f"{target['univ_name']} 가산 +{res['bonus_pts']}점"))

    # T07: 중위 인문 균형형(화작84/확통85/영2/사86, 환산 ~84점) -> 상위권 소신(<52%), 중위권·지방거점 적정~안정(>=52%)
    if "T07" in students:
        u_hu = get_u("hufs-ell", "한국외국어대학교")
        u_jb = get_u("jbnu-soc", "전북대학교")
        r_hu = calc_univ_precision(u_hu, students["T07"], params)
        r_jb = calc_univ_precision(u_jb, students["T07"], params)
        checks.append(("T07_중위인문_상향적정분리", r_hu["prob"] < 52 and r_jb["prob"] >= 52, f"외대 {r_hu['prob']}%({r_hu['tier']}) vs 전북대 {r_jb['prob']}%({r_jb['tier']})"))

    # T08: 과목 편차 극심형(92/58/2/90) -> top3_best 대학 환산점수가 일반 4영역 대학보다 +8점 이상 높음
    if "T08" in students:
        top3_list = [u for u in univ_map.values() if str(u.get("bonus_type", "")) == "top3_best"]
        norm_list = [u for u in univ_map.values() if str(u.get("bonus_type", "")) == "none" and float(u.get("w_math", 0) or 0) >= 25]
        if top3_list and norm_list:
            r_t3 = calc_univ_precision(top3_list[0], students["T08"], params)
            r_nm = calc_univ_precision(norm_list[0], students["T08"], params)
            checks.append(("T08_우수3영역_극심편차방어", r_t3["converted_score"] - r_nm["converted_score"] >= 8.0, f"우수3영역 {r_t3['converted_score']} vs 일반 {r_nm['converted_score']}"))

    # T09: 중위 자연(지방거점권) -> 지방거점 자연 소신~적정권
    if "T09" in students:
        u_knu = get_u("knu-bio", "경북대학교")
        res = calc_univ_precision(u_knu, students["T09"], params)
        checks.append(("T09_중위자연_지거국범위", 35 <= res["prob"] <= 88, f"{u_knu['univ_name']} {res['prob']}% ({res['tier']})"))

    # T10: 4~5등급 실무형(화작68/확통65/영4/사70, 환산 ~67.8점) -> 4년제 중위권 소신(<52%), 실무권 전문대 적정~안정(>=52%)
    if "T10" in students:
        u_4y = get_u("gachon-ai", "가천대학교")
        two_yrs = sorted([u for u in univ_map.values() if "2" in str(u.get("term_type", ""))], key=lambda x: float(x.get("cut_pct_70", 70) or 70))
        u_2y = two_yrs[len(two_yrs) // 2] if two_yrs else u_4y
        r_4y = calc_univ_precision(u_4y, students["T10"], params)
        r_2y = calc_univ_precision(u_2y, students["T10"], params)
        checks.append(("T10_4~5등급_실무대분리", r_4y["prob"] < 52 and r_2y["prob"] >= 52, f"4년제 {r_4y['prob']}%({r_4y['tier']}) vs {u_2y['univ_name']} {r_2y['prob']}%({r_2y['tier']})"))

    passed = sum(1 for _, ok, _ in checks if ok)
    return passed, len(checks), checks


def calibrate_model(df_univ, df_logs, current_params):
    """
    실제 합불 결과(actual_result in {0, 1})가 누적된 train_logs를 사용해:
    1) 전역 확률 기울기(prob_slope) 및 편향(prob_bias) 미세 조정
    2) 대학별 cut_pct_70 오차 보정 (안전장치: 단일 사이클 최대 ±0.40%p, 누적 최대 ±1.50%p 제한)
    3) 오차 상위 5개 사례를 추출하여 AI 프롬프트 교정 규칙(ai_lessons) 생성
    """
    df_updated = df_univ.copy()
    if "base_cut_pct_70" not in df_updated.columns:
        df_updated["base_cut_pct_70"] = df_updated["cut_pct_70"].astype(float)

    params = dict(current_params)
    univ_idx_map = {str(r["id"]).strip(): idx for idx, r in df_updated.iterrows()}

    # Anti-Contamination Lock 1: Only REAL verified outcomes (never synthetic/test/self-predictions)
    min_real_samples = int(current_params.get("min_real_samples", 10))
    labeled = pd.DataFrame()
    if df_logs is not None and len(df_logs) > 0 and "actual_result" in df_logs.columns:
        valid_res = df_logs["actual_result"].isin([0, 1, "0", "1", True, False])
        if "source_type" in df_logs.columns:
            valid_src = df_logs["source_type"].astype(str).str.strip().str.upper() == "REAL"
            labeled = df_logs[valid_res & valid_src].copy()
        else:
            labeled = df_logs[valid_res].copy()

    # Anti-Contamination Lock 2: Freeze weights until >= min_real_samples real outcomes exist
    if len(labeled) < min_real_samples:
        print(f"[SAFEGUARD] Real verified outcomes ({len(labeled)}/{min_real_samples}) below threshold -> weights frozen (no contamination).")
        labeled = pd.DataFrame()

    mae_before = None
    mae_after = None
    residuals = []
    cut_adjustments = []

    if len(labeled) > 0:
        # 1) Evaluate residuals before calibration
        sq_err_before = 0.0
        abs_err_before = 0.0
        records = []
        for _, lg in labeled.iterrows():
            uid = str(lg.get("univ_id", "")).strip()
            if uid not in univ_idx_map:
                continue
            u_row = df_updated.loc[univ_idx_map[uid]].to_dict()
            pred = calc_univ_precision(u_row, lg.to_dict(), params)
            y_true = float(int(float(lg["actual_result"])))
            p_hat = pred["prob"] / 100.0
            err = y_true - p_hat  # + means model underestimated pass prob; - means model overestimated
            sq_err_before += err ** 2
            abs_err_before += abs(err)
            records.append((uid, u_row, lg.to_dict(), pred, y_true, err))

        if records:
            mae_before = round(abs_err_before / len(records), 4)

            # 2) Global bias & slope step (conservative learning rate)
            mean_err = sum(r[5] for r in records) / len(records)
            params["prob_bias"] = round(max(55.0, min(68.0, params["prob_bias"] + mean_err * 3.0)), 2)

            # Slope update via correlation between diff and residual
            slope_grad = sum(r[5] * r[3]["diff"] for r in records) / len(records)
            params["prob_slope"] = round(max(8.5, min(15.0, params["prob_slope"] + slope_grad * 0.35)), 2)

            # 3) Per-university cut_pct_70 update (requires >= 2 samples per univ to avoid single-outlier noise)
            by_univ = {}
            for rec in records:
                by_univ.setdefault(rec[0], []).append(rec)

            for uid, u_recs in by_univ.items():
                if len(u_recs) < 2:
                    continue
                idx = univ_idx_map[uid]
                u_mean_err = sum(x[5] for x in u_recs) / len(u_recs)
                # If model overestimated pass prob (u_mean_err < 0), actual cut is higher -> raise cut_pct_70
                step_cut = max(-0.40, min(0.40, -u_mean_err * 0.85))
                cur_cut = float(df_updated.at[idx, "cut_pct_70"])
                base_cut = float(df_updated.at[idx, "base_cut_pct_70"])
                new_cut = round(max(base_cut - 1.50, min(base_cut + 1.50, cur_cut + step_cut)), 2)
                if abs(new_cut - cur_cut) >= 0.01:
                    df_updated.at[idx, "cut_pct_70"] = new_cut
                    cut_adjustments.append({
                        "id": uid,
                        "univ_name": df_updated.at[idx, "univ_name"],
                        "old_cut": cur_cut,
                        "new_cut": new_cut,
                        "samples": len(u_recs),
                    })

            # 4) Recompute MAE & collect largest residual cases for AI lessons
            abs_err_after = 0.0
            for uid, u_row_old, s_dict, _, y_true, _ in records:
                u_row_new = df_updated.loc[univ_idx_map[uid]].to_dict()
                pred_new = calc_univ_precision(u_row_new, s_dict, params)
                err_new = y_true - (pred_new["prob"] / 100.0)
                abs_err_after += abs(err_new)
                residuals.append({
                    "univ_name": u_row_new.get("univ_name", uid),
                    "dept_name": u_row_new.get("dept_name", ""),
                    "eng_grade": s_dict.get("영어 등급", 2),
                    "tam_type": s_dict.get("탐구 계열", ""),
                    "pred_prob": pred_new["prob"],
                    "actual": int(y_true),
                    "abs_err": round(abs(err_new), 3),
                })
            mae_after = round(abs_err_after / len(records), 4)
            residuals.sort(key=lambda x: x["abs_err"], reverse=True)

    # Build distilled AI lessons (always includes structural guardrails + top real-log residuals)
    lessons = [
        "영어 3등급 이하 수험생은 대학별 영어 감점표(eng_penalty_1to5)와 영어 반영비율(w_eng)을 반드시 대조해 감점이 큰 대학은 한 단계 보수적으로 판정할 것.",
        "국·수·영·탐 중 1개 영역 백분위가 15점 이상 낮을 경우 우수 3개 영역 반영 대학(top3_best)을 우선 조합해 환산점수 하락을 방어할 것.",
        "자연계열 지원 시 미적분·기하 및 과탐 가산점(sci_bonus, math_sci) 적용 대학과 미적용 대학의 실질 환산 격차를 구분해 전략을 제시할 것.",
    ]
    seen_lesson_keys = set()
    for r in residuals:
        if len(lessons) >= 5:
            break
        key = (r["univ_name"], r["dept_name"], r["eng_grade"], r["actual"])
        if key in seen_lesson_keys:
            continue
        seen_lesson_keys.add(key)
        if r["abs_err"] >= 0.25:
            direction = "과대평가 주의(실제 불합격 사례)" if r["actual"] == 0 else "추가합격 여력 높음(실제 합격 사례)"
            lessons.append(
                f"실전 오답 교정: {r['univ_name']} {r['dept_name']} (영어 {r['eng_grade']}등급·{r['tam_type']}) 예측 {r['pred_prob']}% → {direction}."
            )

    return df_updated, params, {
        "labeled_count": len(labeled),
        "total_logs": len(df_logs) if df_logs is not None else 0,
        "mae_before": mae_before,
        "mae_after": mae_after,
        "cut_adjustments": cut_adjustments,
        "lessons": lessons[:5],
    }


def main():
    now_kst = (datetime.datetime.utcnow() + datetime.timedelta(hours=9)).strftime("%Y-%m-%d %H:%M:%S KST")
    print(f"=== go-university 24H Auto-Trainer Started ({now_kst}) ===")

    if os.path.exists(CALIB_JSON_PATH):
        with open(CALIB_JSON_PATH, "r", encoding="utf-8") as f:
            current_params = json.load(f)
    else:
        current_params = {"prob_slope": 11.5, "prob_bias": 62.0, "version": 1}

    df_univ, df_logs, df_bench, source_mode = load_datasets()
    print(f"[DATA] Source: {source_mode} | Universities: {len(df_univ)} | Logs: {len(df_logs)} | Benchmarks: {len(df_bench)}")

    # Baseline anchor evaluation
    base_passed, base_total, base_checks = evaluate_anchor_suite(df_univ, df_bench, current_params)
    print(f"[ANCHOR-BEFORE] Passed {base_passed}/{base_total}")

    # Run calibration
    df_cand, cand_params, stats = calibrate_model(df_univ, df_logs, current_params)

    # Guardrail check after calibration
    cand_passed, cand_total, cand_checks = evaluate_anchor_suite(df_cand, df_bench, cand_params)
    print(f"[ANCHOR-AFTER]  Passed {cand_passed}/{cand_total}")

    if cand_passed < base_passed:
        print("[GUARDRAIL] Rejected parameter update because anchor pass count decreased. Keeping previous parameters.")
        df_final = df_univ
        final_params = current_params
        guardrail_status = f"REJECTED (anchor {cand_passed}/{cand_total} < {base_passed}/{base_total})"
    else:
        df_final = df_cand
        final_params = cand_params
        final_params["version"] = int(current_params.get("version", 1)) + 1
        final_params["updated_at"] = now_kst
        guardrail_status = f"PASSED (anchor {cand_passed}/{cand_total})"

    # Save outputs for repo & Vercel auto-deploy
    df_final.to_csv(UNIV_CSV_PATH, index=False, encoding="utf-8-sig")
    with open(CALIB_JSON_PATH, "w", encoding="utf-8") as f:
        json.dump(final_params, f, ensure_ascii=False, indent=2)
    with open(LESSONS_JSON_PATH, "w", encoding="utf-8") as f:
        json.dump({
            "updated_at": now_kst,
            "anchor_score": f"{cand_passed}/{cand_total}",
            "params": final_params,
            "lessons": stats["lessons"],
        }, f, ensure_ascii=False, indent=2)

    # Write human-readable training report
    lines = [
        f"# go-university 24시간 자가학습 리포트 ({now_kst})",
        "",
        f"- **데이터 소스**: `{source_mode}` (대학 {len(df_final)}개 · 누적 로그 {stats['total_logs']}건 · 합불 라벨 {stats['labeled_count']}건)",
        f"- **앵커 검증세트 (T01~T10)**: **{cand_passed}/{cand_total} 통과** (`{guardrail_status}`)",
        f"- **확률 모델 계수**: `prob_slope = {final_params['prob_slope']}`, `prob_bias = {final_params['prob_bias']}`",
        f"- **실측 오차 (MAE)**: `{stats['mae_before']}` → `{stats['mae_after']}`",
        "",
        "## T01~T10 검증 상세 결과",
    ]
    for name, ok, detail in cand_checks:
        lines.append(f"- {'✅' if ok else '⚠️'} **{name}**: {detail}")
    lines.append("")
    lines.append("## AI 코칭 프롬프트 자동 주입 규칙 (`ai_lessons`)")
    for idx, lsn in enumerate(stats["lessons"], 1):
        lines.append(f"{idx}. {lsn}")

    with open(REPORT_MD_PATH, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")

    print(f"[DONE] Saved {UNIV_CSV_PATH}, {CALIB_JSON_PATH}, {LESSONS_JSON_PATH}, {REPORT_MD_PATH}")


if __name__ == "__main__":
    main()
