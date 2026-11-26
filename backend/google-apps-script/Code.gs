/**
 * ============================================================================
 *  Wedding Blessings backend — RINSHAD TP & FAHIDA
 *  Google Apps Script + Google Sheets · free · private · permanent
 * ============================================================================
 *
 *  SETUP (about 5 minutes)
 *   1. Open https://sheets.new and name the spreadsheet, e.g. "Wedding Blessings".
 *   2. Extensions → Apps Script. Delete the sample code, paste this whole file, press Save.
 *   3. Deploy → New deployment → ⚙ (Select type) → Web app
 *        Description:     Blessings
 *        Execute as:      Me
 *        Who has access:  Anyone
 *      Press Deploy → Authorize access (choose your account → Advanced → Go to … → Allow).
 *   4. Copy the "Web app URL" (it ends with /exec) and paste it into
 *        src/config/wedding.ts  →  blessings.appsScriptUrl
 *      then run `npm run build` and upload the new dist/index.html.
 *
 *  • The "Blessings" tab and its columns are created automatically with the first blessing.
 *  • Contact numbers stay in your private sheet — the website only ever receives
 *    name, relation and message.
 *  • Moderation: type FALSE in the "Show on website" column to hide a blessing.
 *  • After changing this code: Deploy → Manage deployments → ✏️ Edit → Version: New version.
 * ============================================================================
 */

const SHEET_NAME = 'Blessings';
const HEADERS = ['Received', 'ID', 'Name', 'Relation', 'Contact (private)', 'Blessing', 'Fingerprint', 'Show on website'];
const COL = { received: 0, id: 1, name: 2, relation: 3, contact: 4, message: 5, fp: 6, visible: 7 };
const LIMITS = { name: [2, 50], relation: [2, 30], message: [5, 500] };
const MAX_PUBLIC = 500; // newest blessings returned to the website
const COOLDOWN_SECONDS = 45; // one blessing per contact number per 45 s
const BURST_LIMIT = 60; // flood protection: max blessings per ~10 minutes

const LINK_RE =
  /(https?:\/\/|www\.|<[^>]*>|\[url|\b[a-z0-9-]+\.(?:com|net|org|info|xyz|ru|top|biz|site|online|link|club|shop|app|io|ly)\b)/i;
const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]*$/u;
const RELATION_RE = /^[\p{L}\p{M}][\p{L}\p{M}\s.&'’()-]*$/u;
const CONTROL_RE = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u200b\u202a-\u202e\u2066-\u2069]/g;

/** GET → public blessings only (never contact numbers). */
function doGet() {
  try {
    return json_({ ok: true, blessings: listPublic_() });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'server', message: 'Could not load blessings.' });
  }
}

/** POST (text/plain JSON) → validate, de-duplicate, rate-limit and save one blessing. */
function doPost(e) {
  let data;
  try {
    data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return json_({ ok: false, error: 'invalid', message: 'Invalid request.' });
  }
  if (!data || typeof data !== 'object') return json_({ ok: false, error: 'invalid', message: 'Invalid request.' });

  // Honeypot: real visitors never fill this hidden field — pretend success, store nothing.
  if (data.company) return json_({ ok: true, blessing: null });

  const name = singleLine_(data.name);
  const relation = singleLine_(data.relation);
  const message = multiLine_(data.message);
  const contact = String(data.contact || '').replace(/[^\d+]/g, '');
  const problem = validate_(name, relation, message, contact);
  if (problem) return json_({ ok: false, error: 'invalid', message: problem });

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) {
    return json_({ ok: false, error: 'busy', message: 'So many blessings at once! Please try again in a moment.' });
  }
  try {
    const cache = CacheService.getScriptCache();
    if (cache.get('rl_' + contact)) {
      return json_({
        ok: false,
        error: 'rate_limited',
        message: 'You have just sent a blessing — please wait a minute before sending another.',
      });
    }
    const burst = Number(cache.get('burst') || 0);
    if (burst >= BURST_LIMIT) {
      return json_({ ok: false, error: 'busy', message: 'So many blessings at once! Please try again in a few minutes.' });
    }

    const sheet = getSheet_();
    const id = /^[A-Za-z0-9_-]{8,64}$/.test(String(data.id || '')) ? String(data.id) : Utilities.getUuid();
    const fp = fingerprint_(name, message);
    const rows = readRows_(sheet);
    for (let i = 0; i < rows.length; i++) {
      if (String(rows[i][COL.id]) === id) return json_({ ok: true, blessing: toPublic_(rows[i]) }); // safe retry
      if (String(rows[i][COL.fp]) === fp) {
        return json_({ ok: false, error: 'duplicate', message: 'This blessing has already been shared. Thank you! ❤️' });
      }
    }

    const received = new Date();
    sheet.appendRow([received, id, cell_(name), cell_(relation), "'" + contact, cell_(message), fp, true]);
    cache.put('rl_' + contact, '1', COOLDOWN_SECONDS);
    cache.put('burst', String(burst + 1), 600);
    return json_({
      ok: true,
      blessing: { id: id, name: name, relation: relation, message: message, createdAt: received.getTime() },
    });
  } finally {
    lock.releaseLock();
  }
}

function listPublic_() {
  return readRows_(getSheet_())
    .filter(function (r) {
      return r[COL.id] && r[COL.message] && String(r[COL.visible]).toUpperCase() !== 'FALSE';
    })
    .map(toPublic_)
    .sort(function (a, b) {
      return b.createdAt - a.createdAt;
    })
    .slice(0, MAX_PUBLIC);
}

function toPublic_(r) {
  const t = r[COL.received] instanceof Date ? r[COL.received].getTime() : new Date(r[COL.received]).getTime();
  return {
    id: String(r[COL.id]),
    name: String(r[COL.name]),
    relation: String(r[COL.relation]),
    message: String(r[COL.message]),
    createdAt: isNaN(t) ? 0 : t,
  };
}

function readRows_(sheet) {
  const last = sheet.getLastRow();
  return last < 2 ? [] : sheet.getRange(2, 1, last - 1, HEADERS.length).getValues();
}

function getSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function validate_(name, relation, message, contact) {
  if (name.length < LIMITS.name[0] || name.length > LIMITS.name[1] || !NAME_RE.test(name)) {
    return 'Please enter a valid name (letters only, 2–50 characters).';
  }
  if (relation.length < LIMITS.relation[0] || relation.length > LIMITS.relation[1] || !RELATION_RE.test(relation)) {
    return 'Please enter a valid relation.';
  }
  if (!/^\+[1-9]\d{6,14}$/.test(contact)) return 'Please enter a valid contact number with country code.';
  if (message.length < LIMITS.message[0] || message.length > LIMITS.message[1]) {
    return 'Please write a blessing of 5–500 characters.';
  }
  if (LINK_RE.test(name + ' ' + relation + ' ' + message)) return "Links and web addresses can't be included in blessings.";
  return '';
}

function singleLine_(value) {
  return String(value || '').normalize('NFC').replace(CONTROL_RE, '').replace(/\s+/g, ' ').trim();
}

function multiLine_(value) {
  return String(value || '')
    .normalize('NFC')
    .replace(CONTROL_RE, '')
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t\f\v]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** Stops text such as "=SUM(…)" from being treated as a spreadsheet formula. */
function cell_(text) {
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function fingerprint_(name, message) {
  // Letters, marks (Malayalam vowel signs) and digits only — emoji variation selectors are ignored.
  const norm = function (s) {
    return s
      .toLowerCase()
      .replace(/[\ufe00-\ufe0f]/g, '')
      .replace(/[^\p{L}\p{M}\p{N}]+/gu, '');
  };
  const bytes = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    norm(name) + '|' + norm(message),
    Utilities.Charset.UTF_8
  );
  return bytes
    .slice(0, 12)
    .map(function (b) {
      return ('0' + (b & 0xff).toString(16)).slice(-2);
    })
    .join('');
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
