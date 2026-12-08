/**
 * Mini base de suivi pour le guide 6-2.
 * À coller dans Extensions > Apps Script de ta feuille Google, puis à déployer en application Web.
 *
 * READ_KEY : choisis un mot de passe. Tu le taperas une seule fois sur la page de suivi
 * (stats-coach.html) : sans lui, personne ne peut lire les visites.
 */
const READ_KEY = 'change-moi';

const SHEET_NAME = 'Visites';
const TYPES = ['page', 'joueur', 'visite', 'vu', 'fini', 'temps'];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(['Date', 'Type', 'Joueur', 'Page', 'Détail']);
    sh.setFrozenRows(1);
  }
  return sh;
}

// Texte court, sur une ligne, jamais interprété comme une formule.
function clean_(v, max) {
  let s = String(v == null ? '' : v).replace(/[\r\n\t]/g, ' ').slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// Reçoit les visites envoyées par la page (par paquets).
function doPost(e) {
  let data;
  try { data = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false }); }
  const now = new Date();
  const rows = (Array.isArray(data.h) ? data.h : []).slice(0, 50)
    .filter(h => h && TYPES.indexOf(h.t) >= 0)
    .map(h => [now, h.t, clean_(h.n, 40), clean_(h.p, 40), clean_(h.x, 120)]);
  if (rows.length) {
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sh = sheet_();
      sh.getRange(sh.getLastRow() + 1, 1, rows.length, 5).setValues(rows);
    } finally {
      lock.releaseLock();
    }
  }
  return out_({ ok: true, n: rows.length });
}

// Renvoie toutes les lignes à la page de suivi, si la clé est la bonne.
function doGet(e) {
  if (((e && e.parameter && e.parameter.k) || '') !== READ_KEY) return out_({ error: 'key' });
  const values = sheet_().getDataRange().getValues().slice(1);
  return out_({
    rows: values.map(r => [r[0] instanceof Date ? r[0].toISOString() : String(r[0]), r[1], r[2], r[3], r[4]])
  });
}
