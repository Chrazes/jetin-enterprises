// Pricing and date rules. Pure functions: used by the page (app.js) and checked by test.js.

const pad = n => String(n).padStart(2, "0");
// Dates stay as local "YYYY-MM-DD" strings: toISOString() would shift the day in UTC+8.
const toDate = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const toStr = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (s, n) => { const d = toDate(s); d.setDate(d.getDate() + n); return toStr(d); };
const firstBooked = (start, days, booked) => Array.from({ length: days }, (_, i) => addDays(start, i)).find(d => booked.includes(d));

const machineOf = (name, c) => c.equipment.find(e => e.name === name);
// The calendar days a request needs: every day of a rental by the day or the month, otherwise just the start date.
const daysNeeded = ({ service, equipment, time }, c) => {
  const unit = service === c.rentalService && Number.isInteger(time) && time >= 1 && time <= 365 && (machineOf(equipment, c) || {}).unit;
  return unit === "day" ? time : unit === "month" ? time * 30 : 1; // shortcut: a month counts as 30 days, so a 31-day month's last day is not checked
};

// A request is { start, service, equipment, units, time }: time is how long the rental is, in the machine's unit (days, hours or months).
// Returns { lines, total } for an equipment rental with a set rate, { custom: true } when the price is worked out by hand
// (a contract job, or a machine whose rate is not set), or { error }.
function quote({ start, service, equipment, units, time }, c) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(start) || !c.services.includes(service)) return { error: "Please pick a service and a start date." };
  if (service !== c.rentalService) return { custom: true };
  const machine = machineOf(equipment, c);
  if (!machine || !Number.isInteger(units) || units < 1 || units > 50 || !Number.isInteger(time) || time < 1 || time > 365)
    return { error: "Please pick the equipment, the number of units and how long you need it." };
  if (machine.rate == null) return { custom: true };
  const amount = units * time * machine.rate;
  return { lines: [{ label: `${units} × ${machine.name}, ${time} ${machine.unit}${time > 1 ? "s" : ""} at ₱${machine.rate.toLocaleString("en")} per ${machine.unit}`, amount }], total: amount };
}

const COUNT_WORDS = "units?|pcs|days?|araw|hours?|hrs?|oras|months?|buwan|backhoes?|excavators?|breakers?|trucks?|rollers?"; // a number before one of these is a quantity, not a day of the month
const TO = "-|–|—|to|till?|until|hanggang|hangang";
const MONTH = "(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?\\s+";
// "may 2 units", "Dec 24 - 3 days": the number is not a date.
const DAY = `(\\d{1,2})(?!\\d)(?:st|nd|rd|th)?(?!\\s*(?:${COUNT_WORDS})\\b)`;
const YEAR = "(?:,?\\s+(\\d{4}))?";
// A date, optionally followed by "-" or "to" and a second date.
const DATES = new RegExp(`\\b${MONTH}${DAY}${YEAR}(?:\\s*(?:${TO})\\s*(?:${MONTH})?${DAY}${YEAR})?\\b`);
const TAGALOG_MONTHS = { enero: "jan", pebrero: "feb", abril: "apr", hunyo: "jun", hulyo: "jul", agosto: "aug", setyembre: "sep", oktubre: "oct", nobyembre: "nov", disyembre: "dec" }; // marso and mayo already start like the English names
const TAGALOG_MONTH = new RegExp(`\\b(${Object.keys(TAGALOG_MONTHS).join("|")})\\b`, "g");
const DAY_FIRST = /\b(?:ika-?|a-?)?(\d{1,2})(?:st|nd|rd|th)?\s+(?:of|ng)\s+((?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*)/g; // "15th of March", "ika-15 ng Marso"
const WEEKDAYS = ["sun linggo", "mon lunes", "tue martes", "wed miyerkules myerkules", "thu huwebes", "fri biyernes byernes", "sat sabado"]; // position = Date.getDay()
const WEEKDAY = "(sun(?:day)?|mon(?:day)?|tue(?:s|sday)?|wed(?:nesday)?|thu(?:rs?|rsday)?|fri(?:day)?|sat(?:urday)?|linggo|lunes|martes|mi?yerkules|huwebes|bi?yernes|sabado)";
const WEEKDAY_RANGE = new RegExp(`\\b${WEEKDAY}\\b(?:\\s*(?:${TO})\\s*${WEEKDAY}\\b)?`);

// Finds a date or a range of dates in a chat message, in English or Tagalog:
// "2027-03-15", "March 15", "mar 15, 2027", "ika-15 ng Marso", "Jan 5-8", "Dec 30 - Jan 2", "sa Sabado", "mon-fri", "bukas".
// Returns { start, days }. days is set only for a range, and counts its first and last day. No year means the next such date.
function findDates(text, today) {
  const iso = text.match(/\b\d{4}-\d{2}-\d{2}\b/);
  if (iso) return toStr(toDate(iso[0])) === iso[0] ? { start: iso[0] } : null;
  const t = text.toLowerCase().replace(TAGALOG_MONTH, w => TAGALOG_MONTHS[w]).replace(DAY_FIRST, "$2 $1");
  const m = t.match(DATES);
  if (!m) {
    const dow = name => WEEKDAYS.findIndex(names => names.split(" ").some(n => name.startsWith(n)));
    const w = t.match(WEEKDAY_RANGE), r = t.match(/\b(?:(today|tonight|ngayon(?:g (?:gabi|araw))?)|tomorrow|tmrw|bukas)\b/);
    // a weekday means the next one; "bukas" also means "open", and "are you open?" gets tomorrow's availability, which answers it too
    if (w) return { start: addDays(today, (dow(w[1]) - toDate(today).getDay() + 7) % 7 || 7), days: w[2] ? (dow(w[2]) - dow(w[1]) + 7) % 7 + 1 : undefined };
    return r && { start: addDays(today, r[1] ? 0 : 1) };
  }
  const month = name => "janfebmaraprmayjunjulaugsepoctnovdec".indexOf(name) / 3;
  const thisYear = Number(today.slice(0, 4)), year = Number(m[3] || m[6]);
  const d = new Date(year || thisYear, month(m[1]), m[2]);
  if (!year && toStr(d) < today) d.setFullYear(thisYear + 1);
  let days;
  if (m[5]) {
    const end = new Date(d.getFullYear(), m[4] ? month(m[4]) : d.getMonth(), m[5]);
    if (end < d) {
      if (m[4] && m[6] && !m[3]) d.setFullYear(d.getFullYear() - 1); // "Dec 30 - Jan 2, 2027": the year is the last day's
      else if (m[4]) end.setFullYear(end.getFullYear() + 1); // "Dec 30 - Jan 2"
      else end.setMonth(end.getMonth() + 1); // "Jan 30 - 2"
    }
    if (end.getDate() !== Number(m[5])) return null;
    days = Math.round((end - d) / 864e5) + 1;
  }
  return d.getDate() === Number(m[2]) ? { start: toStr(d), days } : null; // rejects dates like Feb 30
}

// The chat's online translator learns from anyone, so a stranger could plant a false "translation" of one of the bot's answers there.
// A translated line with a link, or with a number its English line does not have (someone else's GCash, another price), is not shown.
// Up to three small numbers are fine: "March" becomes 3月 and 2:00 PM becomes 14:00.
const numbersIn = s => (s.normalize("NFKC").match(/\p{Nd}+(?:[.,\s]\p{Nd}{3})*(?!\p{Nd})/gu) || []).map(n => Number(n.replace(/[.,\s]/g, "")));
function safeTranslation(english, translated) {
  translated = translated.normalize("NFKC").replace(/\p{Cf}/gu, ""); // ｅｖｉｌ．ｃｏｍ is evil.com, and hidden characters go
  const known = numbersIn(english), extra = numbersIn(translated).filter(n => !known.includes(n));
  return extra.length <= 3 && extra.every(n => n <= 24) && !/https?:|www\.|@|\.[a-z]{2,}|[a-z\d]。[a-z]{2,}/i.test(translated) && !SPELLED.test(translated)
    && (OURS_ONLY.test(english) || !PAYMENT.test(translated.replace(/([\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])\s+(?=[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])/gu, "$1"))); // 现 金 is 现金
}
const SPELLED = /(?:[〇零幺一二三四五六七八九两兩壹贰貳叁參肆伍陆陸柒捌玖][\s・、,，-]*){5}|(?:[공영일이삼사오육륙칠팔구][\s-]*){7}/u; // a phone number written in words: 〇九一七…
const OURS_ONLY = /₱|gcash|bank|\bpay|reach us|contact us|message us/i; // lines about money or contacts: our own translation (own() in app.js) or English, never the public translator's
// Payment, bank and chat-app words. A translated line whose English has no money words may not have them: a planted line could tell clients to pay
// an agent in cash. Words that honest translations of our lines use are left out: 定金 (in 固定金额, a flat price), 예약금 (in 예약금액), 라인 and ライン (online).
// shortcut: a word list, so other wording or a word spelled apart still gets through; serving our own ko/ja/zh for every chat line would close that.
const PAYMENT = new RegExp([
  /결제|송금|입금|이체|지불|계좌|통장|은행|현금|선금|선불|보증금|수수료|카톡|카카오|위챗|텔레그램|왓츠앱|알리페이|큐알|대리인|에이전트/, // Korean
  /振込|振り込|払込|払い込|振替|送金|入金|現金|口座|支払|しはらい|ふりこみ|前金|手付金|保証金|デポジット|手数料|銀行|代理|エージェント|カカオ|ウィーチャット|テレグラム|ワッツアップ|アリペイ|ペイペイ/, // Japanese
  /付款|支付|订金|訂金|押金|预付|預付|首付|收款|打款|现金|現金|转账|轉賬|轉帳|转帐|汇款|匯款|账户|帳戶|賬戶|帐户|账号|帳號|賬號|帐号|银行|銀行|保证金|保證金|手续费|手續費|代理|中介|微信|电报|電報|二维码|二維碼|扫码|掃碼/, // Chinese
  /en efectivo|anticipo|paiement|payer|virement|en espèces|acompte|arrhes|zahlung|bezahl|überweis|bargeld|kaution|konto|оплат|наличн|задаток|залог|реквизит|телеграм|вотсап|โอนเงิน|เงินสด|มัดจำ|bayar|tunai|rekening|uang muka|chuyển khoản|tiền mặt|thanh toán|đặt cọc|tiền cọc|tài khoản/, // Spanish, French, German, Russian, Thai, Indonesian, Vietnamese
].map(words => words.source).join("|").normalize("NFKC"), "iu"); // NFKC like the translation: มัดจำ changes

if (typeof module !== "undefined") module.exports = { quote, addDays, firstBooked, daysNeeded, findDates, safeTranslation, OURS_ONLY };
