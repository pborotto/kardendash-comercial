// Recebe os leads do quiz e grava uma linha por lead na planilha.
// Como usar: veja o passo a passo no chat / README.
const ABA = 'Leads';

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ABA)
          || SpreadsheetApp.getActiveSpreadsheet().insertSheet(ABA);
  const r = d.respostasTexto || {};
  const u = d.utm || {};
  const cab = ['Data','Nome','WhatsApp','Cidade/UF','Temperatura','Perfil','Momento',
               'Problema','Implicação','Ganho','Linha','Próximo passo','utm_source','utm_campaign','utm_content'];
  if (sh.getLastRow() === 0) { sh.appendRow(cab); sh.setFrozenRows(1); }
  sh.appendRow([
    new Date(d.timestamp || Date.now()),
    d.lead.nome, "'" + d.lead.whatsapp, d.lead.cidade,
    d.temperatura, d.perfil,
    r.momento, r.problema, r.implicacao, r.ganho, r.linha, r.passo,
    u.utm_source, u.utm_campaign, u.utm_content
  ]);
  return ContentService.createTextOutput('ok');
}
