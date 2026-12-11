<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>정시 대학 추천기 · 24시간 자가학습 &amp; 2차 정밀 환산 · 심층 포트폴리오</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" />
  <style>
    body {
      font-family: "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Malgun Gothic", sans-serif;
      background-color: #F4F6FB;
      color: #0F172A;
    }
    @media print {
      @page {
        size: A4 portrait;
        margin: 12mm 10mm;
      }
      body {
        background: #ffffff !important;
        color: #0F172A !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      .no-print {
        display: none !important;
      }
      main {
        max-width: 100% !important;
        padding: 0 !important;
        margin: 0 !important;
      }
      #deep-portfolio-report-section {
        display: block !important;
        border: none !important;
        box-shadow: none !important;
        padding: 0 !important;
        margin: 0 !important;
      }
      .print-avoid-break {
        break-inside: avoid !important;
        page-break-inside: avoid !important;
      }
      .print-page-break {
        break-before: page !important;
        page-break-before: always !important;
      }
    }
  </style>
</head>
<body class="min-h-screen flex flex-col">
  <header class="bg-white border-b border-slate-200 sticky top-0 z-30 no-print">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-3 min-h-16 flex flex-wrap items-center justify-between gap-3">
      <a href="./" onclick="window.location.reload(); return false;" title="정시 대학 추천기 새로고침" class="flex items-center gap-3 min-w-0 flex-1 group cursor-pointer no-underline">
        <div class="w-9 h-9 shrink-0 rounded-xl bg-blue-600 group-hover:bg-blue-700 text-white font-black text-sm flex items-center justify-center shadow-sm transition">
          정시
        </div>
        <div class="min-w-0">
          <h1 class="text-sm sm:text-base lg:text-lg font-extrabold text-slate-900 group-hover:text-blue-700 tracking-tight leading-snug transition">정시(수능 선택과목·등급·표준점수·백분위·가중치) 대학 추천기</h1>
          <p class="text-[11px] text-slate-500 leading-snug">대학별 대표 카드 요약 · 클릭 시 전체 학과 창 오픈 · 2차 정밀 환산 &amp; 심층 포트폴리오 출력</p>
        </div>
      </a>

      <div class="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2 shrink-0">
        <button type="button" onclick="triggerCsvUpload()" class="px-2.5 py-1.5 rounded-xl bg-indigo-100 hover:bg-indigo-200 text-indigo-950 text-xs font-extrabold transition cursor-pointer whitespace-nowrap">
          📂 CSV DB 올리기
        </button>
        <input id="csv-db-file-input" type="file" accept=".csv,text/csv" onchange="handleCsvFileUpload(event)" class="hidden" />
        <button type="button" onclick="openTrainerSyncModal()" id="trainer-sync-btn" class="px-2.5 py-1.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-950 text-xs font-extrabold transition cursor-pointer whitespace-nowrap">
          🤖 24시간 자가학습 연동
        </button>
        <button type="button" onclick="autoLoadApiKey(true)" class="px-2.5 py-1.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-950 text-xs font-extrabold transition cursor-pointer whitespace-nowrap">
          🔄 API 키 자동 불러오기
        </button>
        <button type="button" onclick="openApiKeyModal()" id="api-status-btn" class="px-2.5 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-extrabold transition cursor-pointer whitespace-nowrap">
          ⚙️ AI API 키 설정 (기본모드)
        </button>
        <button type="button" onclick="sendToStage2Precision()" class="px-2.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black transition cursor-pointer whitespace-nowrap">
          🎯 2차 정밀 환산기
        </button>
        <button type="button" onclick="scrollToUecCalculator()" class="px-2.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black transition cursor-pointer whitespace-nowrap">
          🧮 대학별 계산기
        </button>
        <button type="button" onclick="generateAndOpenDeepReport(true)" class="px-2.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black transition cursor-pointer whitespace-nowrap">
          🖨️ 심층 리포트 출력
        </button>
        <a href="https://susi-university.vercel.app/" class="px-2.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-extrabold transition whitespace-nowrap">
          수시 분석기
        </a>
        <a href="https://jymain.vercel.app/" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold transition whitespace-nowrap">
          ← 통합 포털로
        </a>
      </div>
    </div>
  </header>

  <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
    <section class="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4 no-print">
      <div class="flex flex-wrap items-center justify-between gap-2.5">
        <div class="flex flex-wrap items-center gap-2">
          <span class="px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-black">수능 성적·선택과목 입력</span>
          <div class="inline-flex p-0.5 rounded-xl bg-amber-50 border border-amber-200">
            <button type="button" id="mode-pct-btn" onclick="setScoreMode('pct')" class="px-2.5 py-1 rounded-lg text-xs font-extrabold bg-amber-500 text-slate-950 shadow-xs transition cursor-pointer">백분위 기준</button>
            <button type="button" id="mode-std-btn" onclick="setScoreMode('std')" class="px-2.5 py-1 rounded-lg text-xs font-extrabold text-slate-700 hover:text-slate-950 transition cursor-pointer">표준점수 기준</button>
            <button type="button" id="mode-grade-btn" onclick="setScoreMode('grade')" class="px-2.5 py-1 rounded-lg text-xs font-extrabold text-slate-700 hover:text-slate-950 transition cursor-pointer">등급 기준</button>
          </div>
          <button type="button" onclick="openScoreConverterModal()" class="px-2.5 py-1 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 text-xs font-extrabold transition cursor-pointer">🧮 표점·백분위·등급 계산기</button>
          <span id="avg-summary-pill" class="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-extrabold">평균 백분위: 0.0% · 환산 0.00등급</span>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <select id="virtual-student-select" onchange="applyVirtualStudent(this.value)" class="rounded-xl bg-indigo-50 border border-indigo-200 px-2.5 py-1 text-[11px] font-extrabold text-indigo-900 cursor-pointer">
            <option value="">🧪 가상학생 빠른입력 (T01~T10 검증용)</option>
            <option value="T01">T01 · 최상위 자연 균형형 (97/98/1/과97)</option>
            <option value="T02">T02 · 최상위 영어 부진형 (97/98/3/과96)</option>
            <option value="T03">T03 · 최상위 인문 균형형 (97/97/1/사96)</option>
            <option value="T04">T04 · 상위 자연 수학강점 (88/98/2/과94)</option>
            <option value="T05">T05 · 상위 인문 국어강점 (97/86/1/사93)</option>
            <option value="T06">T06 · 중상위 자연 과탐형 (89/92/2/과93)</option>
            <option value="T07">T07 · 중위 인문 균형형 (84/85/2/사86)</option>
            <option value="T08">T08 · 과목 편차 극심형 (92/58/2/사90)</option>
            <option value="T09">T09 · 중위 자연 지방거점권 (82/86/3/과85)</option>
            <option value="T10">T10 · 4~5등급 실무형 (68/65/4/사70)</option>
          </select>
          <button type="button" onclick="openBatchVerifyModal()" class="px-2.5 py-1 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-extrabold cursor-pointer">📊 10명 일괄검증</button>
          <button type="button" onclick="confirmScoreInput()" class="px-3 py-1 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-black shadow-xs transition cursor-pointer">✓ 확인</button>
          <button type="button" onclick="resetScores()" class="px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-bold cursor-pointer">점수 초기화</button>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div class="rounded-2xl bg-blue-50/40 border border-blue-200 p-3.5 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-black text-slate-800">국어 영역</span>
            <select id="kor-subj" onchange="onScoreChange()" class="rounded-lg bg-white border border-slate-200 px-2 py-0.5 text-xs font-bold text-slate-700">
              <option value="언매">언어와 매체</option>
              <option value="화작">화법과 작문</option>
            </select>
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" onclick="stepScore('kor', -1)" class="px-2.5 py-1 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-black cursor-pointer">-1</button>
            <input id="kor-val" type="number" step="1" min="0" max="100" value="0" oninput="onScoreChange()" onfocus="prepareScoreInput(this)" onclick="prepareScoreInput(this)" class="w-full text-center rounded-xl bg-white border border-slate-200 py-1.5 text-sm font-black tabular-nums" />
            <button type="button" onclick="stepScore('kor', 1)" class="px-2.5 py-1 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-black cursor-pointer">+1</button>
          </div>
          <p id="kor-sub-note" class="text-[10px] font-bold text-blue-700">백분위 입력 (0~100)</p>
        </div>

        <div class="rounded-2xl bg-blue-50/40 border border-blue-200 p-3.5 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-black text-slate-800">수학 영역</span>
            <select id="math-subj" onchange="onScoreChange()" class="rounded-lg bg-white border border-slate-200 px-2 py-0.5 text-xs font-bold text-slate-700">
              <option value="미적">미적분</option>
              <option value="기하">기하</option>
              <option value="확통">확률과 통계</option>
            </select>
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" onclick="stepScore('math', -1)" class="px-2.5 py-1 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-black cursor-pointer">-1</button>
            <input id="math-val" type="number" step="1" min="0" max="100" value="0" oninput="onScoreChange()" onfocus="prepareScoreInput(this)" onclick="prepareScoreInput(this)" class="w-full text-center rounded-xl bg-white border border-slate-200 py-1.5 text-sm font-black tabular-nums" />
            <button type="button" onclick="stepScore('math', 1)" class="px-2.5 py-1 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-black cursor-pointer">+1</button>
          </div>
          <p id="math-sub-note" class="text-[10px] font-bold text-blue-700">백분위 입력 (0~100)</p>
        </div>

        <div class="rounded-2xl bg-slate-50/80 border border-slate-200 p-3.5 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-black text-slate-800">영어 영역 (절대평가)</span>
            <span class="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-extrabold text-slate-600">1~9등급</span>
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" onclick="stepScore('eng', -1)" class="px-2.5 py-1 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-black cursor-pointer">-1</button>
            <input id="eng-val" type="number" step="1" min="0" max="9" value="0" oninput="onScoreChange()" onfocus="prepareScoreInput(this)" onclick="prepareScoreInput(this)" class="w-full text-center rounded-xl bg-white border border-slate-200 py-1.5 text-sm font-black tabular-nums" />
            <button type="button" onclick="stepScore('eng', 1)" class="px-2.5 py-1 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-black cursor-pointer">+1</button>
          </div>
          <p class="text-[10px] font-bold text-slate-500">대학별 영어 감점표(1~5등급) 자동 적용</p>
        </div>

        <div class="rounded-2xl bg-emerald-50/40 border border-emerald-200 p-3.5 space-y-2">
          <div class="flex items-center justify-between gap-1">
            <span class="text-xs font-black text-slate-800">탐구 영역 (1과목·2과목 선택)</span>
            <select id="tam-type" onchange="onTamTypeChange()" class="rounded-lg bg-white border border-slate-200 px-2 py-0.5 text-xs font-bold text-slate-700">
              <option value="과탐">과탐</option>
              <option value="사탐">사탐</option>
            </select>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div class="space-y-1">
              <select id="tam-subj-1" onchange="onTamSlotChange()" class="w-full rounded-lg bg-white border border-slate-200 px-1.5 py-1 text-[11px] font-bold text-slate-700"></select>
              <input id="tam-val-1" type="number" step="1" min="0" max="100" value="0" oninput="onTamSplitInput()" onchange="onTamSplitInput()" onfocus="prepareScoreInput(this)" onclick="prepareScoreInput(this)" class="w-full text-center rounded-xl bg-white border border-slate-200 py-1 text-xs font-black tabular-nums" />
            </div>
            <div class="space-y-1">
              <select id="tam-subj-2" onchange="onTamSlotChange()" class="w-full rounded-lg bg-white border border-slate-200 px-1.5 py-1 text-[11px] font-bold text-slate-700"></select>
              <input id="tam-val-2" type="number" step="1" min="0" max="100" value="0" oninput="onTamSplitInput()" onchange="onTamSplitInput()" onfocus="prepareScoreInput(this)" onclick="prepareScoreInput(this)" class="w-full text-center rounded-xl bg-white border border-slate-200 py-1 text-xs font-black tabular-nums" />
            </div>
          </div>
          <div class="flex items-center gap-1.5">
            <span id="tam-avg-label" class="text-[10px] font-extrabold text-emerald-900 shrink-0">반영 점수</span>
            <button type="button" onclick="stepScore('tam', -1)" class="px-2 py-0.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-xs font-black cursor-pointer">-1</button>
            <input id="tam-val" type="number" step="1" min="0" max="100" value="0" oninput="onScoreChange()" onchange="onScoreChange()" onfocus="prepareScoreInput(this)" onclick="prepareScoreInput(this)" class="w-full text-center rounded-lg bg-white border border-slate-200 py-1 text-xs font-black tabular-nums" />
            <button type="button" onclick="stepScore('tam', 1)" class="px-2 py-0.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-xs font-black cursor-pointer">+1</button>
          </div>
          <p id="tam-sub-note" class="text-[10px] font-bold text-emerald-700">1과목만 선택 시 해당 과목 반영 · 2과목 입력 시 평균 반영(0 가능)</p>
        </div>
      </div>

      <div class="rounded-2xl bg-amber-50/60 border border-amber-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap items-center gap-2">
          <span class="px-2.5 py-0.5 rounded-lg bg-amber-500 text-slate-950 text-[11px] font-black">가산점 (%)</span>
          <span class="text-xs font-extrabold text-slate-800">선택과목·대학별 추가 가산점 보정</span>
          <span id="subject-bonus-live-badge" class="px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-900 text-[11px] font-black">선택과목 가산: +3.0% · 총 가산: +3.0%</span>
        </div>
        <div class="flex items-center gap-1.5">
          <button type="button" onclick="stepBonus(-0.5)" class="px-2.5 py-1 rounded-xl bg-white border border-amber-200 hover:bg-amber-100 text-xs font-black cursor-pointer">-0.5</button>
          <input id="bonus-val" type="number" step="0.5" min="-10" max="20" value="0" oninput="onScoreChange()" onfocus="prepareScoreInput(this)" onclick="prepareScoreInput(this)" class="w-24 text-center rounded-xl bg-white border border-amber-200 py-1 text-xs font-black tabular-nums" />
          <button type="button" onclick="stepBonus(0.5)" class="px-2.5 py-1 rounded-xl bg-white border border-amber-200 hover:bg-amber-100 text-xs font-black cursor-pointer">+0.5</button>
          <span class="text-xs font-extrabold text-amber-900 ml-0.5">%</span>
        </div>
      </div>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-12 gap-4 no-print">
      <div id="avg-score-blue-box" class="md:col-span-3 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-5 shadow-sm flex flex-col justify-between gap-2 transition">
        <div class="flex items-center justify-between gap-1.5">
          <span class="text-xs font-extrabold text-blue-100">내 평균 수능 성적</span>
          <div class="flex items-center gap-1.5">
            <span id="badge-score-mode" class="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-black">백분위 기준</span>
            <button type="button" id="btn-confirm-avg-box" onclick="confirmAvgBoxAndShowResults()" class="px-2.5 py-1 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-[11px] font-black shadow-xs transition cursor-pointer">✓ 확인</button>
          </div>
        </div>
        <div class="my-0.5 flex items-baseline justify-between gap-2">
          <div>
            <span id="card-main-pct" class="text-4xl font-black tabular-nums">0.0</span>
            <span id="card-main-unit" class="text-xs font-bold text-blue-100 ml-1">%</span>
          </div>
          <span id="card-bonus-pill" class="px-2 py-0.5 rounded-lg bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[10px] font-black">가산 +3.0%</span>
        </div>
        <div id="card-subject-breakdown" class="rounded-xl bg-white/15 px-2.5 py-1.5 text-[11px] font-bold text-blue-50 leading-snug">
          국어 - · 수학 - · 영어 - · 탐구 -
        </div>
        <p id="card-sub-grade" class="text-[11px] text-blue-100">환산 0.00등급</p>
      </div>

      <div class="md:col-span-3 rounded-3xl bg-white border border-slate-200 p-5 shadow-xs space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-xs font-extrabold text-slate-500">지원 전략별 (클릭 시 우선정렬)</span>
          <button type="button" id="btn-reset-priority" onclick="selectPriorityTier('')" class="hidden text-[10px] font-black text-slate-400 hover:text-slate-700 cursor-pointer">기본순</button>
        </div>
        <div class="space-y-1 text-xs font-extrabold pt-0.5">
          <button type="button" id="strat-btn-reach" onclick="selectPriorityTier('소신')" class="w-full flex justify-between items-center px-2 py-1 rounded-lg hover:bg-rose-50 transition cursor-pointer">
            <span class="text-rose-600">소신·상향</span><span id="cnt-reach" class="text-slate-900">0개 학과</span>
          </button>
          <button type="button" id="strat-btn-fit" onclick="selectPriorityTier('적정')" class="w-full flex justify-between items-center px-2 py-1 rounded-lg hover:bg-blue-50 transition cursor-pointer">
            <span class="text-blue-600">적정</span><span id="cnt-fit" class="text-slate-900">0개 학과</span>
          </button>
          <button type="button" id="strat-btn-safe" onclick="selectPriorityTier('안정')" class="w-full flex justify-between items-center px-2 py-1 rounded-lg hover:bg-emerald-50 transition cursor-pointer">
            <span class="text-emerald-600">안정</span><span id="cnt-safe" class="text-slate-900">0개 학과</span>
          </button>
        </div>
      </div>

      <div class="md:col-span-2 rounded-3xl bg-white border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
        <span class="text-xs font-extrabold text-indigo-600">● 가군 모집</span>
        <div><span id="cnt-ga" class="text-3xl font-black text-slate-900">0</span><span class="text-xs font-bold text-slate-500 ml-1">개 학과</span></div>
      </div>

      <div class="md:col-span-2 rounded-3xl bg-white border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
        <span class="text-xs font-extrabold text-sky-600">● 나군 모집</span>
        <div><span id="cnt-na" class="text-3xl font-black text-slate-900">0</span><span class="text-xs font-bold text-slate-500 ml-1">개 학과</span></div>
      </div>

      <div class="md:col-span-2 rounded-3xl bg-white border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
        <span class="text-xs font-extrabold text-amber-500">● 다군 (전문대포함)</span>
        <div><span id="cnt-da" class="text-3xl font-black text-slate-900">0</span><span class="text-xs font-bold text-slate-500 ml-1">개 학과</span></div>
      </div>
    </section>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start no-print">
      <div class="lg:col-span-8 space-y-5">
        <div class="bg-white rounded-3xl border border-slate-200 p-4 shadow-xs space-y-2.5">
          <div class="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <input id="search-input" type="text" oninput="onFilterInputChange()" placeholder="전국 대학·학과 검색 (국민대/덕성여대/경영/컴퓨터/간호...)" class="sm:col-span-4 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs sm:text-sm font-bold focus:bg-white focus:border-blue-500 focus:outline-none" />
            <select id="group-filter" onchange="onFilterInputChange()" class="sm:col-span-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs sm:text-sm font-bold">
              <option value="전체">가·나·다군 전체</option>
              <option value="가군">가군</option>
              <option value="나군">나군</option>
              <option value="다군">다군</option>
            </select>
            <select id="region-filter" onchange="onFilterInputChange()" class="sm:col-span-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs sm:text-sm font-bold">
              <option value="전체">전국 지역·학제 전체</option>
              <option value="4년제">4년제 일반대학 전체 (87개교·2,088학과)</option>
              <option value="2년제">전문대학 (15개교·60학과)</option>
              <option value="서울">서울 대학</option>
              <option value="수도권">경기·인천 대학</option>
              <option value="지방거점">지방거점·지역 대학</option>
            </select>
            <select id="tier-filter" onchange="onTierDropdownChange()" class="sm:col-span-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs sm:text-sm font-bold">
              <option value="전체" selected>내 성적 맞춤순 (전체)</option>
              <option value="안정">안정만 보기</option>
              <option value="적정">적정만 보기</option>
              <option value="소신">소신·상향 우선</option>
            </select>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
            <div class="flex flex-wrap items-center gap-1.5">
              <span id="db-source-badge" class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 text-[11px] font-black">📊 기본 정밀 DB (102개교 · 2,148개 학과)</span>
              <button type="button" onclick="triggerCsvUpload()" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-100 text-slate-800 text-[11px] font-extrabold cursor-pointer">📂 CSV 올리기</button>
              <button type="button" onclick="downloadCurrentDbCsv()" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-100 text-slate-800 text-[11px] font-extrabold cursor-pointer">💾 CSV 저장</button>
              <button type="button" id="btn-reset-default-db" onclick="resetToDefaultDb()" class="hidden px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-extrabold cursor-pointer">↺ 기본 DB 복원</button>
            </div>
            <span id="trainer-pill-inline" class="text-[10px] font-extrabold text-emerald-700">🤖 자가학습 v1 · 기울기 11.5 · 기준 62.0</span>
          </div>
          <p id="list-summary-text" class="text-[11px] text-slate-500 px-1">총 102개 대학(2,148개 학과) 표시 · 대학 카드를 누르면 해당 대학의 전체 학과 창이 열립니다.</p>
        </div>

        <div id="univ-sections-container" class="space-y-6"></div>
      </div>

      <div class="lg:col-span-4 space-y-5">
        <section class="rounded-3xl bg-slate-950 text-white p-5 sm:p-6 shadow-md space-y-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="text-amber-400 font-black">★</span>
              <h2 class="text-base font-black">나만의 정시 포트폴리오</h2>
              <span id="portfolio-badge-cnt" class="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[11px] font-black">0 / 6</span>
            </div>
            <button type="button" onclick="clearPortfolio()" class="text-xs font-bold text-slate-400 hover:text-white cursor-pointer">초기화</button>
          </div>
          <p id="portfolio-sub-info" class="text-xs text-slate-400">백분위 기준 · 평균 0.0% · 0.00등급</p>
          <div id="portfolio-list-box" class="rounded-2xl bg-slate-900 border border-slate-800 p-5 min-h-[140px] flex flex-col items-center justify-center text-center space-y-1">
            <p class="text-xs font-extrabold text-slate-300">아직 담은 대학이 없습니다.</p>
            <p class="text-[11px] text-slate-500">대학 카드를 눌러 원하는 학과를 선택해 가·나·다군 조합을 만들어 보세요.</p>
          </div>
          <div class="space-y-2 pt-1">
            <button type="button" onclick="sendToStage2Precision()" class="w-full py-2.5 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black transition cursor-pointer shadow-xs">
              🎯 학생 OK 확정 → 2차 정밀 계산기로 보내기
            </button>
            <button type="button" onclick="generateAndOpenDeepReport(false)" class="w-full py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black transition cursor-pointer shadow-xs">
              📄 심층 포트폴리오 리포트 생성 &amp; 인쇄
            </button>
            <div class="grid grid-cols-2 gap-2.5">
              <button type="button" onclick="copyPortfolioText()" class="py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-black transition cursor-pointer">카톡/텍스트 복사</button>
              <button type="button" onclick="generateAndOpenDeepReport(true)" class="py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-black transition cursor-pointer">인쇄 / PDF 저장</button>
            </div>
          </div>
        </section>

        <section class="rounded-3xl bg-blue-50 border-2 border-blue-400 p-5 shadow-xs space-y-3.5">
          <div class="flex items-center justify-between gap-2">
            <div>
              <span class="px-2 py-0.5 rounded-md bg-blue-600 text-white text-[10px] font-black">합격 시뮬레이션</span>
              <h3 class="text-sm sm:text-base font-black text-blue-950 mt-1">포트폴리오 합격 여부 확인</h3>
            </div>
            <button type="button" onclick="runPassSimulation(true)" class="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black cursor-pointer">시뮬레이션 확인</button>
          </div>
          <div class="flex items-center justify-between gap-2 text-xs font-bold text-slate-700 bg-white rounded-xl px-3 py-2 border border-blue-200">
            <span id="sim-status-text">포트폴리오 대학 기준 합격 예측</span>
            <span id="sim-pass-badge" class="px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 font-black">합격 유력 0/0</span>
          </div>
          <div id="sim-cards-box" class="space-y-2">
            <p class="text-xs text-slate-500 text-center py-3 bg-white/80 rounded-2xl border border-blue-100">
              위 포트폴리오에 대학을 담으면 각 대학의 정밀 환산점과 예상 합격 확률이 표시됩니다.
            </p>
          </div>
        </section>

        <section id="ai-compare-section" class="rounded-3xl bg-white border-2 border-emerald-400 p-5 shadow-xs space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="flex items-center gap-1.5">
                <span class="px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-black">AI 심층 비교 · 24H 교정 반영</span>
                <span id="ai-compare-mode-tag" class="text-[10px] font-bold text-emerald-700">맞춤 비교 분석</span>
              </div>
              <h3 class="text-sm sm:text-base font-black text-slate-900 mt-1">학생 선택 대학 vs AI 추천 비교 &amp; 장단점</h3>
            </div>
            <div class="flex items-center gap-1.5">
              <button type="button" onclick="autoLoadApiKey(true)" class="px-2.5 py-1.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-950 text-[11px] font-black cursor-pointer">🔄 키 불러오기</button>
              <button type="button" id="btn-run-ai-compare" onclick="runAiUniversityComparison()" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black cursor-pointer shrink-0 transition">🤖 상세 비교·장단점 생성</button>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2.5 text-xs">
            <div class="rounded-2xl bg-slate-50 border border-slate-200 p-3 space-y-1.5">
              <p class="text-[11px] font-black text-slate-800 border-b border-slate-200 pb-1">📌 학생 선택 포트폴리오</p>
              <div id="compare-my-list" class="space-y-1 text-[11px] text-slate-600"><p class="text-slate-400">담은 대학 없음</p></div>
            </div>
            <div class="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-3 space-y-1.5">
              <p class="text-[11px] font-black text-emerald-900 border-b border-emerald-200 pb-1">🤖 AI 맞춤 추천 대학·학과</p>
              <div id="compare-ai-list" class="space-y-1 text-[11px] text-emerald-950"><p class="text-emerald-700/80">[🤖 상세 비교·장단점 생성]을 눌러주세요.</p></div>
            </div>
          </div>

          <div class="rounded-2xl bg-slate-900 text-slate-100 p-3.5 space-y-1.5">
            <p class="text-[11px] font-black text-amber-300">📊 학생 선택 vs AI 추천 종합 비교 · 24H 자가학습 교정 반영</p>
            <div id="compare-summary-box" class="text-[11px] leading-relaxed text-slate-200 whitespace-pre-line">
              수능 성적을 입력하고 [🤖 상세 비교·장단점 생성]을 누르면 대학별 반영비율·영어감점·가산점과 24시간 자가학습 교정 규칙이 적용된 상세 전략이 표시됩니다.
            </div>
          </div>

          <div class="space-y-2">
            <p class="text-xs font-black text-slate-900">📌 학생이 선택한 대학별 장점 · 단점 · AI 방향 제시</p>
            <div id="my-pros-cons-box" class="space-y-2 text-xs">
              <p class="text-[11px] text-slate-400 bg-slate-50 rounded-2xl border border-slate-200 p-3">포트폴리오에 대학을 담고 비교 버튼을 누르면 선택한 각 대학의 장점·단점이 표시됩니다.</p>
            </div>
          </div>

          <div class="space-y-2">
            <p class="text-xs font-black text-emerald-900">🤖 AI가 추천한 대학별 장점 · 단점 · AI 방향 제시</p>
            <div id="ai-pros-cons-box" class="space-y-2 text-xs">
              <p class="text-[11px] text-emerald-700/80 bg-emerald-50/50 rounded-2xl border border-emerald-200 p-3">[🤖 상세 비교·장단점 생성]을 누르면 추천 대학별 장점·단점과 적극적인 지원 방향이 표시됩니다.</p>
            </div>
          </div>
        </section>
      </div>
    </div>

    <section id="stage2-precision-section" class="rounded-3xl bg-white border-2 border-amber-400 p-5 sm:p-7 shadow-md space-y-6 transition no-print">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-2xl bg-amber-400 text-slate-950 font-black text-sm flex items-center justify-center shadow-xs shrink-0">
            2차
          </div>
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <span id="stage2-sync-badge" class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[11px] font-black">2단계 심층 정밀 분석 · 자동 연동 완료</span>
              <span id="stage2-sync-time" class="text-[11px] font-bold text-slate-500">1차 입력 성적·포트폴리오 실시간 동기화</span>
            </div>
            <h2 class="text-lg sm:text-xl font-black text-slate-900 mt-0.5">2차 정밀 환산기 · 군별 중복 진단 &amp; 실제 모집요강 산식 심층 분석</h2>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" onclick="generateAndOpenDeepReport(false)" class="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black cursor-pointer transition shadow-xs">
            📄 심층 포트폴리오 리포트 생성 &amp; 인쇄
          </button>
          <button type="button" onclick="syncAndHighlightStage2(true)" class="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black cursor-pointer transition">
            ↺ 1차 자료 다시 불러오기
          </button>
          <button type="button" onclick="window.scrollTo({ top: 0, behavior: 'smooth' })" class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold cursor-pointer transition">
            ↑ 위로
          </button>
        </div>
      </div>

      <div class="space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="px-3 py-1 rounded-full bg-slate-900 text-amber-300 text-xs font-black">1) 1차 연동 성적·선택과목 확인 및 과목 편차 정밀 진단</span>
          <span id="s2-imported-summary-pill" class="px-3 py-1 rounded-full bg-blue-50 text-blue-900 text-xs font-extrabold">성적 입력 대기 중</span>
        </div>

        <div id="s2-imported-score-grid" class="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs"></div>

        <div class="rounded-2xl bg-slate-900 text-slate-100 p-4 space-y-1.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-black text-amber-300">🔬 2차 정밀 산식 자동 진단 (최저 영역 제외 효과 · 영어 실감점 · 탐구 1과목 vs 2과목 차이)</span>
            <span id="s2-student-pattern-tag" class="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-200 text-[11px] font-extrabold">분석 대기</span>
          </div>
          <div id="s2-diagnosis-lines" class="text-xs text-slate-200 leading-relaxed space-y-1">
            위 1차 추천기에서 성적을 입력하면 과목 간 백분위 격차, 수학/영어 제외 대학 유불리, 탐구 1과목 반영 효과를 자동으로 분석해 드립니다.
          </div>
        </div>
      </div>

      <div class="space-y-3">
        <div>
          <span class="px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-black">2) 가·나·다군 모집군 중복 및 빈 군 진단</span>
          <p class="text-xs text-slate-500 mt-1">정시 원서는 가군 1장 · 나군 1장 · 다군 1장(총 3장)만 접수할 수 있습니다.</p>
        </div>

        <div id="s2-group-alerts" class="space-y-2 text-xs"></div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div class="rounded-2xl border-2 border-indigo-200 bg-indigo-50/30 p-4 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-sm font-black text-indigo-900">● 가군 배치 현황</span>
              <span id="s2-ga-badge" class="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-[11px] font-black">0개</span>
            </div>
            <div id="s2-ga-box" class="space-y-2 text-xs"></div>
          </div>

          <div class="rounded-2xl border-2 border-sky-200 bg-sky-50/30 p-4 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-sm font-black text-sky-900">● 나군 배치 현황</span>
              <span id="s2-na-badge" class="px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[11px] font-black">0개</span>
            </div>
            <div id="s2-na-box" class="space-y-2 text-xs"></div>
          </div>

          <div class="rounded-2xl border-2 border-amber-200 bg-amber-50/30 p-4 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-sm font-black text-amber-900">● 다군 배치 현황</span>
              <span id="s2-da-badge" class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-black">0개</span>
            </div>
            <div id="s2-da-box" class="space-y-2 text-xs"></div>
          </div>
        </div>
      </div>

      <div class="space-y-3">
        <div>
          <span class="px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-black">3) 대학별 2차 정밀 산식 비교표 (4영역 vs 우수3영역 · 영어감점 · 탐구1과목 · 교차지원)</span>
        </div>

        <div class="overflow-x-auto rounded-2xl border border-slate-200">
          <table class="w-full text-left text-xs border-collapse min-w-[780px]">
            <thead>
              <tr class="bg-slate-100 text-slate-800 font-black border-b border-slate-200">
                <th class="py-2.5 px-3">모집군 · 대학 · 학과</th>
                <th class="py-2.5 px-3">적용 산식 · 제외 영역</th>
                <th class="py-2.5 px-3 text-right">1차 환산</th>
                <th class="py-2.5 px-3 text-right">2차 정밀점</th>
                <th class="py-2.5 px-3 text-right">70% 컷 (격차)</th>
                <th class="py-2.5 px-3">영어감점 · 탐구 · 교차유불리</th>
                <th class="py-2.5 px-3 text-center">최종 판정</th>
              </tr>
            </thead>
            <tbody id="s2-formula-tbody" class="divide-y divide-slate-100 bg-white"></tbody>
          </table>
        </div>
      </div>

      <div class="rounded-3xl bg-slate-950 text-white p-5 sm:p-6 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="px-2.5 py-0.5 rounded-md bg-amber-400 text-slate-950 text-[11px] font-black">4) 최종 실전 원서 3장 추천안</span>
            <h3 class="text-base sm:text-lg font-black text-white mt-1">최적 최종 3장 원서 조합 (가군 1개 + 나군 1개 + 다군 1개)</h3>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" onclick="generateAndOpenDeepReport(true)" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black cursor-pointer transition">
              🖨️ 심층 포트폴리오 리포트 출력
            </button>
            <button type="button" onclick="copyStage2Final3Text()" class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-black cursor-pointer transition">
              📋 최종 3장 텍스트 복사
            </button>
          </div>
        </div>

        <div id="s2-optimal-3-grid" class="grid grid-cols-1 md:grid-cols-3 gap-3.5"></div>

        <p id="s2-optimal-3-note" class="text-xs text-slate-300 leading-relaxed bg-slate-900 border border-slate-800 rounded-2xl p-3.5">
          성적과 희망 대학을 입력하시면 가·나·다군별 가장 합격 가능성이 높은 실전 원서 3장 조합을 자동으로 구성해 드립니다.
        </p>
      </div>
    </section>

    <section id="uec-calculator-section" class="rounded-3xl bg-white border-2 border-indigo-300 p-5 sm:p-6 shadow-xs space-y-4 no-print">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span class="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-900 text-[11px] font-black">대학별 평가계산기</span>
          <h2 class="text-base sm:text-lg font-black text-slate-900 mt-1">대학별 반영비율 · 영어 감점 · 가산점 계산기</h2>
        </div>
        <button type="button" onclick="uecSyncFromTopScores()" class="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-900 text-xs font-black cursor-pointer">
          ↺ 위 성적 불러오기
        </button>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div>
          <label for="uec-kor" class="block font-extrabold text-slate-700 mb-1">국어 백분위</label>
          <input id="uec-kor" type="number" step="0.1" min="0" max="100" value="88" oninput="runUecCalc()" class="w-full rounded-xl border border-slate-200 px-3 py-1.5 font-black text-center" />
        </div>
        <div>
          <label for="uec-math" class="block font-extrabold text-slate-700 mb-1">수학 백분위</label>
          <input id="uec-math" type="number" step="0.1" min="0" max="100" value="90" oninput="runUecCalc()" class="w-full rounded-xl border border-slate-200 px-3 py-1.5 font-black text-center" />
        </div>
        <div>
          <label for="uec-eng" class="block font-extrabold text-slate-700 mb-1">영어 등급 (1~9)</label>
          <input id="uec-eng" type="number" step="1" min="1" max="9" value="2" oninput="runUecCalc()" class="w-full rounded-xl border border-slate-200 px-3 py-1.5 font-black text-center" />
        </div>
        <div>
          <label for="uec-tam" class="block font-extrabold text-slate-700 mb-1">탐구 백분위</label>
          <input id="uec-tam" type="number" step="0.1" min="0" max="100" value="89" oninput="runUecCalc()" class="w-full rounded-xl border border-slate-200 px-3 py-1.5 font-black text-center" />
        </div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div>
          <label for="uec-w-kor" class="block font-extrabold text-slate-700 mb-1">국어 반영(%)</label>
          <input id="uec-w-kor" type="number" step="1" min="0" max="100" value="25" oninput="runUecCalc()" class="w-full rounded-xl border border-slate-200 px-3 py-1.5 font-bold text-center" />
        </div>
        <div>
          <label for="uec-w-math" class="block font-extrabold text-slate-700 mb-1">수학 반영(%)</label>
          <input id="uec-w-math" type="number" step="1" min="0" max="100" value="35" oninput="runUecCalc()" class="w-full rounded-xl border border-slate-200 px-3 py-1.5 font-bold text-center" />
        </div>
        <div>
          <label for="uec-w-eng" class="block font-extrabold text-slate-700 mb-1">영어 반영(%)</label>
          <input id="uec-w-eng" type="number" step="1" min="0" max="100" value="15" oninput="runUecCalc()" class="w-full rounded-xl border border-slate-200 px-3 py-1.5 font-bold text-center" />
        </div>
        <div>
          <label for="uec-w-tam" class="block font-extrabold text-slate-700 mb-1">탐구 반영(%)</label>
          <input id="uec-w-tam" type="number" step="1" min="0" max="100" value="25" oninput="runUecCalc()" class="w-full rounded-xl border border-slate-200 px-3 py-1.5 font-bold text-center" />
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div>
          <label for="uec-eng-pen" class="block font-extrabold text-slate-700 mb-1">1~5등급 감점표</label>
          <input id="uec-eng-pen" type="text" value="0,-2,-5,-9,-14" oninput="runUecCalc()" class="w-full rounded-xl border border-slate-200 px-3 py-1.5 font-bold" />
        </div>
        <div>
          <label for="uec-bonus" class="block font-extrabold text-slate-700 mb-1">가산점</label>
          <input id="uec-bonus" type="number" step="0.5" value="0" oninput="runUecCalc()" class="w-full rounded-xl border border-slate-200 px-3 py-1.5 font-bold text-center" />
        </div>
        <div>
          <label for="uec-cut" class="block font-extrabold text-slate-700 mb-1">목표 기준 컷</label>
          <input id="uec-cut" type="number" step="0.1" value="88.0" oninput="runUecCalc()" class="w-full rounded-xl border border-slate-200 px-3 py-1.5 font-bold text-center" />
        </div>
      </div>

      <div id="uec-result-box" class="rounded-2xl bg-slate-900 text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div>
          <span class="text-slate-400">산출 점수:</span>
          <strong id="uec-score-out" class="text-base font-black text-amber-300 ml-1">0.00</strong>
          <span id="uec-detail-out" class="text-slate-300 ml-2"></span>
        </div>
        <div>
          <span class="text-slate-400">기준 컷 격차:</span>
          <strong id="uec-diff-out" class="font-black ml-1">+0.00</strong>
          <span id="uec-verdict-out" class="ml-2 px-2.5 py-0.5 rounded-full bg-indigo-500 text-white font-black">적정</span>
        </div>
      </div>
    </section>

    <section id="deep-portfolio-report-section" class="hidden rounded-3xl bg-white border-2 border-slate-900 p-5 sm:p-8 shadow-xl space-y-8">
      <div class="flex flex-wrap items-center justify-between gap-3 bg-slate-900 text-white rounded-2xl p-4 no-print">
        <div class="flex items-center gap-2.5">
          <span class="px-2.5 py-1 rounded-lg bg-rose-500 text-white text-xs font-black">다중 페이지 정밀 리포트</span>
          <span class="text-xs sm:text-sm font-bold text-slate-200">그래프·도표·대학별 상세 분석이 포함된 상담 출력용 정시 포트폴리오입니다.</span>
        </div>
        <div class="flex items-center gap-2">
          <button type="button" onclick="window.print()" class="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black cursor-pointer transition">
            🖨️ 리포트 전체 인쇄 / PDF 저장
          </button>
          <button type="button" onclick="closeDeepReport()" class="px-3 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold cursor-pointer transition">
            닫기
          </button>
        </div>
      </div>

      <div class="border-b-4 border-slate-900 pb-5 flex flex-wrap items-end justify-between gap-4 print-avoid-break">
        <div>
          <span class="px-3 py-1 rounded-md bg-blue-600 text-white text-xs font-black tracking-wide">2027학년도 정시 합격 예측 &amp; 맞춤 지원 전략 심층 보고서</span>
          <h2 class="text-2xl sm:text-3xl font-black text-slate-900 mt-2 tracking-tight">수능 정밀 환산 · 지원 대학 심층 분석 포트폴리오</h2>
          <p class="text-xs text-slate-600 mt-1">대학별 영역 반영비율 · 영어 등급 감점 실반영액 · 우수영역 제외 산식 · 5개년 경쟁률 추이 · 가·나·다군 원서 배치 분석</p>
        </div>
        <div class="text-right text-xs text-slate-600 space-y-0.5">
          <p id="report-meta-date" class="font-black text-slate-900">생성일시: -</p>
          <p id="report-meta-summary" class="font-bold text-blue-700">평균 백분위 - · 환산 -등급</p>
        </div>
      </div>

      <div class="space-y-4 print-avoid-break">
        <div class="flex items-center gap-2 border-l-4 border-blue-600 pl-3">
          <h3 class="text-base sm:text-lg font-black text-slate-900">제1장. 수험생 수능 성적 프로파일 &amp; 영역별 강·약점 시각화 그래프</h3>
        </div>
        <div id="report-ch1-content" class="grid grid-cols-1 md:grid-cols-12 gap-4"></div>
      </div>

      <div class="space-y-4 print-avoid-break">
        <div class="flex items-center gap-2 border-l-4 border-emerald-600 pl-3">
          <h3 class="text-base sm:text-lg font-black text-slate-900">제2장. 1차 단순환산 vs 2차 대학별 실제산식 비교 그래프 &amp; 정밀 도표</h3>
        </div>
        <div id="report-ch2-bars" class="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3"></div>
        <div id="report-ch2-table-wrap" class="overflow-x-auto rounded-2xl border border-slate-300"></div>
      </div>

      <div class="space-y-4 print-avoid-break">
        <div class="flex items-center gap-2 border-l-4 border-sky-600 pl-3">
          <h3 class="text-base sm:text-lg font-black text-slate-900">제3장. 지원 대학별 최근 5개년(2022~2026) 경쟁률 추이 그래프 &amp; 충원 역학</h3>
        </div>
        <div id="report-ch3-rates-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"></div>
      </div>

      <div class="space-y-4">
        <div class="flex items-center gap-2 border-l-4 border-indigo-600 pl-3 print-avoid-break">
          <h3 class="text-base sm:text-lg font-black text-slate-900">제4장. 지원 희망 대학별 초정밀 개별 심층 분석 (반영비율·영어감점·탐구·실전전략)</h3>
        </div>
        <div id="report-ch4-cards" class="space-y-4"></div>
      </div>

      <div class="space-y-4 print-avoid-break">
        <div class="flex items-center gap-2 border-l-4 border-amber-500 pl-3">
          <h3 class="text-base sm:text-lg font-black text-slate-900">제5장. 가·나·다군 최종 실전 원서 3장 확정 조합 &amp; 군별 중복 해소 전략</h3>
        </div>
        <div id="report-ch5-final3" class="space-y-3"></div>
      </div>

      <div class="space-y-4 print-avoid-break">
        <div class="flex items-center gap-2 border-l-4 border-rose-600 pl-3">
          <h3 class="text-base sm:text-lg font-black text-slate-900">제6장. AI 맞춤 대안 대학(서로 다른 4개교) 비교표 &amp; 종합 컨설팅 총평</h3>
        </div>
        <div id="report-ch6-ai-wrap" class="space-y-4"></div>
      </div>
    </section>
  </main>

  <div id="univ-depts-modal" onclick="if(event.target===this) closeUnivDeptsModal()" class="fixed inset-0 z-40 hidden bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 no-print">
    <div class="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
      <div class="px-5 sm:px-6 py-4 border-b border-slate-200 flex flex-wrap items-start justify-between gap-3 bg-slate-50">
        <div>
          <div class="flex flex-wrap items-center gap-1.5">
            <span id="depts-modal-term" class="px-2 py-0.5 rounded-md bg-slate-900 text-white text-[11px] font-black">4년제</span>
            <span id="depts-modal-region" class="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800 text-[11px] font-extrabold">서울</span>
            <span id="depts-modal-count" class="px-2.5 py-0.5 rounded-full bg-blue-600 text-white text-[11px] font-black">총 24개 학과</span>
          </div>
          <h3 id="depts-modal-title" class="text-xl sm:text-2xl font-black text-slate-900 mt-1">대학명 전체 모집단위(학과)</h3>
          <p class="text-xs text-slate-500 mt-0.5">원하는 학과 우측의 <strong>[☆ 담기]</strong>를 눌러 포트폴리오에 추가하거나, 학과 줄을 눌러 5개년 경쟁률·상세 분석을 확인하세요.</p>
        </div>
        <button type="button" onclick="closeUnivDeptsModal()" class="w-9 h-9 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-black text-sm cursor-pointer shrink-0">✕</button>
      </div>

      <div class="px-5 sm:px-6 py-2.5 border-b border-slate-100 bg-white flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="flex flex-wrap items-center gap-1.5">
          <input id="depts-modal-search" type="text" oninput="renderUnivDeptsModalBody()" placeholder="이 대학 내 학과명 검색 (예: 경영, 컴퓨터, 간호)" class="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold w-56 focus:bg-white focus:border-blue-500 focus:outline-none" />
          <select id="depts-modal-group" onchange="renderUnivDeptsModalBody()" class="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold">
            <option value="전체">가·나·다군 전체</option>
            <option value="가군">가군만</option>
            <option value="나군">나군만</option>
            <option value="다군">다군만</option>
          </select>
          <select id="depts-modal-track" onchange="renderUnivDeptsModalBody()" class="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold">
            <option value="전체">인문·자연 전체</option>
            <option value="인문">인문계열</option>
            <option value="자연">자연계열</option>
            <option value="통합">통합·예체능</option>
          </select>
        </div>
        <span id="depts-modal-portfolio-pill" class="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-950 font-black">포트폴리오 0 / 6 담김</span>
      </div>

      <div id="depts-modal-list" class="p-4 sm:p-5 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-50/50"></div>
    </div>
  </div>

  <div id="univ-detail-modal" onclick="if(event.target===this) closeUnivModal()" class="fixed inset-0 z-50 hidden bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 no-print">
    <div class="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 shadow-2xl border border-slate-200 space-y-4">
      <div class="flex items-start justify-between border-b border-slate-100 pb-3 gap-3">
        <div>
          <div class="flex flex-wrap items-center gap-1.5">
            <span id="modal-term-tag" class="px-2 py-0.5 rounded-lg bg-slate-200 text-slate-800 text-xs font-black">4년제</span>
            <span id="modal-group-tag" class="px-2.5 py-0.5 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-extrabold">가군 · 서울</span>
            <span id="modal-fit-badge" class="px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-extrabold">판정</span>
            <span id="modal-prob-badge" class="px-2.5 py-0.5 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-extrabold">합격 가능성</span>
          </div>
          <h3 id="modal-univ-name" class="text-xl sm:text-2xl font-black text-slate-900 mt-1">대학명</h3>
          <p id="modal-univ-major" class="text-xs font-bold text-indigo-700 mt-0.5">모집단위</p>
        </div>
        <button type="button" onclick="closeUnivModal()" class="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-sm cursor-pointer shrink-0">✕</button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div class="rounded-2xl bg-blue-50/70 border border-blue-200/80 p-3">
          <p class="text-[11px] font-bold text-blue-600">정밀 환산점 · 70% 컷</p>
          <p id="modal-univ-cuts" class="text-xs font-black text-slate-900 mt-0.5 leading-snug"></p>
        </div>
        <div class="rounded-2xl bg-indigo-50/70 border border-indigo-200/80 p-3">
          <p class="text-[11px] font-bold text-indigo-600">영역별 반영비율</p>
          <p id="modal-univ-weights" class="text-xs font-black text-indigo-950 mt-0.5 leading-snug"></p>
        </div>
        <div class="rounded-2xl bg-emerald-50/70 border border-emerald-200/80 p-3">
          <p class="text-[11px] font-bold text-emerald-700">모집인원 · 전년 충원율</p>
          <p id="modal-univ-quota" class="text-xs font-black text-emerald-950 mt-0.5 leading-snug"></p>
        </div>
      </div>

      <div class="rounded-2xl bg-sky-50/70 border border-sky-200 p-3.5 space-y-2 text-xs">
        <div class="flex items-center justify-between">
          <span class="font-black text-sky-950">📈 최근 5개년 경쟁률 추이 (2022~2026학년도)</span>
          <span id="modal-rate-avg-pill" class="px-2 py-0.5 rounded-md bg-white border border-sky-200 text-[11px] font-extrabold text-sky-800">평균 0.0:1</span>
        </div>
        <div id="modal-rates-5yr-grid" class="grid grid-cols-5 gap-2"></div>
      </div>

      <div class="rounded-2xl bg-slate-900 text-slate-100 p-4 space-y-2 text-xs leading-relaxed">
        <p class="font-black text-amber-300">🔍 장단점 &amp; 적극 지원 전략 리포트</p>
        <div id="modal-detail-analysis" class="space-y-1.5 text-slate-200"></div>
      </div>

      <div class="flex justify-end gap-2 pt-1">
        <button type="button" onclick="confirmAddFromModal()" class="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black cursor-pointer">포트폴리오 담기</button>
        <button type="button" onclick="cancelRemoveFromModal()" class="px-5 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-extrabold cursor-pointer">담기 취소</button>
      </div>
    </div>
  </div>

  <div id="trainer-sync-modal" onclick="if(event.target===this) closeTrainerSyncModal()" class="fixed inset-0 z-50 hidden bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 no-print">
    <div class="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
      <div class="flex items-start justify-between border-b border-slate-100 pb-3">
        <div>
          <span class="px-2.5 py-0.5 rounded-lg bg-emerald-100 text-emerald-900 text-[11px] font-extrabold">24H Closed-Loop Self-Training</span>
          <h3 class="text-lg font-black text-slate-900 mt-1">24시간 자가학습 · 로그 수집 연동 설정</h3>
        </div>
        <button type="button" onclick="closeTrainerSyncModal()" class="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-sm cursor-pointer">✕</button>
      </div>
      <div class="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-3.5 space-y-1 text-xs text-emerald-950">
        <p class="font-black">🛡️ 데이터 오염 방지 잠금장치 적용됨</p>
        <p class="text-[11px] leading-relaxed">
          • 가상학생(<code>T01~T10</code>)은 읽기 전용 시험지로만 쓰이며 학습 가중치에 섞이지 않습니다.<br/>
          • 구글 시트 <code>train_logs</code>에 실제 합불 결과(<code>source_type=REAL</code>, <code>actual_result=1 또는 0</code>)가 <strong>10건 이상</strong> 쌓여야 자동 보정이 시작됩니다.
        </p>
      </div>
      <div class="space-y-2.5 text-xs">
        <div>
          <label for="trainer-webhook-input" class="block font-extrabold text-slate-700 mb-1">Google Apps Script 웹 앱 URL (로그 수집 &amp; 보정 계수 동기화 · 선택)</label>
          <input id="trainer-webhook-input" type="text" placeholder="https://script.google.com/macros/s/.../exec" class="w-full rounded-2xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none px-3.5 py-2 text-xs font-bold" />
          <p class="text-[10px] text-slate-500 mt-1">URL이 비어 있거나 응답이 없으면 같은 저장소의 <code>calibration_params.json</code> · <code>ai_lessons.json</code>을 자동 조회합니다.</p>
        </div>
        <div id="trainer-status-box" class="rounded-xl bg-slate-900 text-slate-100 px-3 py-2.5 text-[11px] leading-relaxed whitespace-pre-line max-h-44 overflow-y-auto">
          현재 보정 계수 로드 대기 중...
        </div>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
        <button type="button" onclick="resetTrainerCalibration()" class="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-extrabold cursor-pointer">↺ 기본값 복원</button>
        <div class="flex items-center gap-2">
          <button type="button" onclick="closeTrainerSyncModal()" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold cursor-pointer">닫기</button>
          <button type="button" id="trainer-sync-now-btn" onclick="syncTrainerCalibration(true)" class="px-3.5 py-2 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-950 text-xs font-black cursor-pointer">🔄 지금 동기화</button>
          <button type="button" id="trainer-save-sync-btn" onclick="saveTrainerSettings()" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black cursor-pointer">저장 및 동기화</button>
        </div>
      </div>
    </div>
  </div>

  <div id="api-key-modal" onclick="if(event.target===this) closeApiKeyModal()" class="fixed inset-0 z-50 hidden bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 no-print">
    <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
      <div class="flex items-start justify-between border-b border-slate-100 pb-3">
        <div>
          <span class="px-2.5 py-0.5 rounded-lg bg-amber-100 text-amber-900 text-[11px] font-extrabold">Gemini / OpenAI API 연결</span>
          <h3 class="text-lg font-black text-slate-900 mt-1">AI 심층 비교 API 키 설정</h3>
        </div>
        <button type="button" onclick="closeApiKeyModal()" class="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 font-black text-sm cursor-pointer">✕</button>
      </div>
      <div class="space-y-3">
        <div class="flex justify-end">
          <button type="button" onclick="autoLoadApiKey(true)" class="px-3 py-1.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-950 text-xs font-extrabold cursor-pointer">🔄 저장된 API 키 자동 불러오기</button>
        </div>
        <select id="api-provider-select" class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold">
          <option value="gemini">Google Gemini (고속 Flash 모델 우선)</option>
          <option value="openai">OpenAI (gpt-4o-mini)</option>
        </select>
        <input id="api-key-input" type="password" placeholder="AIzaSy... 또는 sk-... API 키 입력" class="w-full rounded-2xl border-2 border-slate-200 px-3.5 py-2.5 text-sm font-bold" />
      </div>
      <div class="flex justify-between gap-2 pt-2">
        <button type="button" onclick="clearApiKey()" class="px-3.5 py-2.5 rounded-2xl bg-rose-50 text-rose-700 text-xs font-extrabold cursor-pointer">키 삭제</button>
        <div class="flex gap-2">
          <button type="button" onclick="closeApiKeyModal()" class="px-4 py-2.5 rounded-2xl bg-slate-100 text-slate-700 text-xs font-extrabold cursor-pointer">닫기</button>
          <button type="button" onclick="saveApiKeySettings()" class="px-5 py-2.5 rounded-2xl bg-blue-600 text-white text-xs font-extrabold cursor-pointer">저장하기</button>
        </div>
      </div>
    </div>
  </div>

  <div id="batch-verify-modal" onclick="if(event.target===this) closeBatchVerifyModal()" class="fixed inset-0 z-50 hidden bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 no-print">
    <div class="bg-white rounded-3xl max-w-4xl w-full max-h-[88vh] overflow-y-auto p-5 sm:p-6 shadow-2xl border border-slate-200 space-y-4">
      <div class="flex items-start justify-between border-b border-slate-100 pb-3 gap-3">
        <div>
          <span class="px-2.5 py-0.5 rounded-lg bg-emerald-100 text-emerald-900 text-[11px] font-extrabold">읽기 전용 앵커 검증세트 (오염 없음)</span>
          <h3 class="text-lg sm:text-xl font-black text-slate-900 mt-1">가상학생 10명(T01~T10) 정시 일괄 검증 리포트</h3>
        </div>
        <button type="button" onclick="closeBatchVerifyModal()" class="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-sm cursor-pointer shrink-0">✕</button>
      </div>
      <div class="overflow-x-auto rounded-2xl border border-slate-200">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="bg-slate-100 text-slate-700 font-extrabold border-b border-slate-200">
              <th class="py-2.5 px-3">학생 유형</th>
              <th class="py-2.5 px-3">성적 (국/수/영/탐)</th>
              <th class="py-2.5 px-3">추천 TOP 3 대학 (정밀 환산)</th>
              <th class="py-2.5 px-3 text-center">적용</th>
            </tr>
          </thead>
          <tbody id="batch-verify-tbody" class="divide-y divide-slate-100"></tbody>
        </table>
      </div>
    </div>
  </div>

  <div id="score-converter-modal" onclick="if(event.target===this) closeScoreConverterModal()" class="fixed inset-0 z-50 hidden bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 no-print">
    <div class="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
      <div class="flex items-start justify-between border-b border-slate-100 pb-3">
        <div>
          <span class="px-2.5 py-0.5 rounded-lg bg-sky-100 text-sky-900 text-[11px] font-extrabold">수능 점수 상호 환산</span>
          <h3 class="text-lg font-black text-slate-900 mt-1">표준점수 · 백분위 · 등급 환산 계산기</h3>
        </div>
        <button type="button" onclick="closeScoreConverterModal()" class="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 font-black text-sm cursor-pointer">✕</button>
      </div>
      <div class="space-y-3 text-xs">
        <div class="grid grid-cols-2 gap-2.5">
          <div>
            <label for="conv-area-select" class="block font-extrabold text-slate-700 mb-1">영역 선택</label>
            <select id="conv-area-select" onchange="recalcConverter()" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-bold">
              <option value="kor">국어</option>
              <option value="math">수학</option>
              <option value="tam">탐구(1과목 기준)</option>
            </select>
          </div>
          <div>
            <label for="conv-source-type" class="block font-extrabold text-slate-700 mb-1">입력 기준</label>
            <select id="conv-source-type" onchange="recalcConverter()" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-bold">
              <option value="std">표준점수 (80~150)</option>
              <option value="pct">백분위 (1~100)</option>
              <option value="grade">등급 (1~9등급)</option>
            </select>
          </div>
        </div>
        <div>
          <label for="conv-input-val" class="block font-extrabold text-slate-700 mb-1">점수 입력</label>
          <input id="conv-input-val" type="number" step="1" value="130" oninput="recalcConverter()" onfocus="prepareScoreInput(this)" onclick="prepareScoreInput(this)" class="w-full rounded-xl border-2 border-slate-200 focus:border-sky-500 focus:outline-none px-3.5 py-2 text-sm font-black tabular-nums" />
        </div>
        <div id="conv-result-box" class="rounded-2xl bg-slate-900 text-slate-100 p-4 space-y-1.5">
          <p class="text-amber-300 font-black">환산 결과</p>
          <p id="conv-result-detail" class="text-xs leading-relaxed">표준점수 130점 → 추정 백분위 92.0% · 추정 2등급</p>
        </div>
      </div>
      <div class="flex justify-end gap-2 pt-1">
        <button type="button" onclick="closeScoreConverterModal()" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-extrabold cursor-pointer">닫기</button>
        <button type="button" onclick="applyConvertedToMain()" class="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-black cursor-pointer">선택 영역에 반영</button>
      </div>
    </div>
  </div>

  <script>
    var API_STORAGE_KEY = 'suneungae_hakjong_ai_cfg_v1';
    var CUSTOM_DB_KEY = 'suneungae_jeongsi_custom_db_v3';
    var TRAINER_CFG_KEY = 'suneungae_jeongsi_trainer_cfg_v1';
    var TRAINER_CACHE_KEY = 'suneungae_jeongsi_trainer_cache_v1';
    var STORAGE_KEYS_TO_SCAN = ['suneungae_hakjong_ai_cfg_v1', 'suneungae_ai_cfg_v1', 'gemini_api_key', 'GEMINI_API_KEY', 'openai_api_key'];
    var GEMINI_MODEL_CANDIDATES = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash'];
    var ENG_GRADE_TO_PCT = { 1: 96, 2: 89, 3: 77, 4: 60, 5: 40, 6: 23, 7: 11, 8: 4, 9: 1 };

    var DEFAULT_TRAINER_PARAMS = { prob_slope: 11.5, prob_bias: 62.0, min_real_samples: 10, version: 1, updated_at: '기본값', source: '기본값', real_samples: 0 };
    var DEFAULT_AI_LESSONS = [
      '영어 3등급 이하 수험생은 대학별 영어 감점표(eng_penalty_1to5)와 영어 반영비율(w_eng)을 반드시 대조해 감점이 큰 대학은 한 단계 보수적으로 판정할 것.',
      '국·수·영·탐 중 1개 영역 백분위가 15점 이상 낮을 경우 우수 3개 영역 반영 대학(top3_best)을 우선 조합해 환산점수 하락을 방어할 것.',
      '자연계열 지원 시 미적분·기하 및 과탐 가산점(sci_bonus, math_sci) 적용 대학과 미적용 대학의 실질 환산 격차를 구분해 전략을 제시할 것.'
    ];

    var aiConfig = { provider: 'gemini', apiKey: '' };
    var trainerConfig = { webhookUrl: '' };
    var trainerParams = Object.assign({}, DEFAULT_TRAINER_PARAMS);
    var distilledAiLessons = DEFAULT_AI_LESSONS.slice();

    var UNIV_87_PROFILES = [
      ["서울대학교", "서울", "나군", 97.6, 33, 40, 0, 27, [0, -0.5, -2.0, -4.0, -6.0], "math_sci", 3.0, 22],
      ["연세대학교", "서울", "가군", 96.6, 33, 33, 17, 17, [0, -5.0, -12.5, -25.0, -40.0], "sci_bonus", 3.0, 75],
      ["고려대학교", "서울", "가군", 96.4, 36, 36, 0, 28, [0, -3.0, -6.0, -9.0, -12.0], "math_sci", 3.0, 70],
      ["서강대학교", "서울", "나군", 94.8, 36, 44, 0, 20, [0, -0.5, -1.5, -3.0, -5.0], "none", 0.0, 105],
      ["성균관대학교", "서울", "나군", 95.0, 30, 35, 10, 25, [0, -2.0, -5.0, -10.0, -15.0], "sci_bonus", 4.0, 110],
      ["한양대학교", "서울", "가군", 94.4, 30, 35, 10, 25, [0, -2.0, -6.0, -12.0, -20.0], "none", 0.0, 85],
      ["중앙대학교", "서울", "가군", 92.8, 35, 35, 0, 30, [0, -2.0, -5.0, -9.0, -14.0], "none", 0.0, 95],
      ["경희대학교", "서울", "가군", 92.0, 25, 40, 15, 20, [0, 0.0, -2.0, -4.0, -8.0], "sci_bonus", 4.0, 95],
      ["한국외국어대학교", "서울", "나군", 90.4, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -14.0], "none", 0.0, 95],
      ["서울시립대학교", "서울", "가군", 91.2, 25, 35, 15, 25, [0, -4.0, -15.0, -30.0, -55.0], "sci_bonus", 3.0, 75],
      ["이화여자대학교", "서울", "나군", 92.4, 25, 30, 20, 25, [0, -2.0, -5.0, -9.0, -14.0], "none", 0.0, 80],
      ["건국대학교", "서울", "가군", 90.2, 30, 35, 10, 25, [0, -3.0, -6.0, -10.0, -15.0], "sci_bonus", 3.0, 95],
      ["동국대학교", "서울", "나군", 89.2, 30, 30, 15, 25, [0, -1.0, -3.0, -10.0, -20.0], "sci_bonus", 3.0, 90],
      ["홍익대학교", "서울", "다군", 88.8, 25, 35, 15, 25, [0, -2.0, -5.0, -9.0, -14.0], "none", 0.0, 145],
      ["숙명여자대학교", "서울", "나군", 87.8, 30, 30, 15, 25, [0, -2.0, -6.0, -12.0, -20.0], "sci_bonus", 3.0, 85],
      ["국민대학교", "서울", "가군", 86.2, 25, 35, 15, 25, [0, -2.0, -5.0, -10.0, -15.0], "top3_best", 0.0, 95],
      ["숭실대학교", "서울", "다군", 85.4, 25, 35, 15, 25, [0, -4.0, -10.0, -20.0, -35.0], "math_sci", 3.5, 130],
      ["세종대학교", "서울", "나군", 85.2, 25, 35, 15, 25, [0, -4.0, -9.0, -14.0, -25.0], "sci_bonus", 3.0, 95],
      ["광운대학교", "서울", "가군", 82.6, 25, 35, 20, 20, [0, -2.0, -5.0, -10.0, -18.0], "math_sci", 3.5, 90],
      ["성신여자대학교", "서울", "가군", 82.2, 30, 25, 20, 25, [0, -2.0, -5.0, -9.0, -14.0], "none", 0.0, 85],
      ["덕성여자대학교", "서울", "가군", 80.2, 30, 25, 20, 25, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 90],
      ["동덕여자대학교", "서울", "나군", 80.0, 30, 25, 20, 25, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 90],
      ["서울여자대학교", "서울", "가군", 80.1, 30, 25, 20, 25, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 90],
      ["상명대학교", "서울", "나군", 81.4, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "none", 0.0, 95],
      ["명지대학교", "서울", "가군", 81.0, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "none", 0.0, 95],
      ["한성대학교", "서울", "가군", 78.6, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 100],
      ["서경대학교", "서울", "나군", 77.8, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 100],
      ["삼육대학교", "서울", "다군", 78.4, 25, 30, 20, 25, [0, -2.0, -5.0, -10.0, -16.0], "none", 0.0, 125],
      ["서울과학기술대학교", "서울", "가군", 85.8, 25, 35, 20, 20, [0, -2.0, -5.0, -9.0, -14.0], "math_sci", 3.5, 85],
      ["서울교육대학교", "서울", "나군", 91.5, 25, 25, 25, 25, [0, -3.0, -7.0, -12.0, -18.0], "none", 0.0, 50],
      ["아주대학교", "수도권", "가군", 85.6, 25, 35, 15, 25, [0, -2.0, -4.0, -12.0, -25.0], "math_sci", 4.0, 95],
      ["인하대학교", "수도권", "나군", 85.2, 25, 35, 15, 25, [0, -2.0, -5.0, -10.0, -16.0], "math_sci", 4.0, 95],
      ["가천대학교", "수도권", "다군", 83.2, 25, 35, 20, 20, [0, -3.0, -6.0, -12.0, -18.0], "top3_best", 0.0, 165],
      ["단국대학교(죽전)", "수도권", "다군", 82.8, 25, 35, 15, 25, [0, -2.0, -5.0, -10.0, -16.0], "none", 0.0, 135],
      ["인천대학교", "수도권", "가군", 80.6, 25, 30, 20, 25, [0, -2.0, -5.0, -9.0, -14.0], "none", 0.0, 90],
      ["경기대학교", "수도권", "다군", 77.6, 25, 30, 20, 25, [0, -2.0, -6.0, -12.0, -22.0], "none", 0.0, 130],
      ["한국항공대학교", "수도권", "가군", 83.4, 25, 35, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "math_sci", 3.5, 95],
      ["한국공학대학교", "수도권", "나군", 78.2, 25, 35, 20, 20, [0, -2.0, -5.0, -10.0, -16.0], "math_sci", 3.5, 105],
      ["가톨릭대학교", "수도권", "가군", 82.4, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -14.0], "none", 0.0, 95],
      ["수원대학교", "수도권", "나군", 73.5, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 115],
      ["강남대학교", "수도권", "가군", 72.8, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 115],
      ["용인대학교", "수도권", "나군", 72.5, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 110],
      ["안양대학교", "수도권", "나군", 71.2, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 120],
      ["한신대학교", "수도권", "다군", 71.8, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 130],
      ["협성대학교", "수도권", "다군", 68.5, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 135],
      ["차의과학대학교", "수도권", "나군", 78.8, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -14.0], "sci_bonus", 3.0, 95],
      ["을지대학교", "수도권", "나군", 79.4, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -14.0], "sci_bonus", 3.0, 95],
      ["대진대학교", "수도권", "가군", 70.6, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 120],
      ["한양대학교(ERICA)", "수도권", "가군", 85.4, 25, 35, 15, 25, [0, -2.0, -5.0, -10.0, -16.0], "math_sci", 3.5, 95],
      ["중앙대학교(안성)", "수도권", "나군", 83.6, 30, 35, 10, 25, [0, -2.0, -5.0, -9.0, -14.0], "none", 0.0, 100],
      ["경희대학교(국제)", "수도권", "나군", 88.2, 25, 40, 15, 20, [0, 0.0, -2.0, -4.0, -8.0], "sci_bonus", 4.0, 95],
      ["경북대학교", "지방거점", "가군", 83.8, 25, 35, 15, 25, [0, -3.0, -7.0, -12.0, -18.0], "sci_bonus", 4.0, 90],
      ["부산대학교", "지방거점", "가군", 84.2, 25, 35, 15, 25, [0, -2.5, -6.0, -11.0, -16.0], "sci_bonus", 4.0, 90],
      ["전남대학교", "지방거점", "가군", 80.8, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -14.0], "sci_bonus", 3.5, 95],
      ["충남대학교", "지방거점", "가군", 82.2, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -14.0], "sci_bonus", 3.5, 95],
      ["충북대학교", "지방거점", "가군", 79.8, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -14.0], "sci_bonus", 3.0, 100],
      ["전북대학교", "지방거점", "가군", 79.4, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -14.0], "sci_bonus", 3.0, 100],
      ["강원대학교", "지방거점", "가군", 77.6, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -14.0], "sci_bonus", 3.0, 105],
      ["제주대학교", "지방거점", "나군", 76.2, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -14.0], "none", 0.0, 110],
      ["경상국립대학교", "지방거점", "가군", 77.2, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -14.0], "sci_bonus", 3.0, 105],
      ["부경대학교", "지방거점", "가군", 79.0, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -14.0], "none", 0.0, 105],
      ["한국해양대학교", "지방거점", "나군", 77.4, 25, 35, 20, 20, [0, -2.0, -5.0, -9.0, -14.0], "math_sci", 3.0, 105],
      ["영남대학교", "지방거점", "나군", 75.8, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "none", 0.0, 110],
      ["계명대학교", "지방거점", "가군", 74.6, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "none", 0.0, 110],
      ["대구대학교", "지방거점", "가군", 70.4, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 120],
      ["대구가톨릭대학교", "지방거점", "나군", 70.8, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 120],
      ["동아대학교", "지방거점", "가군", 74.2, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "none", 0.0, 115],
      ["동의대학교", "지방거점", "가군", 71.0, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 120],
      ["경성대학교", "지방거점", "다군", 70.6, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 130],
      ["울산대학교", "지방거점", "나군", 74.8, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "none", 0.0, 115],
      ["인제대학교", "지방거점", "가군", 71.8, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "none", 0.0, 120],
      ["창원대학교", "지방거점", "가군", 74.5, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -14.0], "none", 0.0, 110],
      ["경남대학교", "지방거점", "가군", 69.8, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 125],
      ["조선대학교", "지방거점", "가군", 73.2, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "none", 0.0, 115],
      ["원광대학교", "지방거점", "나군", 72.0, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "none", 0.0, 120],
      ["전주대학교", "지방거점", "다군", 69.8, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 135],
      ["순천향대학교", "지방거점", "다군", 75.4, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "none", 0.0, 135],
      ["백석대학교", "지방거점", "가군", 71.2, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 120],
      ["호서대학교", "지방거점", "가군", 71.6, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 120],
      ["단국대학교(천안)", "지방거점", "다군", 76.8, 25, 35, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "sci_bonus", 3.0, 135],
      ["상명대학교(천안)", "지방거점", "나군", 74.4, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 120],
      ["한국기술교육대학교", "지방거점", "가군", 80.2, 25, 35, 20, 20, [0, -2.0, -5.0, -9.0, -14.0], "math_sci", 3.5, 95],
      ["공주대학교", "지방거점", "나군", 76.4, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -14.0], "none", 0.0, 105],
      ["한밭대학교", "지방거점", "가군", 75.8, 25, 35, 20, 20, [0, -2.0, -5.0, -9.0, -14.0], "math_sci", 3.0, 105],
      ["배재대학교", "지방거점", "다군", 68.8, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 140],
      ["우송대학교", "지방거점", "다군", 70.2, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "top3_best", 0.0, 135],
      ["한림대학교", "지방거점", "나군", 75.6, 30, 30, 20, 20, [0, -2.0, -5.0, -9.0, -15.0], "none", 0.0, 115]
    ];

    var DEPT_24_CATALOG = [
      ["경영학과", "인문", 1.1, 0], ["회계학과", "인문", 0.4, 1], ["경제학과", "인문", 1.0, 0], ["국제통상학과", "인문", 0.3, 2],
      ["국어국문학과", "인문", -0.8, 0], ["영어영문학과", "인문", -0.4, 1], ["사학과", "인문", -1.1, 2], ["철학과", "인문", -1.4, 1],
      ["심리학과", "인문", 0.8, 0], ["사회학과", "인문", -0.2, 1], ["정치외교학과", "인문", 0.5, 0], ["아동가족학과", "인문", -0.9, 1],
      ["유아교육과", "인문", -0.3, 2], ["컴퓨터공학과", "자연", 1.9, 0], ["데이터사이언스학과", "자연", 1.6, 1], ["소프트웨어학부", "자연", 1.8, 2],
      ["전자공학과", "자연", 1.4, 0], ["생명과학과", "자연", 0.6, 0], ["화학과", "자연", 0.3, 1], ["수학과", "자연", 0.2, 2],
      ["물리학과", "자연", 0.0, 1], ["식품영양학과", "자연", -0.2, 2], ["간호학과", "자연", 2.2, 0], ["실내디자인학과", "통합", -0.6, 2]
    ];

    var COLLEGE_15_LIST = [
      ["동양미래대학교", "서울", 67.5], ["명지전문대학", "서울", 66.8], ["인하공업전문대학", "수도권", 69.5],
      ["한양여자대학교", "서울", 68.2], ["숭의여자대학교", "서울", 65.5], ["배화여자대학교", "서울", 65.8],
      ["서울예술대학교", "수도권", 70.5], ["경기과학기술대학교", "수도권", 66.2], ["부천대학교", "수도권", 65.0],
      ["대림대학교", "수도권", 65.5], ["연성대학교", "수도권", 65.2], ["신구대학교", "수도권", 64.8],
      ["유한대학교", "수도권", 64.5], ["동서울대학교", "수도권", 65.0], ["경복대학교", "수도권", 64.2]
    ];

    var COLLEGE_4_DEPTS = [
      ["컴퓨터소프트웨어과", "자연", 1.4], ["간호학과(전문대)", "자연", 3.0],
      ["경영학과(전문대)", "인문", 0.0], ["의상디자인과", "통합", -0.5]
    ];

    var DEFAULT_UNIVS = [];
    var UNIVS = [];
    var isUsingCustomDb = false;
    var currentDbLabel = '기본 정밀 DB (102개교 · 2,148개 학과)';

    var VIRTUAL_STUDENTS = {
      T01: { label: 'T01 · 최상위 자연 균형형', korSubj: '언매', pctKor: 97, mathSubj: '미적', pctMath: 98, eng: 1, tamType: '과탐', pctTam: 97 },
      T02: { label: 'T02 · 최상위 영어 부진형', korSubj: '언매', pctKor: 97, mathSubj: '미적', pctMath: 98, eng: 3, tamType: '과탐', pctTam: 96 },
      T03: { label: 'T03 · 최상위 인문 균형형', korSubj: '언매', pctKor: 97, mathSubj: '확통', pctMath: 97, eng: 1, tamType: '사탐', pctTam: 96 },
      T04: { label: 'T04 · 상위 자연 수학강점', korSubj: '화작', pctKor: 88, mathSubj: '미적', pctMath: 98, eng: 2, tamType: '과탐', pctTam: 94 },
      T05: { label: 'T05 · 상위 인문 국어강점', korSubj: '언매', pctKor: 97, mathSubj: '확통', pctMath: 86, eng: 1, tamType: '사탐', pctTam: 93 },
      T06: { label: 'T06 · 중상위 자연 과탐형', korSubj: '화작', pctKor: 89, mathSubj: '기하', pctMath: 92, eng: 2, tamType: '과탐', pctTam: 93 },
      T07: { label: 'T07 · 중위 인문 균형형', korSubj: '화작', pctKor: 84, mathSubj: '확통', pctMath: 85, eng: 2, tamType: '사탐', pctTam: 86 },
      T08: { label: 'T08 · 과목 편차 극심형', korSubj: '언매', pctKor: 92, mathSubj: '확통', pctMath: 58, eng: 2, tamType: '사탐', pctTam: 90 },
      T09: { label: 'T09 · 중위 자연 지방거점권', korSubj: '화작', pctKor: 82, mathSubj: '미적', pctMath: 86, eng: 3, tamType: '과탐', pctTam: 85 },
      T10: { label: 'T10 · 4~5등급 실무형', korSubj: '화작', pctKor: 68, mathSubj: '확통', pctMath: 65, eng: 4, tamType: '사탐', pctTam: 70 }
    };

    var scoreMode = 'pct';
    var portfolioIds = [];
    var priorityTier = '';
    var activeModalUnivId = null;
    var activeDeptsModalUnivName = '';
    var lastRenderedMyCards = [];
    var lastRenderedAiCards = [];
    var lastStage2Final3 = { '가군': null, '나군': null, '다군': null };

    function strHash(s) {
      var h = 2166136261;
      for (var i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return Math.abs(h);
    }

    function normalizeBaseUnivName(name) {
      return String(name || '').replace(/\(.*?\)/g, '').replace(/\s+/g, '').trim();
    }

    function expandSearchAliases(text) {
      var t = String(text || '').toLowerCase().replace(/\s+/g, '');
      var aliases = [
        ['덕성여대', '덕성여자대학교'], ['숙대', '숙명여자대학교'], ['동덕여대', '동덕여자대학교'],
        ['서울여대', '서울여자대학교'], ['성신여대', '성신여자대학교'], ['이대', '이화여자대학교'],
        ['외대', '한국외국어대학교'], ['시립대', '서울시립대학교'], ['과기대', '서울과학기술대학교'],
        ['항공대', '한국항공대학교'], ['한기대', '한국기술교육대학교'], ['서울교대', '서울교육대학교'],
        ['서울대', '서울대학교'], ['연대', '연세대학교'], ['고대', '고려대학교'],
        ['서강대', '서강대학교'], ['성대', '성균관대학교'], ['한양대', '한양대학교'],
        ['중대', '중앙대학교'], ['중앙대', '중앙대학교'], ['경희대', '경희대학교'],
        ['건대', '건국대학교'], ['건국대', '건국대학교'], ['동대', '동국대학교'],
        ['동국대', '동국대학교'], ['홍대', '홍익대학교'], ['홍익대', '홍익대학교'],
        ['국민대', '국민대학교'], ['숭실대', '숭실대학교'], ['세종대', '세종대학교'],
        ['광운대', '광운대학교'], ['상명대', '상명대학교'], ['명지대', '명지대학교'],
        ['한성대', '한성대학교'], ['서경대', '서경대학교'], ['삼육대', '삼육대학교'],
        ['아주대', '아주대학교'], ['인하대', '인하대학교'], ['가천대', '가천대학교'],
        ['단국대', '단국대학교'], ['인천대', '인천대학교'], ['경기대', '경기대학교'],
        ['가톨릭대', '가톨릭대학교'], ['경북대', '경북대학교'], ['부산대', '부산대학교'],
        ['전남대', '전남대학교'], ['충남대', '충남대학교'], ['충북대', '충북대학교'],
        ['전북대', '전북대학교'], ['강원대', '강원대학교'], ['제주대', '제주대학교'],
        ['부경대', '부경대학교'], ['영남대', '영남대학교'], ['계명대', '계명대학교'],
        ['동아대', '동아대학교'], ['울산대', '울산대학교'], ['조선대', '조선대학교'],
        ['순천향대', '순천향대학교'], ['한림대', '한림대학교']
      ];
      for (var i = 0; i < aliases.length; i++) {
        if (t.indexOf(aliases[i][0]) !== -1 && t.indexOf(aliases[i][1]) === -1) {
          t = t.replace(aliases[i][0], aliases[i][1]);
        }
      }
      return t;
    }

    function buildExpandedDatabase() {
      var list = [];
      var groups = ['가군', '나군', '다군'];
      var seq = 1;

      UNIV_87_PROFILES.forEach(function(p) {
        var uName = p[0], reg = p[1], baseGrp = p[2], baseCut = p[3];
        var wK = p[4], wM = p[5], wE = p[6], wT = p[7];
        var engPen = p[8], bType = p[9], bVal = p[10], addPass = p[11];
        var baseGIdx = groups.indexOf(baseGrp);

        DEPT_24_CATALOG.forEach(function(d) {
          var dName = d[0], trk = d[1], cOff = d[2], gShift = d[3];
          var h = strHash(uName + '_' + dName);
          var jitter = ((h % 7) - 3) * 0.15;
          var cutPct = Math.round(Math.max(55.0, Math.min(99.2, baseCut + cOff + jitter)) * 10) / 10;
          var grp = groups[(baseGIdx + gShift) % 3];
          var isNat = trk === '자연';
          var wk = isNat ? Math.max(20, wK - 5) : wK;
          var wm = isNat ? Math.min(45, wM + 5) : wM;
          var quota = 14 + (h % 46);
          var addPct = Math.max(25, Math.min(210, addPass + ((h % 25) - 10)));
          var baseRate = (grp === '다군' ? 7.8 : 4.6) + ((h % 32) / 10);
          var rates5 = [0, 1, 2, 3, 4].map(function(yr) {
            return Math.round(Math.max(2.1, baseRate + (((h >> yr) % 13) - 6) * 0.15) * 10) / 10;
          });
          var quotas5 = [Math.max(5, quota - 2), Math.max(5, quota - 1), quota, quota + 1, quota];
          var effBType = isNat ? bType : (bType === 'top3_best' ? 'top3_best' : 'none');
          var effBVal = (effBType === 'none' || effBType === 'top3_best') ? 0.0 : bVal;

          list.push({
            id: 'u4-' + seq++,
            name: uName,
            group: grp,
            region: reg,
            termType: '4년제',
            deptName: dName,
            track: trk,
            depts: dName,
            wKor: wk,
            wMath: wm,
            wEng: wE,
            wTam: wT,
            engPenalty: engPen,
            bonusType: effBType,
            bonusVal: effBVal,
            cut: pctToGrade(cutPct),
            cutPct: cutPct,
            quota: quota,
            addPassPct: addPct,
            rates5yr: rates5,
            quotas5yr: quotas5,
            pros: uName + ' ' + dName + '(' + grp + '·' + reg + ') — 국' + wk + '/수' + wm + '/영' + wE + '/탐' + wT + ' 반영, 전년 충원율 ' + addPct + '%',
            cons: '70% 컷 백분위 ' + cutPct.toFixed(1) + '% 수준이며 영어 감점(' + engPen.join(',') + ') 및 군별 경쟁 구도 확인 필수',
            strategy: grp + ' 모집단위로, 강점 영역 비중과 영어 감점 유불리를 점검해 상향·적정·안정 포트폴리오에 배치하세요.'
          });
        });
      });

      COLLEGE_15_LIST.forEach(function(c) {
        var cName = c[0], reg = c[1], baseCut = c[2];
        COLLEGE_4_DEPTS.forEach(function(d) {
          var dName = d[0], trk = d[1], cOff = d[2];
          var h = strHash(cName + '_' + dName);
          var cutPct = Math.round((baseCut + cOff + ((h % 5) - 2) * 0.2) * 10) / 10;
          var quota = 22 + (h % 35);
          var addPct = 95 + (h % 95);
          var baseRate = 5.5 + ((h % 30) / 10);
          list.push({
            id: 'c2-' + seq++,
            name: cName,
            group: '다군',
            region: reg,
            termType: '2년제',
            deptName: dName,
            track: trk,
            depts: dName,
            wKor: 30,
            wMath: 30,
            wEng: 20,
            wTam: 20,
            engPenalty: [0.0, -1.5, -3.5, -6.0, -9.0],
            bonusType: 'top3_best',
            bonusVal: 0.0,
            cut: pctToGrade(cutPct),
            cutPct: cutPct,
            quota: quota,
            addPassPct: addPct,
            rates5yr: [baseRate - 0.3, baseRate - 0.1, baseRate, baseRate + 0.2, baseRate + 0.1],
            quotas5yr: [quota, quota, quota, quota, quota],
            pros: cName + ' ' + dName + '(다군·전문대) — 우수 3영역 반영, 전년 충원율 ' + addPct + '%',
            cons: '전문대학 다군 전형으로 전형일정·면접 유무 및 70% 컷(' + cutPct.toFixed(1) + '%) 확인 필수',
            strategy: '4년제 상향 지원 시 실무 중심 안전 카드로 다군에 병행 배치하기 유리합니다.'
          });
        });
      });

      return list;
    }

    function prepareScoreInput(inp) {
      if (!inp) return;
      if (inp.value === '0') inp.value = '';
      try { inp.select(); } catch (e) {}
    }

    function pctToGrade(pct) {
      if (pct <= 0) return 0;
      if (pct >= 96) return Math.round((1.0 + (100 - pct) * 0.25) * 100) / 100;
      if (pct >= 89) return Math.round((2.0 + (96 - pct) * 0.14) * 100) / 100;
      if (pct >= 77) return Math.round((3.0 + (89 - pct) * 0.083) * 100) / 100;
      if (pct >= 60) return Math.round((4.0 + (77 - pct) * 0.059) * 100) / 100;
      return Math.round(Math.min(9.0, 5.0 + (60 - pct) * 0.05) * 100) / 100;
    }

    var TAM_SUBJ_OPTIONS = {
      '사탐': ['생윤', '윤사', '한국지리', '세계사', '세계지리', '동아시아사', '정치와법', '경제', '사회문화'],
      '과탐': ['물리1', '물리2', '화학1', '화학2', '지학1', '지학2', '생명1', '생명2']
    };

    function populateTamSubjectSelects(typeVal, s1Val, s2Val) {
      var list = TAM_SUBJ_OPTIONS[typeVal] || TAM_SUBJ_OPTIONS['과탐'];
      var sel1 = document.getElementById('tam-subj-1');
      var sel2 = document.getElementById('tam-subj-2');
      if (!sel1 || !sel2) return;
      var noneOpt = '<option value="">미선택 (1과목만)</option>';
      sel1.innerHTML = noneOpt + list.map(function(sub) { return '<option value="' + sub + '">' + sub + '</option>'; }).join('');
      sel2.innerHTML = noneOpt + list.map(function(sub) { return '<option value="' + sub + '">' + sub + '</option>'; }).join('');
      sel1.value = (s1Val !== undefined && s1Val !== null) ? ((list.indexOf(s1Val) !== -1) ? s1Val : '') : list[0];
      sel2.value = (s2Val !== undefined && s2Val !== null) ? ((list.indexOf(s2Val) !== -1) ? s2Val : '') : (list[1] || list[0]);
      syncTamSlotDisabledState();
    }

    function syncTamSlotDisabledState() {
      var sel1 = document.getElementById('tam-subj-1');
      var sel2 = document.getElementById('tam-subj-2');
      var i1 = document.getElementById('tam-val-1');
      var i2 = document.getElementById('tam-val-2');
      if (sel1 && i1) {
        var off1 = !sel1.value;
        i1.disabled = off1;
        if (off1) i1.value = 0;
        i1.classList.toggle('opacity-40', off1);
      }
      if (sel2 && i2) {
        var off2 = !sel2.value;
        i2.disabled = off2;
        if (off2) i2.value = 0;
        i2.classList.toggle('opacity-40', off2);
      }
    }

    function onTamSlotChange() {
      syncTamSlotDisabledState();
      onTamSplitInput();
    }

    function onTamTypeChange() {
      var tType = document.getElementById('tam-type').value;
      populateTamSubjectSelects(tType);
      onTamSplitInput();
    }

    function stdToPct(stdScore, area) {
      var s = parseFloat(stdScore) || 0;
      if (s <= 0) return 0;
      var center = (area === 'tam') ? 132 : 130;
      var pct = 50 + (s - center) * 1.9;
      return Math.max(1, Math.min(100, Math.round(pct * 10) / 10));
    }

    function pctToStd(pct, area) {
      var p = parseFloat(pct) || 0;
      if (p <= 0) return 0;
      var center = (area === 'tam') ? 132 : 130;
      return Math.round(center + (p - 50) / 1.9);
    }

    function onTamSplitInput() {
      var sel1 = document.getElementById('tam-subj-1');
      var sel2 = document.getElementById('tam-subj-2');
      var i1 = document.getElementById('tam-val-1');
      var i2 = document.getElementById('tam-val-2');
      var avgInp = document.getElementById('tam-val');
      var lblEl = document.getElementById('tam-avg-label');
      if (!i1 || !i2 || !avgInp) { onScoreChange(); return; }

      var subj1Active = !!(sel1 && sel1.value);
      var subj2Active = !!(sel2 && sel2.value);
      var has1 = subj1Active && i1.value !== '' && (parseFloat(i1.value) || 0) > 0;
      var has2 = subj2Active && i2.value !== '' && (parseFloat(i2.value) || 0) > 0;

      var vals = [];
      if (has1) vals.push(parseFloat(i1.value) || 0);
      if (has2) vals.push(parseFloat(i2.value) || 0);

      if (lblEl) {
        lblEl.textContent = vals.length === 1 ? '1과목 반영' : '2과목 평균';
      }
      if (vals.length === 1) {
        avgInp.value = vals[0];
      } else if (vals.length > 1) {
        var mean = vals.reduce(function(a, b) { return a + b; }, 0) / vals.length;
        avgInp.value = scoreMode === 'grade' ? Math.round(mean * 100) / 100 : (Math.round(mean * 10) / 10);
      } else if ((subj1Active && i1.value === '') || (subj2Active && i2.value === '')) {
        avgInp.value = '';
      } else {
        avgInp.value = 0;
      }
      onScoreChange();
    }

    function setScoreMode(mode) {
      if (scoreMode === mode) return;
      var prev = scoreMode;
      scoreMode = mode;
      [
        { id: 'kor-val', area: 'kor' },
        { id: 'math-val', area: 'math' },
        { id: 'tam-val', area: 'tam' },
        { id: 'tam-val-1', area: 'tam' },
        { id: 'tam-val-2', area: 'tam' }
      ].forEach(function(item) {
        var inp = document.getElementById(item.id);
        if (!inp) return;
        var v = parseFloat(inp.value) || 0;
        if (v > 0) {
          var basePct = v;
          if (prev === 'grade') basePct = ENG_GRADE_TO_PCT[Math.round(Math.max(1, Math.min(9, v)))] || 60;
          else if (prev === 'std') basePct = stdToPct(v, item.area);

          if (mode === 'grade') inp.value = Math.max(1, Math.min(9, Math.round(pctToGrade(basePct))));
          else if (mode === 'std') inp.value = pctToStd(basePct, item.area);
          else inp.value = Math.round(basePct * 10) / 10;
        }
        inp.max = mode === 'pct' ? '100' : (mode === 'std' ? '155' : '9');
      });
      var kNote = document.getElementById('kor-sub-note');
      var mNote = document.getElementById('math-sub-note');
      var areaNoteTxt = mode === 'pct'
        ? '백분위 입력 (0~100)'
        : (mode === 'std' ? '표준점수 입력' : '등급 입력 (1~9등급)');
      if (kNote) kNote.textContent = areaNoteTxt;
      if (mNote) mNote.textContent = areaNoteTxt;

      var note = document.getElementById('tam-sub-note');
      if (note) {
        note.textContent = mode === 'pct'
          ? '과목별 백분위(0~100) 입력 시 평균 자동 반영'
          : (mode === 'std' ? '과목별 표준점수 입력 시 평균 자동 반영' : '과목별 등급(1~9) 입력 시 평균 자동 반영');
      }
      var mPct = document.getElementById('mode-pct-btn');
      var mStd = document.getElementById('mode-std-btn');
      var mGrd = document.getElementById('mode-grade-btn');
      var activeCls = 'px-2.5 py-1 rounded-lg text-xs font-extrabold bg-amber-500 text-slate-950 shadow-xs transition cursor-pointer';
      var idleCls = 'px-2.5 py-1 rounded-lg text-xs font-extrabold text-slate-700 hover:text-slate-950 transition cursor-pointer';
      if (mPct) mPct.className = mode === 'pct' ? activeCls : idleCls;
      if (mStd) mStd.className = mode === 'std' ? activeCls : idleCls;
      if (mGrd) mGrd.className = mode === 'grade' ? activeCls : idleCls;
      var badge = document.getElementById('badge-score-mode');
      if (badge) badge.textContent = mode === 'pct' ? '백분위 기준' : (mode === 'std' ? '표준점수 기준' : '등급 기준');
      onScoreChange();
    }

    function stepScore(key, delta) {
      var inp = document.getElementById(key + '-val');
      var cur = parseFloat(inp.value) || 0;
      var maxV = key === 'eng' ? 9 : (scoreMode === 'pct' ? 100 : (scoreMode === 'std' ? 155 : 9));
      var next = Math.max(0, Math.min(maxV, cur + delta));
      inp.value = next;
      if (key === 'tam') {
        var s1 = document.getElementById('tam-subj-1');
        var s2 = document.getElementById('tam-subj-2');
        var i1 = document.getElementById('tam-val-1');
        var i2 = document.getElementById('tam-val-2');
        if (i1 && (!s1 || s1.value)) i1.value = next;
        if (i2 && (!s2 || s2.value)) i2.value = next;
      }
      onScoreChange();
    }

    function stepBonus(delta) {
      var inp = document.getElementById('bonus-val');
      if (!inp) return;
      var cur = parseFloat(inp.value) || 0;
      var next = Math.max(-10, Math.min(20, Math.round((cur + delta) * 10) / 10));
      inp.value = next;
      onScoreChange();
    }

    function resetScores() {
      ['kor-val', 'math-val', 'eng-val', 'tam-val', 'tam-val-1', 'tam-val-2', 'bonus-val'].forEach(function(id) {
        var el = document.getElementById(id);
        if (el) el.value = 0;
      });
      var vs = document.getElementById('virtual-student-select');
      if (vs) vs.value = '';
      onScoreChange();
    }

    function applyVirtualStudent(code) {
      var st = VIRTUAL_STUDENTS[code];
      if (!st) return;
      if (scoreMode !== 'pct') setScoreMode('pct');
      document.getElementById('kor-subj').value = st.korSubj;
      document.getElementById('kor-val').value = st.pctKor;
      document.getElementById('math-subj').value = st.mathSubj;
      document.getElementById('math-val').value = st.pctMath;
      document.getElementById('eng-val').value = st.eng;
      document.getElementById('tam-type').value = st.tamType;
      populateTamSubjectSelects(st.tamType);
      var i1 = document.getElementById('tam-val-1');
      var i2 = document.getElementById('tam-val-2');
      if (i1) i1.value = st.pctTam;
      if (i2) i2.value = st.pctTam;
      document.getElementById('tam-val').value = st.pctTam;
      onScoreChange();
    }

    function computeAverageGrade() {
      var kRaw = parseFloat(document.getElementById('kor-val').value) || 0;
      var mRaw = parseFloat(document.getElementById('math-val').value) || 0;
      var eRaw = parseFloat(document.getElementById('eng-val').value) || 0;
      var s1El = document.getElementById('tam-subj-1');
      var s2El = document.getElementById('tam-subj-2');
      var t1El = document.getElementById('tam-val-1');
      var t2El = document.getElementById('tam-val-2');
      var tAvgEl = document.getElementById('tam-val');

      function toPct(val, area) {
        if (val <= 0) return 0;
        if (scoreMode === 'pct') return Math.max(1, Math.min(100, val));
        if (scoreMode === 'std') return stdToPct(val, area);
        return ENG_GRADE_TO_PCT[Math.round(Math.max(1, Math.min(9, val)))] || 60;
      }

      var tam1Raw = (s1El && s1El.value && t1El && t1El.value !== '' && (parseFloat(t1El.value) || 0) > 0) ? (parseFloat(t1El.value) || 0) : 0;
      var tam2Raw = (s2El && s2El.value && t2El && t2El.value !== '' && (parseFloat(t2El.value) || 0) > 0) ? (parseFloat(t2El.value) || 0) : 0;

      var tamVals = [];
      if (tam1Raw > 0) tamVals.push(tam1Raw);
      if (tam2Raw > 0) tamVals.push(tam2Raw);
      var tRaw = tamVals.length > 0
        ? (tamVals.reduce(function(a, b) { return a + b; }, 0) / tamVals.length)
        : (tAvgEl ? (parseFloat(tAvgEl.value) || 0) : 0);

      var hasKorInp = document.getElementById('kor-val').value !== '' && kRaw > 0;
      var hasMathInp = document.getElementById('math-val').value !== '' && mRaw > 0;
      var hasEngInp = document.getElementById('eng-val').value !== '' && eRaw > 0;
      var hasTamInp = tamVals.length > 0 || (tAvgEl && tAvgEl.value !== '' && parseFloat(tAvgEl.value) > 0);

      var effKor = hasKorInp ? toPct(kRaw, 'kor') : 0;
      var effMath = hasMathInp ? toPct(mRaw, 'math') : 0;
      var effTam1 = tam1Raw > 0 ? toPct(tam1Raw, 'tam') : (hasTamInp && tRaw > 0 ? toPct(tRaw, 'tam') : 0);
      var effTam2 = tam2Raw > 0 ? toPct(tam2Raw, 'tam') : 0;
      var effTam = (hasTamInp && tRaw > 0) ? toPct(tRaw, 'tam') : 0;

      var active = [effKor, effMath, effTam].filter(function(x) { return x > 0; });
      var hasInput = active.length > 0 || hasEngInp;
      var avgPct = active.length > 0 ? (active.reduce(function(a, b) { return a + b; }, 0) / active.length) : 0;

      var avgGrade = 0;
      if (scoreMode === 'grade') {
        var activeGrades = [];
        if (hasKorInp) activeGrades.push(Math.round(Math.max(1, Math.min(9, kRaw))));
        if (hasMathInp) activeGrades.push(Math.round(Math.max(1, Math.min(9, mRaw))));
        if (hasEngInp) activeGrades.push(Math.round(Math.max(1, Math.min(9, eRaw))));
        if (hasTamInp && tRaw > 0) activeGrades.push(Math.round(Math.max(1, Math.min(9, tRaw))));
        if (activeGrades.length > 0) {
          avgGrade = Math.round((activeGrades.reduce(function(a, b) { return a + b; }, 0) / activeGrades.length) * 100) / 100;
        }
      } else {
        avgGrade = avgPct > 0 ? pctToGrade(avgPct) : (eRaw > 0 ? eRaw : 0);
      }

      var tamTypeVal = document.getElementById('tam-type').value;
      var s1 = s1El ? s1El.value : '';
      var s2 = s2El ? s2El.value : '';
      var bEl = document.getElementById('bonus-val');
      var manualBonus = bEl ? (parseFloat(bEl.value) || 0) : 0;

      return {
        hasInput: hasInput || manualBonus !== 0,
        avgPct: avgPct,
        avg: avgGrade,
        effPctKor: effKor,
        effPctMath: effMath,
        effPctTam: effTam,
        effPctTam1: effTam1,
        effPctTam2: effTam2,
        tamSubjectCount: (tam1Raw > 0 && tam2Raw > 0) ? 2 : ((tam1Raw > 0 || tam2Raw > 0 || effTam > 0) ? 1 : 0),
        engGrade: eRaw > 0 ? Math.round(Math.max(1, Math.min(9, eRaw))) : 0,
        tamType: tamTypeVal,
        tamSubj1: s1,
        tamSubj2: s2,
        manualBonus: manualBonus,
        raw: {
          korSubj: document.getElementById('kor-subj').value,
          mathSubj: document.getElementById('math-subj').value,
          tamSubj1: s1,
          tamSubj2: s2,
          manualBonus: manualBonus
        }
      };
    }

    function openScoreConverterModal() {
      recalcConverter();
      document.getElementById('score-converter-modal').classList.remove('hidden');
    }
    function closeScoreConverterModal() {
      document.getElementById('score-converter-modal').classList.add('hidden');
    }
    function recalcConverter() {
      var area = document.getElementById('conv-area-select').value;
      var srcType = document.getElementById('conv-source-type').value;
      var raw = parseFloat(document.getElementById('conv-input-val').value) || 0;
      var pct = 0, std = 0, grade = 0;

      if (raw > 0) {
        if (srcType === 'pct') {
          pct = Math.max(1, Math.min(100, raw));
          std = pctToStd(pct, area);
          grade = Math.max(1, Math.min(9, Math.round(pctToGrade(pct))));
        } else if (srcType === 'std') {
          std = raw;
          pct = stdToPct(std, area);
          grade = Math.max(1, Math.min(9, Math.round(pctToGrade(pct))));
        } else {
          grade = Math.max(1, Math.min(9, Math.round(raw)));
          pct = ENG_GRADE_TO_PCT[grade] || 60;
          std = pctToStd(pct, area);
        }
      }
      var areaLabel = area === 'kor' ? '국어' : (area === 'math' ? '수학' : '탐구');
      document.getElementById('conv-result-detail').textContent =
        areaLabel + ' 기준 → 추정 표준점수 ' + std + '점 · 추정 백분위 ' + pct.toFixed(1) + '% · 추정 ' + grade + '등급';
    }
    function applyConvertedToMain() {
      var area = document.getElementById('conv-area-select').value;
      var srcType = document.getElementById('conv-source-type').value;
      var raw = parseFloat(document.getElementById('conv-input-val').value) || 0;
      var pct = raw > 0 ? (srcType === 'pct' ? Math.max(1, Math.min(100, raw)) : (srcType === 'std' ? stdToPct(raw, area) : (ENG_GRADE_TO_PCT[Math.max(1, Math.min(9, Math.round(raw)))] || 60))) : 0;
      var targetVal = scoreMode === 'pct' ? Math.round(pct) : (scoreMode === 'std' ? pctToStd(pct, area) : Math.max(1, Math.min(9, Math.round(pctToGrade(pct)))));
      var targetInp = document.getElementById(area + '-val');
      if (targetInp) {
        targetInp.value = targetVal;
        onScoreChange();
      }
      closeScoreConverterModal();
    }

    function getEngPenaltyForUniv(u, engGrade) {
      var arr = Array.isArray(u.engPenalty) && u.engPenalty.length >= 2 ? u.engPenalty : [0, -2, -5, -9, -14];
      var g = Math.round(Math.max(1, Math.min(9, engGrade || 1)));
      if (g <= arr.length) return Number(arr[g - 1]) || 0;
      var step = (Number(arr[arr.length - 1]) || -14) - (Number(arr[arr.length - 2]) || -9);
      return (Number(arr[arr.length - 1]) || -14) + step * (g - arr.length);
    }

    function calcUnivPrecision(u, scoreInfo) {
      if (!scoreInfo || !scoreInfo.hasInput) {
        return {
          convertedScore: 0, diff: 0, engDeduct: 0, bonusPts: 0, prob: 50,
          tier: '적정', passLabel: '대기', combinedLabel: '대기', isPass: false, tag: '', usedTop3: false
        };
      }
      var s = scoreInfo.raw;
      var fallbackPct = scoreInfo.avgPct > 0 ? scoreInfo.avgPct : 75;
      var pKor = scoreInfo.effPctKor > 0 ? scoreInfo.effPctKor : fallbackPct;
      var pMath = scoreInfo.effPctMath > 0 ? scoreInfo.effPctMath : fallbackPct;
      var pTam = scoreInfo.effPctTam > 0 ? scoreInfo.effPctTam : fallbackPct;

      var eKor = Math.min(100, pKor + (s.korSubj === '언매' ? 0.4 : 0));
      var eMath = Math.min(100, pMath + (s.mathSubj === '미적' ? 0.8 : (s.mathSubj === '기하' ? 0.5 : 0)));
      var eTam = pTam;

      var engInt = Math.round(Math.max(1, Math.min(9, scoreInfo.engGrade || 2)));
      var eEngPct = ENG_GRADE_TO_PCT[engInt] || 60;
      var rawEngPen = getEngPenaltyForUniv(u, engInt);

      var wk = Number(u.wKor) || 25;
      var wm = Number(u.wMath) || 30;
      var we = Number(u.wEng) || 0;
      var wt = Number(u.wTam) || 25;
      var btype = u.bonusType || 'none';
      var bval = Number(u.bonusVal) || 0;

      var baseScore = 0;
      var engDeduct = 0;
      var usedTop3 = false;

      if (btype === 'top3_best') {
        usedTop3 = true;
        var sorted = [eKor, eMath, eEngPct, eTam].sort(function(a, b) { return b - a; });
        baseScore = sorted[0] * 0.35 + sorted[1] * 0.35 + sorted[2] * 0.30;
        engDeduct = 0;
      } else {
        var kmtW = wk + wm + wt;
        if (kmtW <= 0) kmtW = 100;
        baseScore = (eKor * wk + eMath * wm + eTam * wt) / kmtW;
        var engScale = 0.22 + (we / 100.0) * 0.60;
        engDeduct = rawEngPen * engScale;
        baseScore += engDeduct;
      }

      var bonusPts = 0;
      var tag = '';
      var hasSubjII = (s.tamSubj1 && s.tamSubj1.indexOf('2') !== -1) || (s.tamSubj2 && s.tamSubj2.indexOf('2') !== -1);
      var subBonusRate = hasSubjII ? 1.15 : 1.0;

      if (btype === 'sci_bonus' && scoreInfo.tamType === '과탐' && bval > 0) {
        bonusPts = (eTam * ((bval * subBonusRate) / 100.0)) * (wt / 100.0);
        tag = (s.tamSubj1 || '과탐') + (s.tamSubj2 ? '·' + s.tamSubj2 : '') + ' +' + (bval * subBonusRate).toFixed(1) + '% 가산';
      } else if (btype === 'math_sci' && bval > 0) {
        var gotMath = (s.mathSubj === '미적' || s.mathSubj === '기하');
        var gotSci = (scoreInfo.tamType === '과탐');
        if (gotMath) bonusPts += (eMath * (bval / 100.0)) * (wm / 100.0) * 0.5;
        if (gotSci) bonusPts += (eTam * ((bval * subBonusRate) / 100.0)) * (wt / 100.0) * 0.5;
        if (gotMath && gotSci) tag = s.mathSubj + '·' + (s.tamSubj1 || '과탐') + ' 가산 유리';
        else if (gotMath) tag = s.mathSubj + ' 가산 유리';
        else if (gotSci) tag = (s.tamSubj1 || '과탐') + ' 가산 유리';
        else tag = '가산 미적용';
      } else if (btype === 'top3_best') {
        var minSub = Math.min(eKor, eMath, eTam);
        var maxSub = Math.max(eKor, eMath, eTam);
        tag = (maxSub - minSub >= 15) ? '우수3영역 대폭 유리' : '우수3영역 반영';
      } else if (scoreInfo.tamType === '사탐' && (s.tamSubj1 || s.tamSubj2)) {
        tag = '사탐(' + [s.tamSubj1, s.tamSubj2].filter(Boolean).join('/') + ') 반영';
      }

      if (!tag && engInt >= 3) {
        if (engDeduct <= -2.5) tag = '영어 감점 주의(' + engDeduct.toFixed(1) + ')';
        else if (engDeduct >= -0.8) tag = '영어 감점 매우 적음';
      }
      if (!tag && wm >= 38 && eMath >= eKor + 5) tag = '수학 비중(' + wm + '%) 유리';
      if (!tag && wk >= 30 && eKor >= eMath + 5) tag = '국어 비중(' + wk + '%) 유리';

      var extraManualBonus = Number(scoreInfo.manualBonus) || 0;
      if (extraManualBonus !== 0) {
        bonusPts = Math.round((bonusPts + extraManualBonus) * 100) / 100;
        var mTag = '가산 ' + (extraManualBonus > 0 ? '+' : '') + extraManualBonus.toFixed(1) + '%';
        tag = tag ? (tag + ' · ' + mTag) : mTag;
      }
      var finalScore = Math.round((baseScore + bonusPts) * 100) / 100;
      var cutPct = Number(u.cutPct) || 80;
      var diff = Math.round((finalScore - cutPct) * 100) / 100;
      var addPassPct = Number(u.addPassPct) || 85;
      var addBonus = (addPassPct - 80) * 0.05;

      var slope = Number(trainerParams.prob_slope) || 11.5;
      var bias = Number(trainerParams.prob_bias) || 62.0;
      var prob = Math.round(Math.max(8, Math.min(98, bias + diff * slope + addBonus)));
      var tier = prob >= 75 ? '안정' : (prob >= 52 ? '적정' : '소신');
      var isPass = prob >= 52;
      var passLabel = isPass ? '합격예측' : '불합격예측';
      var combinedLabel = tier + '·' + passLabel;

      return {
        convertedScore: finalScore,
        diff: diff,
        engDeduct: Math.round(engDeduct * 100) / 100,
        bonusPts: Math.round(bonusPts * 100) / 100,
        prob: prob,
        tier: tier,
        passLabel: passLabel,
        combinedLabel: combinedLabel,
        isPass: isPass,
        tag: tag,
        usedTop3: usedTop3
      };
    }

    function onScoreChange() { renderAll(); }

    function onFilterInputChange() {
      renderAll();
    }

    function confirmScoreInput() {
      var info = renderAll();
      var box = document.getElementById('avg-score-blue-box');
      if (box) {
        box.classList.add('ring-4', 'ring-amber-300');
        setTimeout(function() { box.classList.remove('ring-4', 'ring-amber-300'); }, 900);
        try { box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
      }
      return info;
    }

    function confirmAvgBoxAndShowResults() {
      renderAll();
      var target = document.getElementById('univ-sections-container');
      if (target) {
        try { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
      }
    }

    function selectPriorityTier(t) {
      priorityTier = (priorityTier === t) ? '' : t;
      document.getElementById('btn-reset-priority').classList.toggle('hidden', !priorityTier);
      renderAll();
    }

    function onTierDropdownChange() {
      priorityTier = '';
      document.getElementById('btn-reset-priority').classList.add('hidden');
      renderAll();
    }

    function compareScoredItems(a, b, scoreInfo, tierF) {
      if (!scoreInfo.hasInput) return b.u.cutPct - a.u.cutPct;
      var activePrio = priorityTier || (tierF === '소신' ? '소신' : '');
      if (activePrio) {
        var am = a.p.tier === activePrio ? 1 : 0;
        var bm = b.p.tier === activePrio ? 1 : 0;
        if (am !== bm) return bm - am;
        var aGap = Math.abs(a.p.diff);
        var bGap = Math.abs(b.p.diff);
        if (Math.abs(aGap - bGap) > 0.25) return aGap - bGap;
        return b.p.prob - a.p.prob;
      }
      function fitBucket(item) {
        if (item.p.diff >= -3.0 && item.p.diff <= 5.0) return 0;
        if (item.p.diff > 5.0) return 1;
        if (item.p.diff >= -8.0) return 2;
        return 3;
      }
      var ab = fitBucket(a);
      var bb = fitBucket(b);
      if (ab !== bb) return ab - bb;

      var aDist = Math.abs(a.p.diff);
      var bDist = Math.abs(b.p.diff);
      if (ab !== 1) {
        if (Math.abs(aDist - bDist) > 0.2) return aDist - bDist;
        return b.p.prob - a.p.prob;
      }
      if (Math.abs(a.p.diff - b.p.diff) > 0.5) return a.p.diff - b.p.diff;
      return b.p.prob - a.p.prob;
    }

    function renderAll() {
      var scoreInfo = computeAverageGrade();
      var avgStr = '평균 백분위: ' + scoreInfo.avgPct.toFixed(1) + '% · 환산 ' + scoreInfo.avg.toFixed(2) + '등급';
      document.getElementById('avg-summary-pill').textContent = avgStr;

      var subjBonusPct = 0;
      if (scoreInfo.raw.mathSubj === '미적') subjBonusPct += 1.0;
      else if (scoreInfo.raw.mathSubj === '기하') subjBonusPct += 0.5;
      if (scoreInfo.raw.korSubj === '언매') subjBonusPct += 0.5;
      var hasII = (scoreInfo.tamSubj1 && scoreInfo.tamSubj1.indexOf('2') !== -1) || (scoreInfo.tamSubj2 && scoreInfo.tamSubj2.indexOf('2') !== -1);
      if (scoreInfo.tamType === '과탐') subjBonusPct += hasII ? 2.5 : 1.5;
      var totalBonusPct = Math.round((subjBonusPct + (scoreInfo.manualBonus || 0)) * 10) / 10;
      var bonusSigned = (totalBonusPct >= 0 ? '+' : '') + totalBonusPct.toFixed(1) + '%';

      var liveBonusEl = document.getElementById('subject-bonus-live-badge');
      if (liveBonusEl) {
        liveBonusEl.textContent = '선택과목 가산: +' + subjBonusPct.toFixed(1) + '% · 총 가산: ' + bonusSigned;
      }
      var cardBonusEl = document.getElementById('card-bonus-pill');
      if (cardBonusEl) {
        cardBonusEl.textContent = '가산 ' + bonusSigned;
      }

      if (scoreMode === 'grade') {
        document.getElementById('card-main-pct').textContent = scoreInfo.avg.toFixed(2);
        var unitEl = document.getElementById('card-main-unit');
        if (unitEl) unitEl.textContent = '등급 (평균 ' + scoreInfo.avgPct.toFixed(1) + '%)';
      } else if (scoreMode === 'std') {
        var avgStdDisp = scoreInfo.avgPct > 0 ? pctToStd(scoreInfo.avgPct, 'kor') : 0;
        document.getElementById('card-main-pct').textContent = String(avgStdDisp);
        var unitEl2 = document.getElementById('card-main-unit');
        if (unitEl2) unitEl2.textContent = '점 (평균 ' + scoreInfo.avgPct.toFixed(1) + '% · ' + scoreInfo.avg.toFixed(2) + '등급)';
      } else {
        document.getElementById('card-main-pct').textContent = scoreInfo.avgPct.toFixed(1);
        var unitEl3 = document.getElementById('card-main-unit');
        if (unitEl3) unitEl3.textContent = '% (' + scoreInfo.avg.toFixed(2) + '등급)';
      }

      var kRawDisp = parseFloat(document.getElementById('kor-val').value) || 0;
      var mRawDisp = parseFloat(document.getElementById('math-val').value) || 0;
      var eRawDisp = parseFloat(document.getElementById('eng-val').value) || 0;
      var suffixDisp = scoreMode === 'pct' ? '%' : (scoreMode === 'std' ? '점' : '등급');
      var korTxt = kRawDisp > 0 ? (scoreInfo.raw.korSubj + ' ' + kRawDisp + suffixDisp) : '-';
      var mathTxt = mRawDisp > 0 ? (scoreInfo.raw.mathSubj + ' ' + mRawDisp + suffixDisp) : '-';
      var engTxt = eRawDisp > 0 ? (eRawDisp + '등급') : '-';
      var s1Name = scoreInfo.tamSubj1 || '';
      var s2Name = scoreInfo.tamSubj2 || '';
      var t1ElDisp = document.getElementById('tam-val-1');
      var t2ElDisp = document.getElementById('tam-val-2');
      var t1ValDisp = (s1Name && t1ElDisp && t1ElDisp.value !== '') ? (parseFloat(t1ElDisp.value) || 0) : 0;
      var t2ValDisp = (s2Name && t2ElDisp && t2ElDisp.value !== '') ? (parseFloat(t2ElDisp.value) || 0) : 0;
      var eachSubParts = [];
      if (s1Name && t1ValDisp > 0) eachSubParts.push(s1Name + '-' + t1ValDisp + suffixDisp);
      if (s2Name && t2ValDisp > 0) eachSubParts.push(s2Name + '-' + t2ValDisp + suffixDisp);
      var tamTxt = (scoreInfo.tamType || '탐구') + (eachSubParts.length > 0 ? '(' + eachSubParts.join(', ') + ')' : '');

      var breakdownEl = document.getElementById('card-subject-breakdown');
      if (breakdownEl) {
        breakdownEl.textContent = '국어 ' + korTxt + ' · 수학 ' + mathTxt + ' · 영어 ' + engTxt + ' · 탐구 ' + tamTxt;
      }
      document.getElementById('card-sub-grade').textContent = '환산 ' + scoreInfo.avg.toFixed(2) + '등급';
      document.getElementById('portfolio-sub-info').textContent = (scoreMode === 'pct' ? '백분위 기준' : (scoreMode === 'std' ? '표준점수 기준' : '등급 기준')) + ' · 평균 ' + scoreInfo.avgPct.toFixed(1) + '% · ' + scoreInfo.avg.toFixed(2) + '등급';

      var rawQ = (document.getElementById('search-input').value || '').trim().toLowerCase();
      var q = expandSearchAliases(rawQ);
      var grpF = document.getElementById('group-filter').value;
      var regF = document.getElementById('region-filter').value;
      var tierF = document.getElementById('tier-filter').value;

      var reachCnt = 0, fitCnt = 0, safeCnt = 0, gaCnt = 0, naCnt = 0, daCnt = 0;
      var scored = UNIVS.map(function(u) {
        var p = calcUnivPrecision(u, scoreInfo);
        if (p.tier === '소신') reachCnt++;
        else if (p.tier === '적정') fitCnt++;
        else safeCnt++;
        if (u.group === '가군') gaCnt++;
        else if (u.group === '나군') naCnt++;
        else daCnt++;
        return { u: u, p: p };
      });

      document.getElementById('cnt-reach').textContent = reachCnt.toLocaleString() + '개 학과';
      document.getElementById('cnt-fit').textContent = fitCnt.toLocaleString() + '개 학과';
      document.getElementById('cnt-safe').textContent = safeCnt.toLocaleString() + '개 학과';
      document.getElementById('cnt-ga').textContent = gaCnt.toLocaleString();
      document.getElementById('cnt-na').textContent = naCnt.toLocaleString();
      document.getElementById('cnt-da').textContent = daCnt.toLocaleString();

      var filtered = scored.filter(function(it) {
        var u = it.u, p = it.p;
        if (grpF !== '전체' && u.group !== grpF) return false;
        if (regF === '4년제' && u.termType !== '4년제') return false;
        if (regF === '2년제' && u.termType !== '2년제') return false;
        if (regF !== '전체' && regF !== '4년제' && regF !== '2년제' && u.region !== regF) return false;
        if (scoreInfo.hasInput && !q) {
          if (tierF === '안정' && p.tier !== '안정') return false;
          if (tierF === '적정' && p.tier !== '적정') return false;
        }
        if (q) {
          var hay = (u.name + ' ' + u.deptName + ' ' + u.region + ' ' + u.group + ' ' + u.track).toLowerCase().replace(/\s+/g, '');
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      var univMap = {};
      var univOrder = [];
      filtered.forEach(function(it) {
        var uName = it.u.name;
        if (!univMap[uName]) {
          univMap[uName] = {
            univName: uName,
            region: it.u.region,
            termType: it.u.termType,
            items: [],
            groupsSet: {}
          };
          univOrder.push(univMap[uName]);
        }
        univMap[uName].items.push(it);
        univMap[uName].groupsSet[it.u.group] = true;
      });

      var groupedUnivs = univOrder.map(function(grpObj) {
        grpObj.items.sort(function(a, b) {
          return compareScoredItems(a, b, scoreInfo, tierF);
        });
        var rep = grpObj.items[0];
        var minCut = grpObj.items.reduce(function(m, x) { return Math.min(m, x.u.cutPct); }, 999);
        var maxCut = grpObj.items.reduce(function(m, x) { return Math.max(m, x.u.cutPct); }, 0);
        var savedCnt = grpObj.items.filter(function(x) { return portfolioIds.indexOf(x.u.id) !== -1; }).length;
        var grpList = ['가군', '나군', '다군'].filter(function(g) { return grpObj.groupsSet[g]; });
        return {
          univName: grpObj.univName,
          region: grpObj.region,
          termType: grpObj.termType,
          rep: rep,
          deptCount: grpObj.items.length,
          minCut: minCut,
          maxCut: maxCut,
          savedCnt: savedCnt,
          groupsText: grpList.join('·')
        };
      });

      groupedUnivs.sort(function(a, b) {
        return compareScoredItems(a.rep, b.rep, scoreInfo, tierF);
      });

      var lowScoreGapCount = scoreInfo.hasInput
        ? groupedUnivs.filter(function(g) { return g.rep.p.diff < -12.0; }).length
        : 0;
      var warningSuffix = lowScoreGapCount > 0
        ? (' ⚠️ 주의: 70% 컷 대비 환산점수가 12점 이상 낮은 대학(' + lowScoreGapCount + '개교)도 함께 표시 중입니다.')
        : '';
      document.getElementById('list-summary-text').textContent =
        '총 ' + groupedUnivs.length + '개 대학 (' + filtered.length.toLocaleString() + '개 학과) · 대학 카드를 클릭하면 여러 학과가 한눈에 열립니다.' + warningSuffix;

      var container = document.getElementById('univ-sections-container');
      container.innerHTML = '';

      ['서울', '수도권', '지방거점'].forEach(function(regName) {
        var list = groupedUnivs.filter(function(g) { return g.region === regName; });
        if (list.length === 0) return;

        var sec = document.createElement('section');
        sec.className = 'space-y-3';
        sec.innerHTML =
          '<div class="flex items-center justify-between">' +
            '<h2 class="text-base font-black text-slate-900">📍 ' + regName + ' 대학 (' + list.length + '개교)</h2>' +
            '<span class="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-extrabold">대학당 대표 1카드 · 클릭 시 학과 목록 오픈</span>' +
          '</div>';
        var grid = document.createElement('div');
        grid.className = 'grid grid-cols-1 md:grid-cols-3 gap-3.5';
        list.forEach(function(gObj) { grid.appendChild(createGroupedUnivCardEl(gObj, scoreInfo)); });
        sec.appendChild(grid);
        container.appendChild(sec);
      });

      renderPortfolio(scoreInfo);
      runPassSimulation(false, scoreInfo);
      renderMySideInCompare(scoreInfo);
      renderStage2PrecisionSection(scoreInfo, false);

      var deptsModal = document.getElementById('univ-depts-modal');
      if (deptsModal && !deptsModal.classList.contains('hidden') && activeDeptsModalUnivName) {
        renderUnivDeptsModalBody();
      }

      var repSec = document.getElementById('deep-portfolio-report-section');
      if (repSec && !repSec.classList.contains('hidden')) {
        populateDeepPortfolioReport(scoreInfo);
      }
      return scoreInfo;
    }

    function createGroupedUnivCardEl(gObj, scoreInfo) {
      var u = gObj.rep.u;
      var p = gObj.rep.p;
      var tierCls = !scoreInfo.hasInput ? 'bg-indigo-50 text-indigo-800'
        : (p.tier === '안정' ? 'bg-emerald-100 text-emerald-900' : (p.tier === '적정' ? 'bg-blue-100 text-blue-900' : 'bg-rose-100 text-rose-800'));

      var card = document.createElement('div');
      card.onclick = function() { openUnivDeptsModal(gObj.univName); };
      card.className = 'rounded-2xl bg-white border ' + (gObj.savedCnt > 0 ? 'border-amber-400 ring-2 ring-amber-200/70' : 'border-slate-200 hover:border-blue-500') + ' p-4 shadow-xs transition cursor-pointer flex flex-col justify-between space-y-2.5';
      card.innerHTML =
        '<div class="space-y-1.5">' +
          '<div class="flex items-center justify-between gap-1">' +
            '<div class="flex items-center gap-1">' +
              '<span class="px-1.5 py-0.5 rounded-md text-[10px] font-black ' + (gObj.termType === '2년제' ? 'bg-violet-100 text-violet-800' : 'bg-slate-100 text-slate-700') + '">' + gObj.termType + '</span>' +
              '<span class="px-1.5 py-0.5 rounded-md text-[10px] font-extrabold bg-indigo-50 text-indigo-700">' + gObj.groupsText + '</span>' +
            '</div>' +
            '<div class="flex items-center gap-1">' +
              '<span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold ' + tierCls + '">' + (scoreInfo.hasInput ? (p.combinedLabel + ' ' + p.prob + '%') : ('컷 ' + gObj.minCut.toFixed(1) + '~' + gObj.maxCut.toFixed(1) + '%')) + '</span>' +
              (gObj.savedCnt > 0 ? '<span class="px-1.5 py-0.5 rounded-md text-[10px] font-black bg-amber-400 text-slate-950">★' + gObj.savedCnt + '</span>' : '') +
            '</div>' +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-between gap-1">' +
            '<h3 class="text-base font-black text-slate-900">' + gObj.univName + '</h3>' +
            '<span class="px-2 py-0.5 rounded-full bg-blue-50 text-blue-800 text-[10px] font-black">' + gObj.deptCount + '개 학과</span>' +
          '</div>' +
          (scoreInfo.hasInput && p.tag ? '<div><span class="px-1.5 py-0.5 rounded-md text-[10px] font-black bg-emerald-100 text-emerald-900">✨ ' + p.tag + '</span></div>' : '') +
          '<p class="text-[11px] font-bold text-slate-700 line-clamp-1">대표: ' + u.deptName + ' · <span class="text-slate-500">국' + u.wKor + '/수' + u.wMath + '/영' + u.wEng + '/탐' + u.wTam + '</span></p>' +
          '<div class="flex items-center justify-between text-[10px] font-extrabold bg-slate-50 rounded-lg px-2 py-1 border border-slate-100">' +
            '<span class="text-slate-500">컷 ' + gObj.minCut.toFixed(1) + '~' + gObj.maxCut.toFixed(1) + '%</span>' +
            '<span class="' + (p.diff >= 0 ? 'text-emerald-700' : 'text-rose-700') + '">' + (scoreInfo.hasInput ? ('대표환산 ' + p.convertedScore.toFixed(1) + '% (' + (p.diff >= 0 ? '+' : '') + p.diff.toFixed(1) + ')') : ('평균충원 ' + u.addPassPct + '%')) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="flex items-center justify-between pt-0.5 text-[11px] font-black text-blue-600">' +
          '<span>클릭하여 ' + gObj.deptCount + '개 학과 전체 보기</span>' +
          '<span>→</span>' +
        '</div>';
      return card;
    }

    function openUnivDeptsModal(univName) {
      activeDeptsModalUnivName = univName;
      var modal = document.getElementById('univ-depts-modal');
      var searchInp = document.getElementById('depts-modal-search');
      var grpSel = document.getElementById('depts-modal-group');
      var trkSel = document.getElementById('depts-modal-track');

      var mainSearch = (document.getElementById('search-input').value || '').trim();
      var baseCheck = expandSearchAliases(mainSearch.toLowerCase());
      var univBase = normalizeBaseUnivName(univName).toLowerCase();
      if (searchInp) {
        if (mainSearch && univBase.indexOf(baseCheck) === -1 && baseCheck.indexOf(univBase) === -1) {
          searchInp.value = mainSearch;
        } else {
          searchInp.value = '';
        }
      }
      if (grpSel) grpSel.value = document.getElementById('group-filter').value || '전체';
      if (trkSel) trkSel.value = '전체';

      renderUnivDeptsModalBody();
      if (modal) modal.classList.remove('hidden');
    }

    function closeUnivDeptsModal() {
      activeDeptsModalUnivName = '';
      var modal = document.getElementById('univ-depts-modal');
      if (modal) modal.classList.add('hidden');
    }

    function renderUnivDeptsModalBody() {
      if (!activeDeptsModalUnivName) return;
      var scoreInfo = computeAverageGrade();
      var allDepts = UNIVS.filter(function(u) { return u.name === activeDeptsModalUnivName; });
      if (allDepts.length === 0) return;

      document.getElementById('depts-modal-term').textContent = allDepts[0].termType;
      document.getElementById('depts-modal-region').textContent = allDepts[0].region;
      document.getElementById('depts-modal-count').textContent = '총 ' + allDepts.length + '개 학과';
      document.getElementById('depts-modal-title').textContent = activeDeptsModalUnivName + ' 전체 모집단위(학과)';
      document.getElementById('depts-modal-portfolio-pill').textContent = '포트폴리오 ' + portfolioIds.length + ' / 6 담김';

      var subQ = (document.getElementById('depts-modal-search').value || '').trim().toLowerCase().replace(/\s+/g, '');
      var subGrp = document.getElementById('depts-modal-group').value;
      var subTrk = document.getElementById('depts-modal-track').value;

      var scoredDepts = allDepts.map(function(u) {
        return { u: u, p: calcUnivPrecision(u, scoreInfo) };
      }).filter(function(it) {
        if (subGrp !== '전체' && it.u.group !== subGrp) return false;
        if (subTrk !== '전체' && it.u.track !== subTrk) return false;
        if (subQ && it.u.deptName.toLowerCase().replace(/\s+/g, '').indexOf(subQ) === -1) return false;
        return true;
      });

      scoredDepts.sort(function(a, b) {
        return compareScoredItems(a, b, scoreInfo, '');
      });

      var listBox = document.getElementById('depts-modal-list');
      if (scoredDepts.length === 0) {
        listBox.innerHTML = '<div class="col-span-2 text-center py-8 text-xs font-bold text-slate-500">선택한 조건에 해당하는 학과가 없습니다. 상단 필터를 초기화해 보세요.</div>';
        return;
      }

      listBox.innerHTML = scoredDepts.map(function(it) {
        var u = it.u, p = it.p;
        var added = portfolioIds.indexOf(u.id) !== -1;
        var tierCls = !scoreInfo.hasInput ? 'bg-indigo-50 text-indigo-800'
          : (p.tier === '안정' ? 'bg-emerald-100 text-emerald-900' : (p.tier === '적정' ? 'bg-blue-100 text-blue-900' : 'bg-rose-100 text-rose-800'));

        return '<div onclick="openUnivModal(\'' + u.id + '\')" class="rounded-2xl bg-white border ' + (added ? 'border-amber-400 ring-2 ring-amber-200' : 'border-slate-200 hover:border-blue-400') + ' p-3.5 shadow-2xs transition cursor-pointer flex flex-col justify-between space-y-2">' +
          '<div class="flex items-start justify-between gap-2">' +
            '<div>' +
              '<div class="flex flex-wrap items-center gap-1">' +
                '<span class="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[10px] font-black">' + u.group + '</span>' +
                '<span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-bold">' + u.track + '</span>' +
                '<span class="px-2 py-0.5 rounded text-[10px] font-extrabold ' + tierCls + '">' + (scoreInfo.hasInput ? (p.combinedLabel + ' ' + p.prob + '%') : ('컷 ' + u.cutPct.toFixed(1) + '%')) + '</span>' +
              '</div>' +
              '<h4 class="text-sm font-black text-slate-900 mt-1">' + u.deptName + '</h4>' +
            '</div>' +
            '<button type="button" onclick="event.stopPropagation(); togglePortfolio(\'' + u.id + '\')" class="px-2.5 py-1 rounded-xl text-[11px] font-black shrink-0 cursor-pointer ' + (added ? 'bg-amber-400 text-slate-950' : 'bg-slate-100 hover:bg-blue-100 text-slate-800') + '">' + (added ? '★ 담김' : '☆ 담기') + '</button>' +
          '</div>' +
          '<div class="flex items-center justify-between text-[11px] bg-slate-50 rounded-xl px-2.5 py-1.5 border border-slate-100 font-bold">' +
            '<span class="text-slate-600">국' + u.wKor + '/수' + u.wMath + '/영' + u.wEng + '/탐' + u.wTam + ' · 컷 ' + u.cutPct.toFixed(1) + '%</span>' +
            '<span class="' + (p.diff >= 0 ? 'text-emerald-700 font-black' : 'text-rose-700 font-black') + '">' + (scoreInfo.hasInput ? ('환산 ' + p.convertedScore.toFixed(1) + '% (' + (p.diff >= 0 ? '+' : '') + p.diff.toFixed(1) + ')') : ('충원 ' + u.addPassPct + '%')) + '</span>' +
          '</div>' +
          '<div class="flex items-center justify-between text-[10px] text-blue-600 font-extrabold">' +
            '<span>경쟁률 ' + u.rates5yr[4].toFixed(1) + ':1 · 충원 ' + u.addPassPct + '%</span>' +
            '<span>상세 리포트 보기 →</span>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    function togglePortfolio(id) {
      var idx = portfolioIds.indexOf(id);
      if (idx !== -1) portfolioIds.splice(idx, 1);
      else {
        if (portfolioIds.length >= 6) {
          showToastMessage('포트폴리오는 최대 6개 대학까지 담을 수 있습니다.');
          return;
        }
        portfolioIds.push(id);
      }
      renderAll();
    }

    function clearPortfolio() { portfolioIds = []; renderAll(); }

    function showToastMessage(msg) {
      var existing = document.getElementById('jeongsi-toast');
      if (existing) existing.remove();
      var div = document.createElement('div');
      div.id = 'jeongsi-toast';
      div.className = 'fixed bottom-5 right-5 z-50 rounded-2xl bg-slate-900 text-white border border-slate-700 px-4 py-3 text-xs font-extrabold shadow-xl no-print';
      div.textContent = msg;
      document.body.appendChild(div);
      setTimeout(function() { if (div.parentNode) div.remove(); }, 3000);
    }

    function copyTextSafely(text, successMsg) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToastMessage(successMsg);
      } catch (e) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function() { showToastMessage(successMsg); });
        }
      }
      document.body.removeChild(ta);
    }

    function renderPortfolio(scoreInfo) {
      document.getElementById('portfolio-badge-cnt').textContent = portfolioIds.length + ' / 6';
      var box = document.getElementById('portfolio-list-box');
      if (portfolioIds.length === 0) {
        box.className = 'rounded-2xl bg-slate-900 border border-slate-800 p-5 min-h-[140px] flex flex-col items-center justify-center text-center space-y-1';
        box.innerHTML = '<p class="text-xs font-extrabold text-slate-300">아직 담은 대학이 없습니다.</p><p class="text-[11px] text-slate-500">대학 카드를 눌러 원하는 학과를 선택해 가·나·다군 조합을 만들어 보세요.</p>';
        return;
      }
      box.className = 'rounded-2xl bg-slate-900 border border-slate-800 p-3.5 space-y-2 text-left';
      box.innerHTML = portfolioIds.map(function(id, idx) {
        var u = UNIVS.find(function(x) { return x.id === id; });
        if (!u) return '';
        var p = calcUnivPrecision(u, scoreInfo);
        return '<div onclick="openUnivModal(\'' + id + '\')" class="flex items-center justify-between rounded-xl bg-slate-800/90 hover:bg-slate-800 px-3 py-2 text-xs cursor-pointer transition">' +
          '<div class="min-w-0 pr-2"><span class="text-amber-400 font-black mr-1.5">' + (idx + 1) + '.</span><span class="font-bold text-white">' + u.name + '</span> <span class="text-slate-300 text-[11px]">' + u.deptName + ' (' + u.group + ' · ' + (scoreInfo.hasInput ? (p.combinedLabel + ' ' + p.prob + '%') : (u.cutPct + '%')) + ')</span></div>' +
          '<button type="button" onclick="event.stopPropagation(); togglePortfolio(\'' + id + '\')" class="text-[11px] text-rose-400 hover:text-rose-300 font-bold cursor-pointer shrink-0">삭제</button>' +
        '</div>';
      }).join('');
    }

    function sendToStage2Precision() {
      syncAndHighlightStage2(true);
    }

    function scrollToUecCalculator() {
      if (typeof runUecCalc === 'function') runUecCalc();
      var sec = document.getElementById('uec-calculator-section');
      if (sec) {
        sec.classList.add('ring-4', 'ring-indigo-300');
        setTimeout(function() { sec.classList.remove('ring-4', 'ring-indigo-300'); }, 1200);
        try { sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
      }
    }

    function syncAndHighlightStage2(shouldScroll) {
      var scoreInfo = computeAverageGrade();
      renderStage2PrecisionSection(scoreInfo, true);
      var sec = document.getElementById('stage2-precision-section');
      if (sec) {
        sec.classList.add('ring-4', 'ring-amber-300');
        setTimeout(function() { sec.classList.remove('ring-4', 'ring-amber-300'); }, 1200);
        if (shouldScroll) {
          try { sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
          showToastMessage('1차 성적과 포트폴리오가 아래 2차 정밀 환산기에 즉시 반영되었습니다.');
        }
      }
    }

    function evaluateStage2Deep(u, scoreInfo) {
      var p1 = calcUnivPrecision(u, scoreInfo);
      var s = scoreInfo.raw;
      var fallbackPct = scoreInfo.avgPct > 0 ? scoreInfo.avgPct : 75;
      var pKor = scoreInfo.effPctKor > 0 ? scoreInfo.effPctKor : fallbackPct;
      var pMath = scoreInfo.effPctMath > 0 ? scoreInfo.effPctMath : fallbackPct;
      var pTam1 = scoreInfo.effPctTam1 > 0 ? scoreInfo.effPctTam1 : (scoreInfo.effPctTam > 0 ? scoreInfo.effPctTam : fallbackPct);
      var pTam2 = scoreInfo.effPctTam2 > 0 ? scoreInfo.effPctTam2 : 0;

      var eKor = Math.min(100, pKor + (s.korSubj === '언매' ? 0.4 : 0));
      var eMath = Math.min(100, pMath + (s.mathSubj === '미적' ? 0.8 : (s.mathSubj === '기하' ? 0.5 : 0)));
      var engInt = Math.round(Math.max(1, Math.min(9, scoreInfo.engGrade || 2)));
      var eEngPct = ENG_GRADE_TO_PCT[engInt] || 60;
      var rawEngPen = getEngPenaltyForUniv(u, engInt);

      var oneTamUnivs = ['덕성여자대학교', '동덕여자대학교', '서울여자대학교', '상명대학교', '명지대학교', '한성대학교', '서경대학교', '삼육대학교', '가천대학교', '수원대학교', '강남대학교', '용인대학교', '안양대학교', '한신대학교', '협성대학교', '대진대학교', '대구대학교', '상명대학교(천안)', '단국대학교(천안)'];
      var isOneTam = (u.termType === '2년제') || (oneTamUnivs.indexOf(u.name) !== -1);
      var eTamUsed = isOneTam ? Math.max(pTam1, pTam2) : ((pTam1 > 0 && pTam2 > 0) ? ((pTam1 + pTam2) / 2) : pTam1);
      var tamDiffNote = isOneTam
        ? ('탐구 상위 1과목(' + Math.round(eTamUsed) + '%) 반영')
        : (scoreInfo.tamSubjectCount === 1 ? '탐구 2과목 평균 산식(1과목만 입력됨)' : '탐구 2과목 평균(' + Math.round(eTamUsed) + '%)');

      var stage2Score = 0;
      var formulaText = '';
      var engImpactText = '';

      if (u.termType === '2년제') {
        var top2 = [
          { n: '국어', v: eKor },
          { n: '수학', v: eMath },
          { n: '영어', v: eEngPct },
          { n: '탐구', v: eTamUsed }
        ].sort(function(a, b) { return b.v - a.v; });
        stage2Score = top2[0].v * 0.5 + top2[1].v * 0.5;
        formulaText = '우수 2영역(' + top2[0].n + '·' + top2[1].n + ' 50:50) / ' + top2[2].n + '·' + top2[3].n + ' 제외';
        engImpactText = (top2[0].n === '영어' || top2[1].n === '영어') ? ('영어 ' + engInt + '등급 반영') : '영어 미반영(감점 0)';
      } else if (u.bonusType === 'top3_best') {
        var top3 = [
          { n: '국어', v: eKor },
          { n: '수학', v: eMath },
          { n: '영어', v: Math.max(0, eEngPct + rawEngPen * 0.3) },
          { n: '탐구', v: eTamUsed }
        ].sort(function(a, b) { return b.v - a.v; });
        stage2Score = top3[0].v * 0.35 + top3[1].v * 0.35 + top3[2].v * 0.30;
        formulaText = '우수 3영역(35/35/30) / 최저 ' + top3[3].n + ' 제외';
        engImpactText = top3[3].n === '영어' ? '영어 제외(감점 방어)' : ('영어 ' + engInt + '등급 일부 반영');
      } else {
        var wk = Number(u.wKor) || 25;
        var wm = Number(u.wMath) || 30;
        var we = Number(u.wEng) || 0;
        var wt = Number(u.wTam) || 25;
        var totW = (wk + wm + wt) || 100;
        var engScale = 0.22 + (we / 100.0) * 0.60;
        var engDed = Math.round(rawEngPen * engScale * 10) / 10;
        stage2Score = ((eKor * wk + eMath * wm + eTamUsed * wt) / totW) + engDed;
        formulaText = '4영역 전과목(국' + wk + '/수' + wm + '/영' + we + '/탐' + wt + ')';
        engImpactText = '영어 ' + engInt + '등급 실감점 ' + engDed.toFixed(1) + 'p';
      }

      var crossNote = '';
      if (scoreInfo.tamType === '과탐' && u.track === '인문') {
        crossNote = '과탐→인문 교차(불이익 없음)';
      } else if (scoreInfo.tamType === '사탐' && u.track === '자연' && (u.bonusType === 'sci_bonus' || u.bonusType === 'math_sci')) {
        stage2Score -= 1.2;
        crossNote = '사탐→자연 교차(과탐 가산 미적용 -1.2p)';
      } else if (u.bonusType === 'sci_bonus' && scoreInfo.tamType === '과탐' && u.bonusVal > 0) {
        var sBonus = Math.round((eTamUsed * (u.bonusVal / 100) * 0.28) * 10) / 10;
        stage2Score += sBonus;
        crossNote = '과탐 +' + u.bonusVal + '% 가산(+' + sBonus.toFixed(1) + 'p)';
      } else {
        crossNote = '계열 일치';
      }

      stage2Score += (Number(scoreInfo.manualBonus) || 0);
      stage2Score = Math.round(Math.max(0, Math.min(100, stage2Score)) * 100) / 100;

      var cutPct = Number(u.cutPct) || 80;
      var diff = Math.round((stage2Score - cutPct) * 100) / 100;
      var deltaFrom1 = Math.round((stage2Score - p1.convertedScore) * 10) / 10;
      var addBonus = ((Number(u.addPassPct) || 85) - 80) * 0.05;
      var slope = Number(trainerParams.prob_slope) || 11.5;
      var bias = Number(trainerParams.prob_bias) || 62.0;
      var prob = Math.round(Math.max(8, Math.min(98, bias + diff * slope + addBonus)));
      var tier = prob >= 75 ? '안정' : (prob >= 52 ? '적정' : '소신');
      var combinedLabel = tier + '·' + (prob >= 52 ? '합격예측' : '불합격예측');

      return {
        u: u,
        stage1Score: p1.convertedScore,
        stage2Score: stage2Score,
        deltaFrom1: deltaFrom1,
        diff: diff,
        prob: prob,
        tier: tier,
        combinedLabel: combinedLabel,
        formulaText: formulaText,
        engImpactText: engImpactText,
        tamDiffNote: tamDiffNote,
        crossNote: crossNote
      };
    }

    function renderStage2PrecisionSection(scoreInfo, isExplicitSync) {
      var now = new Date();
      var hh = String(now.getHours()).padStart(2, '0');
      var mm = String(now.getMinutes()).padStart(2, '0');
      var ss = String(now.getSeconds()).padStart(2, '0');
      var timeEl = document.getElementById('stage2-sync-time');
      if (timeEl) {
        timeEl.textContent = (isExplicitSync ? '방금 수동 확정 연동됨 (' : '실시간 자동 동기화 (') + hh + ':' + mm + ':' + ss + ')';
      }

      var pillEl = document.getElementById('s2-imported-summary-pill');
      if (pillEl) {
        pillEl.textContent = scoreInfo.hasInput
          ? ('평균 백분위 ' + scoreInfo.avgPct.toFixed(1) + '% · 환산 ' + scoreInfo.avg.toFixed(2) + '등급 · 포트폴리오 ' + portfolioIds.length + '개교 연동')
          : '1차 성적 미입력 상태 (성적 입력 시 자동 심층 분석)';
      }

      var gridEl = document.getElementById('s2-imported-score-grid');
      if (gridEl) {
        var kPct = scoreInfo.effPctKor > 0 ? scoreInfo.effPctKor.toFixed(1) + '%' : '미입력';
        var mPct = scoreInfo.effPctMath > 0 ? scoreInfo.effPctMath.toFixed(1) + '%' : '미입력';
        var eTxt = scoreInfo.engGrade > 0 ? (scoreInfo.engGrade + '등급 (환산 ' + (ENG_GRADE_TO_PCT[scoreInfo.engGrade] || 60) + '%)') : '미입력';
        var t1Txt = scoreInfo.effPctTam1 > 0 ? ((scoreInfo.tamSubj1 || '탐구1') + ' ' + scoreInfo.effPctTam1.toFixed(1) + '%') : '미입력';
        var t2Txt = scoreInfo.effPctTam2 > 0 ? ((scoreInfo.tamSubj2 || '탐구2') + ' ' + scoreInfo.effPctTam2.toFixed(1) + '%') : '미선택(1과목만 반영)';

        gridEl.innerHTML =
          '<div class="rounded-2xl bg-blue-50/70 border border-blue-200 p-3"><p class="text-[11px] font-bold text-blue-700">국어 (' + scoreInfo.raw.korSubj + ')</p><p class="text-sm font-black text-slate-900 mt-0.5">' + kPct + '</p></div>' +
          '<div class="rounded-2xl bg-blue-50/70 border border-blue-200 p-3"><p class="text-[11px] font-bold text-blue-700">수학 (' + scoreInfo.raw.mathSubj + ')</p><p class="text-sm font-black text-slate-900 mt-0.5">' + mPct + '</p></div>' +
          '<div class="rounded-2xl bg-slate-100 border border-slate-200 p-3"><p class="text-[11px] font-bold text-slate-600">영어 (절대평가)</p><p class="text-sm font-black text-slate-900 mt-0.5">' + eTxt + '</p></div>' +
          '<div class="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-3"><p class="text-[11px] font-bold text-emerald-700">탐구 1 (' + scoreInfo.tamType + ')</p><p class="text-sm font-black text-slate-900 mt-0.5">' + t1Txt + '</p></div>' +
          '<div class="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-3"><p class="text-[11px] font-bold text-emerald-700">탐구 2 · 추가가산</p><p class="text-sm font-black text-slate-900 mt-0.5">' + t2Txt + ' (' + (scoreInfo.manualBonus >= 0 ? '+' : '') + scoreInfo.manualBonus.toFixed(1) + '%)</p></div>';
      }

      var tagEl = document.getElementById('s2-student-pattern-tag');
      var diagEl = document.getElementById('s2-diagnosis-lines');
      if (tagEl && diagEl) {
        if (!scoreInfo.hasInput) {
          tagEl.textContent = '성적 입력 대기';
          diagEl.innerHTML = '<p>위 1차 추천기에서 성적을 입력하면 과목 간 백분위 격차, 수학/영어 제외 대학 유불리, 탐구 1과목 반영 효과를 자동으로 분석해 드립니다.</p>';
        } else {
          var subArr = [
            { n: '국어', v: scoreInfo.effPctKor || scoreInfo.avgPct },
            { n: '수학', v: scoreInfo.effPctMath || scoreInfo.avgPct },
            { n: '탐구', v: scoreInfo.effPctTam1 || scoreInfo.avgPct }
          ].sort(function(a, b) { return b.v - a.v; });
          var gap = Math.round((subArr[0].v - subArr[2].v) * 10) / 10;
          var lines = [];

          if (gap >= 18) {
            tagEl.textContent = '극단 편차형 (' + subArr[0].n + ' 강점 · ' + subArr[2].n + ' 제외 유리)';
            lines.push('• <strong>과목 편차 경고(' + gap + '%p 격차):</strong> 최상위 영역(<strong>' + subArr[0].n + ' ' + subArr[0].v.toFixed(1) + '%</strong>)과 최저 영역(<strong>' + subArr[2].n + ' ' + subArr[2].v.toFixed(1) + '%</strong>)의 격차가 매우 큽니다. 4영역 전과목 반영 대학에서는 ' + subArr[2].n + ' 점수가 총점을 크게 깎지만, <strong>우수 3영역 반영 대학(덕성여대·동덕여대·서울여대·한성대·가천대·수원대 등)</strong>이나 <strong>우수 2영역 반영 대학(강남대·안양대·한신대·전문대학)</strong>에서는 최저 영역을 버릴 수 있어 실제 환산점이 크게 상승합니다.');
          } else {
            tagEl.textContent = '균형 성적형 (반영비율 최적화)';
            lines.push('• <strong>균형 성적 분석:</strong> 국어·수학·탐구 간 격차가 ' + gap + '%p로 안정적이므로, 강점 영역인 <strong>' + subArr[0].n + '</strong> 반영 비중이 30~40% 이상인 대학을 우선 선택하면 유리합니다.');
          }

          if (scoreInfo.engGrade >= 4) {
            lines.push('• <strong>영어 ' + scoreInfo.engGrade + '등급 실감점 주의:</strong> 영어 4~5등급은 대학에 따라 감점 폭이 최대 10배 이상 차이 납니다(예: 숭실대·시립대 대폭 감점 vs 우수 3영역 제외 대학 감점 0). 아래 비교표의 영어 실감점을 반드시 확인하세요.');
          }
          if (scoreInfo.tamSubjectCount === 1) {
            lines.push('• <strong>탐구 1과목 반영 효과:</strong> 탐구 1과목만 입력하셨으므로 <strong>탐구 상위 1과목만 반영하는 대학</strong>(덕성여대·동덕여대·서울여대·상명대·명지대·한성대·서경대·가천대·수원대 등)에서 평균 하락 없이 100% 점수를 인정받습니다.');
          }
          diagEl.innerHTML = lines.map(function(x) { return '<p>' + x + '</p>'; }).join('');
        }
      }

      var myUnivs = portfolioIds.map(function(id) { return UNIVS.find(function(x) { return x.id === id; }); }).filter(Boolean);
      var myEval = myUnivs.map(function(u) { return evaluateStage2Deep(u, scoreInfo); });

      var byGrp = { '가군': [], '나군': [], '다군': [] };
      myEval.forEach(function(ev) {
        if (byGrp[ev.u.group]) byGrp[ev.u.group].push(ev);
      });

      var alertBox = document.getElementById('s2-group-alerts');
      if (alertBox) {
        if (myEval.length === 0) {
          alertBox.innerHTML = '<div class="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-slate-600 font-bold">📌 아직 포트폴리오에 담은 대학이 없습니다. 위 대학 카드를 눌러 학과를 담으면 가·나·다군 중복 여부를 즉시 진단해 드립니다.</div>';
        } else {
          var aHtml = [];
          ['가군', '나군', '다군'].forEach(function(g) {
            if (byGrp[g].length > 1) {
              var sortedG = byGrp[g].slice().sort(function(a, b) { return b.prob - a.prob; });
              aHtml.push('<div class="rounded-xl bg-amber-50 border border-amber-300 px-3.5 py-2 text-amber-950 font-bold">⚠️ <strong>' + g + ' 중복 (' + byGrp[g].length + '개교):</strong> ' + byGrp[g].map(function(x) { return x.u.name + '(' + x.u.deptName + ')'; }).join(', ') + ' 중 1곳만 지원 가능합니다. 현재 ' + g + ' 최고 유리 대학은 <strong>' + sortedG[0].u.name + ' ' + sortedG[0].u.deptName + ' (' + sortedG[0].combinedLabel + ' ' + sortedG[0].prob + '%)</strong>입니다.</div>');
            } else if (byGrp[g].length === 0) {
              aHtml.push('<div class="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2 text-rose-900 font-bold">🚨 <strong>' + g + ' 공백:</strong> 현재 포트폴리오에 ' + g + ' 대학이 비어 있습니다. 아래 4번 최종 3장 추천안에서 ' + g + ' 보완 대학을 확인하세요.</div>');
            }
          });
          if (aHtml.length === 0) {
            aHtml.push('<div class="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2 text-emerald-900 font-bold">✅ 가군 · 나군 · 다군 각 1개씩 중복 없이 균형 있게 배치되었습니다.</div>');
          }
          alertBox.innerHTML = aHtml.join('');
        }
      }

      [
        { g: '가군', boxId: 's2-ga-box', badgeId: 's2-ga-badge' },
        { g: '나군', boxId: 's2-na-box', badgeId: 's2-na-badge' },
        { g: '다군', boxId: 's2-da-box', badgeId: 's2-da-badge' }
      ].forEach(function(m) {
        var list = byGrp[m.g];
        document.getElementById(m.badgeId).textContent = list.length + '개';
        var bEl = document.getElementById(m.boxId);
        if (list.length === 0) {
          bEl.innerHTML = '<p class="text-[11px] text-slate-400 bg-white rounded-xl border border-dashed border-slate-200 p-3 text-center">선택된 ' + m.g + ' 대학 없음</p>';
          return;
        }
        var bestId = list.slice().sort(function(a, b) { return b.prob - a.prob; })[0].u.id;
        bEl.innerHTML = list.map(function(ev) {
          var isBest = ev.u.id === bestId && list.length > 1;
          var cls = ev.prob >= 75 ? 'bg-emerald-100 text-emerald-900' : (ev.prob >= 52 ? 'bg-blue-100 text-blue-900' : 'bg-rose-100 text-rose-800');
          return '<div onclick="openUnivModal(\'' + ev.u.id + '\')" class="rounded-xl bg-white border ' + (isBest ? 'border-blue-500 ring-1 ring-blue-200' : 'border-slate-200') + ' p-2.5 space-y-1 cursor-pointer hover:border-blue-400 transition">' +
            '<div class="flex items-center justify-between gap-1">' +
              '<span class="font-black text-slate-900 truncate">' + ev.u.name + '</span>' +
              '<span class="px-1.5 py-0.5 rounded text-[10px] font-extrabold shrink-0 ' + cls + '">' + (scoreInfo.hasInput ? (ev.combinedLabel + ' ' + ev.prob + '%') : ('컷 ' + ev.u.cutPct + '%')) + '</span>' +
            '</div>' +
            '<p class="text-[11px] text-slate-600 truncate">' + ev.u.deptName + ' · 2차환산 <strong>' + (scoreInfo.hasInput ? ev.stage2Score.toFixed(1) + '%' : '-') + '</strong>' + (isBest ? ' <span class="text-blue-700 font-black">★군내최고</span>' : '') + '</p>' +
          '</div>';
        }).join('');
      });

      var compareEvalList = myEval.slice();
      if (compareEvalList.length < 6) {
        var usedBase = {};
        compareEvalList.forEach(function(x) { usedBase[normalizeBaseUnivName(x.u.name)] = true; });
        var altPool = UNIVS.map(function(u) { return evaluateStage2Deep(u, scoreInfo); });
        altPool.sort(function(a, b) {
          var aOk = (a.prob >= 55 && a.prob <= 92) ? 1 : 0;
          var bOk = (b.prob >= 55 && b.prob <= 92) ? 1 : 0;
          if (aOk !== bOk) return bOk - aOk;
          return Math.abs(a.diff - 0.8) - Math.abs(b.diff - 0.8);
        });
        for (var i = 0; i < altPool.length && compareEvalList.length < 6; i++) {
          var bn = normalizeBaseUnivName(altPool[i].u.name);
          if (altPool[i].u.termType === '4년제' && !usedBase[bn]) {
            altPool[i].isSuggestedAlt = true;
            compareEvalList.push(altPool[i]);
            usedBase[bn] = true;
          }
        }
      }

      var tbody = document.getElementById('s2-formula-tbody');
      if (tbody) {
        tbody.innerHTML = compareEvalList.map(function(ev) {
          var u = ev.u;
          var badgeCls = !scoreInfo.hasInput ? 'bg-slate-100 text-slate-700'
            : (ev.prob >= 75 ? 'bg-emerald-100 text-emerald-900' : (ev.prob >= 52 ? 'bg-blue-100 text-blue-900' : 'bg-rose-100 text-rose-800'));
          var deltaTxt = scoreInfo.hasInput
            ? (' <span class="text-[10px] font-extrabold ' + (ev.deltaFrom1 >= 0 ? 'text-emerald-700' : 'text-rose-600') + '">(' + (ev.deltaFrom1 >= 0 ? '+' : '') + ev.deltaFrom1.toFixed(1) + ')</span>')
            : '';
          return '<tr onclick="openUnivModal(\'' + u.id + '\')" class="hover:bg-blue-50/40 cursor-pointer transition">' +
            '<td class="py-2.5 px-3">' +
              '<div class="flex items-center gap-1">' +
                '<span class="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-800 text-[10px] font-black">' + u.group + '</span>' +
                (ev.isSuggestedAlt ? '<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-extrabold">대안추천</span>' : '<span class="px-1.5 py-0.5 rounded bg-slate-900 text-white text-[10px] font-extrabold">선택대학</span>') +
              '</div>' +
              '<div class="font-black text-slate-900 mt-0.5">' + u.name + ' <span class="font-bold text-blue-700">' + u.deptName + '</span></div>' +
            '</td>' +
            '<td class="py-2.5 px-3 text-[11px] font-bold text-slate-700">' + ev.formulaText + '</td>' +
            '<td class="py-2.5 px-3 text-right font-bold text-slate-600 tabular-nums">' + (scoreInfo.hasInput ? ev.stage1Score.toFixed(1) + '%' : '-') + '</td>' +
            '<td class="py-2.5 px-3 text-right font-black text-slate-900 tabular-nums">' + (scoreInfo.hasInput ? (ev.stage2Score.toFixed(1) + '%' + deltaTxt) : '-') + '</td>' +
            '<td class="py-2.5 px-3 text-right font-bold tabular-nums ' + (ev.diff >= 0 ? 'text-emerald-700' : 'text-rose-700') + '">' + u.cutPct.toFixed(1) + '% ' + (scoreInfo.hasInput ? ('(' + (ev.diff >= 0 ? '+' : '') + ev.diff.toFixed(1) + ')') : '') + '</td>' +
            '<td class="py-2.5 px-3 text-[11px] text-slate-600"><div>' + ev.engImpactText + ' · ' + ev.tamDiffNote + '</div><div class="text-[10px] text-indigo-700 font-bold">' + ev.crossNote + '</div></td>' +
            '<td class="py-2.5 px-3 text-center"><span class="px-2 py-1 rounded-lg text-[11px] font-black whitespace-nowrap ' + badgeCls + '">' + (scoreInfo.hasInput ? (ev.combinedLabel + ' ' + ev.prob + '%') : '성적대기') + '</span></td>' +
          '</tr>';
        }).join('');
      }

      var usedOptBase = {};
      var opt3 = { '가군': null, '나군': null, '다군': null };
      var allPool = UNIVS.map(function(u) { return evaluateStage2Deep(u, scoreInfo); });

      ['가군', '나군', '다군'].forEach(function(g) {
        var inMy = byGrp[g].slice().sort(function(a, b) {
          var aOk = (a.prob >= 52 && a.prob <= 95) ? 1 : 0;
          var bOk = (b.prob >= 52 && b.prob <= 95) ? 1 : 0;
          if (aOk !== bOk) return bOk - aOk;
          return b.prob - a.prob;
        });
        var pick = inMy.find(function(x) { return !usedOptBase[normalizeBaseUnivName(x.u.name)]; });
        if (!pick) {
          var inAll = allPool.filter(function(x) {
            return x.u.group === g && x.u.termType === '4년제' && !usedOptBase[normalizeBaseUnivName(x.u.name)];
          });
          inAll.sort(function(a, b) {
            var aOk = (a.prob >= 58 && a.prob <= 90) ? 1 : 0;
            var bOk = (b.prob >= 58 && b.prob <= 90) ? 1 : 0;
            if (aOk !== bOk) return bOk - aOk;
            return Math.abs(a.diff - 1.0) - Math.abs(b.diff - 1.0);
          });
          pick = inAll[0] || null;
          if (pick) pick.fromAutoFill = true;
        }
        if (pick) {
          opt3[g] = pick;
          usedOptBase[normalizeBaseUnivName(pick.u.name)] = true;
        }
      });

      lastStage2Final3 = opt3;
      var optGrid = document.getElementById('s2-optimal-3-grid');
      if (optGrid) {
        optGrid.innerHTML = ['가군', '나군', '다군'].map(function(g) {
          var ev = opt3[g];
          if (!ev) return '';
          var pCls = ev.prob >= 75 ? 'text-emerald-400' : (ev.prob >= 52 ? 'text-sky-400' : 'text-rose-400');
          return '<div onclick="openUnivModal(\'' + ev.u.id + '\')" class="rounded-2xl bg-slate-900 border border-slate-700 hover:border-amber-400 p-4 space-y-1.5 cursor-pointer transition">' +
            '<div class="flex items-center justify-between gap-1">' +
              '<span class="px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 text-[11px] font-black">' + g + ' · ' + (ev.fromAutoFill ? 'AI 보완추천' : '포트폴리오 선택') + '</span>' +
              '<span class="text-xs font-black ' + pCls + '">' + (scoreInfo.hasInput ? (ev.combinedLabel + ' ' + ev.prob + '%') : ('컷 ' + ev.u.cutPct + '%')) + '</span>' +
            '</div>' +
            '<p class="text-base font-black text-white">' + ev.u.name + ' <span class="text-xs font-bold text-slate-300">' + ev.u.deptName + '</span></p>' +
            '<p class="text-[11px] text-slate-400">2차 정밀환산 ' + (scoreInfo.hasInput ? ev.stage2Score.toFixed(1) + '%' : '-') + ' / 70% 컷 ' + ev.u.cutPct.toFixed(1) + '%</p>' +
            '<p class="text-[11px] text-emerald-300/90">' + ev.formulaText + '</p>' +
          '</div>';
        }).join('');
      }

      var optNote = document.getElementById('s2-optimal-3-note');
      if (optNote && scoreInfo.hasInput) {
        var passCnt3 = ['가군', '나군', '다군'].filter(function(g) { return opt3[g] && opt3[g].prob >= 52; }).length;
        optNote.innerHTML = '• 위 최종 3장 조합은 중복 군을 정리하고 빈 군을 보완한 결과이며, 3개 군 중 <strong>' + passCnt3 + '곳</strong>이 <strong>적정·합격예측 이상</strong>으로 산출되었습니다.<br/>• 각 카드를 클릭하면 5개년 경쟁률과 상세 장단점 리포트를 바로 확인할 수 있습니다.';
      }
    }

    function generateAndOpenDeepReport(autoPrint) {
      var scoreInfo = computeAverageGrade();
      renderStage2PrecisionSection(scoreInfo, false);
      populateDeepPortfolioReport(scoreInfo);

      var sec = document.getElementById('deep-portfolio-report-section');
      if (sec) {
        sec.classList.remove('hidden');
        try { sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
      }
      if (autoPrint) {
        setTimeout(function() { window.print(); }, 350);
      } else {
        showToastMessage('심층 컨설팅 포트폴리오 리포트가 생성되었습니다. 상단 [인쇄 / PDF 저장]을 눌러 출력하세요.');
      }
    }

    function closeDeepReport() {
      var sec = document.getElementById('deep-portfolio-report-section');
      if (sec) sec.classList.add('hidden');
    }

    function getAiDistinctPicks(scoreInfo) {
      var scoredAll = UNIVS.map(function(u) { return { u: u, p: calcUnivPrecision(u, scoreInfo) }; });
      var realisticPool = scoredAll.filter(function(item) {
        if (!scoreInfo.hasInput) return true;
        return item.p.prob >= 35 && item.p.diff >= -8.0;
      });
      var candidatePool = realisticPool.length > 0 ? realisticPool : scoredAll;
      var preferredTrack = scoreInfo.tamType === '과탐' ? '자연' : (scoreInfo.tamType === '사탐' ? '인문' : '');

      candidatePool.sort(function(a, b) {
        var aSweet = (a.p.prob >= 52 && a.p.prob <= 92) ? 1 : 0;
        var bSweet = (b.p.prob >= 52 && b.p.prob <= 92) ? 1 : 0;
        if (aSweet !== bSweet) return bSweet - aSweet;
        if (preferredTrack) {
          var aTrk = (a.u.track === preferredTrack || a.u.track === '통합') ? 1 : 0;
          var bTrk = (b.u.track === preferredTrack || b.u.track === '통합') ? 1 : 0;
          if (aTrk !== bTrk) return bTrk - aTrk;
        }
        var aGap = Math.abs(a.p.diff);
        var bGap = Math.abs(b.p.diff);
        if (Math.abs(aGap - bGap) > 0.3) return aGap - bGap;
        return b.p.prob - a.p.prob;
      });

      var aiPicks = [];
      var usedBaseUnivs = {};
      ['가군', '나군', '다군'].forEach(function(grp) {
        var hit = candidatePool.find(function(x) {
          var baseN = normalizeBaseUnivName(x.u.name);
          return x.u.termType === '4년제' && x.u.group === grp && !usedBaseUnivs[baseN];
        });
        if (hit) {
          aiPicks.push(hit.u);
          usedBaseUnivs[normalizeBaseUnivName(hit.u.name)] = true;
        }
      });
      for (var k = 0; k < candidatePool.length && aiPicks.length < 4; k++) {
        var candU = candidatePool[k].u;
        var baseName = normalizeBaseUnivName(candU.name);
        if (candU.termType === '4년제' && !usedBaseUnivs[baseName]) {
          aiPicks.push(candU);
          usedBaseUnivs[baseName] = true;
        }
      }
      return aiPicks;
    }

    function populateDeepPortfolioReport(scoreInfo) {
      var now = new Date();
      var dateStr = now.getFullYear() + '.' + String(now.getMonth() + 1).padStart(2, '0') + '.' + String(now.getDate()).padStart(2, '0') + ' ' + String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
      document.getElementById('report-meta-date').textContent = '리포트 생성일시: ' + dateStr;
      document.getElementById('report-meta-summary').textContent =
        '평균 백분위 ' + scoreInfo.avgPct.toFixed(1) + '% · 환산 ' + scoreInfo.avg.toFixed(2) + '등급 · 분석 대상 ' + portfolioIds.length + '개교';

      var targetUnivs = portfolioIds.map(function(id) { return UNIVS.find(function(x) { return x.id === id; }); }).filter(Boolean);
      var isFallbackDemo = false;
      if (targetUnivs.length === 0) {
        targetUnivs = getAiDistinctPicks(scoreInfo);
        isFallbackDemo = true;
      }
      var targetEvals = targetUnivs.map(function(u) { return evaluateStage2Deep(u, scoreInfo); });

      var kPct = Math.round((scoreInfo.effPctKor || 0) * 10) / 10;
      var mPct = Math.round((scoreInfo.effPctMath || 0) * 10) / 10;
      var eGrade = scoreInfo.engGrade || 0;
      var ePct = eGrade > 0 ? (ENG_GRADE_TO_PCT[eGrade] || 60) : 0;
      var t1Pct = Math.round((scoreInfo.effPctTam1 || scoreInfo.effPctTam || 0) * 10) / 10;
      var t2Pct = Math.round((scoreInfo.effPctTam2 || 0) * 10) / 10;

      var subjBars = [
        { label: '국어 (' + scoreInfo.raw.korSubj + ')', pct: kPct, sub: kPct > 0 ? ('환산 ' + pctToGrade(kPct) + '등급') : '미입력', color: 'bg-blue-600' },
        { label: '수학 (' + scoreInfo.raw.mathSubj + ')', pct: mPct, sub: mPct > 0 ? ('환산 ' + pctToGrade(mPct) + '등급') : '미입력', color: 'bg-indigo-600' },
        { label: '영어 (절대평가)', pct: ePct, sub: eGrade > 0 ? (eGrade + '등급 (백분위 환산 ' + ePct + '%)') : '미입력', color: 'bg-slate-700' },
        { label: '탐구1 (' + (scoreInfo.tamSubj1 || scoreInfo.tamType) + ')', pct: t1Pct, sub: t1Pct > 0 ? ('환산 ' + pctToGrade(t1Pct) + '등급') : '미입력', color: 'bg-emerald-600' }
      ];
      if (t2Pct > 0) {
        subjBars.push({ label: '탐구2 (' + (scoreInfo.tamSubj2 || scoreInfo.tamType) + ')', pct: t2Pct, sub: '환산 ' + pctToGrade(t2Pct) + '등급', color: 'bg-teal-600' });
      }

      var ch1BarsHtml = subjBars.map(function(b) {
        var w = Math.max(4, Math.min(100, b.pct));
        return '<div class="space-y-1">' +
          '<div class="flex items-center justify-between text-xs">' +
            '<span class="font-black text-slate-800">' + b.label + '</span>' +
            '<span class="font-extrabold text-slate-700">' + (b.pct > 0 ? b.pct.toFixed(1) + '%' : '0%') + ' <span class="text-slate-400 font-bold">(' + b.sub + ')</span></span>' +
          '</div>' +
          '<div class="w-full h-3.5 rounded-full bg-slate-200 overflow-hidden">' +
            '<div class="h-full rounded-full ' + b.color + '" style="width:' + w + '%"></div>' +
          '</div>' +
        '</div>';
      }).join('');

      var activeSubs = [
        { n: '국어', v: kPct }, { n: '수학', v: mPct }, { n: '탐구1', v: t1Pct }
      ].filter(function(x) { return x.v > 0; }).sort(function(a, b) { return b.v - a.v; });
      var spreadGap = activeSubs.length >= 2 ? Math.round((activeSubs[0].v - activeSubs[activeSubs.length - 1].v) * 10) / 10 : 0;

      document.getElementById('report-ch1-content').innerHTML =
        '<div class="md:col-span-7 rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3">' +
          '<p class="text-xs font-black text-slate-900">📊 영역별 백분위 수준 비교 그래프</p>' +
          ch1BarsHtml +
        '</div>' +
        '<div class="md:col-span-5 rounded-2xl bg-blue-50/60 border border-blue-200 p-4 flex flex-col justify-between space-y-3 text-xs">' +
          '<div class="space-y-2">' +
            '<p class="font-black text-blue-950">📌 수험생 성적 구조 요약 지표</p>' +
            '<table class="w-full text-left border-collapse text-[11px]">' +
              '<tbody class="divide-y divide-blue-200/70">' +
                '<tr><td class="py-1.5 font-bold text-slate-600">국·수·탐 평균 백분위</td><td class="py-1.5 text-right font-black text-slate-900">' + scoreInfo.avgPct.toFixed(1) + '%</td></tr>' +
                '<tr><td class="py-1.5 font-bold text-slate-600">환산 평균 등급</td><td class="py-1.5 text-right font-black text-blue-800">' + scoreInfo.avg.toFixed(2) + '등급</td></tr>' +
                '<tr><td class="py-1.5 font-bold text-slate-600">영역 간 최고-최저 편차</td><td class="py-1.5 text-right font-black ' + (spreadGap >= 18 ? 'text-rose-700' : 'text-emerald-700') + '">' + spreadGap.toFixed(1) + '%p (' + (spreadGap >= 18 ? '우수영역 선택형 유리' : '전영역 균형형') + ')</td></tr>' +
                '<tr><td class="py-1.5 font-bold text-slate-600">탐구 응시 반영 방식</td><td class="py-1.5 text-right font-black text-slate-900">' + (scoreInfo.tamSubjectCount === 1 ? '1과목 집중 반영 유리' : '2과목 평균 반영') + '</td></tr>' +
                '<tr><td class="py-1.5 font-bold text-slate-600">추가 보정 가산점</td><td class="py-1.5 text-right font-black text-amber-800">' + (scoreInfo.manualBonus >= 0 ? '+' : '') + scoreInfo.manualBonus.toFixed(1) + '%</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>' +
          '<p class="text-[11px] text-blue-900 bg-white rounded-xl p-2.5 border border-blue-200 leading-relaxed">' +
            (spreadGap >= 18
              ? '💡 <strong>핵심 전략:</strong> ' + activeSubs[0].n + '(' + activeSubs[0].v + '%) 강점을 살리고 ' + activeSubs[activeSubs.length - 1].n + '(' + activeSubs[activeSubs.length - 1].v + '%) 반영을 피하는 우수 2~3영역 산식 대학에서 환산점수가 대폭 상승합니다.'
              : '💡 <strong>핵심 전략:</strong> 전 영역이 고르게 분포되어 4영역 정밀 반영 대학 및 가산점 적용 모집단위에서 안정적인 경쟁력을 발휘합니다.') +
          '</p>' +
        '</div>';

      var ch2BarsHtml = targetEvals.map(function(ev) {
        var u = ev.u;
        var s1W = Math.max(5, Math.min(100, ev.stage1Score));
        var s2W = Math.max(5, Math.min(100, ev.stage2Score));
        var cutW = Math.max(5, Math.min(100, u.cutPct));
        var diffSign = ev.diff >= 0 ? '+' : '';
        return '<div class="rounded-xl bg-white border border-slate-200 p-3 space-y-1.5">' +
          '<div class="flex flex-wrap items-center justify-between gap-1 text-xs">' +
            '<span class="font-black text-slate-900">[' + u.group + '] ' + u.name + ' · ' + u.deptName + '</span>' +
            '<span class="font-black ' + (ev.diff >= 0 ? 'text-emerald-700' : 'text-rose-700') + '">2차 환산 ' + ev.stage2Score.toFixed(1) + '% vs 컷 ' + u.cutPct.toFixed(1) + '% (' + diffSign + ev.diff.toFixed(1) + 'p) · ' + ev.combinedLabel + ' ' + ev.prob + '%</span>' +
          '</div>' +
          '<div class="space-y-1 text-[10px] font-bold">' +
            '<div class="flex items-center gap-2"><span class="w-16 text-slate-500 shrink-0">1차 환산</span><div class="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden"><div class="h-full bg-slate-400 rounded-full" style="width:' + s1W + '%"></div></div><span class="w-12 text-right text-slate-700">' + ev.stage1Score.toFixed(1) + '%</span></div>' +
            '<div class="flex items-center gap-2"><span class="w-16 text-blue-700 shrink-0">2차 정밀</span><div class="flex-1 h-2.5 bg-blue-50 rounded-full overflow-hidden"><div class="h-full bg-blue-600 rounded-full" style="width:' + s2W + '%"></div></div><span class="w-12 text-right font-black text-blue-800">' + ev.stage2Score.toFixed(1) + '%</span></div>' +
            '<div class="flex items-center gap-2"><span class="w-16 text-rose-700 shrink-0">70% 컷선</span><div class="flex-1 h-2.5 bg-rose-50 rounded-full overflow-hidden"><div class="h-full bg-rose-500 rounded-full" style="width:' + cutW + '%"></div></div><span class="w-12 text-right text-rose-700">' + u.cutPct.toFixed(1) + '%</span></div>' +
          '</div>' +
        '</div>';
      }).join('');
      document.getElementById('report-ch2-bars').innerHTML =
        '<p class="text-xs font-black text-slate-800">📈 대학별 1차 환산점 · 2차 실제산식 환산점 · 대학 70% 합격컷 비교 막대 차트' + (isFallbackDemo ? ' (포트폴리오 미선택으로 AI 추천 4개교 기준 표시)' : '') + '</p>' +
        ch2BarsHtml;

      document.getElementById('report-ch2-table-wrap').innerHTML =
        '<table class="w-full text-left text-xs border-collapse">' +
          '<thead><tr class="bg-slate-900 text-white font-black">' +
            '<th class="py-2.5 px-3">모집군·대학·학과</th>' +
            '<th class="py-2.5 px-3">반영비율 (국/수/영/탐)</th>' +
            '<th class="py-2.5 px-3">2차 실제 적용 산식</th>' +
            '<th class="py-2.5 px-3 text-right">1차점</th>' +
            '<th class="py-2.5 px-3 text-right">2차정밀</th>' +
            '<th class="py-2.5 px-3 text-right">70%컷</th>' +
            '<th class="py-2.5 px-3 text-center">합격예측</th>' +
          '</tr></thead>' +
          '<tbody class="divide-y divide-slate-200">' +
            targetEvals.map(function(ev) {
              var u = ev.u;
              return '<tr>' +
                '<td class="py-2 px-3 font-black text-slate-900">[' + u.group + '] ' + u.name + ' ' + u.deptName + '</td>' +
                '<td class="py-2 px-3 font-bold text-slate-600">' + u.wKor + '/' + u.wMath + '/' + u.wEng + '/' + u.wTam + '</td>' +
                '<td class="py-2 px-3 text-[11px] text-slate-700">' + ev.formulaText + ' · ' + ev.tamDiffNote + '</td>' +
                '<td class="py-2 px-3 text-right font-bold text-slate-600">' + ev.stage1Score.toFixed(1) + '%</td>' +
                '<td class="py-2 px-3 text-right font-black text-blue-800">' + ev.stage2Score.toFixed(1) + '%</td>' +
                '<td class="py-2 px-3 text-right font-bold text-slate-800">' + u.cutPct.toFixed(1) + '%</td>' +
                '<td class="py-2 px-3 text-center font-black ' + (ev.prob >= 75 ? 'text-emerald-700' : (ev.prob >= 52 ? 'text-blue-700' : 'text-rose-700')) + '">' + ev.combinedLabel + ' ' + ev.prob + '%</td>' +
              '</tr>';
            }).join('') +
          '</tbody>' +
        '</table>';

      var yrs = ['22', '23', '24', '25', '26'];
      document.getElementById('report-ch3-rates-grid').innerHTML = targetEvals.map(function(ev) {
        var u = ev.u;
        var maxRate = Math.max.apply(null, u.rates5yr.concat([10]));
        var avgRate = (u.rates5yr.reduce(function(a, b) { return a + b; }, 0) / 5).toFixed(1);
        var colsHtml = u.rates5yr.map(function(r, idx) {
          var hPct = Math.max(15, Math.round((r / maxRate) * 100));
          var barCol = idx === 4 ? 'bg-blue-600' : 'bg-slate-400';
          return '<div class="flex flex-col items-center gap-1 flex-1">' +
            '<span class="text-[10px] font-black text-slate-800">' + r.toFixed(1) + '</span>' +
            '<div class="w-full h-20 bg-slate-100 rounded-lg flex items-end p-1">' +
              '<div class="w-full rounded-md ' + barCol + '" style="height:' + hPct + '%"></div>' +
            '</div>' +
            '<span class="text-[10px] font-bold text-slate-500">\'' + yrs[idx] + '</span>' +
          '</div>';
        }).join('');

        return '<div class="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5 print-avoid-break">' +
          '<div class="flex items-start justify-between gap-1">' +
            '<div><span class="text-[10px] font-black text-indigo-700">' + u.group + ' · ' + u.region + '</span><h4 class="text-sm font-black text-slate-900">' + u.name + '</h4><p class="text-[11px] font-bold text-slate-600">' + u.deptName + '</p></div>' +
            '<span class="px-2 py-0.5 rounded bg-sky-50 text-sky-900 text-[10px] font-black">5년평균 ' + avgRate + ':1</span>' +
          '</div>' +
          '<div class="flex items-end gap-1.5 pt-1">' + colsHtml + '</div>' +
          '<div class="flex items-center justify-between text-[11px] bg-slate-50 rounded-xl px-2.5 py-1.5 font-bold text-slate-700">' +
            '<span>모집인원 ' + u.quota + '명</span>' +
            '<span class="text-emerald-700 font-black">전년 충원율 ' + u.addPassPct + '%</span>' +
          '</div>' +
        '</div>';
      }).join('');

      document.getElementById('report-ch4-cards').innerHTML = targetEvals.map(function(ev, idx) {
        var u = ev.u;
        var badgeCls = ev.prob >= 75 ? 'bg-emerald-100 text-emerald-900' : (ev.prob >= 52 ? 'bg-blue-100 text-blue-900' : 'bg-rose-100 text-rose-800');
        var engArr = Array.isArray(u.engPenalty) ? u.engPenalty : [0, -2, -5, -9, -14];
        return '<div class="rounded-2xl border-2 border-slate-300 bg-white p-4 sm:p-5 space-y-3 print-avoid-break">' +
          '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">' +
            '<div class="flex flex-wrap items-center gap-2">' +
              '<span class="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-black">분석 #' + (idx + 1) + '</span>' +
              '<span class="px-2 py-0.5 rounded bg-indigo-50 text-indigo-800 text-xs font-black">' + u.group + ' · ' + u.termType + ' · ' + u.region + '</span>' +
              '<h4 class="text-base sm:text-lg font-black text-slate-900">' + u.name + ' <span class="text-blue-700">' + u.deptName + '</span></h4>' +
            '</div>' +
            '<span class="px-3 py-1 rounded-xl text-xs font-black ' + badgeCls + '">' + ev.combinedLabel + ' · 예상 확률 ' + ev.prob + '%</span>' +
          '</div>' +

          '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">' +
            '<div class="rounded-xl bg-slate-50 border border-slate-200 p-2.5"><p class="text-[10px] font-bold text-slate-500">1차 환산 → 2차 정밀점</p><p class="text-sm font-black text-slate-900 mt-0.5">' + ev.stage1Score.toFixed(1) + '% → <span class="text-blue-700">' + ev.stage2Score.toFixed(1) + '%</span></p></div>' +
            '<div class="rounded-xl bg-slate-50 border border-slate-200 p-2.5"><p class="text-[10px] font-bold text-slate-500">대학 70% 컷 (격차)</p><p class="text-sm font-black ' + (ev.diff >= 0 ? 'text-emerald-700' : 'text-rose-700') + ' mt-0.5">' + u.cutPct.toFixed(1) + '% (' + (ev.diff >= 0 ? '+' : '') + ev.diff.toFixed(1) + 'p)</p></div>' +
            '<div class="rounded-xl bg-slate-50 border border-slate-200 p-2.5"><p class="text-[10px] font-bold text-slate-500">영어 등급별 감점표(1~5)</p><p class="text-xs font-black text-slate-800 mt-1">' + engArr.join(' / ') + '</p></div>' +
            '<div class="rounded-xl bg-slate-50 border border-slate-200 p-2.5"><p class="text-[10px] font-bold text-slate-500">모집정원 · 충원 회전율</p><p class="text-sm font-black text-emerald-800 mt-0.5">' + u.quota + '명 · 충원 ' + u.addPassPct + '%</p></div>' +
          '</div>' +

          '<div class="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1.5 text-xs leading-relaxed">' +
            '<p><strong class="text-indigo-800 font-black">📐 정밀 산식 및 유불리 진단:</strong> ' + ev.formulaText + ' | ' + ev.engImpactText + ' | ' + ev.tamDiffNote + ' | ' + ev.crossNote + '</p>' +
            '<p><strong class="text-emerald-800 font-black">✔ 핵심 강점(유리한 점):</strong> ' + u.pros + '</p>' +
            '<p><strong class="text-rose-800 font-black">⚠ 주의 리스크(불리한 점):</strong> ' + u.cons + '</p>' +
            '<p><strong class="text-blue-800 font-black">🎯 실전 지원 액션 플랜:</strong> ' + u.strategy + (ev.prob < 52 ? ' (현재 컷 대비 부족하므로 동일 군 내 적정·안정 대안 대학과 반드시 교차 비교 후 상향 카드로만 활용하세요.)' : ' (충원율 ' + u.addPassPct + '% 감안 시 추합권 이상 안정적 접근이 가능합니다.)') + '</p>' +
          '</div>' +
        '</div>';
      }).join('');

      var opt3 = lastStage2Final3;
      document.getElementById('report-ch5-final3').innerHTML =
        '<div class="overflow-x-auto rounded-2xl border border-slate-300">' +
          '<table class="w-full text-left text-xs border-collapse">' +
            '<thead><tr class="bg-slate-900 text-white font-black">' +
              '<th class="py-2.5 px-3">모집군</th>' +
              '<th class="py-2.5 px-3">선정 구분</th>' +
              '<th class="py-2.5 px-3">대학명 · 학과</th>' +
              '<th class="py-2.5 px-3 text-right">2차 정밀점 / 70% 컷</th>' +
              '<th class="py-2.5 px-3">적용 산식</th>' +
              '<th class="py-2.5 px-3 text-center">최종 예측</th>' +
            '</tr></thead>' +
            '<tbody class="divide-y divide-slate-200">' +
              ['가군', '나군', '다군'].map(function(g) {
                var ev = opt3[g];
                if (!ev) return '';
                return '<tr>' +
                  '<td class="py-2.5 px-3 font-black text-indigo-900">' + g + '</td>' +
                  '<td class="py-2.5 px-3 font-bold text-slate-600">' + (ev.fromAutoFill ? 'AI 군 보완 추천' : '학생 포트폴리오 확정') + '</td>' +
                  '<td class="py-2.5 px-3 font-black text-slate-900">' + ev.u.name + ' ' + ev.u.deptName + '</td>' +
                  '<td class="py-2.5 px-3 text-right font-black text-blue-800">' + ev.stage2Score.toFixed(1) + '% / ' + ev.u.cutPct.toFixed(1) + '%</td>' +
                  '<td class="py-2.5 px-3 text-[11px] text-slate-700">' + ev.formulaText + '</td>' +
                  '<td class="py-2.5 px-3 text-center font-black ' + (ev.prob >= 75 ? 'text-emerald-700' : (ev.prob >= 52 ? 'text-blue-700' : 'text-rose-700')) + '">' + ev.combinedLabel + ' ' + ev.prob + '%</td>' +
                '</tr>';
              }).join('') +
            '</tbody>' +
          '</table>' +
        '</div>';

      var ai4 = getAiDistinctPicks(scoreInfo).map(function(u) { return evaluateStage2Deep(u, scoreInfo); });
      var passInOpt3 = ['가군', '나군', '다군'].filter(function(g) { return opt3[g] && opt3[g].prob >= 52; }).length;

      document.getElementById('report-ch6-ai-wrap').innerHTML =
        '<div class="overflow-x-auto rounded-2xl border border-emerald-300">' +
          '<table class="w-full text-left text-xs border-collapse">' +
            '<thead><tr class="bg-emerald-900 text-white font-black">' +
              '<th class="py-2.5 px-3">추천 순위</th>' +
              '<th class="py-2.5 px-3">모집군 · 대학명 · 학과</th>' +
              '<th class="py-2.5 px-3 text-right">2차 정밀점 / 70% 컷</th>' +
              '<th class="py-2.5 px-3">추천 사유 (유불리 핵심)</th>' +
              '<th class="py-2.5 px-3 text-center">예측 판정</th>' +
            '</tr></thead>' +
            '<tbody class="divide-y divide-emerald-100 bg-emerald-50/20">' +
              ai4.map(function(ev, i) {
                return '<tr>' +
                  '<td class="py-2 px-3 font-black text-emerald-900">AI 추천 ' + (i + 1) + '</td>' +
                  '<td class="py-2 px-3 font-black text-slate-900">[' + ev.u.group + '] ' + ev.u.name + ' ' + ev.u.deptName + '</td>' +
                  '<td class="py-2 px-3 text-right font-black text-emerald-800">' + ev.stage2Score.toFixed(1) + '% / ' + ev.u.cutPct.toFixed(1) + '%</td>' +
                  '<td class="py-2 px-3 text-[11px] text-slate-700">' + ev.formulaText + ' · ' + ev.engImpactText + '</td>' +
                  '<td class="py-2 px-3 text-center font-black text-emerald-800">' + ev.combinedLabel + ' ' + ev.prob + '%</td>' +
                '</tr>';
              }).join('') +
            '</tbody>' +
          '</table>' +
        '</div>' +
        '<div class="rounded-2xl bg-slate-900 text-slate-100 p-4 sm:p-5 space-y-2 text-xs leading-relaxed">' +
          '<p class="text-sm font-black text-amber-300">🎓 수석 입시 컨설턴트 종합 총평</p>' +
          '<p>• <strong>성적 구조 평가:</strong> 국·수·탐 평균 백분위 <strong>' + scoreInfo.avgPct.toFixed(1) + '%(환산 ' + scoreInfo.avg.toFixed(2) + '등급)</strong> 기준으로, 단순 평균 반영 대학보다 <strong>강점 영역 가중치가 높거나 최저 영역을 제외하는 대학</strong>을 선택할 때 실제 환산점이 평균 대비 우위를 보입니다.</p>' +
          '<p>• <strong>가·나·다군 원서 포트폴리오 균형:</strong> 최종 추천 3장 조합(가군·나군·다군 각 1곳) 중 <strong>' + passInOpt3 + '개 군이 합격예측(52% 이상)</strong>으로 설계되었습니다. 다군(충원율 120~190%대)의 높은 추가합격 회전율을 활용해 가·나군 중 1곳은 적정~소신 상향 카드로 배치하는 전략을 권장합니다.</p>' +
          '<p>• <strong>최종 원서 접수 전 체크리스트:</strong> 실제 원서 마감 직전 대학별 최종 모집인원(수시 이월 인원 반영)과 최근 5개년 경쟁률 추이(제3장 참조)를 마지막으로 대조해 경쟁률 급등 학과를 피하면 합격 확률을 더욱 높일 수 있습니다.</p>' +
        '</div>';
    }

    function copyStage2Final3Text() {
      var scoreInfo = computeAverageGrade();
      var lines = [
        '[정시 2차 정밀 환산 & 최종 가·나·다군 3장 원서 조합]',
        '평균 백분위 ' + scoreInfo.avgPct.toFixed(1) + '% · 환산 ' + scoreInfo.avg.toFixed(2) + '등급',
        ''
      ];
      ['가군', '나군', '다군'].forEach(function(g) {
        var ev = lastStage2Final3[g];
        if (ev) {
          lines.push('[' + g + '] ' + ev.u.name + ' ' + ev.u.deptName + ' | 2차환산 ' + ev.stage2Score.toFixed(1) + '% (컷 ' + ev.u.cutPct.toFixed(1) + '%) | ' + ev.combinedLabel + ' ' + ev.prob + '% (' + ev.formulaText + ')');
        }
      });
      copyTextSafely(lines.join('\n'), '최종 가·나·다군 3장 원서 조합 리포트가 복사되었습니다.');
    }

    function copyPortfolioText() {
      if (portfolioIds.length === 0) {
        showToastMessage('먼저 포트폴리오에 대학을 담아주세요.');
        return;
      }
      var scoreInfo = computeAverageGrade();
      var lines = ['[수능애 정시 포트폴리오 요약]', document.getElementById('portfolio-sub-info').textContent, ''];
      portfolioIds.forEach(function(id, i) {
        var u = UNIVS.find(function(x) { return x.id === id; });
        if (!u) return;
        var p = calcUnivPrecision(u, scoreInfo);
        lines.push((i + 1) + '. [' + u.group + '] ' + u.name + ' ' + u.deptName + ' (환산 ' + p.convertedScore.toFixed(1) + '% / 컷 ' + u.cutPct.toFixed(1) + '% · ' + p.combinedLabel + ' ' + p.prob + '%)');
      });
      copyTextSafely(lines.join('\n'), '포트폴리오 요약 텍스트가 클립보드에 복사되었습니다.');
    }

    function runPassSimulation(isManual, scoreInfo) {
      if (!scoreInfo) scoreInfo = computeAverageGrade();
      var box = document.getElementById('sim-cards-box');
      var statusEl = document.getElementById('sim-status-text');
      var badgeEl = document.getElementById('sim-pass-badge');

      if (portfolioIds.length === 0) {
        statusEl.textContent = '포트폴리오 대학 기준 합격 예측';
        badgeEl.textContent = '합격 유력 0/0';
        box.innerHTML = '<p class="text-xs text-slate-500 text-center py-3 bg-white/80 rounded-2xl border border-blue-100">위 포트폴리오에 대학을 담으면 각 대학의 정밀 환산점과 예상 합격 확률이 표시됩니다.</p>';
        if (isManual) showToastMessage('먼저 위 포트폴리오에 대학을 담아주세요.');
        return;
      }

      var passCount = 0;
      box.innerHTML = '';
      portfolioIds.forEach(function(id) {
        var u = UNIVS.find(function(x) { return x.id === id; });
        if (!u) return;
        var p = calcUnivPrecision(u, scoreInfo);
        var verdict = p.combinedLabel, cls = '';
        if (p.prob >= 75) { passCount++; cls = 'bg-emerald-100 text-emerald-800'; }
        else if (p.prob >= 52) { passCount++; cls = 'bg-blue-100 text-blue-800'; }
        else if (p.prob >= 35) { cls = 'bg-amber-100 text-amber-900'; }
        else { cls = 'bg-rose-100 text-rose-800'; }

        var item = document.createElement('div');
        item.onclick = function() { openUnivModal(id); };
        item.className = 'flex items-center justify-between rounded-xl bg-white hover:bg-blue-50/70 border border-blue-200 px-3 py-2 text-xs cursor-pointer transition';
        item.innerHTML =
          '<div class="min-w-0 pr-2"><span class="font-black text-slate-900">' + u.name + '</span> <span class="text-[11px] text-slate-600">(' + u.deptName + ' · ' + u.group + ')</span>' +
          (scoreInfo.hasInput ? '<div class="text-[10px] text-slate-500">환산 ' + p.convertedScore.toFixed(1) + '% / 컷 ' + u.cutPct.toFixed(1) + '%</div>' : '') + '</div>' +
          '<div class="flex items-center gap-1.5 shrink-0"><span class="px-2 py-0.5 rounded-md text-[10px] font-black ' + cls + '">' + verdict + '</span><span class="font-black text-blue-700">' + p.prob + '%</span></div>';
        box.appendChild(item);
      });

      statusEl.textContent = scoreInfo.hasInput ? ('평균 ' + scoreInfo.avgPct.toFixed(1) + '% 정밀환산 기준') : '점수 미입력';
      badgeEl.textContent = '합격 유력 ' + passCount + '/' + portfolioIds.length;
      if (isManual) {
        sendTrainingTelemetry(scoreInfo, portfolioIds);
        showToastMessage('포트폴리오 합격 시뮬레이션이 갱신되었습니다.');
      }
    }

    function renderMySideInCompare(scoreInfo) {
      var myBox = document.getElementById('compare-my-list');
      if (!myBox) return;
      if (portfolioIds.length === 0) { myBox.innerHTML = '<p class="text-slate-400">담은 대학 없음</p>'; return; }
      myBox.innerHTML = portfolioIds.map(function(id, i) {
        var u = UNIVS.find(function(x) { return x.id === id; });
        if (!u) return '';
        var p = calcUnivPrecision(u, scoreInfo);
        return '<div onclick="openUnivModal(\'' + id + '\')" class="font-bold text-slate-800 hover:text-blue-700 cursor-pointer underline decoration-slate-300">' +
          (i + 1) + '. ' + u.name + ' (' + u.group + '·' + p.combinedLabel + ' ' + p.prob + '%)</div>';
      }).join('');
    }

    function renderProsConsCards(containerId, items, theme) {
      var box = document.getElementById(containerId);
      if (!box) return;
      if (theme === 'ai') lastRenderedAiCards = Array.isArray(items) ? items : [];
      else lastRenderedMyCards = Array.isArray(items) ? items : [];
      if (!items || items.length === 0) {
        box.innerHTML = '<p class="text-[11px] text-slate-500 bg-slate-50 rounded-2xl border border-slate-200 p-3">현재 담은 대학이 없습니다.</p>';
        return;
      }
      var cardBg = theme === 'ai' ? 'bg-emerald-50/50 border-emerald-200 hover:border-emerald-400' : 'bg-slate-50 border-slate-200 hover:border-blue-400';
      var srcType = theme === 'ai' ? 'ai' : 'my';
      box.innerHTML = items.map(function(it, idx) {
        return '<div onclick="openCardDetailModal(\'' + srcType + '\', ' + idx + ')" class="rounded-2xl border ' + cardBg + ' p-3.5 space-y-1.5 cursor-pointer transition">' +
          '<div class="flex items-center justify-between gap-1"><span class="text-xs font-black text-slate-900">' + it.title + '</span><span class="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-extrabold text-slate-700">' + (it.badge || '') + '</span></div>' +
          '<p class="text-[11px] text-emerald-800 leading-snug"><strong class="font-black">✔ 장점:</strong> ' + it.pros + '</p>' +
          '<p class="text-[11px] text-rose-800 leading-snug"><strong class="font-black">⚠ 단점·리스크:</strong> ' + it.cons + '</p>' +
          (it.action ? '<div class="rounded-xl bg-blue-50/90 border border-blue-200/80 px-2.5 py-1.5 text-[11px] text-blue-950 leading-snug"><strong class="font-black text-blue-700">🎯 AI 방향 제시:</strong> ' + it.action + '</div>' : '') +
        '</div>';
      }).join('');
    }

    function openCardDetailModal(srcType, idx) {
      var list = srcType === 'ai' ? lastRenderedAiCards : lastRenderedMyCards;
      var item = list && list[idx];
      if (item && item.univId) openUnivModal(item.univId);
    }

    function getAiLessonsPromptSuffix() {
      return '\n[24시간 자가학습 교정 규칙]\n' + distilledAiLessons.map(function(l, i) { return (i + 1) + '. ' + l; }).join('\n');
    }

    async function callGenerativeAI(sysPrompt, userPrompt) {
      if (aiConfig.provider === 'openai') {
        var oRes = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + aiConfig.apiKey },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [{ role: 'system', content: sysPrompt }, { role: 'user', content: userPrompt }],
            temperature: 0.4
          })
        });
        var oData = await oRes.json();
        return { text: (oData && oData.choices && oData.choices[0] && oData.choices[0].message && oData.choices[0].message.content) || '' };
      }
      for (var i = 0; i < GEMINI_MODEL_CANDIDATES.length; i++) {
        try {
          var m = GEMINI_MODEL_CANDIDATES[i];
          var gRes = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent?key=' + encodeURIComponent(aiConfig.apiKey), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: sysPrompt + '\n\n' + userPrompt }] }],
              generationConfig: { temperature: 0.4 }
            })
          });
          var gData = await gRes.json();
          var txt = gData && gData.candidates && gData.candidates[0] && gData.candidates[0].content && gData.candidates[0].content.parts && gData.candidates[0].content.parts[0] && gData.candidates[0].content.parts[0].text;
          if (txt) return { text: txt };
        } catch (e) {}
      }
      throw new Error('AI API 응답 없음');
    }

    async function runAiUniversityComparison() {
      if (!aiConfig.apiKey) autoLoadApiKey(false);
      var scoreInfo = computeAverageGrade();
      var btn = document.getElementById('btn-run-ai-compare');
      var modeTag = document.getElementById('ai-compare-mode-tag');
      var aiListBox = document.getElementById('compare-ai-list');
      var summaryBox = document.getElementById('compare-summary-box');

      renderMySideInCompare(scoreInfo);

      var myUnivs = portfolioIds.map(function(id) { return UNIVS.find(function(x) { return x.id === id; }); }).filter(Boolean);
      var aiPicks = getAiDistinctPicks(scoreInfo);

      function toCard(u) {
        var p = calcUnivPrecision(u, scoreInfo);
        return {
          univId: u.id,
          title: u.name + ' · ' + u.deptName,
          badge: u.group + ' · ' + p.combinedLabel + '(' + p.prob + '%)',
          pros: u.pros,
          cons: u.cons,
          action: u.strategy
        };
      }

      var myCards = myUnivs.map(toCard);
      var aiCards = aiPicks.map(toCard);

      aiListBox.innerHTML = aiPicks.map(function(u, i) {
        var p = calcUnivPrecision(u, scoreInfo);
        return '<div onclick="openUnivModal(\'' + u.id + '\')" class="font-bold hover:text-blue-700 cursor-pointer underline decoration-emerald-300">' + (i + 1) + '. ' + u.name + ' ' + u.deptName + ' (' + u.group + '·' + p.combinedLabel + ' ' + p.prob + '%)</div>';
      }).join('');

      var lessonSummary = distilledAiLessons.slice(0, 2).map(function(l, idx) { return '• 교정규칙 ' + (idx + 1) + ': ' + l; }).join('\n');
      summaryBox.textContent =
        '1. 정밀 환산 기준: 평균 백분위 ' + scoreInfo.avgPct.toFixed(1) + '% (환산 ' + scoreInfo.avg.toFixed(2) + '등급 · 보정 v' + (trainerParams.version || 1) + ')\n' +
        '2. 학생 선택(' + myUnivs.length + '곳) vs AI 군별 균형 추천(' + aiPicks.length + '곳: 서로 다른 4개 대학 가·나·다군 조합)\n' +
        lessonSummary;

      renderProsConsCards('my-pros-cons-box', myCards, 'my');
      renderProsConsCards('ai-pros-cons-box', aiCards, 'ai');
      if (modeTag) modeTag.textContent = aiConfig.apiKey ? '⏳ AI 분석 중...' : '✅ 24H 보정 기준 비교 완료';

      if (!aiConfig.apiKey) return;
      btn.disabled = true;
      btn.textContent = '⏳ AI 분석 중...';
      try {
        var sys = '대한민국 정시 입시 컨설턴트입니다. 학생 성적에 현실적으로 맞는 대학 위주로만 현실적인 비교 조언을 작성하세요. JSON 형식으로만 답하세요.\n{"comparison":"4줄 핵심 요약"}' + getAiLessonsPromptSuffix();
        var usr = '국어 ' + scoreInfo.effPctKor + '%, 수학 ' + scoreInfo.effPctMath + '%, 영어 ' + scoreInfo.engGrade + '등급, 탐구 ' + scoreInfo.effPctTam + '%\n추천: ' + aiPicks.map(function(u) { return u.name + ' ' + u.deptName; }).join(', ');
        var res = await callGenerativeAI(sys, usr);
        var cleaned = res.text.replace(/```json/gi, '').replace(/```/g, '').trim();
        var objMatch = cleaned.match(/\{[\s\S]*\}/);
        var parsed = JSON.parse(objMatch ? objMatch[0] : cleaned);
        if (parsed && parsed.comparison) summaryBox.textContent = parsed.comparison;
        if (modeTag) modeTag.textContent = '🟢 AI + 24H 교정 완료';
      } catch (e) {
        if (modeTag) modeTag.textContent = '✅ 24H 보정 기준 완료';
      } finally {
        btn.disabled = false;
        btn.textContent = '🤖 상세 비교·장단점 생성';
      }
    }

    function openUnivModal(id) {
      var u = UNIVS.find(function(x) { return x.id === id; });
      if (!u) return;
      var scoreInfo = computeAverageGrade();
      var p = calcUnivPrecision(u, scoreInfo);
      activeModalUnivId = id;

      document.getElementById('modal-term-tag').textContent = u.termType;
      document.getElementById('modal-group-tag').textContent = u.group + ' · ' + u.region;
      document.getElementById('modal-fit-badge').textContent = scoreInfo.hasInput ? ('판정: ' + p.combinedLabel) : '점수 미입력';
      document.getElementById('modal-prob-badge').textContent = scoreInfo.hasInput ? (p.combinedLabel + ' · 예상 확률 ' + p.prob + '%') : ('70% 컷 ' + u.cutPct.toFixed(1) + '%');
      document.getElementById('modal-univ-name').textContent = u.name;
      document.getElementById('modal-univ-major').textContent = u.deptName + ' (' + u.track + ')';

      document.getElementById('modal-univ-cuts').textContent = scoreInfo.hasInput
        ? ('내 환산 ' + p.convertedScore.toFixed(1) + '% / 컷 ' + u.cutPct.toFixed(1) + '% (' + (p.diff >= 0 ? '+' : '') + p.diff.toFixed(1) + ')')
        : ('70% 컷 백분위 ' + u.cutPct.toFixed(1) + '% (약 ' + u.cut + '등급)');
      var engPenNote = Array.isArray(u.engPenalty) ? (' | 영감점[' + u.engPenalty.join('/') + ']') : '';
      var engTableNote = (Array.isArray(u.engGradeScore) ? (' | 영점수[' + u.engGradeScore.slice(0, 5).join('/') + ']') : '') + engPenNote;
      document.getElementById('modal-univ-weights').textContent = '국' + u.wKor + '% · 수' + u.wMath + '% · 영' + u.wEng + '% · 탐' + u.wTam + '%' + engTableNote;
      document.getElementById('modal-univ-quota').textContent = u.quota + '명 모집 · 전년 충원 ' + u.addPassPct + '%';

      var avgR = (u.rates5yr.reduce(function(a, b) { return a + b; }, 0) / u.rates5yr.length).toFixed(1);
      document.getElementById('modal-rate-avg-pill').textContent = '5개년 평균 ' + avgR + ':1';
      var yrs = ['2022', '2023', '2024', '2025', '2026'];
      document.getElementById('modal-rates-5yr-grid').innerHTML = yrs.map(function(yr, idx) {
        var rv = u.rates5yr[idx] || 5.0;
        var qv = u.quotas5yr[idx] || u.quota;
        return '<div class="rounded-xl bg-white border ' + (idx === 4 ? 'border-sky-400 ring-1 ring-sky-200' : 'border-sky-100') + ' p-2 text-center">' +
          '<p class="text-[10px] font-bold text-slate-500">' + yr + '학년도</p>' +
          '<p class="text-sm font-black text-sky-950">' + rv.toFixed(1) + ':1</p>' +
          '<p class="text-[10px] text-slate-400">' + qv + '명</p>' +
        '</div>';
      }).join('');

      document.getElementById('modal-detail-analysis').innerHTML =
        '<p class="text-amber-300">• <strong>🎯 지원 전략:</strong> ' + u.strategy + '</p>' +
        '<p>• <strong>✔ 장점:</strong> ' + u.pros + '</p>' +
        '<p>• <strong>⚠ 리스크:</strong> ' + u.cons + '</p>';

      document.getElementById('univ-detail-modal').classList.remove('hidden');
    }

    function confirmAddFromModal() {
      if (activeModalUnivId && portfolioIds.indexOf(activeModalUnivId) === -1) togglePortfolio(activeModalUnivId);
      closeUnivModal();
    }
    function cancelRemoveFromModal() {
      if (activeModalUnivId) {
        var idx = portfolioIds.indexOf(activeModalUnivId);
        if (idx !== -1) { portfolioIds.splice(idx, 1); renderAll(); }
      }
      closeUnivModal();
    }
    function closeUnivModal() { activeModalUnivId = null; document.getElementById('univ-detail-modal').classList.add('hidden'); }

    function openBatchVerifyModal() {
      var tbody = document.getElementById('batch-verify-tbody');
      tbody.innerHTML = Object.keys(VIRTUAL_STUDENTS).map(function(code) {
        var st = VIRTUAL_STUDENTS[code];
        var avgPct = (st.pctKor + st.pctMath + st.pctTam) / 3;
        var fakeInfo = {
          hasInput: true, avgPct: avgPct, avg: pctToGrade(avgPct),
          effPctKor: st.pctKor, effPctMath: st.pctMath, effPctTam: st.pctTam,
          engGrade: st.eng, tamType: st.tamType, raw: { korSubj: st.korSubj, mathSubj: st.mathSubj }
        };
        var ranked = UNIVS.map(function(u) { return { u: u, p: calcUnivPrecision(u, fakeInfo) }; });
        ranked.sort(function(a, b) {
          var aS = (a.p.prob >= 55 && a.p.prob <= 90) ? 1 : 0;
          var bS = (b.p.prob >= 55 && b.p.prob <= 90) ? 1 : 0;
          if (aS !== bS) return bS - aS;
          return b.u.cutPct - a.u.cutPct;
        });
        var top3 = ranked.slice(0, 3).map(function(it, i) {
          return '<div class="py-0.5"><span class="font-black">' + (i + 1) + '. ' + it.u.name + '</span> ' + it.u.deptName + ' <span class="text-blue-700 font-bold">(' + it.p.combinedLabel + ' ' + it.p.prob + '%)</span></div>';
        }).join('');
        return '<tr class="hover:bg-slate-50">' +
          '<td class="py-2 px-3 font-black">' + st.label + '</td>' +
          '<td class="py-2 px-3 font-bold text-slate-600">' + st.korSubj + st.pctKor + '/' + st.mathSubj + st.pctMath + '/영' + st.eng + '/' + st.tamType + st.pctTam + '</td>' +
          '<td class="py-2 px-3">' + top3 + '</td>' +
          '<td class="py-2 px-3 text-center"><button type="button" onclick="applyVirtualStudent(\'' + code + '\'); closeBatchVerifyModal();" class="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-[11px] font-black cursor-pointer">적용</button></td>' +
        '</tr>';
      }).join('');
      document.getElementById('batch-verify-modal').classList.remove('hidden');
    }
    function closeBatchVerifyModal() { document.getElementById('batch-verify-modal').classList.add('hidden'); }

    function triggerCsvUpload() { var inp = document.getElementById('csv-db-file-input'); if (inp) { inp.value = ''; inp.click(); } }
    function parseCsvRow(line) {
      var result = [];
      var cur = '';
      var inQuotes = false;
      for (var i = 0; i < line.length; i++) {
        var ch = line[i];
        if (ch === '"') {
          if (inQuotes && line[i + 1] === '"') {
            cur += '"';
            i++;
          } else {
            inQuotes = !inQuotes;
          }
        } else if (ch === ',' && !inQuotes) {
          result.push(cur.trim());
          cur = '';
        } else {
          cur += ch;
        }
      }
      result.push(cur.trim());
      return result;
    }

    function csvEscapeCell(val) {
      var s = val === undefined || val === null ? '' : String(val);
      if (s.indexOf(',') !== -1 || s.indexOf('"') !== -1 || s.indexOf('\n') !== -1 || s.indexOf('\r') !== -1) {
        return '"' + s.replace(/"/g, '""') + '"';
      }
      return s;
    }

    function handleCsvFileUpload(evt) {
      var file = evt && evt.target && evt.target.files && evt.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function(e) {
        try {
          var lines = String(e.target.result || '').replace(/^\uFEFF/, '').split(/\r?\n/).filter(function(l) {
            return l.trim().length > 0;
          });
          if (lines.length < 2) throw new Error('행이 부족합니다.');
          var headers = parseCsvRow(lines[0]).map(function(h) { return h.toLowerCase(); });
          var idxMap = {};
          headers.forEach(function(h, i) { idxMap[h] = i; });
          if (idxMap['univ_name'] === undefined) throw new Error('univ_name 헤더가 필요합니다.');

          function numVal(colName, fallback) {
            if (idxMap[colName] === undefined) return fallback;
            var n = parseFloat(cols[idxMap[colName]]);
            return isNaN(n) ? fallback : n;
          }
          function intVal(colName, fallback) {
            if (idxMap[colName] === undefined) return fallback;
            var n = parseInt(cols[idxMap[colName]], 10);
            return isNaN(n) ? fallback : n;
          }
          function strVal(colName, fallback) {
            if (idxMap[colName] === undefined) return fallback;
            var s = (cols[idxMap[colName]] || '').trim();
            return s || fallback;
          }

          var parsed = [];
          for (var r = 1; r < lines.length; r++) {
            var cols = parseCsvRow(lines[r]);
            var name = strVal('univ_name', '');
            if (!name) continue;

            var cutPct = numVal('cut_pct_70', 80);
            var quota = intVal('quota', 40);
            var addPassPct = intVal('add_pass_pct', 85);
            var rate26 = numVal('rate_2026', 5.5);
            var deptName = strVal('dept_name', '주요학과');

            var rawPen = idxMap['eng_penalty_1to5'] !== undefined ? (cols[idxMap['eng_penalty_1to5']] || '') : '';
            var penNums = rawPen
              ? rawPen.split(/[,\s/|]+/).map(function(x) { return parseFloat(x); }).filter(function(n) { return !isNaN(n); })
              : [];
            var engPenalty = penNums.length >= 2 ? penNums : [0, -2, -5, -9, -14];

            parsed.push({
              id: strVal('id', 'csv-' + r),
              name: name,
              group: strVal('group', '가군'),
              region: strVal('region', '서울'),
              termType: strVal('term_type', '4년제'),
              deptName: deptName,
              depts: deptName,
              track: strVal('track', '통합'),
              wKor: numVal('w_kor', 25),
              wMath: numVal('w_math', 30),
              wEng: numVal('w_eng', 0),
              wTam: numVal('w_tam', 25),
              engPenalty: engPenalty,
              bonusType: strVal('bonus_type', 'none'),
              bonusVal: numVal('bonus_val', 0),
              cut: pctToGrade(cutPct),
              cutPct: cutPct,
              quota: quota,
              addPassPct: addPassPct,
              rates5yr: [5.0, 5.2, 5.4, 5.5, rate26],
              quotas5yr: [quota, quota, quota, quota, quota],
              pros: name + ' 모집요강 반영 기준 적용',
              cons: '군별 경쟁률 및 영어 감점 확인 필요',
              strategy: '강점 영역 반영비율을 고려해 포트폴리오에 배치하세요.'
            });
          }
          if (parsed.length === 0) throw new Error('유효한 대학 데이터가 없습니다.');
          UNIVS = parsed;
          isUsingCustomDb = true;
          currentDbLabel = 'CSV 적용 (' + parsed.length.toLocaleString() + '개 학과·대학)';
          try { localStorage.setItem(CUSTOM_DB_KEY, JSON.stringify(parsed)); } catch (se) {}
          syncDbBadge();
          renderAll();
          showToastMessage('총 ' + parsed.length.toLocaleString() + '개 학과·대학 데이터를 적용했습니다.');
        } catch (err) {
          showToastMessage('CSV 오류: ' + err.message);
        }
      };
      reader.readAsText(file, 'UTF-8');
    }

    function downloadCurrentDbCsv() {
      var cols = ['id','univ_name','group','region','term_type','dept_name','track','w_kor','w_math','w_eng','w_tam','eng_penalty_1to5','bonus_type','bonus_val','cut_pct_70','quota','rate_2026','add_pass_pct'];
      var lines = [cols.join(',')];
      UNIVS.forEach(function(u) {
        var penStr = Array.isArray(u.engPenalty) ? u.engPenalty.join(',') : '0,-2,-5,-9,-14';
        var rate26 = (Array.isArray(u.rates5yr) && u.rates5yr.length > 0) ? u.rates5yr[u.rates5yr.length - 1] : 5.5;
        lines.push([
          u.id, u.name, u.group, u.region, u.termType, u.deptName, u.track,
          u.wKor, u.wMath, u.wEng, u.wTam, penStr,
          u.bonusType, u.bonusVal, u.cutPct, u.quota, rate26, u.addPassPct
        ].map(csvEscapeCell).join(','));
      });
      var blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a'); a.href = url; a.download = 'univ_data_2148.csv';
      document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
    }

    function resetToDefaultDb() {
      UNIVS = DEFAULT_UNIVS.slice();
      isUsingCustomDb = false;
      currentDbLabel = '기본 정밀 DB (102개교 · 2,148개 학과)';
      try { localStorage.removeItem(CUSTOM_DB_KEY); } catch (e) {}
      syncDbBadge();
      renderAll();
    }

    function initDatabase() {
      DEFAULT_UNIVS = buildExpandedDatabase();
      try {
        var saved = localStorage.getItem(CUSTOM_DB_KEY);
        if (saved) {
          var arr = JSON.parse(saved);
          if (Array.isArray(arr) && arr.length > 0) {
            UNIVS = arr; isUsingCustomDb = true; currentDbLabel = '저장된 CSV (' + arr.length.toLocaleString() + '개)'; syncDbBadge(); return;
          }
        }
      } catch (e) {}
      UNIVS = DEFAULT_UNIVS.slice();
      syncDbBadge();
    }

    function syncDbBadge() {
      var b = document.getElementById('db-source-badge');
      var rBtn = document.getElementById('btn-reset-default-db');
      if (b) b.textContent = '📊 ' + currentDbLabel;
      if (rBtn) rBtn.classList.toggle('hidden', !isUsingCustomDb);
    }

    function updateTrainerUiStatus(extraNote) {
      var slopeTxt = Number(trainerParams.prob_slope || 11.5).toFixed(1);
      var biasTxt = Number(trainerParams.prob_bias || 62.0).toFixed(1);
      var verTxt = trainerParams.version || 1;
      var srcTxt = trainerParams.source || '기본값';
      var updTxt = trainerParams.updated_at || '기본값';
      var realCnt = Number(trainerParams.real_samples) || 0;

      var pill = document.getElementById('trainer-pill-inline');
      if (pill) {
        pill.textContent = '🤖 자가학습 v' + verTxt + ' · 기울기 ' + slopeTxt + ' · 기준 ' + biasTxt + ' · 규칙 ' + distilledAiLessons.length + '개 (' + srcTxt + ')';
      }
      var syncBtn = document.getElementById('trainer-sync-btn');
      if (syncBtn) {
        syncBtn.textContent = (srcTxt && srcTxt !== '기본값')
          ? ('🤖 자가학습 v' + verTxt + ' 연동됨')
          : '🤖 24시간 자가학습 연동';
      }
      var box = document.getElementById('trainer-status-box');
      if (box) {
        var lessonPreview = distilledAiLessons.slice(0, 4).map(function(l, i) {
          return '  ' + (i + 1) + '. ' + l;
        }).join('\n');
        var statusLines = [
          '• 동기화 출처: ' + srcTxt + (realCnt > 0 ? (' (실데이터 ' + realCnt + '건 학습)') : ''),
          '• 보정 계수: 기울기(prob_slope) ' + slopeTxt + ' · 기준확률(prob_bias) ' + biasTxt + '% · v' + verTxt,
          '• 갱신 시각: ' + updTxt,
          '• 적용 교정 규칙 (' + distilledAiLessons.length + '개):',
          lessonPreview
        ];
        if (extraNote) statusLines.unshift('[' + extraNote + ']');
        box.textContent = statusLines.join('\n');
      }
    }

    function normalizeLessonsList(rawLessons) {
      if (!Array.isArray(rawLessons)) return [];
      return rawLessons.map(function(item) {
        if (typeof item === 'string') return item.trim();
        if (item && typeof item === 'object') {
          var txt = item.lesson || item.rule || item.text || item.content || item.summary || '';
          return String(txt).trim();
        }
        return '';
      }).filter(function(s) { return s.length > 0; });
    }

    function applyTrainerPayload(payload, sourceLabel) {
      var appliedParams = false;
      var appliedLessons = false;
      if (!payload || typeof payload !== 'object') return { appliedParams: false, appliedLessons: false };

      var pObj = (payload.calibration_params && typeof payload.calibration_params === 'object')
        ? payload.calibration_params
        : ((payload.params && typeof payload.params === 'object') ? payload.params : payload);

      var nextSlope = parseFloat(pObj.prob_slope);
      var nextBias = parseFloat(pObj.prob_bias);
      if (!isNaN(nextSlope) && nextSlope >= 1 && nextSlope <= 40) {
        trainerParams.prob_slope = Math.round(nextSlope * 100) / 100;
        appliedParams = true;
      }
      if (!isNaN(nextBias) && nextBias >= 20 && nextBias <= 90) {
        trainerParams.prob_bias = Math.round(nextBias * 100) / 100;
        appliedParams = true;
      }
      if (appliedParams) {
        var ver = parseInt(pObj.version, 10);
        if (!isNaN(ver) && ver > 0) trainerParams.version = ver;
        var minSamp = parseInt(pObj.min_real_samples, 10);
        if (!isNaN(minSamp) && minSamp > 0) trainerParams.min_real_samples = minSamp;
        var realSamp = parseInt(pObj.real_samples || pObj.sample_count || pObj.real_count, 10);
        if (!isNaN(realSamp) && realSamp >= 0) trainerParams.real_samples = realSamp;
        trainerParams.updated_at = String(pObj.updated_at || pObj.timestamp || new Date().toLocaleString('ko-KR'));
        trainerParams.source = sourceLabel;
      }

      var rawLessons = Array.isArray(payload)
        ? payload
        : (payload.lessons || payload.ai_lessons || payload.distilled_lessons || payload.distilledAiLessons || (payload.data && payload.data.lessons));
      var cleanedLessons = normalizeLessonsList(rawLessons);
      if (cleanedLessons.length > 0) {
        distilledAiLessons = cleanedLessons;
        appliedLessons = true;
        if (!appliedParams && (!trainerParams.source || trainerParams.source === '기본값')) {
          trainerParams.source = sourceLabel;
        }
      }
      return { appliedParams: appliedParams, appliedLessons: appliedLessons };
    }

    async function fetchJsonWithTimeout(url, timeoutMs) {
      var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function() { try { ctrl.abort(); } catch (e) {} }, timeoutMs || 8000) : null;
      try {
        var res = await fetch(url, {
          method: 'GET',
          cache: 'no-store',
          signal: ctrl ? ctrl.signal : undefined
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        var txt = await res.text();
        return JSON.parse(txt);
      } finally {
        if (timer) clearTimeout(timer);
      }
    }

    function saveTrainerCache() {
      try {
        localStorage.setItem(TRAINER_CACHE_KEY, JSON.stringify({
          params: trainerParams,
          lessons: distilledAiLessons
        }));
      } catch (e) {}
    }

    function loadTrainerCache() {
      try {
        var raw = localStorage.getItem(TRAINER_CACHE_KEY);
        if (!raw) return;
        var parsed = JSON.parse(raw);
        if (parsed && parsed.params) applyTrainerPayload(parsed.params, parsed.params.source || '로컬 캐시');
        if (parsed && Array.isArray(parsed.lessons)) {
          var cl = normalizeLessonsList(parsed.lessons);
          if (cl.length > 0) distilledAiLessons = cl;
        }
      } catch (e) {}
    }

    async function syncTrainerCalibration(notify) {
      var nowBtn = document.getElementById('trainer-sync-now-btn');
      var saveBtn = document.getElementById('trainer-save-sync-btn');
      if (nowBtn) { nowBtn.disabled = true; nowBtn.textContent = '⏳ 동기화 중...'; }
      if (saveBtn) saveBtn.disabled = true;
      if (notify) updateTrainerUiStatus('보정 계수·교정 규칙을 불러오는 중...');

      var gotParams = false;
      var gotLessons = false;
      var webhookErr = '';
      var ts = Date.now();

      var url = (trainerConfig.webhookUrl || '').trim();
      if (url && /^https?:\/\//i.test(url)) {
        try {
          var sep = url.indexOf('?') === -1 ? '?' : '&';
          var data = await fetchJsonWithTimeout(url + sep + 'action=get_params&t=' + ts, 9000);
          var r1 = applyTrainerPayload(data, 'Apps Script 웹훅');
          gotParams = gotParams || r1.appliedParams;
          gotLessons = gotLessons || r1.appliedLessons;
        } catch (err) {
          webhookErr = (err && err.message) ? err.message : '응답 오류';
        }
      }

      if (!gotParams) {
        try {
          var pJson = await fetchJsonWithTimeout('./calibration_params.json?t=' + ts, 6000);
          var r2 = applyTrainerPayload(pJson, '저장소 JSON');
          gotParams = gotParams || r2.appliedParams;
          gotLessons = gotLessons || r2.appliedLessons;
        } catch (e2) {}
      }
      if (!gotLessons) {
        try {
          var lJson = await fetchJsonWithTimeout('./ai_lessons.json?t=' + ts, 6000);
          var r3 = applyTrainerPayload(lJson, gotParams ? trainerParams.source : '저장소 JSON');
          gotLessons = gotLessons || r3.appliedLessons;
        } catch (e3) {}
      }

      if (gotParams || gotLessons) {
        saveTrainerCache();
        updateTrainerUiStatus('동기화 완료');
        renderAll();
        if (notify) {
          showToastMessage('자가학습 동기화 완료: 기울기 ' + trainerParams.prob_slope + ' · 기준 ' + trainerParams.prob_bias + '% · 교정규칙 ' + distilledAiLessons.length + '개');
        }
      } else {
        var failMsg = webhookErr ? ('웹훅 조회 실패(' + webhookErr + ') · 현재 값 유지') : '외부 보정 데이터 없음 · 기본값 유지';
        updateTrainerUiStatus(failMsg);
        if (notify) showToastMessage(failMsg);
      }

      if (nowBtn) { nowBtn.disabled = false; nowBtn.textContent = '🔄 지금 동기화'; }
      if (saveBtn) saveBtn.disabled = false;
      return gotParams || gotLessons;
    }

    function resetTrainerCalibration() {
      trainerParams = Object.assign({}, DEFAULT_TRAINER_PARAMS);
      distilledAiLessons = DEFAULT_AI_LESSONS.slice();
      try { localStorage.removeItem(TRAINER_CACHE_KEY); } catch (e) {}
      updateTrainerUiStatus('기본 보정 계수로 복원됨');
      renderAll();
      showToastMessage('자가학습 보정 계수를 기본값으로 복원했습니다.');
    }

    function openTrainerSyncModal() {
      document.getElementById('trainer-webhook-input').value = trainerConfig.webhookUrl || '';
      updateTrainerUiStatus();
      document.getElementById('trainer-sync-modal').classList.remove('hidden');
    }
    function closeTrainerSyncModal() { document.getElementById('trainer-sync-modal').classList.add('hidden'); }
    async function saveTrainerSettings() {
      trainerConfig.webhookUrl = (document.getElementById('trainer-webhook-input').value || '').trim();
      try { localStorage.setItem(TRAINER_CFG_KEY, JSON.stringify(trainerConfig)); } catch (e) {}
      await syncTrainerCalibration(true);
      closeTrainerSyncModal();
    }

    function sendTrainingTelemetry(scoreInfo, ids) {
      if (!trainerConfig.webhookUrl || !scoreInfo || !scoreInfo.hasInput) return;
      try {
        fetch(trainerConfig.webhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            source_type: 'SIM_LOG',
            avg_pct: scoreInfo.avgPct,
            eng_grade: scoreInfo.engGrade,
            portfolio_ids: ids
          })
        });
      } catch (e) {}
    }

    function openApiKeyModal() {
      document.getElementById('api-provider-select').value = aiConfig.provider || 'gemini';
      document.getElementById('api-key-input').value = aiConfig.apiKey || '';
      document.getElementById('api-key-modal').classList.remove('hidden');
    }
    function closeApiKeyModal() { document.getElementById('api-key-modal').classList.add('hidden'); }
    function updateApiHeaderStatus() {
      var btn = document.getElementById('api-status-btn');
      if (!btn) return;
      if (aiConfig.apiKey) {
        btn.textContent = '🟢 ' + (aiConfig.provider === 'openai' ? 'OpenAI 연결됨' : 'Gemini AI 연결됨');
        btn.className = 'px-2.5 py-1.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-950 text-xs font-extrabold transition cursor-pointer whitespace-nowrap';
      } else {
        btn.textContent = '⚙️ AI API 키 설정 (기본모드)';
        btn.className = 'px-2.5 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-extrabold transition cursor-pointer whitespace-nowrap';
      }
    }
    function saveApiKeySettings() {
      aiConfig.provider = document.getElementById('api-provider-select').value;
      aiConfig.apiKey = (document.getElementById('api-key-input').value || '').trim();
      try { localStorage.setItem(API_STORAGE_KEY, JSON.stringify(aiConfig)); } catch (e) {}
      updateApiHeaderStatus();
      closeApiKeyModal();
      showToastMessage(aiConfig.apiKey ? 'API 키가 저장되었습니다.' : '기본모드로 설정되었습니다.');
    }
    function clearApiKey() {
      aiConfig.apiKey = '';
      document.getElementById('api-key-input').value = '';
      try { localStorage.removeItem(API_STORAGE_KEY); } catch (e) {}
      updateApiHeaderStatus();
      showToastMessage('저장된 API 키를 삭제했습니다.');
    }
    function autoLoadApiKey(notify) {
      var foundKey = '', foundProv = 'gemini';
      for (var i = 0; i < STORAGE_KEYS_TO_SCAN.length; i++) {
        var raw = localStorage.getItem(STORAGE_KEYS_TO_SCAN[i]);
        if (!raw) continue;
        try {
          var parsed = JSON.parse(raw);
          if (parsed && parsed.apiKey) { foundKey = parsed.apiKey; foundProv = parsed.provider || 'gemini'; break; }
        } catch (e) {
          if (raw.indexOf('AIza') === 0 || raw.indexOf('sk-') === 0) {
            foundKey = raw.trim();
            foundProv = raw.indexOf('sk-') === 0 ? 'openai' : 'gemini';
            break;
          }
        }
      }
      if (foundKey) {
        aiConfig = { provider: foundProv, apiKey: foundKey };
        var inp = document.getElementById('api-key-input');
        var sel = document.getElementById('api-provider-select');
        if (inp) inp.value = foundKey;
        if (sel) sel.value = foundProv;
        updateApiHeaderStatus();
        if (notify) showToastMessage('저장된 ' + (foundProv === 'openai' ? 'OpenAI' : 'Gemini') + ' API 키를 불러왔습니다.');
      } else if (notify) {
        showToastMessage('저장된 API 키가 없어 기본모드로 동작합니다.');
      }
    }

    function uecSyncFromTopScores() {
      if (typeof computeAverageGrade !== 'function') return;
      var info = computeAverageGrade();
      if (!info || !info.hasInput) return;
      var kEl = document.getElementById('uec-kor');
      var mEl = document.getElementById('uec-math');
      var eEl = document.getElementById('uec-eng');
      var tEl = document.getElementById('uec-tam');
      if (kEl && info.effPctKor > 0) kEl.value = Math.round(info.effPctKor * 10) / 10;
      if (mEl && info.effPctMath > 0) mEl.value = Math.round(info.effPctMath * 10) / 10;
      if (eEl && info.engGrade > 0) eEl.value = info.engGrade;
      if (tEl && info.effPctTam > 0) tEl.value = Math.round(info.effPctTam * 10) / 10;
      runUecCalc();
    }

    function runUecCalc() {
      var kor = parseFloat(document.getElementById('uec-kor')?.value) || 0;
      var math = parseFloat(document.getElementById('uec-math')?.value) || 0;
      var engG = Math.min(9, Math.max(1, parseInt(document.getElementById('uec-eng')?.value, 10) || 1));
      var tam = parseFloat(document.getElementById('uec-tam')?.value) || 0;

      var wKor = parseFloat(document.getElementById('uec-w-kor')?.value) || 0;
      var wMath = parseFloat(document.getElementById('uec-w-math')?.value) || 0;
      var wEng = parseFloat(document.getElementById('uec-w-eng')?.value) || 0;
      var wTam = parseFloat(document.getElementById('uec-w-tam')?.value) || 0;
      var wSum = wKor + wMath + wEng + wTam || 100;

      var engGradePctMap = { 1: 96, 2: 89, 3: 77, 4: 60, 5: 40, 6: 23, 7: 11, 8: 4, 9: 1 };
      var engPct = engGradePctMap[engG] || 60;

      var weighted = (kor * wKor + math * wMath + engPct * wEng + tam * wTam) / wSum;

      var penParts = String(document.getElementById('uec-eng-pen')?.value || '0,-2,-5,-9,-14')
        .split(',')
        .map(function(x) { return parseFloat(x.trim()); })
        .filter(function(n) { return !isNaN(n); });
      var penVal = (penParts[engG - 1] !== undefined) ? penParts[engG - 1] : 0;

      var bonus = parseFloat(document.getElementById('uec-bonus')?.value) || 0;
      var cut = parseFloat(document.getElementById('uec-cut')?.value) || 0;

      var finalScore = Math.round((weighted + penVal + bonus) * 100) / 100;
      var diff = Math.round((finalScore - cut) * 100) / 100;
      var verdict = diff >= 2.0 ? '안정' : (diff >= -0.5 ? '적정' : '소신·상향');

      var scoreOut = document.getElementById('uec-score-out');
      var detailOut = document.getElementById('uec-detail-out');
      var diffOut = document.getElementById('uec-diff-out');
      var verdictOut = document.getElementById('uec-verdict-out');

      if (scoreOut) scoreOut.textContent = finalScore.toFixed(2);
      if (detailOut) detailOut.textContent = '(가중 ' + weighted.toFixed(2) + ' · 영감점 ' + penVal + ' · 가산 +' + bonus + ')';
      if (diffOut) diffOut.textContent = (diff >= 0 ? '+' : '') + diff.toFixed(2);
      if (verdictOut) verdictOut.textContent = verdict;
    }

    window.addEventListener('DOMContentLoaded', function() {
      try {
        var tSaved = localStorage.getItem(TRAINER_CFG_KEY);
        if (tSaved) trainerConfig = Object.assign(trainerConfig, JSON.parse(tSaved));
      } catch (e) {}
      loadTrainerCache();
      updateTrainerUiStatus();
      autoLoadApiKey(false);
      populateTamSubjectSelects('과탐');
      initDatabase();
      renderAll();
      runUecCalc();
      syncTrainerCalibration(false);
    });
  </script>
</body>
</html>
