/** @OnlyCurrentDoc */
// Jetin Enterprises quote request script. It lives in the owner's Google Sheet (Extensions > Apps Script).
// For each request from the website it emails the client (a rental estimate, or a note that the quotation will follow),
// lists the request in the "Requests" tab, and tells the website which days are fully booked (the "Fully booked" tab).
// Setup: paste this whole file into Apps Script, run "setup" once, then Deploy > New deployment > Web app.

// These must match the website's config.js: "node test.js" fails if they differ.
const COMPANY = "Jetin Enterprises";
const SERVICES = ["Construction excavation", "Demolition", "Land development", "Hauling", "Road reblocking", "Pipe-laying", "Steel post erection", "Heavy equipment rental"];
const RENTAL_SERVICE = "Heavy equipment rental";
const EQUIPMENT = [
  { name: "Backhoe / excavator", unit: "day", rate: null },
  { name: "Hydraulic breaker", unit: "day", rate: null },
  { name: "Dump truck", unit: "day", rate: null },
  { name: "Road roller", unit: "day", rate: null },
  { name: "Komatsu PC200 excavator (dry rate)", unit: "hour", rate: 1400, note: "Dry rate: you pay for the diesel." },
  { name: "Komatsu PC200 excavator (monthly)", unit: "month", rate: 250000, note: "Comes with an operator. You pay for the diesel and hydraulic oil." },
];
const SETTINGS = { services: SERVICES, rentalService: RENTAL_SERVICE, equipment: EQUIPMENT };

const TIME_ZONE = "Asia/Manila";
const MAX_REQUESTS_PER_DAY = 40; // keeps the emails inside Gmail's daily sending limit
const MAX_PER_EMAIL_PER_DAY = 3; // so nobody can use the form to flood someone else's inbox
const STATUSES = ["New", "Quoted", "Confirmed", "Cancelled"]; // for the owner's own tracking
const COLUMNS = ["Received", "Status", "Service", "Equipment", "Units", "Days, hours or months", "Start (YYYY-MM-DD)", "Project location", "Name", "Mobile", "Email", "Rental estimate", "About the job", "Check"];

// ---- pricing: a copy of the website's quote.js ----

const pad = n => String(n).padStart(2, "0");
const toDate = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const toStr = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (s, n) => { const d = toDate(s); d.setDate(d.getDate() + n); return toStr(d); };
const firstBooked = (start, days, booked) => Array.from({ length: days }, (_, i) => addDays(start, i)).find(d => booked.includes(d));

const machineOf = (name, c) => c.equipment.find(e => e.name === name);
const daysNeeded = ({ service, equipment, time }, c) => {
  const unit = service === c.rentalService && Number.isInteger(time) && time >= 1 && time <= 365 && (machineOf(equipment, c) || {}).unit;
  return unit === "day" ? time : unit === "month" ? time * 30 : 1; // shortcut: a month counts as 30 days, so a 31-day month's last day is not checked
};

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

// ---- checking a request and writing the email (no Google services, so test.js can run these) ----

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const niceDate = s => { const d = toDate(s); return `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; };
const peso = n => "₱" + n.toLocaleString("en");
// Sheets runs text that starts with = + - @ as a formula. A leading apostrophe keeps what a client typed as plain text.
const asText = s => "'" + s;

// Anyone can post to this script, so nothing from the request is trusted: returns { request } or { error }.
// The name goes into the email, so a dot inside a word gets a space after it: "visit evil.com" would become a link.
function validate(d, today) {
  const text = (v, max) => String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, max);
  const r = {
    start: text(d.start, 10), service: text(d.service, 40), equipment: text(d.equipment, 40), units: Number(d.units), time: Number(d.time),
    place: text(d.place, 80), name: text(d.name, 60).replace(/\.(?=\p{L})/gu, ". "), mobile: text(d.mobile, 20), email: text(d.email, 100).toLowerCase(), notes: text(d.notes, 500).replace(/^[=+@-]+/, ""), // a formula again if the sheet is ever saved as CSV and opened in Excel
  };
  if (quote(r, SETTINGS).error || toStr(toDate(r.start)) !== r.start) return { error: "Please check the service, the equipment and the start date." };
  if (r.service !== RENTAL_SERVICE) Object.assign(r, { equipment: "", units: 0, time: 0 }); // only a rental has these
  if (r.start < today) return { error: "That date has already passed." };
  if (r.start > addDays(today, 550)) return { error: "Please pick a start date within the next 18 months." };
  if (!/^[\p{L}\p{N}][\p{L}\p{N} .,'#/()&-]*$/u.test(r.place)) return { error: "Please enter the project location." };
  if (!/^\p{L}[\p{L} .,'-]*$/u.test(r.name)) return { error: "Please enter your name using letters only." };
  if (!/^\+?[ ()-]*(\d[ ()-]*){7,15}$/.test(r.mobile)) return { error: "Please enter a valid mobile number." };
  if (!/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[a-z]{2,}$/.test(r.email)) return { error: "Please enter a valid email address." };
  return { request: r };
}

// What the client typed (the location and the job description) is left out on purpose:
// the email only carries text this script wrote, plus the checked name, so the script cannot be used to send someone else's message.
function emailFor(r, q) {
  const hello = [`Hi ${r.name},`, "", `Thank you for your request to ${COMPANY}.`];
  const machine = machineOf(r.equipment, SETTINGS);
  const job = [
    `Service: ${r.service}`,
    machine && `Equipment: ${r.units} × ${r.equipment}, ${r.time} ${machine.unit}${r.time > 1 ? "s" : ""}`,
    `Start date: ${niceDate(r.start)}`,
  ].filter(Boolean);
  if (q.custom) return {
    subject: `We received your quote request for ${niceDate(r.start)}`,
    body: [...hello, "", ...job, "", "We will work out the price and email your quotation shortly. Payment terms are part of the quotation.", "", COMPANY].join("\n"),
  };
  return {
    subject: `Your rental estimate for ${niceDate(r.start)}: ${peso(q.total)}`,
    body: [
      ...hello, "Here is your rental estimate.", "", ...job, "",
      ...q.lines.map(l => `${l.label}: ${peso(l.amount)}`),
      `Estimate: ${peso(q.total)}`, "",
      "This is an estimate for the rental only. We will contact you to confirm the final price and the payment terms.", "", COMPANY,
    ].join("\n"),
  };
}

// ---- Google Sheet, email and web address ----

const json = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const todayIso = () => Utilities.formatDate(new Date(), TIME_ZONE, "yyyy-MM-dd");
const tab = name => SpreadsheetApp.getActive().getSheetByName(name);
// A date cell holds text ("2027-03-13") or a date the owner typed in.
const isoOf = v => v instanceof Date ? Utilities.formatDate(v, SpreadsheetApp.getActive().getSpreadsheetTimeZone(), "yyyy-MM-dd") : (String(v).match(/^\d{4}-\d{2}-\d{2}/) || [""])[0];

// The days the owner listed in the "Fully booked" tab. A confirmed job does not block a day by itself: the company runs several machines and crews.
function bookedDays(today) {
  const days = tab("Fully booked").getDataRange().getValues().slice(1).map(row => isoOf(row[0])).filter(day => day && day >= today);
  return [...new Set(days)];
}

function underDailyLimit(today, email) {
  const props = PropertiesService.getScriptProperties();
  const sent = props.getProperty("day") === today ? JSON.parse(props.getProperty("sent") || "[]") : []; // today's addresses
  const address = email.replace(/\+[^@]*/, "").replace(/\.(?=[^@]*@gmail\.com$)/g, ""); // ana+1@ is the same inbox as ana@, and Gmail ignores dots
  if (sent.length >= MAX_REQUESTS_PER_DAY || sent.filter(a => a === address).length >= MAX_PER_EMAIL_PER_DAY) return false;
  props.setProperties({ day: today, sent: JSON.stringify([...sent, address]) });
  return true;
}

function handleRequest(data) {
  const today = todayIso();
  const { request: r, error } = validate(data, today);
  if (error) return { ok: false, error };
  const clash = firstBooked(r.start, daysNeeded(r, SETTINGS), bookedDays(today));
  if (clash) return { ok: false, error: `Sorry, we are fully booked on ${niceDate(clash)}. Please pick other dates.` };
  if (!underDailyLimit(today, r.email)) return { ok: false }; // the website then lets the client message the owner directly

  const q = quote(r, SETTINGS), rental = r.service === RENTAL_SERVICE;
  const check = q.custom ? "NEEDS A QUOTATION" : data.shownTotal === q.total ? "" : `Website showed ${Number(data.shownTotal)}: its rates and this script's rates differ`;
  const sheet = tab("Requests");
  sheet.insertRowBefore(2); // newest request on top
  sheet.getRange(2, 1, 1, COLUMNS.length).setValues([[
    new Date(), STATUSES[0], r.service, r.equipment, rental ? r.units : "", rental ? r.time : "", asText(r.start), asText(r.place),
    asText(r.name), asText(r.mobile), asText(r.email), q.custom ? "" : q.total, asText(r.notes), check,
  ]]);

  const copyTo = String(tab("Settings").getRange("B1").getValue()).trim();
  const mail = emailFor(r, q);
  const message = { to: r.email, subject: mail.subject, body: mail.body, name: COMPANY };
  if (copyTo.includes("@")) message.bcc = copyTo;
  MailApp.sendEmail(message);
  return { ok: true, custom: !!q.custom, total: q.custom ? null : q.total };
}

// The website posts a quote request here.
function doPost(e) {
  const body = e.postData ? e.postData.contents : "";
  if (!body || body.length > 5000) return json({ ok: false }); // a real request is far shorter
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000); // one request at a time, so the daily count stays right
    return json(handleRequest(JSON.parse(body)));
  } catch (error) {
    console.error(error); // for the owner, in Apps Script under Executions; the client only sees that it did not work
    return json({ ok: false });
  } finally {
    lock.releaseLock();
  }
}

// The website reads the fully booked days here. Only dates are sent out, never client details.
function doGet() {
  return json({ booked: bookedDays(todayIso()) });
}

// Run once from the Apps Script editor: creates the Requests, Schedule, Fully booked and Settings tabs.
function setup() {
  const ss = SpreadsheetApp.getActive();
  ss.setSpreadsheetTimeZone(TIME_ZONE);

  const requests = tab("Requests") || ss.insertSheet("Requests", 0);
  requests.getRange(1, 1, 1, COLUMNS.length).setValues([COLUMNS]).setFontWeight("bold");
  requests.setFrozenRows(1);
  requests.getRange("B2:B").setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build());
  for (const col of ["G", "H", "I", "J", "K", "M"]) requests.getRange(`${col}2:${col}`).setNumberFormat("@");
  requests.getRange("L2:L").setNumberFormat("₱#,##0");
  const rows = requests.getRange("A2:N");
  requests.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=$B2="Confirmed"').setBackground("#d9ead3").setRanges([rows]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=$B2="Cancelled"').setFontColor("#999999").setStrikethrough(true).setRanges([rows]).build(),
  ]);

  const schedule = tab("Schedule") || ss.insertSheet("Schedule", 1);
  schedule.getRange("A1:J1").setValues([["Start", "Service", "Equipment", "Units", "Days, hours or months", "Project location", "Name", "Mobile", "Status", "Rental estimate"]]).setFontWeight("bold");
  schedule.setFrozenRows(1);
  schedule.getRange("J2:J").setNumberFormat("₱#,##0");
  // Jobs from two weeks ago onwards, earliest first, cancelled ones left out. Semicolons work in every language setting.
  schedule.getRange("A2").setFormula(`=IFERROR(QUERY(Requests!A2:N; "select G, C, D, E, F, H, I, J, B, L where G is not null and B <> 'Cancelled' and G >= '"&TEXT(TODAY()-14;"yyyy-mm-dd")&"' order by G"; 0); "No upcoming jobs yet")`);

  const full = tab("Fully booked") || ss.insertSheet("Fully booked", 2);
  full.getRange("A1").setValue("Days the website should show as fully booked (one date per row, like 2027-03-13)").setFontWeight("bold");
  full.setFrozenRows(1);
  full.setColumnWidth(1, 520);

  const settings = tab("Settings") || ss.insertSheet("Settings", 3);
  if (!settings.getRange("B1").getValue()) settings.getRange("A1:B1").setValues([["Send me a copy of every email the website sends at", Session.getEffectiveUser().getEmail()]]);
  settings.setColumnWidth(1, 380).setColumnWidth(2, 420);

  const blank = ss.getSheetByName("Sheet1");
  if (blank && blank.getLastRow() === 0) ss.deleteSheet(blank);
}

if (typeof module !== "undefined") module.exports = { COMPANY, SERVICES, RENTAL_SERVICE, EQUIPMENT, COLUMNS, quote, daysNeeded, validate, emailFor, handleRequest, doGet, doPost };
