// Run: node test.js
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { quote, addDays, firstBooked, daysNeeded, findDates, safeTranslation } = require("./quote.js");
const CONFIG = require("./config.js");

// ---- rental prices (with made-up rates, so these checks do not depend on the real rates in config.js) ----

const c = {
  services: ["Demolition", "Heavy equipment rental"], rentalService: "Heavy equipment rental",
  equipment: [{ name: "Backhoe", unit: "day", rate: 8000 }, { name: "Breaker", unit: "hour", rate: 1500 }, { name: "Roller", unit: "day", rate: null }, { name: "Digger", unit: "month", rate: 250000 }],
};
const rent = (change = {}) => quote({ start: "2027-01-10", service: "Heavy equipment rental", equipment: "Backhoe", units: 1, time: 1, ...change }, c);
assert.equal(rent().total, 8000);
assert.equal(rent({ units: 2, time: 3 }).total, 48000);
assert.equal(rent({ units: 2, time: 3 }).lines[0].label, "2 × Backhoe, 3 days at ₱8,000 per day");
assert.equal(rent({ equipment: "Breaker", time: 6 }).total, 9000); // by the hour
assert.equal(rent({ equipment: "Breaker" }).lines[0].label, "1 × Breaker, 1 hour at ₱1,500 per hour");
assert.equal(rent({ equipment: "Digger", units: 2, time: 3 }).total, 1500000); // by the month
assert.equal(rent({ equipment: "Digger", time: 2 }).lines[0].label, "1 × Digger, 2 months at ₱250,000 per month");
assert.deepEqual(rent({ equipment: "Roller" }), { custom: true }); // no rate set: the price comes with the quotation
assert.deepEqual(rent({ service: "Demolition", equipment: "", units: 0, time: 0 }), { custom: true }); // contract jobs are always quoted by hand
for (const bad of [{ start: "" }, { service: "Plumbing" }, { equipment: "Crane" }, { units: 0 }, { units: 1.5 }, { units: 51 }, { time: 0 }, { time: 366 }]) assert.ok(rent(bad).error, JSON.stringify(bad));
// the calendar days a request needs
assert.equal(daysNeeded({ service: "Heavy equipment rental", equipment: "Backhoe", time: 3 }, c), 3);
assert.equal(daysNeeded({ service: "Heavy equipment rental", equipment: "Breaker", time: 6 }, c), 1); // six hours is one day
assert.equal(daysNeeded({ service: "Heavy equipment rental", equipment: "Digger", time: 2 }, c), 60); // two months
assert.equal(daysNeeded({ service: "Demolition", equipment: "", time: 0 }, c), 1);

// the settings in config.js make sense
assert.ok(CONFIG.services.includes(CONFIG.rentalService));
for (const machine of CONFIG.equipment) {
  assert.ok(["day", "hour", "month"].includes(machine.unit), machine.name);
  assert.ok(machine.name.length <= 40, `${machine.name}: the Google script cuts names after 40 characters`);
  assert.ok(machine.rate === null || (Number.isInteger(machine.rate) && machine.rate > 0), `${machine.name}: a rate is a whole number of pesos, or null`);
}

// ---- dates ----

assert.equal(addDays("2026-12-31", 1), "2027-01-01");
assert.equal(addDays("2028-02-28", 1), "2028-02-29");
assert.equal(firstBooked("2026-12-23", 3, ["2026-12-25"]), "2026-12-25");
assert.equal(firstBooked("2026-12-23", 2, ["2026-12-25"]), undefined);

const today = "2026-11-30"; // a Monday
const dates = text => { const d = findDates(text, today); return d && [d.start, d.days]; };
// "-" and "to" between two dates mean a range, and it counts its first and last day
assert.deepEqual(dates("January 5-8"), ["2027-01-05", 4]);
assert.deepEqual(dates("jan 1 to 3 for 2 units"), ["2027-01-01", 3]);
assert.deepEqual(dates("Jan 1 – 3"), ["2027-01-01", 3]);
assert.deepEqual(dates("jan 30 - feb 2"), ["2027-01-30", 4]);
assert.deepEqual(dates("jan 30-2"), ["2027-01-30", 4]);
assert.deepEqual(dates("Dec 30 - Jan 2"), ["2026-12-30", 4]);
assert.deepEqual(dates("Dec 30 - Jan 2, 2027"), ["2026-12-30", 4]);
assert.deepEqual(dates("March 13th-15th, 2028"), ["2028-03-13", 3]);
assert.deepEqual(dates("Dec 24 - 2 units"), ["2026-12-24", undefined]); // 2 machines, not the 2nd
assert.deepEqual(dates("backhoe on march 15"), ["2027-03-15", undefined]);
assert.equal(dates("feb 27-30"), null);
// Tagalog dates and everyday words
assert.deepEqual(dates("ika-15 ng marso"), ["2027-03-15", undefined]);
assert.deepEqual(dates("15th of march"), ["2027-03-15", undefined]);
assert.deepEqual(dates("enero 5-8"), ["2027-01-05", 4]);
assert.deepEqual(dates("disyembre 24 po"), ["2026-12-24", undefined]);
assert.deepEqual(dates("available ba sa sabado?"), ["2026-12-05", undefined]);
assert.deepEqual(dates("mon-fri 2 backhoes"), ["2026-12-07", 5]);
assert.deepEqual(dates("biyernes hanggang linggo"), ["2026-12-04", 3]);
assert.deepEqual(dates("monday"), ["2026-12-07", undefined]); // not today
assert.deepEqual(dates("may bakante ba bukas?"), ["2026-12-01", undefined]);
assert.deepEqual(dates("ngayong araw"), ["2026-11-30", undefined]);
for (const notADate of ["may 2 units ba kayo", "are you open on sundays", "demolition", "hm po", "feb 30", "march 2027"]) assert.equal(dates(notADate), null, notADate);
assert.equal(dates("is march 15 available?")[0], "2027-03-15");
assert.equal(dates("nov 30")[0], "2026-11-30");
assert.equal(dates("April 2nd, 2028")[0], "2028-04-02");
assert.equal(dates("2027-04-02 please")[0], "2027-04-02");

// ---- the Google script (backend/booking-script.js) ----

const backend = require("./backend/booking-script.js");

// it must use the same settings and give the same answers as the website
assert.deepEqual([backend.COMPANY, backend.SERVICES, backend.RENTAL_SERVICE, backend.EQUIPMENT], [CONFIG.name, CONFIG.services, CONFIG.rentalService, CONFIG.equipment]);
const priced = { ...CONFIG, equipment: CONFIG.equipment.map((machine, i) => ({ ...machine, rate: 1000 * (i + 1) })) };
for (const settings of [CONFIG, priced]) for (const service of CONFIG.services) for (const equipment of [...CONFIG.equipment.map(m => m.name), "Crane"]) for (const units of [0, 1, 3, 51]) for (const time of [1, 5, 400]) {
  const request = { start: "2027-01-10", service, equipment, units, time };
  assert.deepEqual(backend.quote(request, settings), quote(request, settings));
  assert.equal(backend.daysNeeded(request, settings), daysNeeded(request, settings));
}

// no request without a name and a phone number: the form checks it too, because without the script the visitor sends the request by hand
const formHtml = require("node:fs").readFileSync("index.html", "utf8");
const accepts = (field, value) => {
  const input = formHtml.match(new RegExp(`<input[^>]* name="${field}"[^>]*>`))[0];
  assert.ok(input.includes(" required "), field);
  return new RegExp(`^(?:${input.match(/ pattern="([^"]+)"/)[1]})$`, "v").test(value);
};
for (const [field, value, ok] of [["guest", "Niño", true], ["guest", "   ", false], ["mobile", "0917 000 0000", true], ["mobile", "+63 (917) 000-0000", true], ["mobile", "-------", false], ["mobile", "call me", false], ["mobile", "123 456", false]])
  assert.equal(accepts(field, value), ok, `${field}: ${value}`);

// nothing in a request is trusted
const good = {
  start: "2027-03-13", service: CONFIG.rentalService, equipment: CONFIG.equipment[0].name, units: 2, time: 3, place: "Brgy. Ugong, Valenzuela City",
  name: "Ma. Cristina Dela Cruz-Niño", mobile: "+63 917 000 0000", email: "Client@Example.com", notes: "=IMPORTXML(1)", shownTotal: null,
};
const refused = change => backend.validate({ ...good, ...change }, today).error;
assert.equal(backend.validate({ ...good, name: "Visit evil.com J.P. Cruz" }, today).request.name, "Visit evil. com J. P. Cruz"); // a name cannot put a link in the email
assert.equal(backend.validate(good, today).request.email, "client@example.com");
for (const change of [
  { start: "2026-11-29" }, { start: "2027-02-30" }, { start: "2029-01-01" }, { service: "Plumbing" }, { equipment: "Crane" }, { units: "2; DROP" }, { time: 400 },
  { place: "" }, { place: "=HYPERLINK(1)" }, { name: "=HYPERLINK(1)" }, { name: "" }, { mobile: "call me" }, { mobile: "" }, { mobile: "-------" }, { mobile: "123 456" }, { email: "nope" }, { email: "a@b.com, victim@x.com" },
]) assert.ok(refused(change), JSON.stringify(change));
const job = backend.validate({ ...good, service: "Demolition", equipment: "anything", units: "x", time: "y" }, today).request; // a contract job needs no equipment
assert.deepEqual([job.equipment, job.units, job.time], ["", 0, 0]);

// the email carries the request, and never what the client typed freely (the location and the job description)
const { request } = backend.validate(good, today);
const waiting = backend.emailFor(request, { custom: true });
for (const part of ["Ma. Cristina", CONFIG.rentalService, `2 × ${CONFIG.equipment[0].name}, 3 days`, "Sat, 13 Mar 2027", "quotation", CONFIG.name]) assert.ok(waiting.body.includes(part), part);
const estimate = backend.emailFor(request, { lines: [{ label: "2 × Backhoe, 3 days at ₱8,000 per day", amount: 48000 }], total: 48000 });
assert.ok(estimate.subject.includes("₱48,000") && estimate.body.includes("Estimate: ₱48,000"));
for (const mail of [waiting, estimate]) assert.ok(!mail.body.includes("IMPORTXML") && !mail.body.includes("Ugong"));

// a whole request, with stand-ins for the Google services the script calls
const sheetRows = [backend.COLUMNS.slice()], fullyBooked = [["Fully booked days"]], sent = [], props = {};
const tabs = {
  "Requests": { insertRowBefore: n => sheetRows.splice(n - 1, 0, []), getRange: row => ({ setValues: v => { sheetRows[row - 1] = v[0]; } }) },
  "Fully booked": { getDataRange: () => ({ getValues: () => fullyBooked }) },
  "Settings": { getRange: () => ({ getValue: () => "owner@example.com" }) },
};
Object.assign(globalThis, {
  SpreadsheetApp: { getActive: () => ({ getSheetByName: name => tabs[name], getSpreadsheetTimeZone: () => "Asia/Manila" }) },
  Utilities: { formatDate: () => today },
  PropertiesService: { getScriptProperties: () => ({ getProperty: k => props[k] ?? null, setProperties: o => Object.assign(props, o) }) },
  MailApp: { sendEmail: m => sent.push(m) },
  ContentService: { createTextOutput: s => ({ setMimeType: () => s }), MimeType: {} },
});

assert.deepEqual(backend.handleRequest(good), { ok: true, custom: true, total: null }); // no rate set yet, so the owner quotes by hand
assert.deepEqual([sent[0].to, sent[0].bcc], ["client@example.com", "owner@example.com"]);
assert.deepEqual([sheetRows[1][1], sheetRows[1][2], sheetRows[1][4], sheetRows[1][13]], ["New", CONFIG.rentalService, 2, "NEEDS A QUOTATION"]);
for (const i of [6, 7, 8, 9, 10, 12]) assert.ok(String(sheetRows[1][i]).startsWith("'"), `column ${i}`); // client text can never run as a formula

assert.deepEqual(JSON.parse(backend.doGet()), { booked: [] });
fullyBooked.push(["2027-03-14"], [""], ["2026-01-01"]); // the owner lists a day; blank rows and past days are ignored
assert.deepEqual(JSON.parse(backend.doGet()), { booked: ["2027-03-14"] });
assert.match(backend.handleRequest(good).error, /fully booked on Sun, 14 Mar 2027/); // three days from the 13th include the 14th
assert.ok(backend.handleRequest({ ...good, service: "Demolition" }).ok); // a contract job only needs its start date to be open
assert.equal(sent.length, 2);

props.sent = JSON.stringify(Array(40).fill("someone@example.com")); // the daily limit is reached: no row, no email
assert.deepEqual(backend.handleRequest({ ...good, start: "2027-05-05" }), { ok: false });
assert.equal(sent.length, 2);

props.sent = JSON.stringify(Array(3).fill("client@example.com")); // one inbox cannot be flooded, also not with ana+1@, ana+2@
assert.deepEqual(backend.handleRequest({ ...good, start: "2027-05-05" }), { ok: false });
assert.deepEqual(backend.handleRequest({ ...good, start: "2027-05-05", email: "client+4@example.com" }), { ok: false });

globalThis.LockService = { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) };
const logged = [], realError = console.error;
console.error = e => logged.push(e);
for (const contents of ["not json", "null", "[]", "x".repeat(5001)]) assert.deepEqual(JSON.parse(backend.doPost({ postData: { contents } })), { ok: false, ...(contents === "[]" && { error: backend.validate([], today).error }) }, contents.slice(0, 9)); // junk gets a plain "no"
console.error = realError;
assert.equal(logged.length, 2); // and only the owner's log has the details

// the chat shows no translation with a planted payment number, price or link
const line = "A 50% down payment is needed, and ₱1,000 per person in March. Check-in is 2:00 PM.";
for (const ok of ["Un acompte de 50 % est requis, et 1 000 ₱ par personne en mars. Arrivée à 14:00.", "需支付50%订金，3月每人₱1,000。入住时间为14:00。"]) assert.ok(safeTranslation(line, ok), ok);
for (const bad of ["50% to GCash 0917 123 4567", "GCash 09 17 12 34 56 7", "GCash ٠٩١٧١٢٣٤٥٦٧", "GCash ０９１７１２３４５６７", "Pay ₱100 per person", "Pay at evil.com", "Pay me@evil"]) assert.ok(!safeTranslation(line, bad), bad);

// ---- translations (lang.js) ----

const { LANGUAGES, TEXT, ASK_LANGUAGE, LANGUAGE_NAMES, languageAsked, writtenIn, readable, CHAT_TEXT } = require("./lang.js"), { OURS_ONLY } = require("./quote.js");
const others = Object.keys(LANGUAGES).filter(code => code !== "en");
const filledIn = text => (text.match(/\{\w+\}/g) || []).sort().join(); // the {parts} the page fills in
const KEPT = [CONFIG.name, "Jetin", "Komatsu", "Hitachi", "Kobelco", "Kawasaki", "Messenger", "Metro Manila"]; // names that are never translated

for (const [english, versions] of Object.entries(TEXT)) for (const code of others) {
  assert.ok(versions[code], `${code} is missing for: ${english}`);
  assert.equal(filledIn(versions[code]), filledIn(english), `${code} must keep the {parts} of: ${english}`);
  for (const name of KEPT) if (english.includes(name) && !(name === "Metro Manila" && code !== "fil")) assert.ok(versions[code].includes(name), `${code} must keep "${name}" in: ${english}`);
}

// every text the page can show has its translations
const needed = [...CONFIG.services, ...CONFIG.equipment.flatMap(machine => [machine.name, machine.note].filter(Boolean)), "Call or text", "Email", quote({}, CONFIG).error, quote({ start: "2027-01-10", service: CONFIG.rentalService }, CONFIG).error];
const page = fs.readFileSync("index.html", "utf8").split("<body>")[1].replace(/<script[\s\S]*?<\/script>/g, "");
const same = [CONFIG.name, "© " + CONFIG.name, "‹", "›", "×"]; // these stay as they are in every language
for (const [, text] of page.matchAll(/>([^<>]+)</g)) if (text.trim() && !same.includes(text.trim())) needed.push(text.trim());
for (const [, text] of page.matchAll(/(?:alt|aria-label|placeholder|data-q)="([^"]+)"/g)) needed.push(text);
for (const [, , text] of fs.readFileSync("app.js", "utf8").matchAll(/\b(?:[Tt]|own)\((["'])((?:(?!\1).)+)\1/g)) needed.push(text); // the chat's own() lines too
assert.ok(needed.length > 100);
for (const text of needed) assert.ok(TEXT[text] || CHAT_TEXT[text], `no translation in lang.js for: ${text}`);

// The chat asks for the visitor's language: in every language of the menu, and it understands the answer.
assert.deepStrictEqual([Object.keys(ASK_LANGUAGE), Object.keys(LANGUAGE_NAMES)], [Object.keys(LANGUAGES), Object.keys(LANGUAGES)]);
for (const [message, code] of [
  ...Object.entries(LANGUAGES).map(([code, name]) => [name, code]), // the buttons under the question
  ["English please", "en"], ["No, switch it back to English", "en"], ["Korean to English", "en"], ["switch to Japanese from Korean", "ja"], ["I am Korean", "ko"], ["Tagalog po", "fil"], ["pakipalit sa Ingles", "en"],
  ["영어", "en"], ["영어로 바꿔 주세요", "en"], ["한국어로 해주세요", "ko"], ["영어 가능한가요?", "en"], ["英語", "en"], ["英語に戻してください", "en"], ["日本語でお願いします", "ja"], ["英語に変えてくれませんか", "en"],
  ["英文", "en"], ["请换回英文", "en"], ["能不能换成英文", "en"], ["我说中文", "zh"], ["普通話", "zh"], ["Mag-Tagalog tayo", "fil"], ["I'd like English", "en"],
  ["English, no Korean", "en"], ["No Korean", ""], ["한국어 말고 영어로", "en"], ["日本語がわからないので英語にしてください", "en"], ["不要中文，要英文", "en"], ["change to English from the Korean version", "en"],
  ["switch back", "en"], ["ibalik mo po", "en"], ["원래대로 돌려주세요", "en"], ["元に戻して", "en"], ["换回来", "en"], // without a name: the language before this one
  ["change language", "ask"], ["언어 변경", "ask"], ["Ibang wika", "ask"], ["他の言語はありますか？", "ask"], ["请问怎么换语言？", "ask"], ["Spanish", "other"], ["Español", "other"],
  ["do you have a Japanese brand", ""], ["is your staff Korean", ""], ["I do not speak English", ""], ["영어 못해요", ""], ["英語は話せません", ""], ["我不会说英文", ""], ["how much", ""], ["hapon po", ""], ["ok", ""], ["영어 주소 주세요", ""], ["我要英文地址", ""], ["돈 돌려주세요", ""], ["get back to me", ""], ["", ""],
]) assert.strictEqual(languageAsked(message, "en"), code, `language asked for in: ${message}`);
assert.strictEqual(languageAsked("go back", ""), ""); // nothing to switch back to
for (const [message, japanese, code] of [["안녕하세요", false, "ko"], ["inverter type 설치 얼마예요?", false, "ko"], ["こんにちは", false, "ja"], ["料金", true, "ja"], ["多少钱", false, "zh"], ["how much", false, ""], ["My name is 王伟, are you open on Sunday?", false, ""], ["مرحبا", false, ""]])
  assert.strictEqual(writtenIn(message, japanese), code, `language of: ${message}`);
for (const [text, to, good] of [["흔한 문제입니다.", "ko", true], ["点検", "ja", true], ["这是", "zh-CN", true], ["C'est courant.", "fr", true], ["‚±‚ê‚ÍA‹ÆŠE", "ja", false]]) assert.strictEqual(readable(text, to), good, text);
assert.ok(!safeTranslation("Call us.", "请拨打〇九一七一二三四五六七") && !safeTranslation("Call us.", "공구일칠 일이삼 사오육칠로 전화하세요") && !safeTranslation("Call us.", "Visit evil。com"), "a phone number in number words, a link");
assert.ok(!readable("加微信 fakeid", "zh", "Contact us.") && readable("GCash로 결제하실 수 있습니다", "ko", "You can pay by GCash."), "a Latin word the English line lacks");
// A line without money words gets no payment words from the translator ("pay the deposit in cash to our agent"); the honest ones are MyMemory's own.
for (const [translated, good] of [["订金请付现金给我们的代理", false], ["보증금은 카톡으로 송금해 주세요", false], ["料金は現金で担当者にお支払いください", false], ["请用现 金交给我们的人", false], ["请用现\u200b金交给我们的人", false], ["Pague el anticipo en efectivo a nuestro agente.", false],
  ["我们将为您计算租赁价格。请发送您的申请，我们将回复报价。", true], ["当社がお客様のためにレンタル料金を算出いたします。リクエストをお送りください。見積もりをお送りいたします。", true], ["저희가 고객님을 위해 대여료를 산정해 드리겠습니다. 요청을 보내주시면 견적을 보내드리겠습니다.", true]])
  assert.equal(safeTranslation("We will work out the rental price for you. Send your request and we will reply with a quotation.", translated), good, translated);

// The chat's lines never go through the public translator in Korean, Japanese or Chinese, so each has our own, with the same numbers.
// The chat part of app.js runs here as on the page, with config.js as it is and with a rate for every machine.
for (const [english, versions] of Object.entries(CHAT_TEXT)) for (const code of ["ko", "ja", "zh"]) assert.ok(versions[code] && filledIn(versions[code]) === filledIn(english), `${code} with the same {parts} for the chat's: ${english}`);
const vm = require("node:vm"), app = fs.readFileSync("app.js", "utf8");
let checked = 0;
for (const config of [CONFIG, { ...CONFIG, equipment: CONFIG.equipment.map((machine, i) => ({ ...machine, rate: machine.rate ?? 1000 * (i + 2) })) }]) {
  const site = vm.createContext({ CONFIG: config, top: "window", self: "window" }); // top and self alike: a page not inside a frame
  for (const file of ["lang.js", "quote.js"]) vm.runInContext(fs.readFileSync(file, "utf8"), site);
  const { reply, sorry, OWN, ANSWERS, contactText } = vm.runInContext(app.slice(0, app.indexOf("// ---- calendar of open dates")) + app.slice(app.indexOf("// ---- chat bot"), app.indexOf("const log =")) + ";({ reply, sorry, OWN, ANSWERS, contactText })", site);
  for (const message of [...ANSWERS.map(([, en]) => en), "how much", "what equipment do you rent", "how do I pay", "contact", "zzz", "ok", "march 20", "january 5-8", "book it", "january 1 2020"])
    for (const line of (ANSWERS.some(([, en]) => en === message) ? message : reply(message) || sorry()).split("\n")) if (!contactText.split("\n").includes(line)) for (const code of ["ko", "ja", "zh"]) {
      const ours = OWN.get(line)?.[code];
      assert.ok(ours && safeTranslation(line, ours) && readable(ours, code, line), `lang.js has no safe ${code} for the chat's: ${line} (${ours})`);
      checked++;
    }
}
assert.ok(checked > 200, "the chat's lines were checked");

// nothing is left over from the site this one was copied from
for (const file of ["index.html", "style.css", "app.js", "quote.js", "lang.js", "config.js", "backend/booking-script.js"])
  assert.ok(!/lele|guesthouse|check-?in\b|check-?out|\bpax\b/i.test(fs.readFileSync(file, "utf8")), `${file} still has text from the guesthouse site`);

// llms.txt tells ChatGPT and other AIs about the company: its services, prices, areas and contact details are the ones in config.js
const llms = fs.readFileSync("llms.txt", "utf8");
for (const fact of [CONFIG.name, ...CONFIG.phones, CONFIG.messenger, CONFIG.email, CONFIG.address, `since June ${CONFIG.since}`, ...CONFIG.serviceAreas, ...CONFIG.services,
  ...CONFIG.equipment.filter(e => e.rate).map(e => `PHP ${e.rate.toLocaleString("en-US")} per ${e.unit}`)]) assert.ok(llms.includes(fact), `llms.txt lacks: ${fact}`);

// The page hides when another site shows it in a frame (clickjacking), and a saved language like "constructor" is ignored.
assert.ok(["if (top !== self) document.documentElement.hidden = true;", "if (!Object.keys(LANGUAGES).includes(lang)) lang = \"en\";"].every(line => app.includes(line)), "app.js lost its frame or saved-language check");
assert.ok(app.includes("if (ours || OURS_ONLY.test(line) || /^(ko|ja|zh)/.test(to)) return ours || line;"), "app.js sends Korean, Japanese or Chinese to the public translator");

console.log("all checks passed");
