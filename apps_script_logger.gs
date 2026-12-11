function setupTrainingTabs() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  var logSheet = ss.getSheetByName('train_logs');
  if (!logSheet) {
    logSheet = ss.insertSheet('train_logs');
    logSheet.appendRow([
      'timestamp', 'source_type', '국어 선택', '국어 백분위', '수학 선택', '수학 백분위',
      '영어 등급', '탐구 계열', '탐구 백분위', 'univ_id', 'univ_name',
      'dept_name', 'converted_score', 'cut_pct', 'pred_prob', 'tier', 'actual_result'
    ]);
    logSheet.setFrozenRows(1);
  }

  var lessonSheet = ss.getSheetByName('ai_lessons');
  if (!lessonSheet) {
    lessonSheet = ss.insertSheet('ai_lessons');
    lessonSheet.appendRow(['priority', 'lesson_text', 'updated_at']);
    lessonSheet.appendRow([1, '영어 3등급 이하 수험생은 대학별 영어 감점표와 영어 반영비율을 반드시 대조해 감점이 큰 대학은 한 단계 보수적으로 판정할 것.', new Date()]);
    lessonSheet.appendRow([2, '국·수·영·탐 중 1개 영역 백분위가 15점 이상 낮을 경우 우수 3개 영역 반영 대학(top3_best)을 우선 조합해 환산점수 하락을 방어할 것.', new Date()]);
    lessonSheet.setFrozenRows(1);
  }
}

function doPost(e) {
  try {
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var payload = JSON.parse(raw);
    var logs = Array.isArray(payload.logs) ? payload.logs : [payload];

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('train_logs');
    if (!sheet) {
      setupTrainingTabs();
      sheet = ss.getSheetByName('train_logs');
    }

    var nowStr = Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss');
    logs.forEach(function(item) {
      if (!item || !item.univ_id) return;
      sheet.appendRow([
        item.timestamp || nowStr,
        item.source_type || 'PENDING_SIM',
        item.kor_subj || '',
        Number(item.pct_kor) || 0,
        item.math_subj || '',
        Number(item.pct_math) || 0,
        Number(item.eng_grade) || 0,
        item.tam_type || '',
        Number(item.pct_tam) || 0,
        String(item.univ_id || ''),
        String(item.univ_name || ''),
        String(item.dept_name || ''),
        Number(item.converted_score) || 0,
        Number(item.cut_pct) || 0,
        Number(item.pred_prob) || 0,
        String(item.tier || ''),
        item.actual_result !== undefined ? item.actual_result : ''
      ]);
    });

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, saved: logs.length }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var lessonSheet = ss.getSheetByName('ai_lessons');
  var lessons = [];
  if (lessonSheet && lessonSheet.getLastRow() >= 2) {
    var vals = lessonSheet.getRange(2, 2, lessonSheet.getLastRow() - 1, 1).getValues();
    vals.forEach(function(r) {
      if (r[0]) lessons.push(String(r[0]).trim());
    });
  }
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, lessons: lessons }))
    .setMimeType(ContentService.MimeType.JSON);
}
