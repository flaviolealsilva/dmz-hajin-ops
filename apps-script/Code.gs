/**
 * DMZ Hajin Ops — sincronização com Google Sheets.
 *
 * Como usar (detalhes no README):
 * 1. Crie uma planilha no Google Sheets.
 * 2. Extensões > Apps Script, cole este arquivo e salve.
 * 3. Implantar > Nova implantação > App da Web.
 *    Executar como: Eu. Quem pode acessar: Qualquer pessoa.
 * 4. Copie a URL que termina em /exec e cole no app, na seção "Sincronizar".
 *
 * O app envia o estado inteiro (last-write-wins pelo campo updatedAt).
 * A aba "Estado" guarda o JSON; as abas "Partidas" e "Chaves" são reescritas
 * a cada envio só para você ver e analisar na planilha.
 */

const SHEET_STATE = 'Estado';
const SHEET_LOG = 'Partidas';
const SHEET_KEYS = 'Chaves';

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || 'get';
  if (action !== 'get') return json_({ ok: false, error: 'ação desconhecida' });
  const raw = sheet_(SHEET_STATE).getRange('A1').getValue();
  return json_({ ok: true, state: raw ? JSON.parse(raw) : null });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    if (body.action !== 'push' || !body.state) return json_({ ok: false, error: 'corpo inválido' });
    const incoming = body.state;
    const cell = sheet_(SHEET_STATE).getRange('A1');
    const current = cell.getValue() ? JSON.parse(cell.getValue()) : null;
    if (current && (current.updatedAt || 0) > (incoming.updatedAt || 0)) {
      return json_({ ok: true, kept: 'remote', state: current });
    }
    cell.setValue(JSON.stringify(incoming));
    writeLog_(incoming.log || []);
    writeKeys_(incoming.keys || {});
    return json_({ ok: true, kept: 'incoming' });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function writeLog_(log) {
  const sh = sheet_(SHEET_LOG);
  sh.clearContents();
  const rows = [['#', 'Tipo', 'Minutos', 'XP', 'Dinheiro', 'Extraiu', 'XP/h']];
  log.forEach((r, i) => rows.push([i + 1, r.t, r.m, r.x, r.c, r.e ? 'Sim' : 'Morreu', r.m ? Math.round(r.x / r.m * 60) : '']));
  sh.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
  if (log.length) {
    const n = log.length + 1;
    sh.getRange(n + 2, 1, 4, 2).setValues([
      ['Total de minutos', '=SUM(C2:C' + n + ')'],
      ['XP por hora', '=IFERROR(SUM(D2:D' + n + ')/SUM(C2:C' + n + ')*60,0)'],
      ['Dinheiro por hora', '=IFERROR(SUM(E2:E' + n + ')/SUM(C2:C' + n + ')*60,0)'],
      ['Taxa de exfil', '=IFERROR(COUNTIF(F2:F' + n + ',"Sim")/' + log.length + ',0)']
    ]);
  }
}

function writeKeys_(keys) {
  const sh = sheet_(SHEET_KEYS);
  sh.clearContents();
  const rows = [['Chave', 'Tenho']];
  Object.keys(keys).forEach(k => rows.push([k, keys[k] ? 'Sim' : 'Não']));
  sh.getRange(1, 1, rows.length, 2).setValues(rows);
}

function sheet_(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
