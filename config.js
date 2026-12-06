// The only file you need to edit for everyday changes. Change a value, save, upload again.
const CONFIG = {
  name: "Jetin Enterprises",

  // Contact details. Set one to "" (or take a phone number out of the list) to hide it.
  phones: ["+63 917 821 9560"],
  messenger: "jetin.enterprises.ph", // the part after facebook.com/ in the page's link
  email: "jetinenterprises.com@gmail.com",
  address: "Ugong, Valenzuela City",

  since: 2010, // the year the company started
  serviceAreas: ["Metro Manila", "Rizal", "Cavite", "Batangas", "Bulacan", "Pampanga"],

  // What a client can ask a quotation for. Changing a name? Change its line in lang.js too.
  services: ["Construction excavation", "Demolition", "Land development", "Hauling", "Road reblocking", "Pipe-laying", "Steel post erection", "Heavy equipment rental"],
  rentalService: "Heavy equipment rental", // the one service that uses the equipment list below

  // Equipment for rent, as { name, unit, rate } and an optional note shown under the price (what the client pays for, what comes with it).
  // unit is "day", "hour" or "month". rate is the rental price in pesos for one day (or hour, or month) of one machine.
  // While a rate is null the website shows no price for that machine: the price comes with the quotation.
  // A name is at most 40 characters. A new name or note needs its line in lang.js too.
  // Changing these? Change EQUIPMENT in backend/booking-script.js and in the Google script too (node test.js checks they match).
  equipment: [
    { name: "Backhoe / excavator", unit: "day", rate: null },
    { name: "Hydraulic breaker", unit: "day", rate: null },
    { name: "Dump truck", unit: "day", rate: null },
    { name: "Road roller", unit: "day", rate: null },
    { name: "Komatsu PC200 excavator (dry rate)", unit: "hour", rate: 1400, note: "Dry rate: you pay for the diesel." },
    { name: "Komatsu PC200 excavator (monthly)", unit: "month", rate: 250000, note: "Comes with an operator. You pay for the diesel and hydraulic oil." },
  ],

  // Web address of the Google script (Apps Script: Deploy > Web app). It emails quotations and keeps the owner's list of requests.
  // While this is "", clients send their request by Messenger or email instead.
  bookingEndpoint: "https://script.google.com/macros/s/AKfycbyZe_KKJsHYAYhXfWbsSqjvdk2xU2TMbjOCgPwzzD1NcDsAIsdNCPfYorWggGY2zXdv/exec",

  // Days that are fully booked, as "YYYY-MM-DD". Example: ["2026-12-24", "2026-12-25"]
  // Once bookingEndpoint is set, the days listed in the Google Sheet's "Fully booked" tab are added to this list automatically.
  booked: [],
};

if (typeof module !== "undefined") module.exports = CONFIG; // lets test.js read the settings
