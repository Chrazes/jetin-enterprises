// Page behaviour: language menu, services, equipment, contact, calendar, quote form, chat bot. Settings live in config.js, translations in lang.js.
if (top !== self) document.documentElement.hidden = true; // another site showing this page in a frame (clickjacking): show nothing. GitHub Pages cannot send frame-ancestors.

const $ = id => document.getElementById(id);
const today = toStr(new Date());
const peso = n => "₱" + n.toLocaleString("en-PH");

// ---- language: the one picked in the menu at the top of the page ----

let lang = "en";
try { lang = localStorage.getItem("lang") || lang; } catch {} // the browser may have storage switched off
if (!Object.keys(LANGUAGES).includes(lang)) lang = "en"; // not LANGUAGES[lang]: "constructor" would pass
let before = lang === "en" ? "" : "en"; // the language to go back to when a visitor tells the chat "switch back"
const left = new Set(); // the languages the visitor switched away from: writing in one does not switch the website back to it
const pageLocale = () => lang === "en" ? "en-PH" : lang; // for dates, months and weekdays, which the browser translates itself
const fillIn = (text, values = {}) => text.replace(/\{(\w+)\}/g, (_, name) => values[name]);
const T = (text, values) => fillIn(TEXT[text]?.[lang] || text, values); // the text in the picked language; a text that is not in lang.js stays as it is

// Without a locale these are in English, for the chat bot and for the request that goes to the owner. "en" (own()'s English) is en-PH too.
const niceDate = (s, locale = "en-PH") => toDate(s).toLocaleDateString(locale === "en" ? "en-PH" : locale, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
const listOf = (items, locale = "en") => Intl.ListFormat ? new Intl.ListFormat(locale, { type: "conjunction" }).format(items) : items.join(", ");
const bullets = items => items.map(item => "• " + item).join("\n");

const channels = [
  ...CONFIG.phones.map(phone => ["Call or text", phone, "tel:" + phone.replace(/[^+\d]/g, "")]),
  CONFIG.messenger && ["Messenger", "m.me/" + CONFIG.messenger, "https://m.me/" + CONFIG.messenger],
  CONFIG.email && ["Email", CONFIG.email, "mailto:" + CONFIG.email],
].filter(Boolean);
const contactText = channels.map(([label, text]) => `${label}: ${text}`).join("\n");

// A machine's rental price, like "₱8,000 per day", or "" while its rate is not set. t is T for the page and fillIn for the chat bot's English.
const rateText = (machine, t) => machine.rate == null ? "" : machine.unit === "hour" ? t("{price} per hour", { price: peso(machine.rate) })
  : machine.unit === "month" ? t("{price} per month", { price: peso(machine.rate) }) : t("{price} per day", { price: peso(machine.rate) });
// The chat's lines never go to the public translator in Korean, Japanese or Chinese, nor about money or contacts (OURS_ONLY in quote.js). own() writes
// one in English and keeps our own Korean, Japanese and Chinese for it, from CHAT_TEXT and TEXT in lang.js. text: a text there, or make(t, code) like rateText.
const OWN = new Map(); // English line → { ko, ja, zh }
function own(text, values) {
  const make = typeof text === "function" ? text : t => t(text, values), english = make(fillIn, "en"), lines = english.split("\n");
  for (const code of ["ko", "ja", "zh"]) make((text, values) => fillIn(CHAT_TEXT[text]?.[code] || TEXT[text]?.[code] || text, values), code)
    .split("\n").forEach((line, i) => OWN.set(lines[i], { ...OWN.get(lines[i]), [code]: line }));
  return english;
}
const timeText = (n, unit) => unit === "hour" ? (n > 1 ? T("{n} hours", { n }) : T("{n} hour", { n }))
  : unit === "month" ? (n > 1 ? T("{n} months", { n }) : T("{n} month", { n })) : (n > 1 ? T("{n} days", { n }) : T("{n} day", { n }));

// Texts written in index.html (and its alt texts, labels and hints): each one that is in lang.js is swapped for the picked language.
// The English is remembered, so the page can switch again.
const english = new WeakMap();
function translateStatic() {
  const nodes = [...document.querySelectorAll("[alt], [aria-label], [placeholder]")].flatMap(el => ["alt", "aria-label", "placeholder"].map(name => el.getAttributeNode(name)).filter(Boolean));
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) if (!walker.currentNode.parentElement.closest("#chat-log")) nodes.push(walker.currentNode); // chat messages stay as they were said
  for (const node of nodes) {
    const now = node.nodeValue.trim(), text = english.get(node) ?? now;
    if (!TEXT[text]) continue;
    english.set(node, text);
    node.nodeValue = node.nodeValue.replace(now, () => T(text));
  }
}

// A list's choices in the picked language. The value stays the English name, which is what quote.js and the request use.
const options = (select, names) => { const value = select.value; select.innerHTML = names.map(name => `<option value="${name}">${T(name)}</option>`).join(""); if (names.includes(value)) select.value = value; };

// Everything the page shows: built from config.js and lang.js, and again each time another language is picked.
function renderPage() {
  const locale = pageLocale();
  document.documentElement.lang = lang;
  $("service-list").innerHTML = CONFIG.services.map(service => `<li>${T(service)}</li>`).join("");
  $("equipment-cards").innerHTML = CONFIG.equipment.map(machine => `<article class="card"><h3>${T(machine.name)}</h3>`
    + (machine.rate == null ? `<p>${T("Rate on request")}</p>` : `<p class="price">${peso(machine.rate)}</p>`
      + `<p>${machine.unit === "hour" ? T("per hour, per unit") : machine.unit === "month" ? T("per month, per unit") : T("per day, per unit")}</p>`)
    + (machine.note ? `<p class="note">${T(machine.note)}</p>` : "") + "</article>").join("");
  const fill = {
    since: CONFIG.since, phone: CONFIG.phones[0] || "", address: CONFIG.address,
    areas: T("We work anywhere in Metro Manila and nearby provinces, including {areas}. Is your project somewhere else? Ask us.", { areas: listOf(CONFIG.serviceAreas.slice(1), locale) }),
  };
  for (const el of document.querySelectorAll("[data-fill]")) el.textContent = fill[el.dataset.fill];
  $("contact-list").innerHTML = channels.map(([label, text, href]) => `<li><span>${T(label)}</span><a href="${href}">${text}</a></li>`).join("");
  $("cal-days").innerHTML = [0, 1, 2, 3, 4, 5, 6].map(d => `<span>${new Date(2001, 0, 7 + d).toLocaleString(locale, { weekday: "short" })}</span>`).join(""); // 7 Jan 2001 was a Sunday
  options(form.service, CONFIG.services);
  options(form.equipment, CONFIG.equipment.map(machine => machine.name));
  translateStatic();
  update(); // the calendar and the price
  $("chat-hello-open").replaceChildren(...(lang === "en" ? languageQuestion() : [welcome().split("\n")[0]]));
  if (log.children.length) greet();
}

// ---- calendar of open dates ----

const form = $("book-form");
const view = new Date();
view.setDate(1);

function renderCal() {
  const y = view.getFullYear(), m = view.getMonth(), locale = pageLocale();
  $("cal-title").textContent = view.toLocaleString(locale, { month: "long", year: "numeric" });
  $("cal-prev").disabled = toStr(view).slice(0, 7) <= today.slice(0, 7);
  let html = "<span></span>".repeat(view.getDay());
  for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++) {
    const s = toStr(new Date(y, m, d));
    const booked = CONFIG.booked.includes(s), past = s < today;
    const cls = [booked && "booked", s === form.start.value && "picked"].filter(Boolean).join(" ");
    html += `<button type="button" data-date="${s}" class="${cls}" ${booked || past ? "disabled" : ""} aria-label="${niceDate(s, locale)}, ${booked ? T("Fully booked") : past ? T("Past date") : T("Open")}">${d}</button>`;
  }
  $("cal-grid").innerHTML = html;
}
$("cal-prev").onclick = () => { view.setMonth(view.getMonth() - 1); renderCal(); };
$("cal-next").onclick = () => { view.setMonth(view.getMonth() + 1); renderCal(); };
$("cal-grid").onclick = e => {
  if (!e.target.dataset.date) return;
  form.start.value = e.target.dataset.date;
  update();
  form.place.focus();
};

// ---- quote form: a rental price right away when the machine has a rate, otherwise a request for a quotation ----

form.start.min = today;
const readForm = () => ({ start: form.start.value, service: form.service.value, equipment: form.equipment.value, units: Number(form.units.value), time: Number(form.time.value) });

// Shows the price (or what happens next, or the problem) and returns the quote when the request can be sent.
function update() {
  const b = readForm(), out = $("quote"), locale = pageLocale();
  const rental = b.service === CONFIG.rentalService, machine = CONFIG.equipment.find(e => e.name === b.equipment);
  $("rental-fields").hidden = !rental;
  $("time-label").textContent = !machine ? T("Days") : machine.unit === "hour" ? T("Hours") : machine.unit === "month" ? T("Months") : T("Days");
  renderCal();
  $("request").hidden = $("sent").hidden = true; // a request shown earlier no longer matches the form
  const clash = b.start && firstBooked(b.start, daysNeeded(b, CONFIG), CONFIG.booked);
  const problem = b.start && b.start < today ? T("That date has already passed.")
    : clash ? T("Sorry, we are fully booked on {date}. Please pick other dates.", { date: niceDate(clash, locale) }) : "";
  form.start.setCustomValidity(problem);
  if (problem) { out.textContent = problem; return null; }
  if (!b.start) { out.textContent = T("Pick a start date on the calendar."); return null; }
  const q = quote(b, CONFIG);
  if (q.error) { out.textContent = T(q.error); return null; }
  if (q.custom) out.textContent = rental ? T("We will work out the rental price for you. Send your request and we will reply with a quotation.") : T("This job is priced per project. Send your request and we will reply with a quotation.");
  else out.innerHTML = `<div><span>${b.units} × ${T(machine.name)} · ${timeText(b.time, machine.unit)} · ${rateText(machine, T)}</span><b>${peso(q.total)}</b></div>`
    + `<div class="total"><span>${T("Rental estimate")}</span><b>${peso(q.total)}</b></div>`
    + `<div><span>${T("The final price is confirmed in your quotation.")}</span></div>`;
  return q;
}
form.addEventListener("input", update);

// The days the owner listed in the Google Sheet's "Fully booked" tab join the list from config.js.
function loadBooked() {
  if (CONFIG.bookingEndpoint) fetch(CONFIG.bookingEndpoint).then(r => r.json()).then(d => {
    CONFIG.booked = [...new Set([...CONFIG.booked, ...d.booked.map(String)])];
    renderCal();
  }).catch(() => {}); // the calendar then shows the dates from config.js only; the script still refuses a fully booked day
}
loadBooked();

const setLink = (id, href) => { $(id).hidden = !href; if (href) $(id).href = href; };

form.addEventListener("submit", async e => {
  e.preventDefault();
  const q = update();
  if (!q) return;
  const b = readForm();
  const client = { place: form.place.value.trim(), name: form.guest.value.trim(), mobile: form.mobile.value.trim(), email: form.email.value.trim(), notes: form.notes.value.trim() };
  if (CONFIG.bookingEndpoint) {
    const button = form.querySelector("[type=submit]"), text = button.firstChild, label = text.nodeValue; // the same text node is kept, so the language menu still finds it
    button.disabled = true;
    text.nodeValue = T("Sending…");
    try {
      // No JSON content type on purpose: it would make the browser ask Google's server for permission first, and that request is refused.
      const res = await fetch(CONFIG.bookingEndpoint, { method: "POST", body: JSON.stringify({ ...b, ...client, shownTotal: q.total ?? null }), signal: AbortSignal.timeout(25000) });
      const r = await res.json();
      if (r.ok) return showSent(client.email, r);
      if (r.error) { $("quote").textContent = r.error; loadBooked(); return; }
    } catch { /* the script could not be reached: the client sends the request by hand instead */ }
    finally { button.disabled = false; text.nodeValue = label; }
  }
  showRequest(b, q, client);
});

// The Google script has emailed the client.
function showSent(email, r) {
  $("sent-text").textContent = r.custom
    ? T("We received your request and will email your quotation to {email} shortly.", { email })
    : T("We emailed your rental estimate to {email}. We will contact you to confirm it. Check your spam folder if you cannot find it.", { email });
  $("sent").hidden = false;
  $("sent").focus();
}

// Without the Google script (not set up, or not reachable) the client sends the request by Messenger or email.
// The request itself is always in English: the owner reads it.
function showRequest(b, q, client) {
  const rental = b.service === CONFIG.rentalService, machine = CONFIG.equipment.find(e => e.name === b.equipment);
  const text = [
    `Hi ${CONFIG.name}! I would like a quotation:`,
    `Service: ${b.service}`,
    rental && `Equipment: ${b.units} × ${b.equipment}, ${b.time} ${machine.unit}${b.time > 1 ? "s" : ""}`,
    `Start date: ${niceDate(b.start)}`,
    `Project location: ${client.place}`,
    `Name: ${client.name}`,
    `Mobile: ${client.mobile}`,
    `Email: ${client.email}`,
    !q.custom && `Rental estimate shown on the website: ${peso(q.total)}`,
    client.notes && `About the job: ${client.notes}`,
  ].filter(Boolean).join("\n");
  $("request-text").textContent = text;
  const enc = encodeURIComponent(text);
  setLink("send-messenger", CONFIG.messenger && `https://m.me/${CONFIG.messenger}?text=${enc}`);
  setLink("send-email", CONFIG.email && `mailto:${CONFIG.email}?subject=${encodeURIComponent("Quote request, " + niceDate(b.start))}&body=${enc}`);
  $("copied").hidden = true;
  $("request").hidden = false;
  $("request").focus();
}

const copyRequest = () => navigator.clipboard?.writeText($("request-text").textContent).then(() => { $("copied").hidden = false; }, () => {});
$("send-copy").onclick = copyRequest;
$("send-messenger").addEventListener("click", copyRequest); // Messenger does not always keep the pre-filled text

// ---- chat bot: fixed answers plus a date lookup, no AI ----
// It understands English, Tagalog, Taglish and Filipino chat shorthand ("hm po", "mgkno", "san loc", "g"),
// and answers in Taglish when the client writes in Tagalog. It does not learn by itself: new words are added below.
// Every other language goes through a free online translator (translate() further down): the message is turned into English
// for the rules here, and the answer is turned back into the client's language.

const ctx = {}; // the start date asked about and the language (fil = Taglish, lang = any other language) so far in the chat
const L = (en, fil) => ctx.fil ? fil : en;
const FILIPINO = /\b(po|ba|ang|ng|sa|na|pa|hm|mgkno|mga|kung|para|buong|bahay|tao|araw|kami|kayo|nyo|niyo|ninyo|namin|magkano|ilan|ilang|pwede|pede|saan|kailan|kelan|meron|mayroon|wala|opo|oo|hindi|salamat|gabi|bakante|lang|naman|yung|ano|anong|paano|pano|bukas|ngayon|magandang|kumusta|musta|sige|sabado|linggo|presyo|bayad|bawal|oras|ko|din|rin|dyan|diyan|dito|nga|pag|yan|daw|arkila|upa|hukay|giba|hakot)\b/;
const SHARED = /\b(para|sa|na|pa|lang|ano|sabado|do|is|we)\b/g; // Filipino and English words that Spanish, Portuguese, Dutch, Polish and others use too
const ENGLISH = /\b(the|is|are|how|what|when|where|do|does|can|could|we|you|your|please|there|have|has|much|many|thanks|thank)\b/;
const HOME = /^(en|tl|fil)\b/i; // the languages the bot answers by itself
const OTHER_SCRIPT = /[^\P{L}\p{Script=Latin}]/u; // a letter outside the Latin alphabet: Korean, Japanese, Chinese, Arabic, Russian…
const GREETING = /\b(?:good|gud|magandang|gandang)\s*(?:morning|am|afternoon|noon|pm|evening|eve|night|day|umaga|tanghali|hapon|gabi|araw)\b/g; // "magandang araw" is a greeting, not a question about days
const QUOTE = /book|reserv|\bres\b|quot|estimate|request|hire|kukunin|kunin/;
const YES = /^\W*(g|go|game|sige|cge|ge|ok|okay|oks|okie|k|yes|yep|yup|sure|alright|all right|oo|opo|push|tara|noted)\b/; // "g" is chat shorthand for "game": let's go

const anyRate = CONFIG.equipment.some(machine => machine.rate != null);
const machineLine = (machine, t) => t(machine.note ? "{machine}: {rate}. {note}" : "{machine}: {rate}", { machine: t(machine.name), rate: machine.rate == null ? t("rate on request") : rateText(machine, t), note: machine.note && t(machine.note) });
const serviceList = own(t => bullets(CONFIG.services.map(service => t(service)))), equipmentList = own(t => bullets(CONFIG.equipment.map(machine => machineLine(machine, t))));
const areaList = listOf(CONFIG.serviceAreas.slice(1));
const pricing = [
  anyRate ? own("Rental rates:") + "\n" + equipmentList + "\n" + own("Contract jobs are priced per project: the price depends on the work, the place and how long it takes.")
    : own("Our prices depend on the job: the service or machine, the place and how long it takes."),
  anyRate ? "Rental rates po:\n" + equipmentList + "\nAng contract jobs ay per project po ang presyo: depende sa trabaho, sa lugar at kung gaano katagal."
    : "Depende po ang presyo sa trabaho: ang service o machine, ang lugar at kung gaano katagal.",
];
const howTo = [own("Use the quote form on this page: pick the service, the start date and the place, tell us about the job, then send the request. We will reply with a quotation."),
  "Gamitin po ang quote form sa page na ito: piliin ang service, ang start date at ang lugar, ikuwento ang trabaho, tapos i-send ang request. Sasagutin po namin ng quotation."];

// Each line: [words in the client's message, the answer in English, the answer in Taglish]. The first line that matches wins.
const ANSWERS = [
  [/pay|deposit|gcash|g-cash|\bmaya\b|down ?payment|\bdp\b|refund|cancel|bank|\bmop\b|cash|terms|(paano|pano|saan|san).*bayad|mag-?bayad|bayaran|hulog|installment/,
    own("Payment terms are part of your quotation. Send a quote request on this page and we will include them."),
    "Kasama po sa quotation ang payment terms. Mag-send po ng quote request sa page na ito at isasama namin iyon."],
  [/operator|driver|drayber|fuel|diesel|krudo|gasolina|maintenance|mekaniko/,
    own("Our experienced drivers and operators run and maintain the equipment. Your quotation says exactly what is included."),
    "Ang aming mga experienced na driver at operator po ang nagpapatakbo at nagme-maintain ng equipment. Nakasaad po sa quotation kung ano ang kasama."],
  [/\brates?\b|pri[cz]e|pricing|how ?much|hw much|ma?g\s?ka?n[ou]|cost|bayad|\bhm\b|presyo|singil|per (day|hour|month)|monthly|arawan|buwanan|kada (araw|oras|buwan)/,
    pricing[0] + "\n" + howTo[0], pricing[1] + "\n" + howTo[1]],
  [/equipment|machine|makina|backhoe|excavator|breaker|jack ?hammer|truck|roller|pison|compactor|\brent|rental|arkila|upa\b|payloader|loader|bulldozer|dozer|crane|bobcat|skid|\bunits?\b/,
    own("We rent out:") + "\n" + equipmentList + "\n" + own("Need another machine? Ask us: we can add equipment to fit your project."),
    "Pinapa-rent po namin ang:\n" + equipmentList + "\nIbang machine po ang kailangan? Itanong lang po: pwede kaming magdagdag ng equipment para sa project ninyo."],
  [/\bareas?\b|\bcover|\bserve|deliver|abot|province|probinsya|metro manila|\bncr\b|rizal|cavite|batangas|bulacan|pampanga|laguna|quezon|\bqc\b|makati|pasig|caloocan|malabon|navotas|taguig|para[nñ]aque|las pi[nñ]as|muntinlupa|marikina|mandaluyong|pasay|san juan|pateros/,
    own((t, code) => t("We work anywhere in Metro Manila and nearby provinces, including {areas}. Is your project somewhere else? Ask us.", { areas: listOf(CONFIG.serviceAreas.slice(1), code) })),
    `Nagtatrabaho po kami kahit saan sa Metro Manila at mga karatig-probinsya, kasama ang ${areaList}. Sa ibang lugar po ang project ninyo? Itanong lang po.`],
  [/since|how long|years|experience|establish|founded|legit|trusted|licen[sc]e|accredit|company|about you|who are you|sino kayo|matagal na|kailan.*(simula|tayo|bukas)|past projects|clients/,
    own("{name} has been in the business since June {since}. Our licensed and accredited team has worked on schools, gas stations, power plants, malls, warehouses, residential and commercial buildings, infrastructure and quarries, for both government and private clients.", { name: CONFIG.name, since: CONFIG.since }),
    `Nasa negosyo na po ang ${CONFIG.name} mula pa noong June ${CONFIG.since}. Ang aming licensed at accredited na team ay nakapagtrabaho na sa mga school, gas station, power plant, mall, warehouse, residential at commercial building, infrastructure at quarry, para sa gobyerno at pribadong kliyente.`],
  [/service|what do you do|ano.*(ginagawa|gawa) n[iy]n?yo|demoli|excavat|hukay|land dev|haul|hakot|reblock|pipe|tubo|steel post|poste|construct|contractor|tibag|giba|wasak|build|project|trabaho|\bjobs?\b/,
    own("We do:") + "\n" + serviceList + "\n" + own("Tell us about your project and we will send you a quotation."),
    "Ito po ang mga ginagawa namin:\n" + serviceList + "\nIkuwento po ninyo ang project ninyo at padadalhan namin kayo ng quotation."],
  [/avail|vacan|bakante|date|\bsched|\bsked|kailan|kelan|slot|open|puno|fully|start|simula|how soon|when can/,
    own('Tell me the date you want to start, for example "March 15", and I will check it. You can also see the calendar on this page.'),
    `Sabihin po ninyo kung anong date kayo magsisimula, halimbawa "March 15", at iche-check ko. Makikita rin po ang calendar sa page na ito.`],
  [QUOTE, howTo[0], howTo[1]],
  [/where|location|\bloc\b|address|office|yard|saan|\bsan\b|map|direction|landmark|waze|pumunta|papunta/,
    own("We are in {address}.", { address: CONFIG.address }), `Nasa ${CONFIG.address} po kami.`],
  [/contact|phone|number|call|email|facebook|messenger|talk|owner|human|\bfb\b|\bpm\b|\bdm\b|message|msg|tawag|kausap|viber|whatsapp/,
    own("You can reach us here:") + "\n" + contactText,
    "Pwede po ninyo kaming ma-contact dito:\n" + contactText],
  [/thank|salamat|slmt|\b(ty|tnx|thx|tysm|tenks|thnx|thanx)\b/, own("You're welcome! Anything else?"), "Walang anuman po! May iba pa po ba kayong tanong?"],
  [/\b(hi|hello|helo|hey|kumusta|kamusta|musta)\b|inquir|tanong|question/,
    own("Hello! Ask me about our services, the equipment we rent out, open dates or how to get a quotation."),
    "Hello po! Pwede po kayong magtanong tungkol sa aming services, sa equipment na pinapa-rent, sa mga bakanteng date o kung paano kumuha ng quotation."],
];

// The client agrees to the date just checked ("sige po", "g", "book ko na"): ask() adds the link to the quote form.
function goQuote() {
  ctx.offer = true;
  return L(own("Great! Tap the button below to open the quote form with your date filled in."), "Sige po! Pindutin ang button sa ibaba para buksan ang quote form na may laman na ang date ninyo.");
}

// The answer to a message in English or Filipino, or "" when the bot does not understand it. answer() below picks the language first.
function reply(text) {
  const t = text.toLowerCase().replace(GREETING, "hello");
  ctx.offer = false; // set when the answer is about an open date, so ask() adds a link to the quote form
  const dates = findDates(t, today); // "March 15", "sa Sabado", or a range like "January 5-8"
  if (dates) {
    const days = dates.days || 1;
    if (dates.start < today) return L(own("That date has already passed. Which date would you like?"), "Lumipas na po ang date na iyan. Anong date po ang gusto ninyo?");
    const clash = firstBooked(dates.start, Math.min(days, 365), CONFIG.booked);
    if (clash) return L(own((t, code) => t("Sorry, we are fully booked on {date}. Tell me another date, or see the calendar on this page.", { date: niceDate(clash, code) })),
      `Pasensya na po, fully booked na kami sa ${niceDate(clash)}. Sabihin po ang ibang date, o tingnan ang calendar sa page na ito.`);
    ctx.date = dates.start;
    ctx.offer = true;
    const from = code => niceDate(dates.start, code), until = code => niceDate(addDays(dates.start, days - 1), code);
    return L(own((t, code) => days > 1 ? t("{from} to {until} is open. Tap the button below to ask for a quotation for that date.", { from: from(code), until: until(code) })
      : t("{from} is open. Tap the button below to ask for a quotation for that date.", { from: from(code) })),
      `Bakante po ang ${from() + (days > 1 ? " hanggang " + until() : "")}. Pindutin ang button sa ibaba para mag-request ng quotation para sa date na iyan.`);
  }
  if (ctx.date && QUOTE.test(t)) return goQuote();
  for (const [pattern, en, fil] of ANSWERS) if (pattern.test(t)) return L(en, fil);
  if (YES.test(t)) return ctx.date ? goQuote() : L(own("Okay! Tell me the date you want to start, or use the quote form on this page."), "Sige po! Sabihin po ninyo kung anong date kayo magsisimula, o gamitin ang quote form sa page na ito.");
  return "";
}
const sorry = () => L(own("Sorry, I do not know that one yet. I can help with our services, equipment, open dates and quotations. For anything else, please contact us:") + "\n",
  "Pasensya na po, hindi ko pa alam ang sagot diyan. Pwede po akong tumulong sa aming services, equipment, mga bakanteng date at quotation. Para sa ibang tanong, i-message po kami:\n") + contactText;

const log = $("chat-log");
function say(text, who) {
  const p = document.createElement("p");
  p.className = who;
  p.dir = "auto"; // Arabic and Hebrew read from right to left
  p.textContent = text;
  log.append(p);
  log.scrollTop = p.offsetTop - log.offsetTop; // start of the new message, so a long one (like the welcome) is not cut off at the top
  return p;
}
// The link under an open-date answer: puts that date in the quote form, then goes to it.
function quoteLink(date) {
  const a = document.createElement("a");
  a.href = "#book-form";
  a.className = "btn";
  a.textContent = T("Get a quote for this date");
  a.onclick = () => {
    form.start.value = date;
    view.setFullYear(Number(date.slice(0, 4)), Number(date.slice(5, 7)) - 1, 1); // show that month in the calendar
    update();
    toggleChat(false);
  };
  return a;
}

// MyMemory, a free online translator. Returns { text, lang }: the translation and the language the message was in, or null when it cannot help.
// shortcut: free use is about 5,000 characters a day per visitor and the wording is a machine's; for more or better, put a paid translator or AI behind the Google script.
async function translate(text, from, to) {
  try {
    const res = await fetch("https://api.mymemory.translated.net/get", { method: "POST", body: new URLSearchParams({ q: text, langpair: `${from}|${to}` }), signal: AbortSignal.timeout(8000) });
    const { responseStatus, responseData: d } = await res.json();
    if (/DISTINCT LANGUAGES/.test(d.translatedText)) return { text, lang: to }; // its way of saying the message already is in English
    if (Number(responseStatus) === 200 && d.translatedText && !/^MYMEMORY WARNING/.test(d.translatedText)) return { text: d.translatedText, lang: d.detectedLanguage || to };
  } catch {} // offline, too slow or over the day's limit: the bot carries on in English
  return null;
}
// An answer, translated line by line (the translator only takes short texts). Korean, Japanese and Chinese, and a line about money or contacts, get our own
// translation (own() above) or stay in English; contact details, and lines it cannot translate, stay as they are.
const translateAnswer = async (text, to) => (await Promise.all(text.split("\n").map(async line => {
  const ours = OWN.get(line)?.[to.slice(0, 2)];
  if (ours || OURS_ONLY.test(line) || /^(ko|ja|zh)/.test(to)) return ours || line;
  const shown = !contactText.includes(line) && (await translate(line, "en", to))?.text;
  return shown && safeTranslation(line, shown) && readable(shown, to, line) ? shown : line;
}))).join("\n");

// question: the English behind one of the quick-question buttons, which needs no language guessing.
async function answer(text, question) {
  if (!question) {
    const asked = languageAsked(text, before), written = writtenIn(text, lang === "ja" || navigator.language.startsWith("ja"));
    if (asked === "ask") return askLanguage();
    if (asked === "other") return void (say(T("This website does not have that language, but you can write to me in it. I will answer through an online translator."), "bot").lang = lang);
    if (asked) return switchWebsite(asked, true);
    if (written && written !== lang && !left.has(written)) switchWebsite(written); // then the message is answered too
  }
  let out, p, translator = true; // translator: false when it has just failed, so the answer is not sent to it as well
  if (question) out = reply(question) || sorry();
  else {
    const t = text.toLowerCase(), letters = /\p{L}/u.test(text);
    if (FILIPINO.test(t)) ctx.fil = true; // answer in the language of the client's last clear message
    else if (ENGLISH.test(t)) ctx.fil = false;
    const homeWords = FILIPINO.test(t.replace(SHARED, "")) || ENGLISH.test(t.replace(SHARED, "")); // words that only English or Filipino has
    // English and Filipino messages are answered right here and are never sent to the translator.
    const home = !ctx.lang && !OTHER_SCRIPT.test(text);
    out = home ? reply(text) || (homeWords ? sorry() : "") : "";
    if (!out) {
      p = say("…", "bot"); // the translator takes a moment
      const tr = letters ? await translate(text, "autodetect", "en") : null;
      if (tr) {
        // A short message is too little to tell its language ("hm po" comes back as German). So the chat only changes language on a message
        // in another alphabet, in the language of the client's phone, or of four words or more without English or Filipino words.
        const sure = OTHER_SCRIPT.test(text) || tr.lang.slice(0, 2) === navigator.language.slice(0, 2)
          || text.trim().split(/\s+/).length > 3 && (HOME.test(tr.lang) || !homeWords);
        if (sure) ctx.lang = HOME.test(tr.lang) ? "" : tr.lang;
      }
      translator = !!tr || !letters;
      if (ctx.lang) ctx.fil = false;
      if (!home && !(ctx.lang && tr)) out = reply(text); // English or Filipino after all, only numbers, or no translator
      if (!out && tr) out = reply(tr.text); // the message in English
      out ||= sorry();
    }
  }
  let shown = out;
  if (ctx.lang && translator) {
    p ||= say("…", "bot");
    shown = await translateAnswer(out, ctx.lang);
  }
  if (p) p.textContent = shown;
  else p = say(shown, "bot");
  p.lang = shown !== out ? ctx.lang : ctx.fil ? "fil" : ""; // so screen readers pronounce the answer properly
  if (ctx.offer) p.append(quoteLink(ctx.date));
  log.scrollTop = ctx.offer ? log.scrollHeight : p.offsetTop - log.offsetTop;
}
let turn = Promise.resolve(); // answers come one at a time and in order, even when the client types fast
function ask(text, question) {
  if (!text.trim()) return;
  say(text, "me");
  turn = turn.then(() => answer(text, question)).catch(console.error);
}
const welcome = () => [
  T("Hello! And welcome to {name} website, how may I assist you today?", { name: CONFIG.name }),
  "",
  T("I can help you with:"),
  T("• Our services"),
  T("• Equipment for rent"),
  T("• Checking if a date is open"),
  T("• Getting a quotation"),
  T("• The areas we work in"),
  T("• Our location and contact details"),
  "",
  T("You can chat in any language. Other languages go through an online translator."),
].join("\n");

// The question in every language, one line each.
const languageQuestion = () => Object.entries(ASK_LANGUAGE).map(([code, text]) => {
  const line = document.createElement("span");
  line.lang = code;
  line.textContent = text;
  return line;
});
// The question with a button for each language. A button is sent as the visitor's answer.
function askLanguage() {
  const p = say("", "bot"), buttons = document.createElement("span");
  buttons.className = "languages";
  buttons.setAttribute("role", "group");
  buttons.setAttribute("aria-label", ASK_LANGUAGE[lang]);
  for (const [code, name] of Object.entries(LANGUAGES)) {
    const button = document.createElement("button");
    button.type = "button";
    button.lang = code;
    button.textContent = name;
    button.onclick = () => ask(name);
    buttons.append(button);
  }
  p.append(...languageQuestion(), buttons);
  log.scrollTop = log.scrollHeight; // the buttons in view
}
// Switches the whole website from the chat, and says how to switch back.
function switchWebsite(code, asked) {
  setLanguage(code);
  say(T("This website is now in English. To change it, tell me the language you want, or use the language icon at the top of the page.") + (asked ? "\n" + T("How can I help you?") : ""), "bot").lang = lang;
}
// The first messages. Until the visitor writes, they are said again in a newly picked language.
function greet() {
  if (log.querySelector(".me")) return;
  log.replaceChildren();
  if (lang === "en") askLanguage(); // a visitor whose language is remembered is not asked again
  say(welcome(), "bot").lang = lang;
  log.scrollTop = 0;
}

function toggleChat(open, focus = true) {
  $("chat").hidden = !open;
  $("chat-hello").hidden = true; // the phone greeting bubble has done its job once the chat is used
  $("chat-toggle").setAttribute("aria-expanded", open);
  if (!open) return $("chat-toggle").focus();
  if (!log.children.length) greet();
  if (focus) $("chat-input").focus();
}
$("chat-toggle").onclick = () => toggleChat($("chat").hidden);
$("chat-close").onclick = () => toggleChat(false);
$("chat").onkeydown = e => { if (e.key === "Escape") toggleChat(false); };
$("chat-chips").onclick = e => { if (e.target.dataset.q) ask(T(e.target.dataset.q), e.target.dataset.q); };
$("chat-form").onsubmit = e => { e.preventDefault(); ask($("chat-input").value); $("chat-input").value = ""; };

// Greets the visitor: wider screens get the open chat as soon as the page loads, phones a small bubble above the Chat button once they scroll,
// so that it does not cover the first buttons.
$("chat-hello-open").onclick = () => toggleChat(true);
$("chat-hello-close").onclick = () => { $("chat-hello").hidden = true; };
if (matchMedia("(max-width: 640px)").matches) addEventListener("scroll", () => { $("chat-hello").hidden = log.children.length > 0; }, { once: true });
else toggleChat(true, false); // without focus, so the page does not jump to the chat's text box

// ---- language menu ----

function setLanguage(code) {
  if (code !== lang) { before = lang; left.add(lang); }
  lang = $("lang").value = code;
  try { localStorage.setItem("lang", lang); } catch {} // remembered for the visitor's next visit
  // The chat follows the page: Taglish answers on the Filipino page, answers through the translator on the others.
  ctx.fil = lang === "fil";
  ctx.lang = HOME.test(lang) ? "" : lang === "zh" ? "zh-CN" : lang;
  renderPage();
}
$("lang").innerHTML = Object.entries(LANGUAGES).map(([code, name]) => `<option value="${code}">${name}</option>`).join("");
$("lang").onchange = e => setLanguage(e.target.value);
setLanguage(lang);
