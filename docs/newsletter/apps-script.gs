/** @OnlyCurrentDoc */
// Cole em Extensões > Apps Script na planilha de inscritos.
// Colunas: Data | Nome | E-mail
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var dados = JSON.parse(e.postData.contents);
    var aba = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    var email = String(dados.email || '').trim().toLowerCase();
    if (!email) return responder({ ok: false });

    var linhas = aba.getDataRange().getValues();
    var existe = linhas.some(function (linha) {
      return String(linha[2]).replace(/^'/, '').toLowerCase() === email;
    });
    if (existe) return responder({ ok: true, novo: false });

    aba.appendRow([new Date(), texto(dados.nome), texto(email)]);
    return responder({ ok: true, novo: true });
  } finally {
    lock.releaseLock();
  }
}

// Impede que um valor começado em = + - @ vire fórmula
function texto(valor) {
  var v = String(valor || '');
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function responder(objeto) {
  return ContentService.createTextOutput(JSON.stringify(objeto))
    .setMimeType(ContentService.MimeType.JSON);
}
