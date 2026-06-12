const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID';

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index').setTitle('Attendance App');
}

function recordAttendance(formData) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheetByName('AttendanceLogs');
  const now = new Date();
  sheet.appendRow([now, formData.type, formData.employeeId]);
  return { success: true, message: 'Saved.' };
}

function setupSheets() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  ensureSheet(ss, 'Employees', ['Employee ID', 'Name', 'Department', 'Email', 'Status', 'Phone', 'Notice Enabled']);
  ensureSheet(ss, 'AttendanceLogs', ['Recorded At', 'Type', 'Employee ID', 'Name', 'Department', 'Date', 'Time', 'Email', 'Note']);
  ensureSheet(ss, 'EmployeeRequests', ['Requested At', 'Status', 'Employee ID', 'Name', 'Department', 'Email', 'Token', 'Processed At', 'Note']);
  ensureSheet(ss, 'Config', ['Key', 'Value']);
}

function ensureSheet(ss, name, headers) {
  const sheet = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sheet.getLastRow() === 0) sheet.appendRow(headers);
}
