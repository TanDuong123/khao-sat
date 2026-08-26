/*
 * Google Apps Script nhận dữ liệu từ chan-doan-doanh-nghiep.html.
 * 1. Mở Google Sheet > Extensions > Apps Script, dán file này.
 * 2. Thay SPREADSHEET_ID, Deploy > New deployment > Web app.
 * 3. Chọn Execute as: Me; Who has access: Anyone, rồi dán URL /exec vào diagnostic.js.
 */
const SPREADSHEET_ID = 'THAY_BANG_ID_GOOGLE_SHEET';
const SHEET_NAME = 'Diagnostic responses';

function doPost(e) {
  const data = JSON.parse(e.postData.contents || '{}');
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const sheet = getResponseSheet_();
    sheet.appendRow([
      new Date(), data.fullName || '', data.company || '', data.title || '',
      data.email || '', data.phone || '', data.companySize || '',
      data.overallScore || '', data.level || '',
      data.dimensions && data.dimensions.workforce || '', data.dimensions && data.dimensions.process || '',
      data.dimensions && data.dimensions.performance || '', data.dimensions && data.dimensions.talent || '',
      data.dimensions && data.dimensions.impact || '', JSON.stringify(data.answers || []),
      JSON.stringify(data.answerDetails || [])
    ]);
  } finally { lock.releaseLock(); }
  return ContentService.createTextOutput(JSON.stringify({ ok:true })).setMimeType(ContentService.MimeType.JSON);
}

function getResponseSheet_() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Submitted at','Họ và tên','Doanh nghiệp','Chức danh','Email','Điện thoại','Quy mô','Overall score','Level','Workforce Foundation','HR Process & Data','Performance Management','Capability & Talent','People → Business Impact','Answer scores','Answer details']);
    sheet.setFrozenRows(1);
  }
  return sheet;
}
