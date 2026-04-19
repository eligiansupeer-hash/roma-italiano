function doGet() {
  var html = HtmlService.createTemplateFromFile('index');
  return html.evaluate().setSandboxMode(HtmlService.SandboxMode.IFRAME);
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

function getRestaurante() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = spreadsheet.getSheetByName('Restaurante');
  var data = sheet.getDataRange().getValues();
  return data;
}

function getPlatos() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = spreadsheet.getSheetByName('Platos');
  var data = sheet.getDataRange().getValues();
  return data;
}

function getBebidas() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = spreadsheet.getSheetByName('Bebidas');
  var data = sheet.getDataRange().getValues();
  return data;
}