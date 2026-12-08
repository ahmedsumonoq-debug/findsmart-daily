/* FindsMart Daily — standalone tool engine.
   Extracted at build time from index.html so the standalone pages run
   exactly the same tested code as the in-app tool pages. */
var inToolPage = true; var activeFilter = "All"; var suppressScroll = false;
var visitorTz = "America/New_York"; try { visitorTz = Intl.DateTimeFormat().resolvedOptions().timeZone || "America/New_York"; } catch (e) {}
var prayerCache = null; var toolsTimer = null; var myCdTimer = null;
var STORE_URL = "https://ahmedsumonoq-debug.github.io/findsmart-store/";
var FX_ORDER = ["USD", "BDT", "INR", "EUR", "GBP", "AED", "SAR", "QAR", "KWD", "PKR", "MYR", "SGD", "AUD", "CAD", "CNY", "JPY", "CHF", "KRW"];
var FX_RATES = { USD: 1, BDT: 124.936455, INR: 92.816764, EUR: 0.920296, GBP: 0.76957, AED: 3.6725, SAR: 3.75, QAR: 3.64, KWD: 0.309205, PKR: 276.168287, MYR: 4.163628, SGD: 1.292936, AUD: 1.518667, CAD: 1.423664, CNY: 6.679703, JPY: 160.357132, CHF: 0.852421, KRW: 1312.794286 };
var FX_NAMES = { USD: "US Dollar", BDT: "Bangladeshi Taka", INR: "Indian Rupee", EUR: "Euro", GBP: "British Pound", AED: "UAE Dirham", SAR: "Saudi Riyal", QAR: "Qatari Riyal", KWD: "Kuwaiti Dinar", PKR: "Pakistani Rupee", MYR: "Malaysian Ringgit", SGD: "Singapore Dollar", AUD: "Australian Dollar", CAD: "Canadian Dollar", CNY: "Chinese Yuan", JPY: "Japanese Yen", CHF: "Swiss Franc", KRW: "South Korean Won" };
var GOLD_USD_OZ = 3781;
var EMG = {
        BD: { name: "Bangladesh", police: "999", amb: "999", fire: "999", note: "One national number — 999 connects police, ambulance and fire services." },
        US: { name: "United States", police: "911", amb: "911", fire: "911", note: "911 covers every emergency service, everywhere in the US." },
        CA: { name: "Canada", police: "911", amb: "911", fire: "911", note: "911 covers every emergency service." },
        GB: { name: "United Kingdom", police: "999", amb: "999", fire: "999", note: "999 or 112 — both reach all services." },
        IN: { name: "India", police: "112", amb: "112", fire: "112", note: "112 is the single national emergency number; ambulance is also 108 in many states." },
        AE: { name: "UAE", police: "999", amb: "998", fire: "997", note: "Dubai and Abu Dhabi use the same three numbers nationwide." },
        SA: { name: "Saudi Arabia", police: "999", amb: "997", fire: "998", note: "911 is the unified emergency number in Makkah, Riyadh and the Eastern Province." },
        QA: { name: "Qatar", police: "999", amb: "999", fire: "999", note: "999 reaches all emergency services." },
        KW: { name: "Kuwait", police: "112", amb: "112", fire: "112", note: "112 reaches all emergency services." },
        PK: { name: "Pakistan", police: "15", amb: "115", fire: "16", note: "Rescue 1122 operates in Punjab, KP and other provinces; 115 is the Edhi ambulance." },
        MY: { name: "Malaysia", police: "999", amb: "999", fire: "999", note: "999 reaches all emergency services (MERS 999)." },
        SG: { name: "Singapore", police: "999", amb: "995", fire: "995", note: "995 is the SCDF ambulance & fire number." },
        AU: { name: "Australia", police: "000", amb: "000", fire: "000", note: "000 (Triple Zero) covers all services; 112 also works from mobile phones." },
        JP: { name: "Japan", police: "110", amb: "119", fire: "119", note: "110 is police only; 119 covers ambulance and fire." },
        CN: { name: "China", police: "110", amb: "120", fire: "119", note: "110 police · 120 ambulance · 119 fire." },
        KR: { name: "South Korea", police: "112", amb: "119", fire: "119", note: "112 police · 119 ambulance & fire." },
        DE: { name: "Germany", police: "110", amb: "112", fire: "112", note: "112 is the EU-wide emergency number and works in every EU country." },
        FR: { name: "France", police: "17", amb: "15", fire: "18", note: "112 also works — it is the EU-wide emergency number." }
      };
var TZ_TO_EMG = { "Asia/Dhaka": "BD", "Asia/Kolkata": "IN", "Asia/Calcutta": "IN", "Asia/Dubai": "AE", "Asia/Riyadh": "SA", "Asia/Qatar": "QA", "Asia/Kuwait": "KW", "Asia/Karachi": "PK", "Asia/Kuala_Lumpur": "MY", "Asia/Singapore": "SG", "Asia/Tokyo": "JP", "Asia/Shanghai": "CN", "Asia/Seoul": "KR", "Europe/London": "GB", "Europe/Berlin": "DE", "Europe/Paris": "FR", "America/Toronto": "CA", "America/Vancouver": "CA", "Australia/Sydney": "AU", "Australia/Melbourne": "AU", "Australia/Brisbane": "AU", "Australia/Perth": "AU" };
var QUIZ = [
        { q: "What is the capital of Australia?", opts: ["Sydney", "Canberra", "Melbourne", "Perth"], a: 1 },
        { q: "What is the chemical symbol for gold?", opts: ["Gd", "Ag", "Au", "Go"], a: 2 },
        { q: "Which is the largest planet in our solar system?", opts: ["Saturn", "Neptune", "Earth", "Jupiter"], a: 3 },
        { q: "What is the currency of Japan?", opts: ["Won", "Yuan", "Yen", "Ringgit"], a: 2 },
        { q: "Who was the first person to walk on the Moon?", opts: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "Michael Collins"], a: 2 }
      ];
var FESTIVALS = [
        { id: "hanukkah", name: "Hanukkah — final night", date: "2026-12-12T23:59:59", label: "Sat, Dec 12, 2026", note: "Festival of Lights ends" },
        { id: "christmas", name: "Christmas Day", date: "2026-12-25T00:00:00", label: "Fri, Dec 25, 2026", note: "" },
        { id: "newyear", name: "New Year\u2019s Day 2027", date: "2027-01-01T00:00:00", label: "Fri, Jan 1, 2027", note: "" },
        { id: "ramadan", name: "Ramadan begins — first fast", date: "2027-02-08T00:00:00", label: "Mon, Feb 8, 2027", note: "Expected — subject to moon sighting" },
        { id: "eidfitr", name: "Eid al-Fitr", date: "2027-03-09T00:00:00", label: "Tue, Mar 9, 2027", note: "Expected — subject to moon sighting" },
        { id: "easter", name: "Easter Sunday", date: "2027-03-28T00:00:00", label: "Sun, Mar 28, 2027", note: "" },
        { id: "eidadha", name: "Eid al-Adha", date: "2027-05-16T00:00:00", label: "Sun, May 16, 2027", note: "Expected — subject to moon sighting" },
        { id: "diwali", name: "Diwali", date: "2027-10-28T00:00:00", label: "Thu, Oct 28, 2027", note: "Expected — main day varies by regional calendar" }
      ];
var DEAL_ITEMS = [
        ["assets/w2-deal-aurora-projector.webp", "The Aurora Borealis or Northern Lights shine above Bear Lake in Alaska on Sept. 10, 2005. The increasingly long nights have made this natural wonder visible again in the Alaskan skies. The l", "−40%", "Home · Lighting", "AuroraGlow Galaxy Star Projector", ["21 colour modes + green star field", "Built-in Bluetooth speaker", "Remote control & auto-off timer"], "$29.99", "$49.99"],
        ["assets/w2-deal-sunset-lamp.webp", "54th Street, Newport Beach, United States", "−39%", "Home · Lighting", "Sunset Projection Lamp", ["180° rotating head, floor-standing", "USB powered · remote dimmer", "Sunset, rainbow & golden-hour modes"], "$16.99", "$27.99"],
        ["assets/w2-deal-led-strip.webp", "The photo shows a vibrant nighttime street scene in what appears to be an urban area in Southeast Asia, possibly Thailand or Cambodia. The street is wet, creating beautiful reflections of th", "−36%", "Home · Smart Lighting", "Smart LED Strip Lights · 10 m", ["App + voice control (Alexa / Google)", "Music-sync colour changing", "Cuttable & adhesive backing"], "$13.99", "$21.99"]
      ];
var TAX2025 = {
        single: { std: 15750, brackets: [[11925, 0.10], [48475, 0.12], [103350, 0.22], [197300, 0.24], [250525, 0.32], [626350, 0.35], [Infinity, 0.37]] },
        married: { std: 31500, brackets: [[23850, 0.10], [96950, 0.12], [206700, 0.22], [394600, 0.24], [501050, 0.32], [751600, 0.35], [Infinity, 0.37]] },
        hoh: { std: 23625, brackets: [[17000, 0.10], [64850, 0.12], [103350, 0.22], [197300, 0.24], [250500, 0.32], [626350, 0.35], [Infinity, 0.37]] }
      };
var STATE_TAX = { "Alabama": 0.05, "Alaska": 0, "Arizona": 0.025, "Arkansas": 0.039, "California": 0.093, "Colorado": 0.044, "Connecticut": 0.06, "Delaware": 0.066, "District of Columbia": 0.085, "Florida": 0, "Georgia": 0.0539, "Hawaii": 0.0825, "Idaho": 0.058, "Illinois": 0.0495, "Indiana": 0.0305, "Iowa": 0.038, "Kansas": 0.057, "Kentucky": 0.04, "Louisiana": 0.03, "Maine": 0.0715, "Maryland": 0.0575, "Massachusetts": 0.05, "Michigan": 0.0425, "Minnesota": 0.0785, "Mississippi": 0.047, "Missouri": 0.047, "Montana": 0.059, "Nebraska": 0.052, "Nevada": 0, "New Hampshire": 0, "New Jersey": 0.0637, "New Mexico": 0.059, "New York": 0.06, "North Carolina": 0.0425, "North Dakota": 0.025, "Ohio": 0.035, "Oklahoma": 0.0475, "Oregon": 0.099, "Pennsylvania": 0.0307, "Rhode Island": 0.0599, "South Carolina": 0.062, "South Dakota": 0, "Tennessee": 0, "Texas": 0, "Utah": 0.0455, "Vermont": 0.076, "Virginia": 0.0575, "Washington": 0, "West Virginia": 0.0482, "Wisconsin": 0.053, "Wyoming": 0 };
var SILVER_USD_OZ = 41.25;
var FOODS = [
        ["Cooked white rice", 130, 150, "1 cup cooked"], ["Chicken biryani", 160, 300, "1 plate"], ["Ruti / chapati", 297, 40, "1 piece"],
        ["White bread", 265, 30, "1 slice"], ["Boiled egg", 155, 50, "1 egg"], ["Fried egg", 196, 50, "1 egg"],
        ["Chicken breast (cooked)", 165, 150, "1 piece"], ["Beef curry", 250, 150, "1 serving"], ["Fish curry (rui)", 130, 120, "1 piece with gravy"],
        ["Lentil dal (cooked)", 116, 150, "1 bowl"], ["Mixed vegetables (cooked)", 65, 150, "1 serving"], ["French fries", 312, 100, "small pack"],
        ["Banana", 89, 118, "1 banana"], ["Apple", 52, 182, "1 apple"], ["Mango", 60, 200, "1 mango"],
        ["Milk (whole)", 64, 240, "1 glass"], ["Plain yogurt", 59, 150, "1 small pot"], ["Paratha", 290, 60, "1 piece"],
        ["Singara / samosa", 262, 60, "1 piece"], ["Sweet tea (with sugar)", 30, 240, "1 cup"], ["Orange juice", 45, 240, "1 glass"],
        ["Almonds", 579, 30, "small handful"], ["Peanuts (roasted)", 567, 30, "small handful"], ["Instant noodles (cooked)", 138, 280, "1 pack"]
      ];
var ABROAD = {
        "USA": { tuition: 30000, living: 16000, years: 4, note: "Average for international students at public universities; private universities can be double." },
        "United Kingdom": { tuition: 26000, living: 15000, years: 3, note: "Most bachelor degrees are 3 years; London living costs sit at the top of the range." },
        "Canada": { tuition: 22000, living: 12000, years: 4, note: "Averages across provinces; the official proof-of-funds living amount is about CAD 20,635 a year." },
        "Australia": { tuition: 24000, living: 19500, years: 3, note: "Living figure follows the official student-visa requirement of AUD 29,710 a year." },
        "Germany": { tuition: 600, living: 12900, years: 3, note: "Public universities charge little or no tuition; living follows the blocked-account amount of about EUR 11,904 a year." },
        "Japan": { tuition: 8000, living: 11000, years: 4, note: "National universities are far cheaper than private ones; Tokyo rent is the big variable." },
        "South Korea": { tuition: 7000, living: 9000, years: 4, note: "Generous university scholarships for international students are common." },
        "Malaysia": { tuition: 6000, living: 5000, years: 3, note: "One of the lowest-cost English-medium options, including UK/Australian branch campuses." }
      };
var VISA_DATA = {
        "Bangladesh": { count: "~40 destinations", free: ["Bahamas", "Barbados", "Bhutan", "Dominica", "Fiji", "Gambia", "Grenada", "Haiti", "Indonesia", "Jamaica", "Kenya", "Lesotho", "Micronesia", "Saint Vincent & the Grenadines", "Trinidad & Tobago", "Vanuatu"], voa: ["Bolivia", "Cambodia", "Comoros", "Guinea-Bissau", "Laos", "Madagascar", "Maldives", "Mauritania", "Mozambique", "Nepal", "Rwanda", "Seychelles (visitor permit)", "Sierra Leone", "Somalia", "Sri Lanka (ETA before travel)", "Timor-Leste", "Togo", "Tuvalu"] },
        "India": { count: "~59 destinations", free: ["Barbados", "Bhutan", "Dominica", "El Salvador", "Fiji", "Grenada", "Haiti", "Indonesia", "Jamaica", "Kazakhstan", "Malaysia", "Mauritius", "Nepal", "Qatar (waiver)", "Senegal", "Sri Lanka (ETA)", "Thailand", "Trinidad & Tobago", "Vanuatu"], voa: ["Bolivia", "Cambodia", "Comoros", "Guinea-Bissau", "Jordan", "Laos", "Madagascar", "Maldives", "Mauritania", "Mozambique", "Rwanda", "Seychelles (visitor permit)", "Sierra Leone", "Somalia", "Timor-Leste", "Togo", "Tuvalu", "Zimbabwe"] },
        "Pakistan": { count: "~33 destinations", free: ["Dominica", "Gambia", "Haiti", "Micronesia", "Qatar (waiver on arrival)", "Saint Vincent & the Grenadines", "Trinidad & Tobago", "Vanuatu"], voa: ["Bolivia", "Cambodia", "Comoros", "Guinea-Bissau", "Kenya", "Madagascar", "Maldives", "Mauritania", "Mozambique", "Nepal", "Rwanda", "Seychelles (visitor permit)", "Sierra Leone", "Somalia", "Timor-Leste", "Togo", "Tuvalu"] },
        "United States": { count: "~186 destinations", free: ["Almost all of Europe (Schengen 90 days)", "United Kingdom (6 months)", "Canada & Mexico", "Japan & South Korea", "Australia (eVisitor/ETA)", "Brazil, Argentina, Chile & most of Latin America", "Thailand, Malaysia, Singapore, Indonesia & the Philippines", "South Africa, Morocco & most of the Caribbean"], voa: ["Egypt", "Jordan", "Nepal", "Cambodia", "Laos", "Kenya (eTA)", "Saudi Arabia", "Sri Lanka (ETA)"] },
        "United Kingdom": { count: "~190 destinations", free: ["All of Europe — live and work in Ireland; visit Schengen 90 days", "USA & Canada (ESTA/eTA)", "Japan & South Korea", "Australia (eVisitor)", "Brazil, Argentina, Chile & most of Latin America", "Thailand, Malaysia, Singapore, Indonesia & the Philippines", "South Africa, UAE, Qatar & most of the Caribbean"], voa: ["Egypt", "Jordan", "Nepal", "Cambodia", "Laos", "Kenya (eTA)", "Saudi Arabia", "Sri Lanka (ETA)"] }
      };
var UNITS = {
        "Length": { "Meter": 1, "Kilometer": 1000, "Centimeter": 0.01, "Millimeter": 0.001, "Mile": 1609.344, "Yard": 0.9144, "Foot": 0.3048, "Inch": 0.0254 },
        "Weight": { "Kilogram": 1, "Gram": 0.001, "Pound (lb)": 0.45359237, "Ounce (oz)": 0.0283495231, "Tonne": 1000, "Mon / Maund (BD)": 37.3242, "Sher / Seer (BD)": 0.933104 },
        "Area": { "Square meter": 1, "Square foot": 0.09290304, "Acre": 4046.8564224, "Hectare": 10000, "Katha (BD)": 66.8903, "Shotangsho / Decimal": 40.4686, "Bigha (BD, 20 katha)": 1337.806 },
        "Speed": { "Kilometer/hour": 1, "Mile/hour": 1.609344, "Meter/second": 3.6 },
        "Temperature": { "Celsius": "C", "Fahrenheit": "F", "Kelvin": "K" }
      };
var WORDS = [
        ["Abundant", "adjective", "a-BUN-dant", "প্রচুর", "Clean water is abundant in the rainy season."],
        ["Brave", "adjective", "brayv", "সাহসী", "The brave nurse worked all night."],
        ["Curious", "adjective", "KYOOR-ee-us", "কৌতূহলী", "Children are naturally curious about everything."],
        ["Diligent", "adjective", "DIL-i-jent", "পরিশ্রমী", "A diligent student revises every day."],
        ["Efficient", "adjective", "i-FISH-ent", "দক্ষ", "This fan is efficient and uses little electricity."],
        ["Flexible", "adjective", "FLEK-si-bul", "নমনীয়", "Our plan is flexible if the weather changes."],
        ["Generous", "adjective", "JEN-er-us", "উদার", "He is generous with his time and money."],
        ["Honest", "adjective", "ON-ist", "সৎ", "An honest answer builds trust."],
        ["Independent", "adjective", "in-di-PEN-dent", "স্বাধীন", "She runs an independent online shop."],
        ["Journey", "noun", "JUR-nee", "যাত্রা, ভ্রমণ", "The train journey to Sylhet takes six hours."],
        ["Knowledge", "noun", "NOL-ij", "জ্ঞান", "Knowledge grows when you share it."],
        ["Loyal", "adjective", "LOY-al", "বিশ্বস্ত", "A loyal friend stays in hard times."],
        ["Modest", "adjective", "MOD-ist", "বিনয়ী", "Despite his success, he remains modest."],
        ["Necessary", "adjective", "NES-i-ser-ee", "প্রয়োজনীয়", "Sleep is necessary for good health."],
        ["Opportunity", "noun", "op-er-TOO-ni-tee", "সুযোগ", "This job is a great opportunity for you."],
        ["Patient", "adjective", "PAY-shent", "ধৈর্যশীল", "Be patient — the results will come."],
        ["Quality", "noun", "KWOL-i-tee", "মান, গুণ", "We never compromise on quality."],
        ["Reliable", "adjective", "ri-LY-a-bul", "নির্ভরযোগ্য", "He is a reliable worker."],
        ["Sincere", "adjective", "sin-SEER", "আন্তরিক", "Please accept my sincere thanks."],
        ["Temporary", "adjective", "TEM-po-rer-ee", "সাময়িক", "The road closure is temporary."],
        ["Unique", "adjective", "yoo-NEEK", "অনন্য", "Every village has a unique story."],
        ["Valuable", "adjective", "VAL-yoo-a-bul", "মূল্যবান", "Your experience is valuable to us."],
        ["Wisdom", "noun", "WIZ-dom", "প্রজ্ঞা", "With age comes wisdom."],
        ["Yield", "noun / verb", "yeeld", "ফলন, উৎপাদন", "This seed gives a high yield."],
        ["Zeal", "noun", "zeel", "উৎসাহ", "She started the business with great zeal."],
        ["Achieve", "verb", "a-CHEEV", "অর্জন করা", "You can achieve your goal step by step."],
        ["Budget", "noun", "BUJ-it", "বাজেট", "Make a monthly budget and follow it."],
        ["Compare", "verb", "kom-PAIR", "তুলনা করা", "Compare prices before you buy."],
        ["Demand", "noun", "di-MAHND", "চাহিদা", "Demand for rice rises before Eid."],
        ["Essential", "adjective", "i-SEN-shal", "অপরিহার্য", "Water is essential for life."],
        ["Future", "noun", "FYOO-cher", "ভবিষ্যৎ", "Save today for a better future."]
      ];
var PLACE_NY = { lat: 40.7128, lng: -74.0060, zone: "America/New_York", label: "New York, USA (default)" };
var PLACE_DHAKA = { lat: 23.8103, lng: 90.4125, zone: "Asia/Dhaka", label: "Dhaka, Bangladesh" };
function esc(s) {
        return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
      }
function fmtNum(n, dec) { return Number(n).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }); }
function curDec(c) { return (c === "JPY" || c === "KRW") ? 0 : 2; }
function fmtMoney(n, c) {
        try { return new Intl.NumberFormat("en-US", { style: "currency", currency: c, maximumFractionDigits: curDec(c) }).format(n); }
        catch (e) { return c + " " + fmtNum(n, curDec(c)); }
      }
function fmtClock(mins) {
        mins = ((Math.round(mins) % 1440) + 1440) % 1440;
        var H = Math.floor(mins / 60), M = mins % 60;
        var ap = H >= 12 ? "PM" : "AM"; var h12 = H % 12; if (h12 === 0) h12 = 12;
        return h12 + ":" + (M < 10 ? "0" : "") + M + " " + ap;
      }
function fxOptions(sel) {
        return FX_ORDER.map(function (c) { return '<option value="' + c + '"' + (c === sel ? " selected" : "") + ">" + c + " \u2014 " + FX_NAMES[c] + "</option>"; }).join("");
      }
function todayOnlyHtml() {
        var fact = function (lbl, id) { return '<div class="fact"><div class="f-lbl">' + lbl + '</div><div class="f-val" id="' + id + '">\u2026</div></div>'; };
        return '<section class="tool" aria-label="Facts about today">' +
          '<span class="cat">Today</span>' +
          '<h3 style="margin-top:6px;" id="tdDate">Today</h3>' +
          '<p class="t-sub">Worked out live from your own clock \u2014 the Hijri date, the day-count of the year and tonight\u2019s moon, no typing, no lookup.</p>' +
          '<div class="today-grid">' + fact("Hijri date", "tdHijri") + fact("Day of the year", "tdDoy") + fact("Moon tonight", "tdMoon") + fact("Season", "tdSeason") + "</div>" +
        "</section>";
      }
function emergencyOnlyHtml() {
        var emgOpts = Object.keys(EMG).map(function (k) { return '<option value="' + k + '">' + EMG[k].name + "</option>"; }).join("");
        var emgCard = function (lbl, id, linkId) { return '<div class="emg-card"><div class="e-lbl">' + lbl + '</div><a id="' + linkId + '" href="tel:"><div class="e-num" id="' + id + '">\u2014</div></a></div>'; };
        return '<section class="tool" aria-label="Emergency numbers for your country">' +
          '<span class="cat">Emergency Numbers</span>' +
          '<h3 style="margin-top:6px;">Emergency numbers</h3>' +
          '<p class="t-sub">Matched to your country from your timezone \u2014 change it if you are travelling. In a real emergency, tap the number and call; do not wait.</p>' +
          '<label class="t-label" for="emgCountry">Country</label>' +
          '<select class="t-select" id="emgCountry">' + emgOpts + "</select>" +
          '<div class="emg-grid">' + emgCard("Police", "emgPolice", "emgPoliceLink") + emgCard("Ambulance", "emgAmb", "emgAmbLink") + emgCard("Fire", "emgFire", "emgFireLink") + "</div>" +
          '<p class="t-note" id="emgExtra"></p>' +
        "</section>";
      }
function prayerOnlyHtml() {
        var names = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
        var cards = names.map(function (n) {
          return '<div class="prayer-card" data-prayer="' + n + '"><div class="prayer-name">' + n + '</div><div class="prayer-time">--:--</div><div class="prayer-next-tag">Next prayer</div></div>';
        }).join("");
        return '<p class="sec-sub" id="prayerNote">Calculating for New York, USA (default)\u2026 If you allow location access, times recalculate for exactly where you are.</p>' +
        '<div class="prayer-grid" id="prayerGrid">' + cards + '</div>' +
        '<p class="src-note" id="prayerMeta">Calculation: Muslim World League (Fajr 18\u00B0, Isha 17\u00B0), Asr Hanafi. Times are calculated in your browser from the sun\u2019s position for today\u2019s date \u2014 never typed in by hand. No outside service is contacted.</p>' +
        '<p style="margin-top:14px;"><a class="btn" href="#/tools/qibla-direction">Find the Qibla direction \u2192</a></p>';
      }
function qiblaCompassHtml() {
        var rose = '<svg viewBox="0 0 200 200" aria-hidden="true">' +
          '<defs>' +
            '<radialGradient id="qdFace" cx="38%" cy="30%" r="85%"><stop offset="0%" stop-color="#fffdf4"/><stop offset="55%" stop-color="#f6efdc"/><stop offset="100%" stop-color="#e7dcc0"/></radialGradient>' +
            '<linearGradient id="qdGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e6cd7e"/><stop offset="100%" stop-color="#a5852f"/></linearGradient>' +
          '</defs>' +
          '<circle cx="100" cy="100" r="99" fill="url(#qdFace)"/>' +
          '<circle cx="100" cy="100" r="97" fill="none" stroke="#a5852f" stroke-width="1.6"/>' +
          '<circle cx="100" cy="100" r="72" fill="none" stroke="rgba(122,88,10,.30)" stroke-width="1"/>' +
          '<circle cx="100" cy="100" r="91" fill="none" stroke="#8a7434" stroke-width="7" stroke-dasharray="2.2 5.74" transform="rotate(-90 100 100)" opacity=".65"/>' +
          '<circle cx="100" cy="100" r="88" fill="none" stroke="#6d5a1e" stroke-width="11" stroke-dasharray="3 43.08" transform="rotate(-90 100 100)" opacity=".8"/>' +
          '<polygon points="100,38 109.2,77.8 143.8,56.2 122.2,90.8 162,100 122.2,109.2 143.8,143.8 109.2,122.2 100,162 90.8,122.2 56.2,143.8 77.8,109.2 38,100 77.8,90.8 56.2,56.2 90.8,77.8" fill="rgba(169,133,47,.20)" stroke="rgba(122,88,10,.45)" stroke-width="1"/>' +
          '<polygon points="100,58 106.5,93.5 141.4,58.6 113.4,86.6 158,100 113.4,113.4 141.4,141.4 106.5,106.5 100,142 93.5,106.5 58.6,141.4 86.6,113.4 42,100 86.6,86.6 58.6,58.6 93.5,93.5" fill="url(#qdGold)" opacity=".5"/>' +
          '<circle cx="100" cy="100" r="46" fill="none" stroke="rgba(122,88,10,.28)" stroke-width="1" stroke-dasharray="3 4"/>' +
          '<text x="100" y="31" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="800" fill="#9e1b1b">N</text>' +
          '<text x="100" y="180" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="800" fill="#4c4636">S</text>' +
          '<text x="174" y="106" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="800" fill="#4c4636">E</text>' +
          '<text x="26" y="106" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="800" fill="#4c4636">W</text>' +
          '<text x="152" y="54" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#8a7434">NE</text>' +
          '<text x="152" y="152" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#8a7434">SE</text>' +
          '<text x="48" y="152" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#8a7434">SW</text>' +
          '<text x="48" y="54" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#8a7434">NW</text>' +
        '</svg>';
        var needle = '<svg viewBox="0 0 200 200" aria-hidden="true">' +
          '<defs><linearGradient id="qdNeedle" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d84040"/><stop offset="100%" stop-color="#8f1515"/></linearGradient></defs>' +
          '<polygon points="100,170 107.5,103 92.5,103" fill="#3d3a34" opacity=".85"/>' +
          '<polygon points="100,24 109,103 91,103" fill="url(#qdNeedle)" stroke="rgba(90,10,10,.4)" stroke-width=".8"/>' +
          '<polygon points="100,24 103.2,103 100,103" fill="rgba(255,255,255,.38)"/>' +
          '<g transform="translate(100 46)">' +
            '<polygon points="-14,-9 0,-17 14,-9 0,-1" fill="#35322a"/>' +
            '<polygon points="-14,-9 0,-1 0,15 -14,7" fill="#17150f"/>' +
            '<polygon points="14,-9 0,-1 0,15 14,7" fill="#28251d"/>' +
            '<polygon points="-14,-2.5 0,5.5 0,9.5 -14,1.5" fill="#c9a227"/>' +
            '<polygon points="14,-2.5 0,5.5 0,9.5 14,1.5" fill="#a5852f"/>' +
          '</g>' +
        '</svg>';
        return '<div class="qibla-stage">' +
          '<div class="qibla-dial" id="qiblaDial" role="img" aria-label="Compass showing the Qibla direction. Drag the dial to turn it, or enable the live compass and turn your phone.">' +
            '<div class="qibla-rose" id="qiblaRose">' + rose + '</div>' +
            '<div class="qibla-arrow" id="qiblaArrow">' + needle + '</div>' +
            '<span class="qibla-topmark" aria-hidden="true"></span>' +
            '<div class="qibla-pin" aria-hidden="true"></div>' +
          '</div>' +
          '<div class="qibla-controls">' +
            '<div class="qibla-sensor" id="qiblaSensor" data-state="searching" role="status" aria-live="polite"><span class="qs-dot" aria-hidden="true"></span><span id="qiblaSensorText">Looking for the sensor\u2026</span></div>' +
            '<button type="button" class="btn qibla-live-btn" id="qiblaLiveBtn">Enable live compass</button>' +
            '<div class="qibla-hint">To turn on the live compass, tap the button above — on iPhone, tap Allow when asked. Then turn your phone and the dial and needle will follow. If the sensor does not work, you can also drag the dial with your finger.</div>' +
            '<div class="qibla-status"><span class="qibla-live-dot" id="qiblaLiveDot" aria-hidden="true"></span><span>Heading <b id="qiblaHead">0\u00B0</b> \u00B7 <span id="qiblaMode">Drag the dial to turn it</span></span></div>' +
            '<div class="qibla-align" id="qiblaAlign" hidden>\u2713 You are facing the Qibla</div>' +
            '<a class="qibla-open" id="qiblaOpen" href="qibla-direction.html" target="_blank" rel="noopener" hidden>Open the full-page compass \u2197 \u2014 live sensor and location work outside the app iframe</a>' +
            '<div class="qibla-debug" id="qiblaDebug">Debug: checking\u2026</div>' +
          '</div>' +
        '</div>';
      }
function qiblaOnlyHtml() {
        return '<div class="tool" aria-label="Qibla direction finder">' +
          '<div class="qibla-wrap">' +
            qiblaCompassHtml() +
            '<div>' +
              '<span class="cat">Qibla Direction</span>' +
              '<h3 style="margin-top:6px;">Which way is the Kaaba?</h3>' +
              '<p class="t-sub" id="qiblaText">Working out the direction of the Kaaba in Makkah from your location\u2026 Allow location access for your exact bearing. Then tap \u201CEnable live compass\u201D and turn your phone \u2014 the dial and needle move with you. No sensor? Drag the dial with your finger or mouse to turn it by hand.</p>' +
              '<div class="t-result"><span class="big" id="qiblaDeg">\u2014</span><span>clockwise from north \u00B7 the Kaaba cube rides on the tip of the red needle. Turn yourself (or your phone) until the needle points at the red mark at the top \u2014 that is the Qibla. Calculated in your browser from your coordinates; nothing is sent anywhere.</span></div>' +
              '<p style="margin-top:12px;"><a class="btn" href="./prayer-times.html">See today\u2019s prayer times \u2192</a></p>' +
            '</div>' +
          '</div>' +
        '</div>';
      }
function compareOnlyHtml() {
        var opts = function (sel) {
          return DEAL_ITEMS.map(function (it, i) { return '<option value="' + i + '"' + (i === sel ? ' selected' : '') + '>' + esc(it[4]) + '</option>'; }).join("");
        };
        return '<div class="tool" aria-label="Compare products">' +
          '<span class="cat">Product Compare</span>' +
          '<h3 style="margin-top:6px;">Which one should you buy?</h3>' +
          '<p class="t-sub">Pick any two tracked products \u2014 specs, prices and savings line up side by side, and the better value is marked for you.</p>' +
          '<div class="t-row">' +
            '<div><label class="t-label" for="cmpA">First product</label><select class="t-select" id="cmpA">' + opts(0) + '</select></div>' +
            '<span aria-hidden="true" style="font-family:var(--serif);font-weight:800;font-size:18px;padding-bottom:10px;">vs</span>' +
            '<div><label class="t-label" for="cmpB">Second product</label><select class="t-select" id="cmpB">' + opts(1) + '</select></div>' +
          '</div>' +
          '<div id="cmpOut"></div>' +
        '</div>';
      }
function dealsOnlyHtml() {
        var cards = DEAL_ITEMS.map(function (it) {
          return '<article class="deal-card rv"><div class="deal-img"><img src="' + it[0] + '" alt="' + esc(it[1]) + '" loading="lazy" /><span class="off">' + it[2] + '</span></div><div class="cbody"><span class="cat">' + it[3] + '</span><h3>' + it[4] + '</h3><ul class="specs">' + it[5].map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + '</ul><div class="price"><b>' + it[6] + '</b><s>' + it[7] + '</s></div><span class="badge-drop">\u25BC Price drop ' + it[2] + ' \u2014 checked Dec 8, 2026</span><a class="deal-btn" href="#/disclosure">View Deal</a></div></article>';
        }).join("");
        return '<section class="deal-grid" aria-label="Tracked deals with price drops">' + cards + '</section>' +
        '<p style="margin-top:16px;"><a class="btn" href="#/tools/product-compare">Compare these products side by side \u2192</a></p>' +
        '<p class="disclosure"><b>How this earns:</b> when the affiliate accounts are connected, tapping a deal takes you to the store\u2019s own product page with full details and checkout. If you buy through our link, the store pays FindsMart Daily a small commission \u2014 <b>you pay exactly the same price</b>. <i>Sample products &amp; prices are shown for preview until the USA/Europe program links are connected \u2014 see our <a href="#/disclosure">Affiliate Disclosure</a>.</i></p>';
      }
function quizHtml() {
        /* Owner's instruction: NO quiz section on the homepage — it took too
           much space. The quiz lives only on its own tool page now. */
        if (!inToolPage) return "";
        var qs = QUIZ.map(function (item, qi) {
          var opts = item.opts.map(function (o, oi) {
            return '<button type="button" class="quiz-opt" data-q="' + qi + '" data-o="' + oi + '">' + esc(o) + "</button>";
          }).join("");
          return '<div class="quiz-q"><p><span class="q-no">Q' + (qi + 1) + ".</span>" + esc(item.q) + '</p><div class="quiz-opts">' + opts + "</div></div>";
        }).join("");
        return '<div class="sec-head"><h2>Today\u2019s Quiz</h2><span class="idea">Score Yourself</span></div>' +
        '<section class="tool" aria-label="Daily general knowledge quiz">' +
          '<div class="quiz-scorebar"><span class="qs" id="quizScore">Score: 0 / ' + QUIZ.length + '</span><span class="meta" id="quizMsg">Five quick general-knowledge questions \u2014 tap an answer to lock it in. Right answers turn green.</span><span style="margin-left:auto;"><button type="button" class="t-btn" id="quizReset" hidden>Play again</button></span></div>' +
          qs +
        "</section>";
      }
function sleepHtml() {
        if (!inToolPage && activeFilter !== "All" && activeFilter !== "Human Interest") return "";
        return '<div class="sec-head"><h2>Sleep Calculator</h2><span class="idea">Health</span></div>' +
        '<section class="tool" aria-label="Sleep cycle calculator">' +
          '<p class="t-sub" style="margin-top:0;">Sleep runs in 90-minute cycles, and waking at the end of a cycle \u2014 not in the middle of one \u2014 is why some mornings feel fresh on less sleep. Times below include about 14 minutes to fall asleep.</p>' +
          '<div class="tool-grid c2" style="margin-top:0;">' +
            '<div><label class="t-label" for="sleepMode">I know my\u2026</label><select class="t-select" id="sleepMode"><option value="wake">Wake-up time</option><option value="bed">Bedtime</option></select></div>' +
            '<div><label class="t-label" for="sleepTime">Time</label><input class="t-input" type="time" id="sleepTime" value="07:00" /></div>' +
          "</div>" +
          '<div class="sleep-list" id="sleepOut"></div>' +
          '<p class="t-note">A planning guide, not medical advice \u2014 most adults do best on 5\u20136 full cycles (7\u00BD\u20139 hours).</p>' +
        "</section>";
      }
function festivalHtml() {
        if (!inToolPage && activeFilter !== "All" && activeFilter !== "Human Interest") return "";
        var rows = FESTIVALS.map(function (f) {
          return '<li data-fest="' + f.id + '"><span class="cd-fname">' + esc(f.name) + '</span><span class="cd-fdate">' + esc(f.label) + (f.note ? " \u00B7 " + esc(f.note) : "") + '</span><span class="cd-left" id="cdLeft-' + f.id + '">\u2026</span></li>';
        }).join("");
        return '<div class="sec-head"><h2>Festival Countdown</h2><span class="idea">Live Countdown</span></div>' +
        '<section class="tool" aria-label="Countdown to upcoming festivals">' +
          '<div class="cd-hero"><div class="cd-name" id="cdName">Next festival</div><div class="cd-when" id="cdWhen"></div>' +
          '<div class="cd-cells">' +
            '<div class="cd-cell"><b id="cdD">\u2013</b><span>Days</span></div>' +
            '<div class="cd-cell"><b id="cdH">\u2013</b><span>Hours</span></div>' +
            '<div class="cd-cell"><b id="cdM">\u2013</b><span>Minutes</span></div>' +
            '<div class="cd-cell"><b id="cdS">\u2013</b><span>Seconds</span></div>' +
          "</div></div>" +
          '<ul class="cd-list">' + rows + "</ul>" +
          '<p class="t-note">Dates from our festival guides: Christmas, Easter and New Year are fixed; Ramadan and the two Eids are expected dates that move with the sighting of the moon. The countdown itself is live, ticking from your own clock.</p>' +
        "</section>";
      }
function jobsHtml() {
        if (!inToolPage && activeFilter !== "All" && activeFilter !== "Business") return "";
        var jobs = [
          ["bdjobs.com", "Bangladesh", "The country\u2019s biggest job board \u2014 thousands of live listings, from Dhaka head offices to field and factory roles.", "https://www.bdjobs.com/"],
          ["LinkedIn Jobs", "Worldwide", "Global listings with one-tap apply and alerts for your exact job title.", "https://www.linkedin.com/jobs/"],
          ["Indeed", "Worldwide", "Searches company career pages and job boards in a single search.", "https://www.indeed.com/"],
          ["Upwork", "Freelance", "Live freelance projects and long-term contracts \u2014 the marketplace our income calculator above is priced for.", "https://www.upwork.com/freelance-jobs/"],
          ["RemoteOK", "Remote", "Remote-only jobs, with the salary shown up front on most posts.", "https://remoteok.com/"],
          ["We Work Remotely", "Remote", "Design, development, marketing and support roles at remote-first companies.", "https://weworkremotely.com/"]
        ];
        var cards = jobs.map(function (j) {
          return '<a class="job-card" href="' + j[3] + '" target="_blank" rel="noopener"><span class="cat">' + esc(j[1]) + "</span><h3>" + esc(j[0]) + "</h3><p>" + esc(j[2]) + '</p><span class="j-go">See today\u2019s listings \u2192</span></a>';
        }).join("");
        return '<div class="sec-head"><h2>Today\u2019s Jobs</h2><span class="idea">Business Desk</span></div>' +
        '<p class="sec-sub">We don\u2019t copy job ads onto this page \u2014 copies go stale and mislead people. These are the real boards, updating live all day; every card takes you straight to today\u2019s genuine listings at the source.</p>' +
        '<section class="job-grid" aria-label="Job boards with live listings">' + cards + "</section>";
      }
function qrHtml() {
        if (!inToolPage && activeFilter !== "All" && activeFilter !== "Shopping") return "";
        var sw = ["#191713", "#9e1b1b", "#1d4ed8", "#1d6f42", "#6d28d9", "#a97b12"].map(function (c) {
          return '<button type="button" class="qr-swatch" data-qr-fg="' + c + '" style="background:' + c + '" aria-label="QR colour ' + c + '"></button>';
        }).join("");
        return '<section class="tool" aria-label="QR code generator">' +
          '<p class="t-sub" style="margin-top:0;">Turn any link, WhatsApp number or line of text into a QR code — for a shop poster, a Facebook page or a parcel label. Style it below; the code is drawn in your browser and your text and image never leave your phone.</p>' +
          '<label class="t-label" for="qrText">Link or text</label>' +
          '<input class="t-input" id="qrText" type="text" placeholder="https://your-link.com — or any text" />' +
          '<div class="qr-controls">' +
            '<div><label class="t-label">Code colour</label><div class="qr-color-row"><input type="color" id="qrFg" value="#191713" aria-label="QR code colour" /><span class="qr-logo-name">Tap a colour or a swatch</span></div><div class="qr-swatches">' + sw + '</div></div>' +
            '<div><label class="t-label" for="qrBg">Background colour</label><div class="qr-color-row"><input type="color" id="qrBg" value="#ffffff" aria-label="QR background colour" /><span class="qr-logo-name">Keep it light — dark code on light background scans best</span></div></div>' +
            '<div><label class="t-label" for="qrStyle">Module style</label><select class="t-select" id="qrStyle"><option value="square">Square — classic</option><option value="rounded" selected>Rounded corners</option><option value="dots">Dots</option></select></div>' +
            '<div><label class="t-label" for="qrFrame">Frame</label><select class="t-select" id="qrFrame"><option value="none">No frame</option><option value="clean" selected>Clean border</option><option value="gold">Gold frame</option><option value="dark">Dark frame + SCAN ME</option><option value="red">Red frame + SCAN ME</option></select></div>' +
            '<div><label class="t-label" for="qrLogo">Centre logo / photo</label><input class="t-input" id="qrLogo" type="file" accept="image/*" /><span class="qr-logo-name" id="qrLogoName">Optional — a small logo in the middle. Strong error correction switches on automatically.</span></div>' +
            '<div><label class="t-label">&nbsp;</label><button type="button" class="t-btn" id="qrLogoRemove" hidden>Remove logo</button></div>' +
          '</div>' +
          '<p style="margin:14px 0 0; display:flex; gap:10px; flex-wrap:wrap;"><button type="button" class="t-btn red" id="qrMake">Create QR code</button><button type="button" class="t-btn" id="qrDl" hidden>Download PNG</button></p>' +
          '<div class="qr-stage" id="qrStage"><span class="qr-empty" id="qrEmpty">Your QR code will appear here</span><canvas id="qrCanvas" width="760" height="760" hidden></canvas></div>' +
          '<p class="t-note" id="qrMsg"></p>' +
        "</section>";
      }
function currencyToolHtml() {
        return '<section class="tool" aria-label="Currency converter">' +
          '<span class="cat">Currency Converter</span>' +
          '<h3 style="margin-top:6px;">Every major currency, both ways</h3>' +
          '<div style="margin-top:12px;"><label class="t-label" for="fxAmt">Amount</label><input class="t-input" id="fxAmt" type="number" inputmode="decimal" min="0" value="100" /></div>' +
          '<div class="t-row" style="margin-top:10px;">' +
            '<div><label class="t-label" for="fxFrom">From</label><select class="t-select" id="fxFrom">' + fxOptions("USD") + "</select></div>" +
            '<button type="button" class="swap" id="fxSwap" aria-label="Swap currencies">\u21C4</button>' +
            '<div><label class="t-label" for="fxTo">To</label><select class="t-select" id="fxTo">' + fxOptions("BDT") + "</select></div>" +
          "</div>" +
          '<div class="t-result" id="fxOut"></div>' +
          '<p class="t-note fx-note">Rates snapshot: exchangerate-api.com, updated Tue 8 Dec 2026 (mid-market) — shown until live rates load. Your bank or money shop will quote its own rate.</p>' +
        "</section>";
      }
function goldToolHtml() {
        return '<section class="tool" aria-label="Gold price calculator">' +
          '<span class="cat">Gold Price Calculator</span>' +
          '<h3 style="margin-top:6px;">Gold price \u2014 by weight &amp; karat</h3>' +
          '<div class="tool-grid c2" style="margin-top:12px;">' +
            '<div><label class="t-label" for="goldW">Weight</label><input class="t-input" id="goldW" type="number" inputmode="decimal" min="0" value="1" /></div>' +
            '<div><label class="t-label" for="goldUnit">Unit</label><select class="t-select" id="goldUnit"><option value="11.664" selected>Bhori / Vori</option><option value="1">Gram</option><option value="11.6638">Tola</option><option value="31.1034768">Troy ounce</option></select></div>' +
            '<div><label class="t-label" for="goldK">Purity</label><select class="t-select" id="goldK"><option value="1">24 karat (pure)</option><option value="0.916" selected>22 karat</option><option value="0.875">21 karat</option><option value="0.75">18 karat</option></select></div>' +
            '<div><label class="t-label" for="goldCur">Currency</label><select class="t-select" id="goldCur">' + fxOptions("BDT") + "</select></div>" +
          "</div>" +
          '<div class="t-result" id="goldOut"></div>' +
          '<p class="t-note">Gold spot used: $3,781 per troy ounce, from our Tue 8 Dec 2026 market check. Jewellers add making charges and buy back below pure-metal value \u2014 this is the metal\u2019s worth, not a shop quote.</p>' +
        "</section>";
      }
function subsToolHtml() {
        return '<section class="tool" aria-label="Subscription cost tracker">' +
          '<span class="cat">Subscriptions</span>' +
          '<h3 style="margin-top:6px;">What your subscriptions really cost</h3>' +
          '<p class="t-sub">Add every service you pay for \u2014 see the true monthly and yearly total, and exactly what cancelling each one saves.</p>' +
          '<label class="t-label" for="subName">Service</label><input class="t-input" id="subName" type="text" placeholder="e.g. Netflix, Spotify, iCloud" />' +
          '<div style="margin-top:10px;"><label class="t-label" for="subCost">Monthly cost</label><input class="t-input" id="subCost" type="number" inputmode="decimal" min="0" placeholder="0.00" /></div>' +
          '<div style="margin-top:10px;"><label class="t-label" for="subCur">Currency</label><select class="t-select" id="subCur">' + fxOptions("USD") + "</select></div>" +
          '<p style="margin:12px 0 0;"><button type="button" class="t-btn red" id="subAdd">Add subscription</button></p>' +
          '<ul class="sub-list" id="subList"></ul>' +
          '<div class="t-result" id="subOut"></div>' +
        "</section>";
      }
function freelanceToolHtml() {
        return '<section class="tool" aria-label="Freelancing income calculator">' +
          '<span class="cat">Freelance Income</span>' +
          '<h3 style="margin-top:6px;">What your hourly rate really earns</h3>' +
          '<p class="t-sub">Rate in, honest income out \u2014 weekly, monthly and yearly, with the platform\u2019s cut already taken off.</p>' +
          '<label class="t-label" for="flRate">Hourly rate</label><input class="t-input" id="flRate" type="number" inputmode="decimal" min="0" value="15" />' +
          '<div style="margin-top:10px;"><label class="t-label" for="flHours">Hours per day: <span id="flHoursVal">6</span></label><input class="t-range" type="range" id="flHours" min="1" max="16" step="1" value="6" /></div>' +
          '<div class="tool-grid c2" style="margin-top:2px;">' +
            '<div><label class="t-label" for="flDays">Days / week</label><select class="t-select" id="flDays"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5" selected>5</option><option value="6">6</option><option value="7">7</option></select></div>' +
            '<div><label class="t-label" for="flFee">Platform fee</label><select class="t-select" id="flFee"><option value="0">None \u00B7 direct client</option><option value="10">Upwork \u00B7 10%</option><option value="20">Fiverr \u00B7 20%</option></select></div>' +
          "</div>" +
          '<div style="margin-top:10px;"><label class="t-label" for="flCur">Currency</label><select class="t-select" id="flCur">' + fxOptions("USD") + "</select></div>" +
          '<div class="t-result" id="flOut"></div>' +
        "</section>";
      }
function savingsToolHtml() {
        return '<section class="tool" aria-label="Savings goal calculator">' +
          '<span class="cat">Savings Goal</span>' +
          '<h3 style="margin-top:6px;">When will you reach it?</h3>' +
          '<p class="t-sub">Set a target and a monthly amount \u2014 get the month count and the actual calendar date you arrive.</p>' +
          '<label class="t-label" for="svGoal">Goal amount</label><input class="t-input" id="svGoal" type="number" inputmode="decimal" min="0" value="100000" />' +
          '<div style="margin-top:10px;"><label class="t-label" for="svHave">Already saved</label><input class="t-input" id="svHave" type="number" inputmode="decimal" min="0" value="10000" /></div>' +
          '<div style="margin-top:10px;"><label class="t-label" for="svMonthly">Saving per month</label><input class="t-input" id="svMonthly" type="number" inputmode="decimal" min="0" value="5000" /></div>' +
          '<div style="margin-top:10px;"><label class="t-label" for="svCur">Currency</label><select class="t-select" id="svCur">' + fxOptions("BDT") + "</select></div>" +
          '<div class="save-bar" aria-hidden="true"><i id="svBar"></i></div>' +
          '<div class="t-result" id="svOut"></div>' +
        "</section>";
      }
function cvHtml() {
        if (!inToolPage && activeFilter !== "All" && activeFilter !== "Business") return "";
        var fld = function (id, lbl, ph, val) { return '<div style="margin-top:10px;"><label class="t-label" for="' + id + '">' + lbl + '</label><input class="t-input" id="' + id + '" type="text" placeholder="' + ph + '"' + (val ? ' value="' + val + '"' : "") + " /></div>"; };
        return '<section class="tool" aria-label="Free CV maker">' +
          '<p class="t-sub" style="margin-top:0;">Fill in your details — the CV below builds itself live as you type. Download it when it looks right; the file opens in any browser, ready to print or save as PDF.</p>' +
          '<div class="tool-grid c2" style="margin-top:0;">' +
            '<div>' + fld("cvName", "Full name", "Your full name", "") + fld("cvTitle", "Job title", "e.g. Sales Executive, Web Developer", "") + fld("cvEmail", "Email", "you@example.com", "") + '</div>' +
            '<div>' + fld("cvPhone", "Phone / WhatsApp", "+8801XXXXXXXXX", "") + fld("cvLoc", "Location", "Dhaka, Bangladesh", "") +
            '<div style="margin-top:10px;"><label class="t-label" for="cvTpl">Template</label><select class="t-select" id="cvTpl"><option value="t-red">Classic Red</option><option value="t-dark">Modern Dark</option><option value="t-gold">Royal Gold</option></select></div></div>' +
          '</div>' +
          '<div style="margin-top:10px;"><label class="t-label" for="cvSummary">Professional summary</label><textarea class="t-input" id="cvSummary" rows="3" placeholder="Two or three lines: who you are, your strongest skill, and what you are looking for."></textarea></div>' +
          '<div style="margin-top:10px;"><label class="t-label" for="cvSkills">Skills (comma separated)</label><input class="t-input" id="cvSkills" type="text" placeholder="Sales, Excel, Canva, Customer service" /></div>' +
          '<div style="margin-top:10px;"><label class="t-label" for="cvExp">Experience — one job per block, lines: Job title | Company | Years, then a line about the work</label><textarea class="t-input" id="cvExp" rows="5" placeholder="Salesman | Rahman Store, Dhaka | 2022 — 2024&#10;Served 100+ customers daily and managed the shop WhatsApp orders."></textarea></div>' +
          '<div style="margin-top:10px;"><label class="t-label" for="cvEdu">Education — one per block, lines: Qualification | Institute | Year, then a line for results</label><textarea class="t-input" id="cvEdu" rows="4" placeholder="HSC | Dhaka College | 2021&#10;GPA 4.50 out of 5.00"></textarea></div>' +
          '<p style="margin:14px 0 0; display:flex; gap:10px; flex-wrap:wrap;"><button type="button" class="t-btn red" id="cvDownload">Download CV file</button></p>' +
          '<p class="t-note" id="cvMsg">The download is a print-ready file: open it, press Print, and choose "Save as PDF". Nothing you type leaves your phone.</p>' +
          '<div class="cv-preview" id="cvPreview"></div>' +
        "</section>";
      }
function zakatHtml() {
        if (!inToolPage && activeFilter !== "All" && activeFilter !== "Business") return "";
        var num = function (id, lbl, val) { return '<div style="margin-top:10px;"><label class="t-label" for="' + id + '">' + lbl + '</label><input class="t-input" id="' + id + '" type="number" inputmode="decimal" min="0" value="' + val + '" /></div>'; };
        return '<section class="tool" aria-label="Zakat calculator">' +
          '<p class="t-sub" style="margin-top:0;">Calculation date: <b id="zkDate">today</b> · <span id="zkHijri"></span>. Zakat is 2.5% of net zakatable wealth held above the nisab for one lunar year.</p>' +
          '<div class="tool-grid c2" style="margin-top:0;">' +
            '<div><label class="t-label" for="zkCur">Currency</label><select class="t-select" id="zkCur">' + fxOptions("BDT") + "</select></div>" +
            '<div><label class="t-label" for="zkStd">Nisab standard</label><select class="t-select" id="zkStd"><option value="silver" selected>Silver — 612.36 g (recommended for mixed wealth)</option><option value="gold">Gold — 87.48 g (gold-only wealth)</option></select></div>' +
          '</div>' +
          '<div class="tool-grid c2" style="margin-top:2px;">' +
            '<div>' + num("zkCash", "Cash in hand", 0) + num("zkBank", "Bank & mobile money balances", 0) + num("zkInvest", "Investments & business stock value", 0) + num("zkRecv", "Money owed to you (likely to be repaid)", 0) + '</div>' +
            '<div>' + num("zkGoldG", "Gold you own (grams)", 0) + num("zkSilverG", "Silver you own (grams)", 0) + num("zkGoldP", "Gold price per gram (editable)", 0) + num("zkSilverP", "Silver price per gram (editable)", 0) + '</div>' +
          '</div>' +
          num("zkDebts", "Debts due within the next year (subtracted)", 0) +
          '<div class="t-result" id="zkOut"></div>' +
          '<p class="t-note">Prices start from this site\u2019s snapshot — gold $3,781/oz and silver $41.25/oz, Tue 8 Dec 2026 — converted to your currency, and are editable if today\u2019s price differs. Personal items (home, car, furniture) are not zakatable. A calculation aid, not a religious ruling.</p>' +
        "</section>";
      }
function rentBuyHtml() {
        if (!inToolPage && activeFilter !== "All" && activeFilter !== "Business") return "";
        var num = function (id, lbl, val) { return '<div style="margin-top:10px;"><label class="t-label" for="' + id + '">' + lbl + '</label><input class="t-input" id="' + id + '" type="number" inputmode="decimal" min="0" value="' + val + '" /></div>'; };
        return '<section class="tool" aria-label="Rent versus buy calculator">' +
          '<p class="t-sub" style="margin-top:0;">Your money, your currency — the mortgage formula and the full cost comparison run live as you type.</p>' +
          '<div class="tool-grid c2" style="margin-top:0;">' +
            '<div>' + num("rbPrice", "Home price", 300000) + num("rbDown", "Deposit / down payment %", 20) + num("rbRate", "Mortgage interest rate % / year", 6) + num("rbTerm", "Mortgage term (years)", 25) + '</div>' +
            '<div>' + num("rbRent", "Monthly rent for a similar home", 1400) + num("rbRentUp", "Rent increase % / year", 3) + num("rbStay", "Years you plan to stay", 7) + num("rbAppr", "Home price growth % / year", 3) + '</div>' +
          '</div>' +
          num("rbOwn", "Tax, insurance & maintenance % of price / year", 2) +
          '<div class="t-result" id="rbOut"></div>' +
          '<p class="t-note">Buying cost = deposit + mortgage payments + ownership costs + 6% selling cost, minus the equity you walk away with (sale price minus remaining loan). Renting cost = rent over the same years, with yearly increases. A planning comparison, not financial advice.</p>' +
        "</section>";
      }
function takeHomeHtml() {
        if (!inToolPage && activeFilter !== "All" && activeFilter !== "Business") return "";
        var stOpts = Object.keys(STATE_TAX).sort().map(function (s) { return '<option value="' + s + '"' + (s === "New York" ? " selected" : "") + ">" + s + "</option>"; }).join("");
        return '<section class="tool" aria-label="US take-home pay calculator">' +
          '<p class="t-sub" style="margin-top:0;">Tax year 2025 IRS brackets, calculated properly — each rate applies only to the slice of income inside its bracket.</p>' +
          '<div class="tool-grid c2" style="margin-top:0;">' +
            '<div><label class="t-label" for="thSalary">Yearly salary (USD)</label><input class="t-input" id="thSalary" type="number" inputmode="decimal" min="0" value="70000" /></div>' +
            '<div><label class="t-label" for="thStatus">Filing status</label><select class="t-select" id="thStatus"><option value="single">Single</option><option value="married">Married filing jointly</option><option value="hoh">Head of household</option></select></div>' +
            '<div><label class="t-label" for="thState">State you work in</label><select class="t-select" id="thState">' + stOpts + '</select></div>' +
            '<div><label class="t-label" for="thDeduct">Pre-tax deductions / year (401k, health)</label><input class="t-input" id="thDeduct" type="number" inputmode="decimal" min="0" value="0" /></div>' +
          '</div>' +
          '<div class="t-result" id="thOut"></div>' +
          '<p class="t-note">Federal: 2025 brackets + standard deduction. FICA: Social Security 6.2% up to $176,100, Medicare 1.45% (+0.9% above $200k single / $250k joint). State: main marginal rate above a $10,000 allowance — a close estimate; local taxes and credits are not included.</p>' +
        "</section>";
      }
function gradesHtml() {
        if (!inToolPage && activeFilter !== "All") return "";
        var bandOpts = function (sel) { var o = ""; for (var v = 0; v <= 9; v += 0.5) { o += '<option value="' + v + '"' + (v === sel ? " selected" : "") + ">" + v.toFixed(1) + "</option>"; } return o; };
        var bandFld = function (id, lbl, sel) { return '<div><label class="t-label" for="' + id + '">' + lbl + '</label><select class="t-select" id="' + id + '">' + bandOpts(sel) + "</select></div>"; };
        return '<section class="tool" aria-label="IELTS band calculator">' +
          '<span class="cat">IELTS — Overall Band</span><h3 style="margin-top:6px;">Your overall band, the official way</h3>' +
          '<div class="tool-grid c2" style="margin-top:12px;">' + bandFld("ielL", "Listening", 6.5) + bandFld("ielR", "Reading", 6) + bandFld("ielW", "Writing", 6) + bandFld("ielS", "Speaking", 6.5) + '</div>' +
          '<div class="t-result" id="ielOut"></div>' +
          '<p class="t-note">Rule: average of the four, rounded to the nearest half band — .25 rounds up to the next half, .75 up to the next whole band (IELTS official).</p>' +
        '</section>' +
        '<section class="tool" aria-label="CGPA converter" style="margin-top:16px;">' +
          '<span class="cat">CGPA Converter</span><h3 style="margin-top:6px;">Percentage, US GPA, UK class & German grade</h3>' +
          '<div class="tool-grid c2" style="margin-top:12px;">' +
            '<div><label class="t-label" for="cgVal">Your CGPA</label><input class="t-input" id="cgVal" type="number" inputmode="decimal" min="0" step="0.01" value="3.50" /></div>' +
            '<div><label class="t-label" for="cgScale">Scale</label><select class="t-select" id="cgScale"><option value="4">4.00 scale</option><option value="5">5.00 scale (SSC / HSC)</option></select></div>' +
          '</div>' +
          '<div class="t-result" id="cgOut"></div>' +
          '<p class="t-note">Percentage uses the linear scale conversion; the German grade uses the Modified Bavarian formula (pass mark 50%). Your institution\u2019s own conversion table always takes priority.</p>' +
        "</section>";
      }
function abroadHtml() {
        if (!inToolPage && activeFilter !== "All") return "";
        var opts = Object.keys(ABROAD).map(function (c) { return '<option value="' + c + '">' + c + "</option>"; }).join("");
        return '<section class="tool" aria-label="Study abroad budget calculator">' +
          '<p class="t-sub" id="studyNote" style="margin-top:0;">All amounts in USD per year — edit any figure to match your real offer letter. The BDT total uses this site\u2019s dated rate (1 USD = ' + fmtNum(FX_RATES.BDT, 2) + ' BDT, 8 Dec 2026).</p>' +
          '<label class="t-label" for="abCountry">Destination country</label><select class="t-select" id="abCountry">' + opts + "</select>" +
          '<div class="tool-grid c3">' +
            '<div><label class="t-label" for="abTuition">Tuition / year (USD)</label><input class="t-input" id="abTuition" type="number" inputmode="decimal" min="0" /></div>' +
            '<div><label class="t-label" for="abLiving">Living cost / year (USD)</label><input class="t-input" id="abLiving" type="number" inputmode="decimal" min="0" /></div>' +
            '<div><label class="t-label" for="abYears">Degree length (years)</label><input class="t-input" id="abYears" type="number" inputmode="decimal" min="1" max="6" /></div>' +
          '</div>' +
          '<div class="t-result" id="abOut"></div>' +
          '<p class="t-note" id="abNote"></p>' +
        "</section>";
      }
function calorieHtml() {
        if (!inToolPage && activeFilter !== "All") return "";
        var opts = FOODS.map(function (f, i) { return '<option value="' + i + '">' + f[0] + " — " + f[1] + " kcal/100g (typical: " + f[3] + ", " + f[2] + "g)</option>"; }).join("");
        return '<section class="tool" aria-label="Calorie calculator">' +
          '<p class="t-sub" style="margin-top:0;">Build your meal: pick a food, set the grams, add it. Values are standard reference figures per 100 g.</p>' +
          '<label class="t-label" for="calFood">Food</label><select class="t-select" id="calFood">' + opts + "</select>" +
          '<div style="margin-top:10px;"><label class="t-label" for="calGrams">Amount (grams)</label><input class="t-input" id="calGrams" type="number" inputmode="decimal" min="0" value="150" /></div>' +
          '<p style="margin:12px 0 0;"><button type="button" class="t-btn red" id="calAdd">Add to plate</button></p>' +
          '<ul class="food-list" id="calList"></ul>' +
          '<div class="t-result" id="calOut"></div>' +
        "</section>";
      }
function dueDateHtml() {
        if (!inToolPage && activeFilter !== "All") return "";
        var today = new Date(); var iso = today.getFullYear() + "-" + ("0" + (today.getMonth() + 1)).slice(-2) + "-" + ("0" + today.getDate()).slice(-2);
        return '<section class="tool" aria-label="Pregnancy due date calculator">' +
          '<p class="t-sub" style="margin-top:0;">Based on Naegele\u2019s rule — the standard first estimate used by doctors and midwives worldwide.</p>' +
          '<div class="tool-grid c2" style="margin-top:0;">' +
            '<div><label class="t-label" for="ddLmp">First day of last period (LMP)</label><input class="t-input" id="ddLmp" type="date" value="' + iso + '" /></div>' +
            '<div><label class="t-label" for="ddCycle">Usual cycle length (days)</label><input class="t-input" id="ddCycle" type="number" inputmode="numeric" min="20" max="45" value="28" /></div>' +
          '</div>' +
          '<div class="due-bar" aria-hidden="true"><i id="ddBar"></i></div>' +
          '<div class="t-result" id="ddOut"></div>' +
          '<p class="t-note">Only about 1 in 20 babies arrive on the exact due date — most come within two weeks either side. Confirm your dates with your doctor or midwife.</p>' +
        "</section>";
      }
function factCheckHtml() {
        if (!inToolPage && activeFilter !== "All") return "";
        var sites = [
          ["Google Fact Check Explorer", "Searches fact-checks published worldwide for the exact claim you type.", "https://toolbox.google.com/factcheck/explorer"],
          ["Snopes", "The oldest fact-checking site — viral rumours, photos and forwarded messages.", "https://www.snopes.com/"],
          ["FactCheck.org", "US politics and viral claims, checked by the Annenberg Public Policy Center.", "https://www.factcheck.org/"],
          ["AFP Fact Check", "Agence France-Presse\u2019s global team — strong on viral photos and videos, including South Asia.", "https://factcheck.afp.com/"],
          ["BOOM Fact Check", "India-based fact-checker covering viral claims across South Asia.", "https://www.boomlive.in/fact-check"]
        ];
        var cards = sites.map(function (s) { return '<a class="job-card" href="' + s[2] + '" target="_blank" rel="noopener"><h3>' + esc(s[0]) + "</h3><p>" + esc(s[1]) + '</p><span class="j-go">Open \u2192</span></a>'; }).join("");
        return '<section class="tool" aria-label="Fact check a viral claim">' +
          '<p class="t-sub" style="margin-top:0;">We will not print a fake "true/false" stamp — real verification takes evidence. Type the claim exactly as you received it, then check it against the professional fact-checkers below.</p>' +
          '<label class="t-label" for="fcClaim">The claim you received</label><input class="t-input" id="fcClaim" type="text" placeholder="Paste the viral message or headline here" />' +
          '<p style="margin:12px 0 0; display:flex; gap:10px; flex-wrap:wrap;"><button type="button" class="t-btn red" id="fcSearch">Search this claim</button></p>' +
          '<p class="t-note" id="fcMsg">Your search opens on Google Fact Check Explorer in a new tab.</p>' +
          '<h3 style="margin-top:18px;">The 60-second self-check</h3>' +
          '<ul class="line-list">' +
            '<li><span>Who published it first — a known outlet, or an unknown page?</span></li>' +
            '<li><span>Does any second, independent source report the same thing?</span></li>' +
            '<li><span>Is the photo old? Reverse-search it — viral posts reuse old images.</span></li>' +
            '<li><span>Does the headline make you angry or scared? That is a design trick.</span></li>' +
            '<li><span>No date, no author, no source link = do not forward it.</span></li>' +
          '</ul>' +
        '</section>' +
        '<section class="job-grid" aria-label="Professional fact checkers" style="margin-top:16px;">' + cards + "</section>";
      }
function tzHtml() {
        if (!inToolPage && activeFilter !== "All") return "";
        var zones = [["Asia/Dhaka", "Dhaka"], ["America/New_York", "New York"], ["America/Los_Angeles", "Los Angeles"], ["Europe/London", "London"], ["Europe/Berlin", "Berlin / Paris"], ["Asia/Dubai", "Dubai"], ["Asia/Riyadh", "Riyadh"], ["Asia/Karachi", "Karachi"], ["Asia/Kolkata", "Kolkata / Delhi"], ["Asia/Kuala_Lumpur", "Kuala Lumpur"], ["Asia/Singapore", "Singapore"], ["Asia/Tokyo", "Tokyo"], ["Australia/Sydney", "Sydney"]];
        var opts = zones.map(function (z) { return '<option value="' + z[0] + '">' + z[1] + "</option>"; }).join("");
        var now = new Date(); var iso = now.getFullYear() + "-" + ("0" + (now.getMonth() + 1)).slice(-2) + "-" + ("0" + now.getDate()).slice(-2) + "T" + ("0" + now.getHours()).slice(-2) + ":" + ("0" + now.getMinutes()).slice(-2);
        return '<section class="tool" aria-label="Time zone converter">' +
          '<p class="t-sub" style="margin-top:0;">Pick a time in one city — see it instantly in 13 cities, using your browser\u2019s official timezone database (daylight saving handled automatically).</p>' +
          '<div class="tool-grid c2" style="margin-top:0;">' +
            '<div><label class="t-label" for="tzFrom">From city</label><select class="t-select" id="tzFrom">' + opts + '</select></div>' +
            '<div><label class="t-label" for="tzWhen">Date & time there</label><input class="t-input" id="tzWhen" type="datetime-local" value="' + iso + '" /></div>' +
          '</div>' +
          '<ul class="line-list" id="tzOut"></ul>' +
        "</section>";
      }
function remitHtml() {
        if (!inToolPage && activeFilter !== "All" && activeFilter !== "Business") return "";
        return '<section class="tool" aria-label="Remittance calculator">' +
          '<p class="t-sub" style="margin-top:0;">Sending money home? See exactly how much arrives in Taka — after the fee and the rate margin, and with the government\u2019s 2.5% cash incentive for banking-channel remittance to Bangladesh.</p>' +
          '<div class="tool-grid c2" style="margin-top:0;">' +
            '<div><label class="t-label" for="rmAmt">Amount you send</label><input class="t-input" id="rmAmt" type="number" inputmode="decimal" min="0" value="500" /></div>' +
            '<div><label class="t-label" for="rmCur">You send in</label><select class="t-select" id="rmCur">' + fxOptions("USD") + '</select></div>' +
            '<div><label class="t-label" for="rmFee">Sending fee (flat, same currency)</label><input class="t-input" id="rmFee" type="number" inputmode="decimal" min="0" value="5" /></div>' +
            '<div><label class="t-label" for="rmMargin">Rate margin kept by provider %</label><input class="t-input" id="rmMargin" type="number" inputmode="decimal" min="0" max="10" step="0.1" value="1" /></div>' +
          '</div>' +
          '<p style="margin:12px 0 0;"><label style="font-size:14.5px; font-weight:600;"><input type="checkbox" id="rmBonus" checked style="accent-color:var(--accent); width:18px; height:18px; vertical-align:-3px;" /> Add the 2.5% Bangladesh government incentive</label></p>' +
          '<div class="t-result" id="rmOut"></div>' +
          '<p class="t-note" id="remitNote">Mid-market snapshot rate (8 Dec 2026): 1 USD = ' + fmtNum(FX_RATES.BDT, 2) + ' BDT. Providers set their own rate and fee — compare the final Taka figure, not the advertised rate. The 2.5% incentive applies to remittance sent through official banking/mobile-banking channels.</p>' +
        "</section>";
      }
function emiHtml() {
        if (!inToolPage && activeFilter !== "All" && activeFilter !== "Business") return "";
        var num = function (id, lbl, val) { return '<div style="margin-top:10px;"><label class="t-label" for="' + id + '">' + lbl + '</label><input class="t-input" id="' + id + '" type="number" inputmode="decimal" min="0" value="' + val + '" /></div>'; };
        return '<section class="tool" aria-label="Loan EMI calculator">' +
          '<p class="t-sub" style="margin-top:0;">Bank loan, bike loan, personal loan — the same EMI formula every bank uses, worked out live.</p>' +
          '<div class="tool-grid c3">' + num("emAmt", "Loan amount", 500000) + num("emRate", "Interest rate % / year", 9) + num("emYears", "Term (years)", 5) + '</div>' +
          '<div class="t-result" id="emOut"></div>' +
          '<div id="emTable"></div>' +
          '<p class="t-note">EMI = P \u00D7 r \u00D7 (1+r)^n \u00F7 ((1+r)^n \u2212 1), with r the monthly rate. Banks may add processing fees and insurance — ask for the total repayment figure in writing.</p>' +
        "</section>";
      }
function visaHtml() {
        if (!inToolPage && activeFilter !== "All") return "";
        var opts = Object.keys(VISA_DATA).map(function (p) { return '<option value="' + p + '">' + p + " passport</option>"; }).join("");
        return '<section class="tool" aria-label="Visa free travel checker">' +
          '<p class="t-sub" style="margin-top:0;">Pick your passport — see where you can travel without applying for a visa first. Rules change often: always confirm with the embassy or airline before booking.</p>' +
          '<label class="t-label" for="vsPass">Your passport</label><select class="t-select" id="vsPass">' + opts + "</select>" +
          '<div class="t-result" id="vsOut"></div>' +
          '<p class="t-note">Compiled from Henley Passport Index 2025 data and embassy guidance, checked Dec 2026. "Visa on arrival" still means forms, fees and queues at the airport; eVisa/eTA countries need an online approval before you fly.</p>' +
        "</section>";
      }
function ageHtml() {
        if (!inToolPage && activeFilter !== "All") return "";
        return '<section class="tool" aria-label="Age calculator">' +
          '<p class="t-sub" style="margin-top:0;">Your exact age — years, months and days — plus total days lived and the countdown to your next birthday.</p>' +
          '<label class="t-label" for="agDob">Date of birth</label><input class="t-input" id="agDob" type="date" />' +
          '<div class="t-result" id="agOut"></div>' +
        "</section>";
      }
function discountHtml() {
        if (!inToolPage && activeFilter !== "All" && activeFilter !== "Shopping") return "";
        return '<section class="tool" aria-label="Discount calculator">' +
          '<span class="cat">Discount</span><h3 style="margin-top:6px;">What you actually pay</h3>' +
          '<div class="tool-grid c2" style="margin-top:12px;">' +
            '<div><label class="t-label" for="dcPrice">Original price</label><input class="t-input" id="dcPrice" type="number" inputmode="decimal" min="0" value="2000" /></div>' +
            '<div><label class="t-label" for="dcOff">Discount %</label><input class="t-input" id="dcOff" type="number" inputmode="decimal" min="0" max="100" value="30" /></div>' +
          '</div>' +
          '<div class="t-result" id="dcOut"></div>' +
          '<h3 style="margin-top:18px;">Reverse: find the discount %</h3>' +
          '<div class="tool-grid c2" style="margin-top:2px;">' +
            '<div><label class="t-label" for="dcOrig">Was</label><input class="t-input" id="dcOrig" type="number" inputmode="decimal" min="0" placeholder="Original price" /></div>' +
            '<div><label class="t-label" for="dcSale">Now</label><input class="t-input" id="dcSale" type="number" inputmode="decimal" min="0" placeholder="Sale price" /></div>' +
          '</div>' +
          '<div class="t-result" id="dcOut2"></div>' +
        "</section>";
      }
function bmiHtml() {
        if (!inToolPage && activeFilter !== "All") return "";
        return '<section class="tool" aria-label="BMI calculator">' +
          '<p class="t-sub" style="margin-top:0;">Body Mass Index by the World Health Organization formula — weight \u00F7 height\u00B2 — with the standard WHO categories.</p>' +
          '<div class="tool-grid c2" style="margin-top:0;">' +
            '<div><label class="t-label" for="bmW">Weight (kg)</label><input class="t-input" id="bmW" type="number" inputmode="decimal" min="0" value="70" /></div>' +
            '<div><label class="t-label" for="bmH">Height (cm)</label><input class="t-input" id="bmH" type="number" inputmode="decimal" min="0" value="170" /></div>' +
          '</div>' +
          '<div class="t-result" id="bmOut"></div>' +
          '<p class="t-note">BMI is a screening guide, not a diagnosis — it does not measure body fat directly, and athletes often score "overweight" on muscle alone. For a personal assessment, see a doctor.</p>' +
        "</section>";
      }
function unitHtml() {
        if (!inToolPage && activeFilter !== "All") return "";
        var cats = Object.keys(UNITS).map(function (c) { return '<option value="' + c + '">' + c + "</option>"; }).join("");
        return '<section class="tool" aria-label="Unit converter">' +
          '<p class="t-sub" style="margin-top:0;">Length, weight, temperature, area and speed — converted with the exact international factors.</p>' +
          '<label class="t-label" for="unCat">Category</label><select class="t-select" id="unCat">' + cats + "</select>" +
          '<div style="margin-top:10px;"><label class="t-label" for="unAmt">Amount</label><input class="t-input" id="unAmt" type="number" inputmode="decimal" value="1" /></div>' +
          '<div class="t-row" style="margin-top:10px;">' +
            '<div><label class="t-label" for="unFrom">From</label><select class="t-select" id="unFrom"></select></div>' +
            '<button type="button" class="swap" id="unSwap" aria-label="Swap units">\u21C4</button>' +
            '<div><label class="t-label" for="unTo">To</label><select class="t-select" id="unTo"></select></div>' +
          '</div>' +
          '<div class="t-result" id="unOut"></div>' +
        "</section>";
      }
function passwordHtml() {
        if (!inToolPage && activeFilter !== "All") return "";
        var chk = function (id, lbl, on) { return '<label style="font-size:14.5px; font-weight:600; display:block; margin-top:8px;"><input type="checkbox" id="' + id + '"' + (on ? " checked" : "") + ' style="accent-color:var(--accent); width:18px; height:18px; vertical-align:-3px;" /> ' + lbl + "</label>"; };
        return '<section class="tool" aria-label="Strong password generator">' +
          '<p class="t-sub" style="margin-top:0;">Generated on your device with the browser\u2019s cryptographic random generator — never sent anywhere, never stored. Use a different password for every account.</p>' +
          '<label class="t-label" for="pwLen">Length: <span id="pwLenVal">16</span> characters</label><input class="t-range" type="range" id="pwLen" min="8" max="40" value="16" />' +
          chk("pwUpper", "Uppercase letters (A-Z)", true) + chk("pwLower", "Lowercase letters (a-z)", true) + chk("pwDigits", "Numbers (0-9)", true) + chk("pwSym", "Symbols (!@#$%)", true) +
          '<p style="margin:14px 0 0; display:flex; gap:10px; flex-wrap:wrap;"><button type="button" class="t-btn red" id="pwMake">Generate password</button><button type="button" class="t-btn" id="pwCopy" hidden>Copy password</button></p>' +
          '<div class="t-result" id="pwOut"></div>' +
          '<p class="t-note" id="pwMsg"></p>' +
        "</section>";
      }
function myCountdownHtml() {
        if (!inToolPage && activeFilter !== "All") return "";
        return '<section class="tool" aria-label="Your own countdown">' +
          '<p class="t-sub" style="margin-top:0;">Exam, wedding, flight, birthday — name your day and watch the countdown tick live. It runs while this page is open; nothing is saved or sent anywhere.</p>' +
          '<div class="tool-grid c2" style="margin-top:0;">' +
            '<div><label class="t-label" for="mcName">Event name</label><input class="t-input" id="mcName" type="text" placeholder="e.g. HSC Exam, My Wedding, Dubai Flight" /></div>' +
            '<div><label class="t-label" for="mcWhen">Date & time</label><input class="t-input" id="mcWhen" type="datetime-local" /></div>' +
          '</div>' +
          '<div class="cd-hero" style="margin-top:14px;"><div class="cd-name" id="mcTitle">Your countdown</div><div class="cd-when" id="mcSub"></div>' +
          '<div class="cd-cells"><div class="cd-cell"><b id="mcD">\u2013</b><span>Days</span></div><div class="cd-cell"><b id="mcH">\u2013</b><span>Hours</span></div><div class="cd-cell"><b id="mcM">\u2013</b><span>Minutes</span></div><div class="cd-cell"><b id="mcS">\u2013</b><span>Seconds</span></div></div></div>' +
        "</section>";
      }
function wordHtml() {
        if (!inToolPage && activeFilter !== "All") return "";
        return '<section class="tool" aria-label="Word of the day with Bangla meaning">' +
          '<div class="cd-hero"><div class="cd-name" id="wdWord">Word</div><div class="cd-when" id="wdPron"></div></div>' +
          '<div class="t-result" id="wdOut"></div>' +
          '<p class="t-note">A new word every day — the same word for everyone on the same date, picked from a 31-word learning set. Come back tomorrow for the next one.</p>' +
        "</section>";
      }
function initToday() {
        var dEl = document.getElementById("tdDate");
        if (!dEl) return;
        var now = new Date();
        dEl.textContent = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now);
        var hj = document.getElementById("tdHijri");
        if (hj) { try { hj.textContent = new Intl.DateTimeFormat("en-u-ca-islamic", { day: "numeric", month: "long", year: "numeric" }).format(now); } catch (e) { hj.textContent = "\u2014"; } }
        var y = now.getFullYear();
        var leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
        var diy = leap ? 366 : 365;
        var doy = Math.round((Date.UTC(y, now.getMonth(), now.getDate()) - Date.UTC(y, 0, 0)) / 86400000);
        var dyEl = document.getElementById("tdDoy");
        if (dyEl) dyEl.textContent = "Day " + doy + " of " + diy + " \u00B7 " + (diy - doy) + " to go";
        var synodic = 29.530588853;
        var age = (((now.getTime() - Date.UTC(2000, 0, 6, 18, 14)) / 86400000) % synodic + synodic) % synodic;
        var illum = Math.round((1 - Math.cos(2 * Math.PI * age / synodic)) / 2 * 100);
        var mnames = ["New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous", "Full Moon", "Waning Gibbous", "Last Quarter", "Waning Crescent"];
        var mEl = document.getElementById("tdMoon");
        if (mEl) mEl.textContent = mnames[Math.floor((age / synodic) * 8 + 0.5) % 8] + " \u00B7 " + illum + "% lit";
        var sEl = document.getElementById("tdSeason");
        if (sEl) { var mo = now.getMonth(); sEl.textContent = (mo === 11 || mo <= 1) ? "Winter (N. Hemisphere)" : mo <= 4 ? "Spring (N. Hemisphere)" : mo <= 7 ? "Summer (N. Hemisphere)" : "Autumn (N. Hemisphere)"; }
      }
function paintEmg(code) {
        var d = EMG[code]; if (!d) return;
        var set = function (id, linkId, num) {
          var el = document.getElementById(id); if (el) el.textContent = num;
          var a = document.getElementById(linkId); if (a) a.setAttribute("href", "tel:" + num);
        };
        set("emgPolice", "emgPoliceLink", d.police);
        set("emgAmb", "emgAmbLink", d.amb);
        set("emgFire", "emgFireLink", d.fire);
        var ex = document.getElementById("emgExtra");
        if (ex) ex.textContent = d.note;
      }
function initEmergency() {
        var sel = document.getElementById("emgCountry");
        if (!sel) return;
        var code = TZ_TO_EMG[visitorTz] || "US";
        if (!EMG[code]) code = "US";
        sel.value = code;
        paintEmg(code);
        sel.addEventListener("change", function () { paintEmg(this.value); });
      }
function initQuiz() {
        var opts = document.querySelectorAll(".quiz-opt");
        if (!opts.length) return;
        var answered = {}, score = 0, done = 0;
        var scoreEl = document.getElementById("quizScore"), msgEl = document.getElementById("quizMsg"), resetBtn = document.getElementById("quizReset");
        function update() {
          if (scoreEl) scoreEl.textContent = "Score: " + score + " / " + QUIZ.length;
          if (done === QUIZ.length && msgEl) {
            msgEl.textContent = score === QUIZ.length ? "Perfect score \u2014 today\u2019s quiz champion!" : score >= 3 ? "Well played \u2014 " + score + " of " + QUIZ.length + " correct." : "Good try \u2014 " + score + " of " + QUIZ.length + ". The right answers are the green ones; they\u2019re worth remembering.";
            if (resetBtn) resetBtn.hidden = false;
          }
        }
        for (var i = 0; i < opts.length; i++) {
          opts[i].addEventListener("click", function () {
            var q = +this.getAttribute("data-q"), o = +this.getAttribute("data-o");
            if (answered[q]) return;
            answered[q] = true; done++;
            var correct = QUIZ[q].a;
            var sibs = document.querySelectorAll('.quiz-opt[data-q="' + q + '"]');
            for (var j = 0; j < sibs.length; j++) {
              sibs[j].disabled = true;
              if (+sibs[j].getAttribute("data-o") === correct) sibs[j].classList.add("correct");
            }
            if (o === correct) { score++; } else { this.classList.add("wrong"); }
            update();
          });
        }
        if (resetBtn) resetBtn.addEventListener("click", function () { location.reload(); });
      }
function initSleep() {
        var mode = document.getElementById("sleepMode"), time = document.getElementById("sleepTime"), out = document.getElementById("sleepOut");
        if (!mode || !time || !out) return;
        function row(t, c) {
          return '<div class="sleep-opt' + (c >= 5 ? " best" : "") + '"><span class="s-time">' + fmtClock(t) + '</span><span class="s-meta">' + (c >= 5 ? '<span class="s-best">Recommended</span><br/>' : "") + c + " cycles \u00B7 " + (c * 1.5) + " hrs of sleep</span></div>";
        }
        function calc() {
          var p = (time.value || "07:00").split(":");
          var base = (+p[0]) * 60 + (+p[1]);
          var rows = "";
          if (mode.value === "wake") {
            rows = [6, 5, 4, 3].map(function (c) { return row(base - c * 90 - 14, c); }).join("");
            out.innerHTML = '<p class="t-sub" style="margin:0;">To wake up fresh at <b>' + fmtClock(base) + "</b>, be asleep by one of these times:</p>" + rows;
          } else {
            rows = [3, 4, 5, 6].map(function (c) { return row(base + 14 + c * 90, c); }).join("");
            out.innerHTML = '<p class="t-sub" style="margin:0;">Going to bed at <b>' + fmtClock(base) + "</b>? Set the alarm for one of these:</p>" + rows;
          }
        }
        mode.addEventListener("change", calc);
        time.addEventListener("input", calc);
        time.addEventListener("change", calc);
        calc();
      }
function initFx() {
        var amt = document.getElementById("fxAmt"), from = document.getElementById("fxFrom"), to = document.getElementById("fxTo"), out = document.getElementById("fxOut");
        if (!amt || !from || !to || !out) return;
        function rateFmt(r) { return fmtNum(r, r < 0.01 ? 6 : r < 1 ? 4 : 2); }
        function calc() {
          var a = parseFloat(amt.value) || 0;
          var res = a / FX_RATES[from.value] * FX_RATES[to.value];
          var rate = FX_RATES[to.value] / FX_RATES[from.value];
          out.innerHTML = '<span class="big">' + fmtMoney(res, to.value) + "</span>" +
            '<span class="rowline"><span>Rate</span><b>1 ' + from.value + " = " + rateFmt(rate) + " " + to.value + "</b></span>" +
            '<span class="rowline"><span>Reverse</span><b>1 ' + to.value + " = " + rateFmt(1 / rate) + " " + from.value + "</b></span>";
        }
        [amt, from, to].forEach(function (el) { el.addEventListener("input", calc); el.addEventListener("change", calc); });
        var swap = document.getElementById("fxSwap");
        if (swap) swap.addEventListener("click", function () { var v = from.value; from.value = to.value; to.value = v; calc(); });
        calc();
      }
function initGold() {
        var w = document.getElementById("goldW"), unit = document.getElementById("goldUnit"), k = document.getElementById("goldK"), cur = document.getElementById("goldCur"), out = document.getElementById("goldOut");
        if (!w || !unit || !k || !cur || !out) return;
        var perGramUSD = GOLD_USD_OZ / 31.1034768;
        function calc() {
          var grams = (parseFloat(w.value) || 0) * parseFloat(unit.value);
          var purity = parseFloat(k.value);
          var usd = grams * perGramUSD * purity;
          var val = usd * FX_RATES[cur.value];
          var perGram = perGramUSD * purity * FX_RATES[cur.value];
          out.innerHTML = '<span class="big">' + fmtMoney(val, cur.value) + "</span>" +
            '<span class="rowline"><span>Per gram at this purity</span><b>' + fmtMoney(perGram, cur.value) + "</b></span>" +
            '<span class="rowline"><span>Per bhori at this purity</span><b>' + fmtMoney(perGram * 11.664, cur.value) + "</b></span>" +
            '<span class="rowline"><span>Spot price used</span><b>$3,781 / troy oz</b></span>';
        }
        [w, unit, k, cur].forEach(function (el) { el.addEventListener("input", calc); el.addEventListener("change", calc); });
        calc();
      }
function initSubs() {
        var list = document.getElementById("subList"), out = document.getElementById("subOut"), add = document.getElementById("subAdd");
        if (!list || !out || !add) return;
        var subs = [];
        function paint() {
          var curEl = document.getElementById("subCur");
          var cur = curEl ? curEl.value : "USD";
          var total = subs.reduce(function (s, x) { return s + x.cost; }, 0);
          list.innerHTML = subs.map(function (x, i) {
            return '<li><span class="sub-name">' + esc(x.name) + '</span><span class="sub-save">cancel saves ' + fmtMoney(x.cost * 12, cur) + '/yr</span><span class="sub-cost">' + fmtMoney(x.cost, cur) + '/mo</span><button type="button" class="sub-del" data-sub-del="' + i + '" aria-label="Remove ' + esc(x.name) + '">\u00D7</button></li>';
          }).join("");
          out.innerHTML = subs.length
            ? '<span class="rowline"><span>Total per month</span><b>' + fmtMoney(total, cur) + '</b></span><span class="rowline"><span>Total per year</span><b>' + fmtMoney(total * 12, cur) + '</b></span><span class="rowline"><span>That is per day</span><b>' + fmtMoney(total * 12 / 365, cur) + "</b></span>"
            : '<span class="meta">Nothing added yet \u2014 add your first subscription above and watch the yearly total.</span>';
          var dels = list.querySelectorAll("[data-sub-del]");
          for (var i = 0; i < dels.length; i++) {
            dels[i].addEventListener("click", function () { subs.splice(+this.getAttribute("data-sub-del"), 1); paint(); });
          }
        }
        add.addEventListener("click", function () {
          var name = document.getElementById("subName"), cost = document.getElementById("subCost");
          var c = parseFloat(cost.value);
          if (!name.value.trim()) { name.focus(); return; }
          if (!(c > 0)) { cost.focus(); return; }
          subs.push({ name: name.value.trim(), cost: c });
          name.value = ""; cost.value = "";
          paint();
        });
        var curSel = document.getElementById("subCur");
        if (curSel) curSel.addEventListener("change", paint);
        paint();
      }
function initFreelance() {
        var rate = document.getElementById("flRate"), hours = document.getElementById("flHours"), hv = document.getElementById("flHoursVal"), days = document.getElementById("flDays"), fee = document.getElementById("flFee"), cur = document.getElementById("flCur"), out = document.getElementById("flOut");
        if (!rate || !hours || !days || !fee || !cur || !out) return;
        function calc() {
          var r = parseFloat(rate.value) || 0, h = +hours.value, d = +days.value, f = +fee.value, c = cur.value;
          if (hv) hv.textContent = h;
          var weekly = r * h * d, monthly = weekly * 52 / 12, yearly = weekly * 52;
          var netM = monthly * (1 - f / 100), netY = yearly * (1 - f / 100);
          var html = '<span class="rowline"><span>Per week (gross)</span><b>' + fmtMoney(weekly, c) + "</b></span>" +
            '<span class="rowline"><span>Per month (gross)</span><b>' + fmtMoney(monthly, c) + "</b></span>" +
            '<span class="rowline"><span>Per year (gross)</span><b>' + fmtMoney(yearly, c) + "</b></span>" +
            '<span class="rowline"><span>After ' + f + '% fee \u2014 monthly</span><b>' + fmtMoney(netM, c) + "</b></span>" +
            '<span class="rowline"><span>After fee \u2014 yearly</span><b>' + fmtMoney(netY, c) + "</b></span>";
          if (c !== "BDT") html += '<span class="rowline"><span>Monthly take-home \u2248 in BDT</span><b>' + fmtMoney(netM / FX_RATES[c] * FX_RATES.BDT, "BDT") + "</b></span>";
          out.innerHTML = html;
        }
        [rate, days, fee, cur].forEach(function (el) { el.addEventListener("input", calc); el.addEventListener("change", calc); });
        hours.addEventListener("input", calc);
        calc();
      }
function initSavings() {
        var goal = document.getElementById("svGoal"), have = document.getElementById("svHave"), mon = document.getElementById("svMonthly"), cur = document.getElementById("svCur"), out = document.getElementById("svOut"), bar = document.getElementById("svBar");
        if (!goal || !have || !mon || !cur || !out) return;
        function calc() {
          var g = parseFloat(goal.value) || 0, h = parseFloat(have.value) || 0, m = parseFloat(mon.value) || 0, c = cur.value;
          var pct = g > 0 ? Math.min(100, h / g * 100) : 0;
          if (bar) bar.style.width = pct + "%";
          if (g <= 0) { out.innerHTML = '<span class="meta">Set a goal amount to see your plan.</span>'; return; }
          if (h >= g) { out.innerHTML = '<span class="big">Goal reached \u2014 well done!</span><span>You already hold ' + fmtMoney(h, c) + " against a " + fmtMoney(g, c) + " target.</span>"; return; }
          if (m <= 0) { out.innerHTML = '<span class="meta">Add a monthly saving amount to see how long the goal takes.</span>'; return; }
          var months = Math.ceil((g - h) / m);
          var when = new Date(); when.setMonth(when.getMonth() + months);
          var whenStr = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" }).format(when);
          out.innerHTML = '<span class="big">' + months + (months === 1 ? " month" : " months") + " to go</span>" +
            '<span class="rowline"><span>You reach ' + fmtMoney(g, c) + " in</span><b>" + whenStr + "</b></span>" +
            '<span class="rowline"><span>Still to save</span><b>' + fmtMoney(g - h, c) + "</b></span>" +
            '<span class="rowline"><span>That saving is per day</span><b>' + fmtMoney(m / 30.44, c) + "</b></span>" +
            '<span class="rowline"><span>Progress so far</span><b>' + pct.toFixed(1) + "%</b></span>";
        }
        [goal, have, mon, cur].forEach(function (el) { el.addEventListener("input", calc); el.addEventListener("change", calc); });
        calc();
      }
function initCompare() {
        var a = document.getElementById("cmpA"), b = document.getElementById("cmpB"), out = document.getElementById("cmpOut");
        if (!a || !b || !out) return;
        function money(s) { return parseFloat(String(s).replace(/[^0-9.]/g, "")) || 0; }
        function paint() {
          if (+a.value === +b.value) { out.innerHTML = '<p class="t-note">Pick two different products to compare them.</p>'; return; }
          var x = DEAL_ITEMS[+a.value], y = DEAL_ITEMS[+b.value];
          var px = money(x[6]), py = money(y[6]), wx = money(x[7]), wy = money(y[7]);
          var maxSpecs = Math.max(x[5].length, y[5].length);
          var rows = '<tr><th scope="row">Category</th><td>' + esc(x[3]) + "</td><td>" + esc(y[3]) + "</td></tr>";
          for (var i = 0; i < maxSpecs; i++) {
            rows += '<tr><th scope="row">Feature ' + (i + 1) + "</th><td>" + esc(x[5][i] || "\u2014") + "</td><td>" + esc(y[5][i] || "\u2014") + "</td></tr>";
          }
          rows += '<tr><th scope="row">Price now</th><td class="' + (px < py ? "win" : "") + '">' + x[6] + (px < py ? " \u2713 cheaper" : "") + '</td><td class="' + (py < px ? "win" : "") + '">' + y[6] + (py < px ? " \u2713 cheaper" : "") + "</td></tr>";
          rows += '<tr><th scope="row">Was</th><td><s>' + x[7] + "</s></td><td><s>" + y[7] + "</s></td></tr>";
          rows += '<tr><th scope="row">You save</th><td>$' + fmtNum(wx - px, 2) + " (" + x[2] + ')</td><td>$' + fmtNum(wy - py, 2) + " (" + y[2] + ")</td></tr>";
          var verdict = px === py ? "Same shelf price \u2014 choose on the features above." : "Lower price: <b>" + esc((px < py ? x : y)[4]) + "</b> \u00B7 Bigger saving: <b>" + esc(((wx - px) >= (wy - py) ? x : y)[4]) + "</b>.";
          out.innerHTML = '<table class="cmp-table"><thead><tr><th scope="col"></th><th scope="col">' + esc(x[4]) + '</th><th scope="col">' + esc(y[4]) + "</th></tr></thead><tbody>" + rows + '</tbody></table><p class="t-note">' + verdict + "</p>";
        }
        a.addEventListener("change", paint);
        b.addEventListener("change", paint);
        paint();
      }
function initFestival() {
        var nameEl = document.getElementById("cdName");
        if (!nameEl) return;
        if (toolsTimer) { clearInterval(toolsTimer); toolsTimer = null; }
        function tick() {
          var dEl = document.getElementById("cdD");
          if (!dEl) { if (toolsTimer) { clearInterval(toolsTimer); toolsTimer = null; } return; }
          var now = new Date(), next = null;
          for (var i = 0; i < FESTIVALS.length; i++) {
            var t = new Date(FESTIVALS[i].date);
            var li = document.querySelector('[data-fest="' + FESTIVALS[i].id + '"]');
            var leftEl = document.getElementById("cdLeft-" + FESTIVALS[i].id);
            if (t.getTime() <= now.getTime()) { if (li) li.style.display = "none"; continue; }
            if (!next) next = { f: FESTIVALS[i], t: t };
            if (leftEl) {
              var ms = t - now, dd = Math.floor(ms / 86400000), hh = Math.floor((ms % 86400000) / 3600000), mm = Math.floor((ms % 3600000) / 60000);
              leftEl.textContent = dd > 0 ? dd + "d " + hh + "h left" : hh + "h " + mm + "m left";
            }
          }
          if (!next) { nameEl.textContent = "More festival dates are on the way"; return; }
          var diff = next.t - now;
          nameEl.textContent = next.f.name;
          var wEl = document.getElementById("cdWhen");
          if (wEl) wEl.textContent = next.f.label + (next.f.note ? " \u00B7 " + next.f.note : "");
          dEl.textContent = Math.floor(diff / 86400000);
          document.getElementById("cdH").textContent = ("0" + Math.floor((diff % 86400000) / 3600000)).slice(-2);
          document.getElementById("cdM").textContent = ("0" + Math.floor((diff % 3600000) / 60000)).slice(-2);
          var sEl2 = document.getElementById("cdS");
          var newS = ("0" + Math.floor((diff % 60000) / 1000)).slice(-2);
          if (sEl2 && sEl2.textContent !== newS) {
            sEl2.textContent = newS;
            var cell = sEl2.closest ? sEl2.closest(".cd-cell") : null;
            if (cell) { cell.classList.remove("flip"); void cell.offsetWidth; cell.classList.add("flip"); }
          }
        }
        tick();
        toolsTimer = setInterval(tick, 1000);
      }
function loadQrLib(cb) {
        if (typeof window.qrcode === "function") { cb(true); return; }
        var urls = ["../qrcode.min.js", "https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js", "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"];
        var i = 0;
        (function next() {
          if (i >= urls.length) { cb(false); return; }
          var s = document.createElement("script");
          s.src = urls[i++];
          s.onload = function () { cb(typeof window.qrcode === "function"); };
          s.onerror = next;
          document.head.appendChild(s);
        })();
      }
function qrLuminance(hex) {
        var h = String(hex || "#000000").replace("#", "");
        if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
        var r = parseInt(h.substr(0, 2), 16) / 255, g = parseInt(h.substr(2, 2), 16) / 255, b = parseInt(h.substr(4, 2), 16) / 255;
        function f(c) { return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
        return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
      }
function initQr() {
        var btn = document.getElementById("qrMake"), input = document.getElementById("qrText");
        var canvas = document.getElementById("qrCanvas"), dl = document.getElementById("qrDl"), msg = document.getElementById("qrMsg");
        var fgEl = document.getElementById("qrFg"), bgEl = document.getElementById("qrBg");
        var styleEl = document.getElementById("qrStyle"), frameEl = document.getElementById("qrFrame");
        var logoEl = document.getElementById("qrLogo"), logoName = document.getElementById("qrLogoName"), logoRemove = document.getElementById("qrLogoRemove");
        var empty = document.getElementById("qrEmpty");
        if (!btn || !input || !canvas) return;
        var logoImg = null, generated = false;
        function draw() {
          var text = input.value.trim();
          if (!text) return;
          var fg = fgEl ? fgEl.value : "#191713", bg = bgEl ? bgEl.value : "#ffffff";
          var style = styleEl ? styleEl.value : "rounded", frame = frameEl ? frameEl.value : "clean";
          var ecc = logoImg ? "H" : "Q"; /* strongest correction when a logo covers the centre */
          var qr;
          try { qr = window.qrcode(0, ecc); qr.addData(text); qr.make(); }
          catch (e) { if (msg) msg.textContent = "That text is too long for one QR code — try shortening it."; return; }
          var n = qr.getModuleCount();
          var SIZE = 760, band = (frame === "dark" || frame === "red") ? 64 : 0;
          var pad = frame === "none" ? 0 : 34;
          var total = n + 8; /* 4-module quiet zone on every side — required for reliable scanning */
          var cell = Math.floor((SIZE - pad * 2) / total);
          var drawn = cell * total;
          var ox = Math.round((SIZE - drawn) / 2), oy = pad === 0 ? ox : pad + Math.round((SIZE - band - pad * 2 - drawn) / 2);
          canvas.width = SIZE; canvas.height = SIZE;
          var ctx = canvas.getContext("2d");
          ctx.fillStyle = bg; ctx.fillRect(0, 0, SIZE, SIZE);
          if (frame === "gold") {
            var gr = ctx.createLinearGradient(0, 0, SIZE, SIZE);
            gr.addColorStop(0, "#a97b12"); gr.addColorStop(0.5, "#e7c65a"); gr.addColorStop(1, "#a97b12");
            ctx.fillStyle = gr; ctx.fillRect(0, 0, SIZE, SIZE);
            ctx.fillStyle = bg; ctx.fillRect(10, 10, SIZE - 20, SIZE - 20 - band);
          } else if (frame === "dark" || frame === "red") {
            ctx.fillStyle = frame === "dark" ? "#191713" : "#9e1b1b";
            ctx.fillRect(0, 0, SIZE, SIZE);
            ctx.fillStyle = bg; ctx.fillRect(10, 10, SIZE - 20, SIZE - 20 - band);
            ctx.fillStyle = "#ffffff"; ctx.font = "800 30px sans-serif"; ctx.textAlign = "center";
            ctx.fillText("SCAN ME", SIZE / 2, SIZE - 22);
          } else if (frame === "clean") {
            ctx.strokeStyle = "rgba(127,127,127,.45)"; ctx.lineWidth = 3;
            ctx.strokeRect(6, 6, SIZE - 12, SIZE - 12);
          }
          /* modules */
          ctx.fillStyle = fg;
          for (var r = 0; r < n; r++) {
            for (var c = 0; c < n; c++) {
              if (!qr.isDark(r, c)) continue;
              var x = ox + (c + 4) * cell, y = oy + (r + 4) * cell;
              if (style === "dots") {
                ctx.beginPath(); ctx.arc(x + cell / 2, y + cell / 2, cell * 0.42, 0, Math.PI * 2); ctx.fill();
              } else if (style === "rounded" && ctx.roundRect) {
                ctx.beginPath(); ctx.roundRect(x + 0.5, y + 0.5, cell - 1, cell - 1, cell * 0.32); ctx.fill();
              } else {
                ctx.fillRect(x, y, cell, cell);
              }
            }
          }
          /* centre logo, kept small with a clean white plate so scanning stays reliable */
          if (logoImg) {
            var lw = Math.round(drawn * 0.21), lx = Math.round(SIZE / 2 - lw / 2), ly = Math.round(oy + drawn / 2 - lw / 2);
            ctx.fillStyle = bg;
            if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(lx - 8, ly - 8, lw + 16, lw + 16, 14); ctx.fill(); }
            else ctx.fillRect(lx - 8, ly - 8, lw + 16, lw + 16);
            var sc = Math.max(lw / logoImg.width, lw / logoImg.height);
            var sw = logoImg.width * sc, sh = logoImg.height * sc;
            ctx.save();
            if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(lx, ly, lw, lw, 10); ctx.clip(); }
            ctx.drawImage(logoImg, SIZE / 2 - sw / 2, oy + drawn / 2 - sh / 2, sw, sh);
            ctx.restore();
          }
          canvas.hidden = false;
          if (empty) empty.hidden = true;
          if (dl) dl.hidden = false;
          generated = true;
          var lf = qrLuminance(fg), lb = qrLuminance(bg);
          var ratio = (Math.max(lf, lb) + 0.05) / (Math.min(lf, lb) + 0.05);
          if (msg) msg.textContent = ratio < 3
            ? "Warning: these colours have low contrast (ratio " + ratio.toFixed(1) + ":1) and some phones may struggle to scan. A dark code on a light background works best."
            : "Done — scan it with any phone camera to test it. PNG download is full print quality (760 × 760).";
        }
        btn.addEventListener("click", function () {
          var text = input.value.trim();
          if (!text) { input.focus(); if (msg) msg.textContent = "Type a link or some text first."; return; }
          if (typeof window.qrcode === "function") { draw(); return; }
          if (msg) msg.textContent = "Loading the QR library…";
          loadQrLib(function (ok) {
            if (!ok) { if (msg) msg.textContent = "The QR library could not be loaded — check your connection and try again."; return; }
            draw();
          });
        });
        [fgEl, bgEl, styleEl, frameEl].forEach(function (el) {
          if (el) el.addEventListener("change", function () { if (generated) draw(); });
          if (el) el.addEventListener("input", function () { if (generated) draw(); });
        });
        var swatches = document.querySelectorAll("[data-qr-fg]");
        for (var i = 0; i < swatches.length; i++) {
          swatches[i].addEventListener("click", function () {
            if (fgEl) fgEl.value = this.getAttribute("data-qr-fg");
            if (generated) draw();
          });
        }
        if (logoEl) logoEl.addEventListener("change", function () {
          var f = logoEl.files && logoEl.files[0];
          if (!f) return;
          var rd = new FileReader();
          rd.onload = function () {
            var img = new Image();
            img.onload = function () {
              logoImg = img;
              if (logoName) logoName.textContent = f.name;
              if (logoRemove) logoRemove.hidden = false;
              if (generated) draw();
            };
            img.src = rd.result;
          };
          rd.readAsDataURL(f);
        });
        if (logoRemove) logoRemove.addEventListener("click", function () {
          logoImg = null;
          if (logoEl) logoEl.value = "";
          if (logoName) logoName.textContent = "Logo removed.";
          logoRemove.hidden = true;
          if (generated) draw();
        });
        if (dl) dl.addEventListener("click", function () {
          var a = document.createElement("a");
          a.href = canvas.toDataURL("image/png");
          a.download = "findsmart-qr.png";
          document.body.appendChild(a); a.click(); document.body.removeChild(a);
        });
      }
function qiblaBearing(lat, lng) {
        var kLat = 21.4225, kLng = 39.8262; /* the Kaaba, Makkah */
        var dLng = dtr(kLng - lng);
        var yy = Math.sin(dLng);
        var xx = Math.cos(dtr(lat)) * Math.tan(dtr(kLat)) - Math.sin(dtr(lat)) * Math.cos(dLng);
        return fixAngle(rtd(Math.atan2(yy, xx)));
      }
function paintQibla(lat, lng, label) {
        if (!document.getElementById("qiblaArrow")) return;
        qiblaState.bearing = qiblaBearing(lat, lng);
        qiblaDbg.loc = label + " (" + lat.toFixed(2) + ", " + lng.toFixed(2) + ")";
        var deg = document.getElementById("qiblaDeg");
        if (deg) deg.textContent = qiblaState.bearing.toFixed(1) + "\u00B0";
        var txt = document.getElementById("qiblaText");
        if (txt) txt.textContent = "From " + label + ", the Kaaba in Makkah lies at " + qiblaState.bearing.toFixed(0) + "\u00B0 on the compass. Tap \u201CEnable live compass\u201D and turn your phone \u2014 or drag the dial to turn it by hand.";
        qiblaSetup();
        qiblaApply();
        /* Bearing is known now — refresh any status whose text carries it. */
        if (qiblaState.sensor === "nosensor" || qiblaState.sensor === "blocked" || qiblaState.sensor === "denied" || qiblaState.sensor === "manual" || qiblaState.sensor === "permneed") qiblaSetSensor(qiblaState.sensor);
      }
/* ---- Qibla compass engine: live phone sensor with drag fallback ----
   heading = the direction the top of the phone faces, clockwise from north.
   The rose turns by -heading (so its N always points to real north) and the
   needle turns by bearing - heading (so it always points at the Kaaba).

   Live-sensor diagnosis — why the needle used to stay frozen with no
   explanation: the old engine set live=true and just waited. If the browser
   never delivered a usable heading — no magnetometer in the phone, Chrome's
   "Motion sensors" site setting blocked, the page running inside an app
   iframe whose permissions policy blocks motion sensors, or iOS permission
   never granted — every event either never arrived or arrived with a null
   alpha, the handler silently returned, and the label still claimed "Live".
   The engine now runs a real state machine, shown on the status pill under
   the dial:
     searching → "Looking for the sensor…"
     live      → "Live sensor on"
     permneed  → permission not given yet (iOS button not tapped)
     denied    → permission refused
     blocked   → sensor events arrive but never carry a heading
     nosensor  → no orientation API / no event at all: manual mode, where
                 drag + the bearing number still show the Qibla.
   Listening never stops on a fallback: if a real reading arrives later,
   the pill flips to "live" by itself. */
var qiblaState = { bearing: null, heading: 0, disp: 0, rawPrev: null, live: false, listening: false, sensorSeen: false, absSeen: false, wasLive: false, evtCount: 0, nullCount: 0, sensor: "idle", watch1: null, watch2: null };
var qiblaDbg = { perm: "?", loc: "—", geoErr: "", lastHead: null, lastPaint: 0 };
function qiblaFramed() { try { return window.self !== window.top; } catch (e) { return true; } }
function qiblaDebug() {
  var el = document.getElementById("qiblaDebug");
  if (!el) return;
  var parts = ["frame: " + (qiblaFramed() ? "iframe (inside the app)" : "top page")];
  try {
    var pp = document.permissionsPolicy || document.featurePolicy;
    if (pp && typeof pp.allowsFeature === "function") {
      parts.push("geo policy: " + (pp.allowsFeature("geolocation") ? "allowed" : "BLOCKED"));
      parts.push("sensor policy: " + (pp.allowsFeature("magnetometer") ? "allowed" : "BLOCKED"));
    }
  } catch (e) {}
  parts.push("geo permission: " + qiblaDbg.perm);
  if (qiblaDbg.geoErr) parts.push("geo error: " + qiblaDbg.geoErr);
  parts.push("location: " + qiblaDbg.loc);
  parts.push("sensor events: " + qiblaState.evtCount);
  parts.push("heading: " + (qiblaDbg.lastHead === null ? "—" : Math.round(qiblaDbg.lastHead) + "°"));
  el.textContent = "Debug — " + parts.join(" · ");
  var open = document.getElementById("qiblaOpen");
  if (open) open.hidden = !qiblaFramed();
}
function qiblaDebugSoon() { var now = Date.now(); if (now - qiblaDbg.lastPaint < 400) return; qiblaDbg.lastPaint = now; qiblaDebug(); }
function qiblaPermWatch() {
  if (!navigator.permissions || !navigator.permissions.query) return;
  try {
    navigator.permissions.query({ name: "geolocation" }).then(function (st) {
      qiblaDbg.perm = st.state;
      st.onchange = function () { qiblaDbg.perm = st.state; qiblaDebug(); };
      qiblaDebug();
    }).catch(function () {});
  } catch (e) {}
}
function qiblaBearingLabel() { return qiblaState.bearing === null ? "" : " Qibla bearing: " + Math.round(qiblaState.bearing) + "\u00B0."; }
function qiblaSensorText(state) {
  switch (state) {
    case "live": return "Live sensor is on \u2014 turn your phone and the needle will swing toward Qibla.";
    case "searching": return "Looking for the sensor… move your phone around a little.";
    case "permneed": return "Permission not given \u2014 tap \u201CEnable live compass\u201D and tap Allow to use the live compass.";
    case "denied": return "Permission not given \u2014 the live compass is off. Drag to turn it." + qiblaBearingLabel();
    case "blocked": return "No heading is coming from the sensor \u2014 \u201CMotion sensors\u201D may be blocked in Chrome Site settings; allow it and reload the page. Until then, drag to turn it." + qiblaBearingLabel();
    case "nosensor": return "The live sensor does not work on this phone or browser \u2014 use drag and the bearing number to find Qibla." + qiblaBearingLabel();
    case "manual": return "Manual mode \u2014 drag by hand to turn it." + qiblaBearingLabel();
    default: return "Drag to turn it." + qiblaBearingLabel();
  }
}
function qiblaSetSensor(state) {
  qiblaState.sensor = state;
  var pill = document.getElementById("qiblaSensor");
  if (pill) pill.setAttribute("data-state", state);
  var t = document.getElementById("qiblaSensorText");
  if (t) t.textContent = qiblaSensorText(state);
  var dot = document.getElementById("qiblaLiveDot");
  if (dot) dot.classList.toggle("on", state === "live");
  var m = document.getElementById("qiblaMode");
  if (m) m.textContent = qiblaSensorText(state);
  var btn = document.getElementById("qiblaLiveBtn");
  if (btn) {
    if (state === "live") { btn.textContent = "Live sensor on \u2713"; btn.disabled = false; }
    else if (state === "searching") { btn.textContent = "Looking for the sensor\u2026"; btn.disabled = false; }
    else if (state === "nosensor") { btn.textContent = "No live sensor on this device"; btn.disabled = true; }
    else { btn.textContent = "Enable live compass"; btn.disabled = false; }
  }
}
function qiblaSetMode(text, liveOn) {
  /* Legacy helper kept for compatibility: updates the small heading line. */
  var m = document.getElementById("qiblaMode");
  if (m) m.textContent = text;
  var dot = document.getElementById("qiblaLiveDot");
  if (dot) dot.classList.toggle("on", !!liveOn);
}
function qiblaSensorFallback() {
  if (qiblaState.sensorSeen || !qiblaState.live) return;
  if (qiblaState.evtCount > 0) qiblaSetSensor("blocked");
  else qiblaSetSensor("nosensor");
}
function qiblaWatchdog() {
  clearTimeout(qiblaState.watch1);
  clearTimeout(qiblaState.watch2);
  /* Events flowing but never a heading after 3s = data is blocked. */
  qiblaState.watch1 = setTimeout(function () {
    if (qiblaState.live && !qiblaState.sensorSeen && qiblaState.evtCount > 0 && qiblaState.nullCount >= 3) qiblaSensorFallback();
  }, 3000);
  /* Nothing at all after 6s = this phone/browser is not delivering. */
  qiblaState.watch2 = setTimeout(function () { qiblaSensorFallback(); }, 6000);
}
function qiblaApply() {
  var rose = document.getElementById("qiblaRose");
  var arrow = document.getElementById("qiblaArrow");
  if (!rose || !arrow || qiblaState.bearing === null) return;
  var h = ((qiblaState.heading % 360) + 360) % 360;
  rose.style.transform = "rotate(" + (-qiblaState.disp) + "deg)";
  arrow.style.transform = "rotate(" + (qiblaState.bearing - qiblaState.disp) + "deg)";
  var head = document.getElementById("qiblaHead");
  if (head) head.textContent = Math.round(h) + "\u00B0";
  var diff = Math.abs(((qiblaState.bearing - h) % 360 + 360) % 360);
  if (diff > 180) diff = 360 - diff;
  var dial = document.getElementById("qiblaDial");
  if (dial) dial.classList.toggle("aligned", diff <= 5);
  var al = document.getElementById("qiblaAlign");
  if (al) al.hidden = diff > 5;
}
function qiblaSetHeading(h) {
  qiblaState.heading = h;
  qiblaState.disp = h;
  qiblaState.rawPrev = ((h % 360) + 360) % 360;
  qiblaApply();
}
function qiblaScreenAngle() {
  if (window.screen && screen.orientation && typeof screen.orientation.angle === "number") return screen.orientation.angle;
  if (typeof window.orientation === "number") return window.orientation;
  return 0;
}
function qiblaOrientation(e) {
  qiblaState.evtCount++;
  qiblaDebugSoon();
  if (!qiblaState.live) return;
  var isAbs = (e.type === "deviceorientationabsolute") || e.absolute === true;
  /* Once the absolute stream delivers real headings, ignore the plain
     stream: on some Android phones its alpha is relative to wherever
     the phone happened to point at page load, and the two streams
     fighting each other is what left the needle jittering or frozen. */
  if (!isAbs && qiblaState.absSeen) return;
  var h = null;
  if (typeof e.webkitCompassHeading === "number" && !isNaN(e.webkitCompassHeading)) {
    h = e.webkitCompassHeading; /* iOS: degrees clockwise from north */
  } else if (e.alpha !== null && e.alpha !== undefined && !isNaN(e.alpha)) {
    h = (360 - e.alpha) % 360; /* alpha runs counter-clockwise */
  }
  if (h === null) { qiblaState.nullCount++; return; }
  if (isAbs) qiblaState.absSeen = true;
  /* Correct for the screen itself being turned (portrait/landscape),
     so the needle tracks the top of the screen, not the phone's body —
     however the phone is held, the needle still finds the Qibla. */
  h = (h + qiblaScreenAngle()) % 360;
  qiblaDbg.lastHead = h;
  if (!qiblaState.sensorSeen) {
    qiblaState.sensorSeen = true;
    clearTimeout(qiblaState.watch1);
    clearTimeout(qiblaState.watch2);
    qiblaSetSensor("live");
  }
  /* Unwrap onto a continuous angle: every step folds into -180..180,
     so the dial always swings the short way round, like a real compass
     needle, and can never get stuck spinning at the 0/360 seam. */
  if (qiblaState.rawPrev === null) { qiblaState.disp = h; }
  else { qiblaState.disp += ((h - qiblaState.rawPrev) % 360 + 540) % 360 - 180; }
  qiblaState.rawPrev = h;
  qiblaState.heading = h;
  qiblaApply();
}
function qiblaListen() {
  if (qiblaState.listening) return;
  qiblaState.listening = true;
  /* Listen to BOTH event flavours — some Android browsers only ever
     fire one of them, and picking just one left the needle frozen. */
  window.addEventListener("deviceorientationabsolute", qiblaOrientation, true);
  window.addEventListener("deviceorientation", qiblaOrientation, true);
}
function qiblaStartLive() {
  qiblaListen();
  qiblaState.live = true;
  qiblaState.sensorSeen = false;
  qiblaState.absSeen = false;
  qiblaState.evtCount = 0;
  qiblaState.nullCount = 0;
  qiblaSetSensor("searching");
  if (typeof bindGyroTilt === "function") bindGyroTilt();
  qiblaWatchdog();
}
function qiblaEnableLive() {
  if (typeof DeviceOrientationEvent === "undefined") {
    qiblaSetSensor("nosensor");
    return;
  }
  if (typeof DeviceOrientationEvent.requestPermission === "function") {
    /* iOS: permission must be asked from a tap — this call is the tap. */
    qiblaSetSensor("searching");
    DeviceOrientationEvent.requestPermission().then(function (res) {
      if (res === "granted") { qiblaStartLive(); }
      else { qiblaState.live = false; qiblaSetSensor("denied"); }
    }).catch(function () {
      qiblaState.live = false;
      qiblaSetSensor("denied");
    });
  } else {
    /* Android / desktop: no permission API — (re)run the live check so
       the button always does something real and the pill re-diagnoses. */
    qiblaStartLive();
  }
}
function qiblaSetup() {
  qiblaPermWatch();
  qiblaDebug();
  var dial = document.getElementById("qiblaDial");
  if (!dial || dial.__qiblaBound) return;
  dial.__qiblaBound = true;
  /* drag to turn: grab the dial and swing it round its centre */
  var dragging = false, cx = 0, cy = 0, startAng = 0, startHead = 0;
  function ang(e) { return Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI; }
  dial.addEventListener("pointerdown", function (e) {
    var r = dial.getBoundingClientRect();
    cx = r.left + r.width / 2; cy = r.top + r.height / 2;
    startAng = ang(e); startHead = qiblaState.heading;
    dragging = true;
    dial.classList.add("dragging");
    try { dial.setPointerCapture(e.pointerId); } catch (err) {}
    /* Dragging pauses the sensor while the hand is on the dial. */
    qiblaState.wasLive = qiblaState.live;
    if (qiblaState.live) { qiblaState.live = false; }
    qiblaSetSensor("manual");
    e.preventDefault();
  });
  dial.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    qiblaSetHeading(startHead - (ang(e) - startAng));
  });
  function endDrag() {
    if (!dragging) return;
    dragging = false;
    dial.classList.remove("dragging");
    if (qiblaState.wasLive) {
      qiblaState.wasLive = false;
      qiblaState.live = true;
      if (qiblaState.sensorSeen) { qiblaSetSensor("live"); }
      else { qiblaSetSensor("searching"); qiblaWatchdog(); }
    }
    /* If there is no live sensor, the pill keeps the manual message —
       drag + the bearing number are the Qibla direction in that case. */
  }
  dial.addEventListener("pointerup", endDrag);
  dial.addEventListener("pointercancel", endDrag);
  var btn = document.getElementById("qiblaLiveBtn");
  if (btn) btn.addEventListener("click", qiblaEnableLive);
  /* First diagnosis, before any tap: */
  if (typeof DeviceOrientationEvent === "undefined") {
    qiblaSetSensor("nosensor");
  } else if (typeof DeviceOrientationEvent.requestPermission === "function") {
    /* iOS: nothing can start until the button is tapped. */
    qiblaSetSensor("permneed");
  } else {
    /* Android & desktop need no permission tap — start the live check
       at once; the watchdog sorts out phones with no real sensor. */
    qiblaStartLive();
  }
}
function bindCalc(ids, fn) { var els = []; for (var i = 0; i < ids.length; i++) { var e = document.getElementById(ids[i]); if (!e) return null; els.push(e); } els.forEach(function (el) { el.addEventListener("input", fn); el.addEventListener("change", fn); }); fn(); return els; }
function val(id) { var e = document.getElementById(id); return e ? parseFloat(e.value) || 0 : 0; }
function str(id) { var e = document.getElementById(id); return e ? e.value : ""; }
function cvEntries(text) {
        if (!text.trim()) return "";
        return text.split(/\n\s*\n/).map(function (b) {
          var lines = b.split("\n").map(function (x) { return x.trim(); }).filter(Boolean);
          if (!lines.length) return "";
          var head = lines[0].split("|").map(function (x) { return x.trim(); });
          var h = "<b>" + esc(head[0] || "") + "</b>";
          if (head[1]) h += "<span>" + esc(head.slice(1).join(" · ")) + "</span>";
          var rest = lines.slice(1).map(function (l) { return "<p style='margin:2px 0;'>" + esc(l) + "</p>"; }).join("");
          return '<div class="cv-entry">' + h + rest + "</div>";
        }).join("");
      }
function cvRender() {
        var pv = document.getElementById("cvPreview"); if (!pv) return "";
        var name = str("cvName").trim() || "Your Name", title = str("cvTitle").trim(), email = str("cvEmail").trim(), phone = str("cvPhone").trim(), loc = str("cvLoc").trim();
        var contact = [email, phone, loc].filter(Boolean).map(esc).join(" · ");
        var skills = str("cvSkills").split(",").map(function (s) { return s.trim(); }).filter(Boolean).map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("");
        var tpl = str("cvTpl") || "t-red";
        var html = '<div class="cv-head"><h2>' + esc(name) + "</h2>" + (title ? '<div class="cv-title">' + esc(title) + "</div>" : "") + (contact ? '<div class="cv-contact">' + contact + "</div>" : "") + '</div><div class="cv-body">' +
          (str("cvSummary").trim() ? "<h4>Summary</h4><p>" + esc(str("cvSummary").trim()) + "</p>" : "") +
          (skills ? "<h4>Skills</h4><div class='cv-skills'>" + skills + "</div>" : "") +
          (str("cvExp").trim() ? "<h4>Experience</h4>" + cvEntries(str("cvExp")) : "") +
          (str("cvEdu").trim() ? "<h4>Education</h4>" + cvEntries(str("cvEdu")) : "") +
          "</div>";
        pv.className = "cv-preview " + tpl; pv.innerHTML = html;
        return html;
      }
function initCv() {
        if (!document.getElementById("cvPreview")) return;
        ["cvName", "cvTitle", "cvEmail", "cvPhone", "cvLoc", "cvTpl", "cvSummary", "cvSkills", "cvExp", "cvEdu"].forEach(function (id) { var e = document.getElementById(id); if (e) { e.addEventListener("input", cvRender); e.addEventListener("change", cvRender); } });
        cvRender();
        var dl = document.getElementById("cvDownload");
        if (dl) dl.addEventListener("click", function () {
          var body = cvRender();
          var css = ".cv-preview{font-family:Georgia,serif;max-width:800px;margin:0 auto;border:1px solid #ccc}.cv-head{padding:22px 26px 16px;background:linear-gradient(135deg,#9e1b1b,#6d1010);color:#fff}.t-dark .cv-head{background:#191713}.t-gold .cv-head{background:#a97b12}.cv-head h2{margin:0;font-size:27px}.cv-title{font-family:Arial;font-size:14px;margin-top:3px}.cv-contact{font-family:Arial;font-size:12px;margin-top:8px}.cv-body{padding:18px 26px 24px;font-family:Arial}.cv-body h4{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#9e1b1b;border-bottom:2px solid #eee;padding-bottom:4px}.cv-skills span{background:#eee;border-radius:999px;padding:4px 11px;font-size:12px;margin:0 6px 6px 0;display:inline-block}.cv-entry b{display:block}.cv-entry span{color:#777;font-size:13px}p,li{font-size:14px;line-height:1.6}";
          var tpl = str("cvTpl") || "t-red";
          var doc = "<!DOCTYPE html><html><head><meta charset='utf-8'><title>CV - " + esc(str("cvName") || "My CV") + "</title><style>" + css + ".hint{font-family:Arial;font-size:12px;color:#888;text-align:center;margin:14px 0}@media print{.hint{display:none}}</style></head><body><div class='cv-preview " + tpl + "'>" + body + "</div><p class='hint'>To save as PDF: press Ctrl+P (Windows) or Cmd+P (Mac) and choose 'Save as PDF'.</p></body></html>";
          var a = document.createElement("a");
          a.href = URL.createObjectURL(new Blob([doc], { type: "text/html" }));
          a.download = "my-cv.html"; document.body.appendChild(a); a.click(); document.body.removeChild(a);
          var m = document.getElementById("cvMsg"); if (m) m.textContent = "Downloaded — open my-cv.html and it will offer Print; choose 'Save as PDF' there.";
        });
      }
function initZakat() {
        var out = document.getElementById("zkOut"); if (!out) return;
        var dEl = document.getElementById("zkDate"); if (dEl) dEl.textContent = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date());
        var hEl = document.getElementById("zkHijri"); if (hEl) { try { hEl.textContent = new Intl.DateTimeFormat("en-u-ca-islamic", { day: "numeric", month: "long", year: "numeric" }).format(new Date()); } catch (e) {} }
        var lastCur = str("zkCur");
        function setPrices() {
          var c = str("zkCur"); if (!c) return;
          var gp = document.getElementById("zkGoldP"), sp = document.getElementById("zkSilverP");
          if (gp) gp.value = (GOLD_USD_OZ / 31.1034768 * FX_RATES[c]).toFixed(2);
          if (sp) sp.value = (SILVER_USD_OZ / 31.1034768 * FX_RATES[c]).toFixed(2);
          lastCur = c;
        }
        function calc() {
          var c = str("zkCur"); if (c !== lastCur) setPrices();
          var goldVal = val("zkGoldG") * val("zkGoldP"), silverVal = val("zkSilverG") * val("zkSilverP");
          var assets = val("zkCash") + val("zkBank") + val("zkInvest") + val("zkRecv") + goldVal + silverVal;
          var net = assets - val("zkDebts");
          var nisab = (str("zkStd") === "gold" ? 87.48 * val("zkGoldP") : 612.36 * val("zkSilverP"));
          var due = net >= nisab && net > 0 ? net * 0.025 : 0;
          out.innerHTML = '<span class="big">' + (due > 0 ? "Zakat due: " + fmtMoney(due, c) : "No zakat due yet") + "</span>" +
            '<span class="rowline"><span>Total zakatable assets</span><b>' + fmtMoney(assets, c) + '</b></span>' +
            '<span class="rowline"><span>Minus debts due</span><b>' + fmtMoney(val("zkDebts"), c) + '</b></span>' +
            '<span class="rowline"><span>Net wealth</span><b>' + fmtMoney(net, c) + '</b></span>' +
            '<span class="rowline"><span>Nisab threshold (' + (str("zkStd") === "gold" ? "gold" : "silver") + ')</span><b>' + fmtMoney(nisab, c) + '</b></span>' +
            '<span>' + (due > 0 ? "Your net wealth is above the nisab — 2.5% is due once it has been held for a full lunar year (hawl)." : "Your net wealth is below the nisab, so no zakat is due on it this year.") + "</span>";
        }
        setPrices();
        bindCalc(["zkCur", "zkStd", "zkCash", "zkBank", "zkInvest", "zkRecv", "zkGoldG", "zkSilverG", "zkGoldP", "zkSilverP", "zkDebts"], calc);
      }
function initRentBuy() {
        var out = document.getElementById("rbOut"); if (!out) return;
        function calc() {
          var price = val("rbPrice"), down = price * val("rbDown") / 100, loan = price - down;
          var r = val("rbRate") / 100 / 12, n = val("rbTerm") * 12, stay = Math.max(1, Math.round(val("rbStay")));
          var m = r > 0 ? loan * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1) : loan / n;
          var months = Math.min(stay * 12, n), paid = 0, bal = loan;
          for (var i = 0; i < months; i++) { var intr = bal * r; var princ = m - intr; bal -= princ; paid += m; }
          if (bal < 0) bal = 0;
          var ownCosts = price * val("rbOwn") / 100 * stay;
          var sale = price * Math.pow(1 + val("rbAppr") / 100, stay);
          var buyNet = down + paid + ownCosts + sale * 0.06 - (sale - bal);
          var rentTotal = 0, rent = val("rbRent");
          for (var y = 0; y < stay; y++) { rentTotal += rent * 12; rent *= (1 + val("rbRentUp") / 100); }
          var cheaper = buyNet <= rentTotal ? "Buying" : "Renting";
          out.innerHTML = '<span class="big">Monthly mortgage: ' + fmtNum(m, 2) + "</span>" +
            '<span class="rowline"><span>Loan amount (after deposit)</span><b>' + fmtNum(loan, 2) + '</b></span>' +
            '<span class="rowline"><span>Net cost of BUYING over ' + stay + ' yrs</span><b>' + fmtNum(buyNet, 2) + '</b></span>' +
            '<span class="rowline"><span>Net cost of RENTING over ' + stay + ' yrs</span><b>' + fmtNum(rentTotal, 2) + '</b></span>' +
            '<span class="rowline"><span>Equity you keep if you buy</span><b>' + fmtNum(sale - bal, 2) + '</b></span>' +
            '<span><b>' + cheaper + " wins</b> by " + fmtNum(Math.abs(buyNet - rentTotal), 2) + " over " + stay + " years, on these figures.</span>";
        }
        bindCalc(["rbPrice", "rbDown", "rbRate", "rbTerm", "rbRent", "rbRentUp", "rbStay", "rbAppr", "rbOwn"], calc);
      }
function bracketTax(taxable, brackets) {
        var tax = 0, prev = 0, marginal = 0;
        for (var i = 0; i < brackets.length; i++) { var cap = brackets[i][0], rate = brackets[i][1]; if (taxable > prev) { tax += (Math.min(taxable, cap) - prev) * rate; marginal = rate; prev = cap; } else break; }
        return { tax: tax, marginal: marginal };
      }
function initTakeHome() {
        var out = document.getElementById("thOut"); if (!out) return;
        function calc() {
          var gross = val("thSalary"), ded = val("thDeduct"), st = TAX2025[str("thStatus")] || TAX2025.single;
          var taxable = Math.max(0, gross - ded - st.std);
          var fed = bracketTax(taxable, st.brackets);
          var ss = Math.min(gross, 176100) * 0.062;
          var medBase = gross * 0.0145;
          var medAdd = Math.max(0, gross - (str("thStatus") === "married" ? 250000 : 200000)) * 0.009;
          var stateRate = STATE_TAX[str("thState")] || 0;
          var stateTax = Math.max(0, gross - 10000) * stateRate;
          var net = gross - fed.tax - ss - medBase - medAdd - stateTax;
          out.innerHTML = '<span class="big">Take-home: ' + fmtMoney(net, "USD") + " / year</span>" +
            '<span class="rowline"><span>Per month</span><b>' + fmtMoney(net / 12, "USD") + '</b></span>' +
            '<span class="rowline"><span>Per paycheck (biweekly, 26)</span><b>' + fmtMoney(net / 26, "USD") + '</b></span>' +
            '<span class="rowline"><span>Federal income tax</span><b>' + fmtMoney(fed.tax, "USD") + '</b></span>' +
            '<span class="rowline"><span>Social Security (6.2%)</span><b>' + fmtMoney(ss, "USD") + '</b></span>' +
            '<span class="rowline"><span>Medicare (1.45%+)</span><b>' + fmtMoney(medBase + medAdd, "USD") + '</b></span>' +
            '<span class="rowline"><span>State tax est. (' + esc(str("thState")) + ')</span><b>' + fmtMoney(stateTax, "USD") + '</b></span>' +
            '<span class="rowline"><span>Effective tax rate</span><b>' + (gross > 0 ? ((gross - net) / gross * 100).toFixed(1) : "0") + '%</b></span>' +
            '<span class="rowline"><span>Marginal federal bracket</span><b>' + Math.round(fed.marginal * 100) + '%</b></span>';
        }
        bindCalc(["thSalary", "thStatus", "thState", "thDeduct"], calc);
      }
function initGrades() {
        var ielOut = document.getElementById("ielOut");
        if (ielOut) {
          var calcIel = function () {
            var avg = (val("ielL") + val("ielR") + val("ielW") + val("ielS")) / 4;
            var band = Math.round(avg * 2) / 2;
            ielOut.innerHTML = '<span class="big">Overall band: ' + band.toFixed(1) + '</span><span class="rowline"><span>Average of the four sections</span><b>' + avg.toFixed(3).replace(/0+$/, "").replace(/\.$/, ".0") + '</b></span><span>' + (band >= 7 ? "Strong — most universities and visa routes accept 6.5–7.0+." : band >= 6 ? "Solid — meets many university minimums; check your course's exact requirement." : "Below most university minimums (usually 6.0–6.5) — a retake plan is worth it.") + "</span>";
          };
          bindCalc(["ielL", "ielR", "ielW", "ielS"], calcIel);
        }
        var cgOut = document.getElementById("cgOut");
        if (cgOut) {
          var calcCg = function () {
            var v = val("cgVal"), scale = val("cgScale") || 4;
            var pct = v / scale * 100;
            var gpa4 = v / scale * 4;
            var uk = pct >= 70 ? "First Class Honours range" : pct >= 60 ? "Upper Second (2:1) range" : pct >= 50 ? "Lower Second (2:2) range" : pct >= 40 ? "Third Class range" : "Below honours pass range";
            var german = pct >= 50 ? (1 + 3 * (100 - pct) / 50).toFixed(2) : "— (below pass)";
            cgOut.innerHTML = '<span class="rowline"><span>Percentage</span><b>' + pct.toFixed(1) + '%</b></span>' +
              '<span class="rowline"><span>On the 4.00 scale</span><b>' + gpa4.toFixed(2) + '</b></span>' +
              '<span class="rowline"><span>UK equivalent</span><b>' + uk + '</b></span>' +
              '<span class="rowline"><span>German grade (Bavarian formula)</span><b>' + german + '</b></span>';
          };
          bindCalc(["cgVal", "cgScale"], calcCg);
        }
      }
function initAbroad() {
        var out = document.getElementById("abOut"); if (!out) return;
        var country = document.getElementById("abCountry");
        function fill() { var d = ABROAD[country.value]; if (!d) return; document.getElementById("abTuition").value = d.tuition; document.getElementById("abLiving").value = d.living; document.getElementById("abYears").value = d.years; var n = document.getElementById("abNote"); if (n) n.textContent = d.note; calc(); }
        function calc() {
          var t = val("abTuition"), l = val("abLiving"), y = Math.max(1, val("abYears"));
          var perYear = t + l, total = perYear * y;
          out.innerHTML = '<span class="big">Total: ' + fmtMoney(total, "USD") + " \u2248 " + fmtMoney(total * FX_RATES.BDT, "BDT") + "</span>" +
            '<span class="rowline"><span>Per year (tuition + living)</span><b>' + fmtMoney(perYear, "USD") + '</b></span>' +
            '<span class="rowline"><span>Per year in Taka</span><b>' + fmtMoney(perYear * FX_RATES.BDT, "BDT") + '</b></span>' +
            '<span class="rowline"><span>Monthly living budget</span><b>' + fmtMoney(l / 12, "USD") + '</b></span>';
        }
        country.addEventListener("change", fill);
        ["abTuition", "abLiving", "abYears"].forEach(function (id) { var e = document.getElementById(id); if (e) { e.addEventListener("input", calc); e.addEventListener("change", calc); } });
        fill();
      }
function initCalorie() {
        var list = document.getElementById("calList"), out = document.getElementById("calOut"), add = document.getElementById("calAdd");
        if (!list || !out || !add) return;
        var items = [];
        function paint() {
          var total = items.reduce(function (s, x) { return s + x.kcal; }, 0);
          list.innerHTML = items.map(function (x, i) { return "<li><span>" + esc(x.name) + " — " + x.grams + 'g</span><span class="f-kcal">' + Math.round(x.kcal) + ' kcal</span><button type="button" class="sub-del" data-cal-del="' + i + '" aria-label="Remove">\u00D7</button></li>'; }).join("");
          out.innerHTML = items.length ? '<span class="big">Total: ' + Math.round(total) + ' kcal</span><span class="rowline"><span>Share of a 2,000 kcal day</span><b>' + Math.round(total / 2000 * 100) + '%</b></span>' : '<span class="meta">Your plate is empty — add your first food above.</span>';
          var dels = list.querySelectorAll("[data-cal-del]");
          for (var i = 0; i < dels.length; i++) dels[i].addEventListener("click", function () { items.splice(+this.getAttribute("data-cal-del"), 1); paint(); });
        }
        add.addEventListener("click", function () {
          var f = FOODS[+str("calFood")] || FOODS[0]; var g = val("calGrams"); if (!(g > 0)) return;
          items.push({ name: f[0], grams: g, kcal: f[1] * g / 100 }); paint();
        });
        paint();
      }
function initDueDate() {
        var out = document.getElementById("ddOut"); if (!out) return;
        function calc() {
          var lmpStr = str("ddLmp"); if (!lmpStr) { out.innerHTML = '<span class="meta">Pick the first day of your last period.</span>'; return; }
          var lmp = new Date(lmpStr + "T00:00:00"); var cycle = Math.min(45, Math.max(20, val("ddCycle") || 28));
          var due = new Date(lmp.getTime() + (280 + (cycle - 28)) * 86400000);
          var today = new Date(); today.setHours(0, 0, 0, 0);
          var gaDays = Math.floor((today - lmp) / 86400000);
          var fmt = function (d) { return new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(d); };
          var bar = document.getElementById("ddBar"); if (bar) bar.style.width = Math.min(100, Math.max(0, gaDays / 280 * 100)) + "%";
          if (gaDays < 0) { out.innerHTML = '<span class="meta">That date is in the future — pick a past date for the last period.</span>'; return; }
          if (gaDays > 300) { out.innerHTML = '<span class="meta">That is more than 300 days ago — please check the date, and confirm with your doctor.</span>'; return; }
          var w = Math.floor(gaDays / 7), d = gaDays % 7;
          var tri = gaDays < 98 ? "First trimester" : gaDays < 196 ? "Second trimester" : "Third trimester";
          var left = Math.max(0, Math.round((due - today) / 86400000));
          out.innerHTML = '<span class="big">Due date: ' + fmt(due) + '</span>' +
            '<span class="rowline"><span>You are</span><b>' + w + " weeks " + (d ? d + " days" : "") + ' pregnant</b></span>' +
            '<span class="rowline"><span>Stage</span><b>' + tri + '</b></span>' +
            '<span class="rowline"><span>Days to go</span><b>' + left + '</b></span>' +
            '<span class="rowline"><span>Conception (estimated)</span><b>' + fmt(new Date(lmp.getTime() + (14 + (cycle - 28)) * 86400000)) + '</b></span>';
        }
        bindCalc(["ddLmp", "ddCycle"], calc);
      }
function initFactCheck() {
        var btn = document.getElementById("fcSearch"); if (!btn) return;
        btn.addEventListener("click", function () {
          var q = str("fcClaim").trim(); var m = document.getElementById("fcMsg");
          if (!q) { var i = document.getElementById("fcClaim"); if (i) i.focus(); if (m) m.textContent = "Type or paste the claim first."; return; }
          window.open("https://toolbox.google.com/factcheck/explorer/search/" + encodeURIComponent(q), "_blank", "noopener");
          if (m) m.textContent = "Opened Fact Check Explorer for: \u201C" + q + "\u201D — if nothing appears, the claim may be too new; try the sites below.";
        });
      }
function initTz() {
        var out = document.getElementById("tzOut"); if (!out) return;
        var zones = [["Asia/Dhaka", "Dhaka"], ["America/New_York", "New York"], ["America/Los_Angeles", "Los Angeles"], ["Europe/London", "London"], ["Europe/Berlin", "Berlin / Paris"], ["Asia/Dubai", "Dubai"], ["Asia/Riyadh", "Riyadh"], ["Asia/Karachi", "Karachi"], ["Asia/Kolkata", "Kolkata / Delhi"], ["Asia/Kuala_Lumpur", "Kuala Lumpur"], ["Asia/Singapore", "Singapore"], ["Asia/Tokyo", "Tokyo"], ["Australia/Sydney", "Sydney"]];
        function wallToUtc(wallStr, tz) {
          var base = new Date(wallStr); if (isNaN(base)) return null;
          var utcGuess = Date.UTC(base.getFullYear(), base.getMonth(), base.getDate(), base.getHours(), base.getMinutes());
          for (var k = 0; k < 3; k++) {
            var parts = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(new Date(utcGuess));
            var p = {}; parts.forEach(function (x) { p[x.type] = x.value; });
            var asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
            var want = Date.UTC(base.getFullYear(), base.getMonth(), base.getDate(), base.getHours(), base.getMinutes(), 0);
            utcGuess += (want - asUtc);
          }
          return new Date(utcGuess);
        }
        function calc() {
          var from = str("tzFrom"), when = str("tzWhen"); if (!when) { out.innerHTML = ""; return; }
          var instant = wallToUtc(when, from); if (!instant) return;
          out.innerHTML = zones.map(function (z) {
            var s = new Intl.DateTimeFormat("en-GB", { timeZone: z[0], weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true }).format(instant);
            return "<li" + (z[0] === from ? ' style="font-weight:700;"' : "") + "><span>" + z[1] + '</span><span class="l-val">' + s + "</span></li>";
          }).join("");
        }
        bindCalc(["tzFrom", "tzWhen"], calc);
      }
function initRemit() {
        var out = document.getElementById("rmOut"); if (!out) return;
        function calc() {
          var amt = val("rmAmt"), c = str("rmCur"), fee = val("rmFee"), margin = val("rmMargin");
          var rate = FX_RATES.BDT / FX_RATES[c];
          var afterFee = Math.max(0, amt - fee);
          var bdt = afterFee * rate * (1 - margin / 100);
          var bonus = document.getElementById("rmBonus") && document.getElementById("rmBonus").checked ? bdt * 0.025 : 0;
          out.innerHTML = '<span class="big">They receive: ' + fmtMoney(bdt + bonus, "BDT") + "</span>" +
            '<span class="rowline"><span>Rate used (after ' + margin + '% margin)</span><b>1 ' + c + " = " + fmtNum(rate * (1 - margin / 100), 2) + ' BDT</b></span>' +
            '<span class="rowline"><span>Converted amount</span><b>' + fmtMoney(bdt, "BDT") + '</b></span>' +
            (bonus ? '<span class="rowline"><span>Government incentive (2.5%)</span><b>+' + fmtMoney(bonus, "BDT") + '</b></span>' : "") +
            '<span class="rowline"><span>Fee you pay</span><b>' + fmtMoney(fee, c) + '</b></span>';
        }
        ["rmAmt", "rmCur", "rmFee", "rmMargin"].forEach(function (id) { var e = document.getElementById(id); if (e) { e.addEventListener("input", calc); e.addEventListener("change", calc); } });
        var b = document.getElementById("rmBonus"); if (b) b.addEventListener("change", calc);
        calc();
      }
function initEmi() {
        var out = document.getElementById("emOut"); if (!out) return;
        function calc() {
          var P = val("emAmt"), annual = val("emRate"), years = Math.max(1, Math.round(val("emYears")));
          var r = annual / 100 / 12, n = years * 12;
          var emi = r > 0 ? P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1) : P / n;
          var bal = P, rows = "";
          for (var y = 1; y <= years; y++) {
            var pPaid = 0, iPaid = 0;
            for (var mth = 0; mth < 12 && bal > 0; mth++) { var intr = bal * r; var princ = Math.min(emi - intr, bal); bal -= princ; pPaid += princ; iPaid += intr; }
            rows += '<tr><td>' + y + "</td><td>" + fmtNum(pPaid, 0) + "</td><td>" + fmtNum(iPaid, 0) + "</td><td>" + fmtNum(Math.max(0, bal), 0) + "</td></tr>";
          }
          var totalPaid = emi * n;
          out.innerHTML = '<span class="big">Monthly EMI: ' + fmtNum(emi, 2) + "</span>" +
            '<span class="rowline"><span>Total interest</span><b>' + fmtNum(totalPaid - P, 2) + '</b></span>' +
            '<span class="rowline"><span>Total repayment</span><b>' + fmtNum(totalPaid, 2) + '</b></span>';
          var tbl = document.getElementById("emTable");
          if (tbl) tbl.innerHTML = '<table class="cmp-table"><thead><tr><th>Year</th><th>Principal paid</th><th>Interest paid</th><th>Balance left</th></tr></thead><tbody>' + rows + "</tbody></table>";
        }
        bindCalc(["emAmt", "emRate", "emYears"], calc);
      }
function initVisa() {
        var out = document.getElementById("vsOut"); if (!out) return;
        function calc() {
          var d = VISA_DATA[str("vsPass")]; if (!d) return;
          var list = function (arr) { return arr.map(function (c) { return "<span style='display:inline-block;background:rgba(127,127,127,.13);border-radius:999px;padding:4px 11px;font-size:12.5px;font-weight:600;margin:0 5px 6px 0;'>" + esc(c) + "</span>"; }).join(""); };
          out.innerHTML = '<span class="big">' + d.count + ' without a prior visa</span>' +
            '<span style="display:block;margin-top:6px;"><b>Visa-free:</b></span><span>' + list(d.free) + '</span>' +
            '<span style="display:block;margin-top:6px;"><b>Visa on arrival / eTA:</b></span><span>' + list(d.voa) + "</span>";
        }
        bindCalc(["vsPass"], calc);
      }
function initAge() {
        var out = document.getElementById("agOut"); if (!out) return;
        function calc() {
          var s = str("agDob"); if (!s) { out.innerHTML = '<span class="meta">Pick your date of birth above.</span>'; return; }
          var dob = new Date(s + "T00:00:00"), today = new Date(); today.setHours(0, 0, 0, 0);
          if (dob > today) { out.innerHTML = '<span class="meta">That date is in the future.</span>'; return; }
          var y = today.getFullYear() - dob.getFullYear(), m = today.getMonth() - dob.getMonth(), d = today.getDate() - dob.getDate();
          if (d < 0) { m--; d += new Date(today.getFullYear(), today.getMonth(), 0).getDate(); }
          if (m < 0) { y--; m += 12; }
          var totalDays = Math.floor((today - dob) / 86400000);
          var next = new Date(today.getFullYear(), dob.getMonth(), dob.getDate()); if (next < today) next.setFullYear(today.getFullYear() + 1);
          var toNext = Math.round((next - today) / 86400000);
          out.innerHTML = '<span class="big">' + y + " years, " + m + " months, " + d + ' days</span>' +
            '<span class="rowline"><span>Total days lived</span><b>' + fmtNum(totalDays, 0) + '</b></span>' +
            '<span class="rowline"><span>Total weeks</span><b>' + fmtNum(Math.floor(totalDays / 7), 0) + '</b></span>' +
            '<span class="rowline"><span>Next birthday</span><b>' + (toNext === 0 ? "Today — happy birthday!" : "in " + toNext + " days") + '</b></span>' +
            '<span class="rowline"><span>Born on</span><b>' + new Intl.DateTimeFormat("en-GB", { weekday: "long" }).format(dob) + '</b></span>';
        }
        bindCalc(["agDob"], calc);
      }
function initDiscount() {
        var out = document.getElementById("dcOut"); if (!out) return;
        function calc() {
          var p = val("dcPrice"), off = val("dcOff");
          var pay = p * (1 - off / 100);
          out.innerHTML = '<span class="big">You pay: ' + fmtNum(pay, 2) + '</span><span class="rowline"><span>You save</span><b>' + fmtNum(p - pay, 2) + " (" + off + '%)</b></span>';
          var o2 = document.getElementById("dcOut2");
          if (o2) { var o = val("dcOrig"), s = val("dcSale"); o2.innerHTML = (o > 0 && s >= 0 && s <= o) ? '<span class="big">Real discount: ' + ((o - s) / o * 100).toFixed(1) + '%</span><span class="rowline"><span>You save</span><b>' + fmtNum(o - s, 2) + '</b></span>' : '<span class="meta">Enter both prices to reveal the true discount.</span>'; }
        }
        bindCalc(["dcPrice", "dcOff", "dcOrig", "dcSale"], calc);
      }
function initBmi() {
        var out = document.getElementById("bmOut"); if (!out) return;
        function calc() {
          var w = val("bmW"), h = val("bmH") / 100;
          if (!(w > 0 && h > 0)) { out.innerHTML = '<span class="meta">Enter weight and height.</span>'; return; }
          var bmi = w / (h * h);
          var cat = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Healthy weight" : bmi < 30 ? "Overweight" : "Obese";
          out.innerHTML = '<span class="big">BMI: ' + bmi.toFixed(1) + " — " + cat + '</span>' +
            '<span class="rowline"><span>Healthy BMI range</span><b>18.5 – 24.9</b></span>' +
            '<span class="rowline"><span>Healthy weight for your height</span><b>' + (18.5 * h * h).toFixed(1) + " – " + (24.9 * h * h).toFixed(1) + ' kg</b></span>';
        }
        bindCalc(["bmW", "bmH"], calc);
      }
function initUnit() {
        var cat = document.getElementById("unCat"); if (!cat) return;
        var from = document.getElementById("unFrom"), to = document.getElementById("unTo"), out = document.getElementById("unOut");
        function fillUnits() {
          var units = Object.keys(UNITS[cat.value]);
          var html = units.map(function (u) { return '<option value="' + u + '">' + u + "</option>"; }).join("");
          from.innerHTML = html; to.innerHTML = html;
          from.value = units[0]; to.value = units.length > 1 ? units[1] : units[0];
          to.selectedIndex = units.length > 1 ? 1 : 0; calc();
        }
        function toC(v, u) { return u === "Celsius" ? v : u === "Fahrenheit" ? (v - 32) * 5 / 9 : v - 273.15; }
        function fromC(v, u) { return u === "Celsius" ? v : u === "Fahrenheit" ? v * 9 / 5 + 32 : v + 273.15; }
        function calc() {
          var a = val("unAmt"), res;
          if (cat.value === "Temperature") { res = fromC(toC(a, from.value), to.value); }
          else { var U = UNITS[cat.value]; res = a * U[from.value] / U[to.value]; }
          out.innerHTML = '<span class="big">' + fmtNum(a, 4) + " " + esc(from.value) + " = " + fmtNum(res, 4) + " " + esc(to.value) + "</span>";
        }
        cat.addEventListener("change", fillUnits);
        [from, to].forEach(function (e) { e.addEventListener("change", calc); });
        var amt = document.getElementById("unAmt"); if (amt) amt.addEventListener("input", calc);
        var sw = document.getElementById("unSwap"); if (sw) sw.addEventListener("click", function () { var v = from.value; from.value = to.value; to.value = v; calc(); });
        fillUnits();
      }
function initPassword() {
        var out = document.getElementById("pwOut"); if (!out) return;
        var last = "";
        function make() {
          var sets = "";
          if (document.getElementById("pwUpper").checked) sets += "ABCDEFGHJKLMNPQRSTUVWXYZ";
          if (document.getElementById("pwLower").checked) sets += "abcdefghijkmnpqrstuvwxyz";
          if (document.getElementById("pwDigits").checked) sets += "23456789";
          if (document.getElementById("pwSym").checked) sets += "!@#$%^&*()-_=+";
          var lenEl = document.getElementById("pwLen"), lv = document.getElementById("pwLenVal");
          var len = +lenEl.value; if (lv) lv.textContent = len;
          var msg = document.getElementById("pwMsg");
          if (!sets) { out.innerHTML = '<span class="meta">Tick at least one character set.</span>'; return; }
          var arr = new Uint32Array(len); crypto.getRandomValues(arr);
          last = ""; for (var i = 0; i < len; i++) last += sets[arr[i] % sets.length];
          var bits = Math.round(len * Math.log2(sets.length));
          out.innerHTML = '<span class="big" style="font-family:ui-monospace,Menlo,monospace; word-break:break-all;">' + esc(last) + '</span><span class="rowline"><span>Strength</span><b>' + bits + " bits — " + (bits >= 80 ? "excellent" : bits >= 60 ? "strong" : bits >= 45 ? "fair" : "weak — make it longer") + '</b></span>';
          var cp = document.getElementById("pwCopy"); if (cp) cp.hidden = false;
          if (msg) msg.textContent = "";
        }
        var mk = document.getElementById("pwMake"); if (mk) mk.addEventListener("click", make);
        var lenEl = document.getElementById("pwLen"); if (lenEl) lenEl.addEventListener("input", make);
        ["pwUpper", "pwLower", "pwDigits", "pwSym"].forEach(function (id) { var e = document.getElementById(id); if (e) e.addEventListener("change", make); });
        var cp = document.getElementById("pwCopy");
        if (cp) cp.addEventListener("click", function () {
          var m = document.getElementById("pwMsg");
          if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(last).then(function () { if (m) m.textContent = "Copied — paste it into your password manager."; }, function () { if (m) m.textContent = "Copy failed — select the password and copy it manually."; }); }
          else if (m) m.textContent = "Select the password above and copy it manually.";
        });
        make();
      }
function initMyCountdown() {
        var dEl = document.getElementById("mcD"); if (!dEl) return;
        if (myCdTimer) { clearInterval(myCdTimer); myCdTimer = null; }
        function tick() {
          var name = str("mcName").trim() || "Your countdown", when = str("mcWhen");
          var t = document.getElementById("mcTitle"), s = document.getElementById("mcSub");
          if (t) t.textContent = name;
          if (!when) { if (s) s.textContent = "Set the date & time above to start."; return; }
          var target = new Date(when), diff = target - new Date();
          if (s) s.textContent = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit" }).format(target);
          if (diff <= 0) { dEl.textContent = "0"; document.getElementById("mcH").textContent = "00"; document.getElementById("mcM").textContent = "00"; document.getElementById("mcS").textContent = "00"; if (s) s.textContent += " — the day is here!"; return; }
          dEl.textContent = Math.floor(diff / 86400000);
          document.getElementById("mcH").textContent = ("0" + Math.floor((diff % 86400000) / 3600000)).slice(-2);
          document.getElementById("mcM").textContent = ("0" + Math.floor((diff % 3600000) / 60000)).slice(-2);
          document.getElementById("mcS").textContent = ("0" + Math.floor((diff % 60000) / 1000)).slice(-2);
        }
        ["mcName", "mcWhen"].forEach(function (id) { var e = document.getElementById(id); if (e) { e.addEventListener("input", tick); e.addEventListener("change", tick); } });
        tick(); myCdTimer = setInterval(tick, 1000);
      }
function initWord() {
        var w = document.getElementById("wdWord"); if (!w) return;
        var now = new Date();
        var doy = Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(now.getFullYear(), 0, 0)) / 86400000);
        var item = WORDS[(doy - 1) % WORDS.length];
        w.textContent = item[0];
        var p = document.getElementById("wdPron"); if (p) p.textContent = "/" + item[2] + "/ · " + item[1];
        var out = document.getElementById("wdOut");
        if (out) out.innerHTML = '<span class="rowline"><span>Bangla meaning</span><b style="white-space:normal; text-align:right;">' + esc(item[3]) + '</b></span><span style="display:block; margin-top:6px;">Example: <i>\u201C' + esc(item[4]) + '\u201D</i></span><span class="rowline"><span>Today</span><b>' + new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(now) + '</b></span>';
      }
function zoneNow(zone) {
        if (!zone) return new Date();
        try {
          var now = new Date();
          var parts = new Intl.DateTimeFormat("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric", hour12: false }).formatToParts(now);
          var p = {};
          for (var i = 0; i < parts.length; i++) { if (parts[i].type !== "literal") p[parts[i].type] = parseInt(parts[i].value, 10); }
          if (p.hour === 24) p.hour = 0;
          return new Date(p.year, p.month - 1, p.day, p.hour, p.minute, p.second || 0);
        } catch (e) { return new Date(); }
      }
function zoneOffset(zone, wall) {
        var utcMs = Date.UTC(wall.getFullYear(), wall.getMonth(), wall.getDate(), wall.getHours(), wall.getMinutes(), wall.getSeconds());
        return Math.round(((utcMs - Date.now()) / 3600000) * 4) / 4;
      }
function dtr(d) { return d * Math.PI / 180; }
function rtd(r) { return r * 180 / Math.PI; }
function dsin(d) { return Math.sin(dtr(d)); }
function dcos(d) { return Math.cos(dtr(d)); }
function dtan(d) { return Math.tan(dtr(d)); }
function dasin(x) { return rtd(Math.asin(x)); }
function dacos(x) { return rtd(Math.acos(x)); }
function datan(x) { return rtd(Math.atan(x)); }
function datan2(y, x) { return rtd(Math.atan2(y, x)); }
function fixAngle(a) { a = a - 360 * Math.floor(a / 360); return a < 0 ? a + 360 : a; }
function fixHour(a) { a = a - 24 * Math.floor(a / 24); return a < 0 ? a + 24 : a; }
function julian(y, m, d) {
        if (m <= 2) { y -= 1; m += 12; }
        var A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
        return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
      }
function sunPos(jd) {
        var D = jd - 2451545.0;
        var g = fixAngle(357.529 + 0.98560028 * D);
        var q = fixAngle(280.459 + 0.98564736 * D);
        var L = fixAngle(q + 1.915 * dsin(g) + 0.020 * dsin(2 * g));
        var e = 23.439 - 0.00000036 * D;
        var RA = fixHour(datan2(dcos(e) * dsin(L), dcos(L)) / 15);
        var decl = dasin(dsin(e) * dsin(L));
        var EqT = q / 15 - RA;
        return { decl: decl, EqT: EqT };
      }
function calcPrayer(lat, lng, date, tz) {
        var jd = julian(date.getFullYear(), date.getMonth() + 1, date.getDate()) - lng / (15 * 24);
        var sp = sunPos(jd);
        var mid = fixHour(12 - sp.EqT);
        function angleTime(angle, dir) {
          var cosH = (-dsin(angle) - dsin(lat) * dsin(sp.decl)) / (dcos(lat) * dcos(sp.decl));
          if (cosH < -1 || cosH > 1) return null;
          var H = dacos(cosH) / 15;
          return dir < 0 ? mid - H : mid + H;
        }
        var asrAngle = -datan(1 / (2 + dtan(Math.abs(lat - sp.decl))));
        var raw = {
          Fajr: angleTime(18, -1),
          Dhuhr: mid,
          Asr: angleTime(asrAngle, 1),
          Maghrib: angleTime(0.833, 1),
          Isha: angleTime(17, 1)
        };
        var out = {};
        for (var k in raw) { out[k] = raw[k] === null ? null : fixHour(raw[k] + tz - lng / 15); }
        return out;
      }
function fmtHour(h) {
        if (h === null || isNaN(h)) return "--:--";
        var H = Math.floor(h), M = Math.floor((h - H) * 60 + 0.5);
        if (M === 60) { M = 0; H = (H + 1) % 24; }
        var ap = H >= 12 ? "PM" : "AM";
        var h12 = H % 12; if (h12 === 0) h12 = 12;
        return h12 + ":" + (M < 10 ? "0" : "") + M + " " + ap;
      }
function paintPrayer(times, nowLoc, label) {
        var grid = document.getElementById("prayerGrid");
        if (!grid) return;
        var names = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
        var nowH = nowLoc.getHours() + nowLoc.getMinutes() / 60 + nowLoc.getSeconds() / 3600;
        var nextName = "Fajr";
        for (var i = 0; i < names.length; i++) {
          if (times[names[i]] !== null && times[names[i]] > nowH + 0.0001) { nextName = names[i]; break; }
        }
        var cards = grid.querySelectorAll(".prayer-card");
        for (var j = 0; j < cards.length; j++) {
          var n = cards[j].getAttribute("data-prayer");
          var tEl = cards[j].querySelector(".prayer-time");
          if (tEl) tEl.textContent = fmtHour(times[n]);
          cards[j].classList.toggle("next", n === nextName);
        }
        var note = document.getElementById("prayerNote");
        if (note) {
          var diff = times[nextName] - nowH; if (diff <= 0) diff += 24;
          var dh = Math.floor(diff), dm = Math.floor((diff - dh) * 60 + 0.5);
          note.textContent = label + " · Next prayer: " + nextName + " at " + fmtHour(times[nextName]) + " (in " + dh + "h " + dm + "m)" + (times[nextName] <= nowH ? " tomorrow" : "") + ".";
        }
      }
function runPrayer(lat, lng, tz, zone, label) {
        var nowLoc = zoneNow(zone);
        var useTz = zone ? zoneOffset(zone, nowLoc) : tz;
        var times = calcPrayer(lat, lng, nowLoc, useTz);
        paintPrayer(times, nowLoc, label);
        try { paintQibla(lat, lng, label); } catch (e) { /* Qibla must never break prayer times */ }
      }
function runCache() { runPrayer(prayerCache.lat, prayerCache.lng, prayerCache.tz, prayerCache.zone, prayerCache.label); }
function initPrayer() {
        if (!document.getElementById("prayerGrid") && !document.getElementById("qiblaArrow")) return;
        if (prayerCache) { runCache(); return; }
        var d = defaultPlace();
        if (!d) return; /* never let prayer setup break the page render */
        runPrayer(d.lat, d.lng, 0, d.zone, d.label);
        if (navigator.geolocation) {
          /* watchPosition, not a one-shot fix: if the visitor moves, the
             bearing is worked out again from the new spot, so the needle
             always matches the place the phone actually is. */
          var onPos = function (pos) {
            var la = pos.coords.latitude, ln = pos.coords.longitude;
            qiblaDbg.geoErr = ""; qiblaDbg.perm = "granted"; qiblaDebug();
            if (prayerCache && Math.abs(prayerCache.lat - la) < 0.0005 && Math.abs(prayerCache.lng - ln) < 0.0005) return;
            var tz = -new Date().getTimezoneOffset() / 60;
            prayerCache = { lat: la, lng: ln, tz: tz, zone: "", label: "Your location (" + la.toFixed(2) + ", " + ln.toFixed(2) + ")" };
            runCache();
          };
          var onErr = function (err) {
            var c = err && err.code;
            qiblaDbg.geoErr = c === 1 ? "code 1 — permission denied / iframe policy block" : c === 2 ? "code 2 — position unavailable" : c === 3 ? "code 3 — timeout" : "unknown error";
            qiblaDebug();
            if (!prayerCache) { var dd = defaultPlace(); if (dd) { prayerCache = { lat: dd.lat, lng: dd.lng, tz: 0, zone: dd.zone, label: dd.label }; } }
          };
          if (navigator.geolocation.watchPosition) {
            navigator.geolocation.watchPosition(onPos, onErr, { timeout: 8000, maximumAge: 30000 });
          } else {
            navigator.geolocation.getCurrentPosition(onPos, onErr, { timeout: 6000, maximumAge: 600000 });
          }
        }
      }
function defaultPlace() { return visitorTz === "Asia/Dhaka" ? PLACE_DHAKA : PLACE_NY; }

/* Gift Finder data — mirrors AMAZON_DEALS in index.html.
   Tuple: [name, benefit, image, amazonUrl, priceNow?, priceWas?].
   Prices printed ONLY where verified (Dec 9, 2026). */
var GF_PRODUCTS = [
  ["Apple AirPods Pro 3", "Active Noise Cancelling, live translation and heart-rate sensing in Apple's best everyday earbuds.", "assets/products/airpods-pro-3.jpg", "https://www.amazon.com/dp/B0FQFB8FMG?tag=findsmart0f-20"],
  ["Apple AirTag (2nd Generation)", "Clip it to keys, bags or a bike and track it from your iPhone with Precision Finding.", "assets/products/airtag.jpg", "https://www.amazon.com/dp/B0GJTFXNRX?tag=findsmart0f-20"],
  ["Apple Watch SE 3 (GPS, 40mm)", "Health, sleep and fitness tracking in Apple's best-value smartwatch.", "assets/products/apple-watch-se-3.jpg", "https://www.amazon.com/dp/B0HJ9ZNRKT?tag=findsmart0f-20", 199, 249],
  ["Oura Ring 5 (Silver)", "Sleep, fitness and readiness tracking from a smart ring you forget you are wearing.", "assets/products/oura-ring.jpg", "https://www.amazon.com/dp/B0GRK1N94H?tag=findsmart0f-20"],
  ["Kindle Paperwhite (16 GB, 2024)", "A 7-inch glare-free display, a waterproof body and a battery that lasts for weeks.", "assets/products/kindle-paperwhite.jpg", "https://www.amazon.com/dp/B0CFPJYX7P?tag=findsmart0f-20"],
  ["JBL Flip 7", "Portable, waterproof and loud — with 16 hours of playtime from one charge.", "assets/products/jbl-flip-7.jpg", "https://www.amazon.com/dp/B0DMV3BMGP?tag=findsmart0f-20"],
  ["Owala FreeSip Water Bottle (24 oz)", "Insulated stainless steel with a leakproof lid — sip through the straw or swig.", "assets/products/owala-freesip.jpg", "https://www.amazon.com/dp/B0BZYCJK89?tag=findsmart0f-20"],
  ["Stanley Quencher H2.0 Tumbler (40 oz)", "The 40 oz favourite with handle and straw — and it still fits a car cup holder.", "assets/products/stanley-quencher.jpg", "https://www.amazon.com/dp/B0CJZW65R3?tag=findsmart0f-20"],
  ["LANEIGE Lip Sleeping Mask (Berry)", "The overnight lip treatment with Vitamin C and shea butter — wake up to softer lips.", "assets/products/laneige-lip-mask.jpg", "https://www.amazon.com/dp/B07XXPHQZK?tag=findsmart0f-20", 24],
  ["GODONLIF Candle Warmer Lamp", "Flameless candle glow and scent — with a timer, dimmer and two bulbs included.", "assets/products/candle-warmer-lamp.jpg", "https://www.amazon.com/dp/B0CTJGJL2T?tag=findsmart0f-20"]
];
var GF_META = [
  { who: ["her", "him", "teen", "anyone"], need: ["tech", "music", "travel"] },
  { who: ["him", "teen", "anyone"], need: ["tech", "travel"] },
  { who: ["her", "him", "teen", "anyone"], need: ["tech", "fitness"] },
  { who: ["her", "him", "anyone"], need: ["fitness", "tech"] },
  { who: ["her", "him", "anyone"], need: ["home", "tech"] },
  { who: ["him", "teen", "anyone"], need: ["music", "travel", "home"] },
  { who: ["her", "him", "teen", "anyone"], need: ["fitness", "travel"] },
  { who: ["her", "teen", "anyone"], need: ["home", "travel", "fitness"] },
  { who: ["her", "anyone"], need: ["beauty", "home"] },
  { who: ["her", "anyone"], need: ["home", "beauty"] }
];
function giftCardHtml(p) {
  var price = p[4] ? '<div class="price"><b>$' + p[4] + '</b>' + (p[5] ? '<s>$' + p[5] + '</s>' : '') + '</div>' : '<span class="check-price">Check price on Amazon</span>';
  return '<article class="shop-card"><div class="deal-img"><img src="' + p[2] + '" alt="' + esc(p[0]) + '" loading="lazy" /></div><div class="cbody"><h4>' + esc(p[0]) + '</h4><p class="benefit">' + esc(p[1]) + '</p>' + price + '<a class="deal-btn" href="' + p[3] + '" target="_blank" rel="sponsored nofollow noopener">Buy on Amazon</a></div></article>';
}
function giftFinderHtml() {
  return '<div class="tool" aria-label="Gift finder">' +
    '<span class="cat">Gift Finder</span>' +
    '<h3 style="margin-top:6px;">Three questions. Three perfect gifts.</h3>' +
    '<p class="t-sub">Tell us who you are buying for and what they need — we match you with three picks from our verified Amazon product list. A price is shown only where it was verified; everything else honestly says Check price on Amazon.</p>' +
    '<div class="tool-grid c3">' +
      '<div><label class="t-label" for="gfWho">Who is it for?</label><select class="t-select" id="gfWho"><option value="anyone">Anyone</option><option value="her">For her</option><option value="him">For him</option><option value="teen">For a teen</option></select></div>' +
      '<div><label class="t-label" for="gfBudget">Budget?</label><select class="t-select" id="gfBudget"><option value="any">No limit</option><option value="25">Under $25</option><option value="100">Up to $100</option><option value="250">Up to $250</option></select></div>' +
      '<div><label class="t-label" for="gfNeed">What do they need?</label><select class="t-select" id="gfNeed"><option value="any">Surprise me</option><option value="beauty">Beauty &amp; self-care</option><option value="tech">Tech &amp; gadgets</option><option value="fitness">Health &amp; fitness</option><option value="home">Home &amp; cosy</option><option value="music">Music &amp; fun</option><option value="travel">Travel &amp; on the go</option></select></div>' +
    '</div>' +
    '<p style="margin:14px 0 0;"><button class="t-btn red" type="button" id="gfGo">Find my gifts</button></p>' +
    '<div class="shop-grid gf-grid" id="gfOut" style="margin-top:16px;"></div>' +
  '</div>';
}
function giftPicks(who, budget, need) {
  var scored = GF_PRODUCTS.map(function (p, i) {
    var m = GF_META[i], s = 0, over = false;
    if (need !== "any") s += (m.need.indexOf(need) !== -1 ? 3 : -2);
    if (who !== "anyone") s += (m.who.indexOf(who) !== -1 ? 2 : -1);
    if (budget !== "any" && p[4]) { if (p[4] <= +budget) { s += 2; } else { over = true; } }
    if (budget === "25" && !p[4]) s -= 2;
    return { p: p, s: s, over: over, i: i };
  });
  scored.sort(function (a, b) { return (b.s - a.s) || (a.i - b.i); });
  var picks = scored.filter(function (x) { return !x.over; }).slice(0, 3);
  if (picks.length < 3) picks = picks.concat(scored.filter(function (x) { return x.over; }).slice(0, 3 - picks.length));
  return picks.map(function (x) { return x.p; });
}
function initGiftFinder() {
  var out = document.getElementById("gfOut");
  if (!out) return;
  function go() {
    out.innerHTML = giftPicks(document.getElementById("gfWho").value, document.getElementById("gfBudget").value, document.getElementById("gfNeed").value).map(giftCardHtml).join("");
  }
  ["gfWho", "gfBudget", "gfNeed"].forEach(function (id) { var e = document.getElementById(id); if (e) e.addEventListener("change", go); });
  var btn = document.getElementById("gfGo");
  if (btn) btn.addEventListener("click", go);
  go();
}

/* deal images live one level up from these pages */
try { DEAL_ITEMS.forEach(function (it) { it[0] = "../../" + it[0]; }); } catch (e) {}
try { GF_PRODUCTS.forEach(function (p) { p[2] = "../../" + p[2]; }); } catch (e) {}
var GENMAP = {
 "today": todayOnlyHtml, "emergency-numbers": emergencyOnlyHtml, "daily-quiz": quizHtml,
 "prayer-times": prayerOnlyHtml, "qibla-direction": qiblaOnlyHtml, "festival-countdown": festivalHtml,
 "sleep-calculator": sleepHtml, "currency-converter": currencyToolHtml, "gold-price-calculator": goldToolHtml,
 "subscription-calculator": subsToolHtml, "freelance-income-calculator": freelanceToolHtml,
 "savings-goal-calculator": savingsToolHtml, "product-compare": compareOnlyHtml, "price-drops": dealsOnlyHtml,
 "jobs": jobsHtml, "qr-code-generator": qrHtml, "cv-maker": cvHtml, "zakat-calculator": zakatHtml,
 "rent-vs-buy-calculator": rentBuyHtml, "take-home-pay-calculator": takeHomeHtml,
 "ielts-cgpa-calculator": gradesHtml, "study-abroad-budget-calculator": abroadHtml,
 "calorie-calculator": calorieHtml, "due-date-calculator": dueDateHtml, "fact-check": factCheckHtml,
 "time-zone-converter": tzHtml, "remittance-calculator": remitHtml, "loan-emi-calculator": emiHtml,
 "visa-free-countries": visaHtml, "age-calculator": ageHtml, "discount-calculator": discountHtml,
 "bmi-calculator": bmiHtml, "unit-converter": unitHtml, "password-generator": passwordHtml,
 "my-countdown": myCountdownHtml, "word-of-the-day": wordHtml,
 "gift-finder": giftFinderHtml
};
var INITMAP = {
 "today": "initToday", "emergency-numbers": "initEmergency", "daily-quiz": "initQuiz",
 "festival-countdown": "initFestival", "sleep-calculator": "initSleep", "currency-converter": "initFx",
 "gold-price-calculator": "initGold", "subscription-calculator": "initSubs",
 "freelance-income-calculator": "initFreelance", "savings-goal-calculator": "initSavings",
 "product-compare": "initCompare", "qr-code-generator": "initQr", "cv-maker": "initCv",
 "zakat-calculator": "initZakat", "rent-vs-buy-calculator": "initRentBuy",
 "take-home-pay-calculator": "initTakeHome", "ielts-cgpa-calculator": "initGrades",
 "study-abroad-budget-calculator": "initAbroad", "calorie-calculator": "initCalorie",
 "due-date-calculator": "initDueDate", "fact-check": "initFactCheck", "time-zone-converter": "initTz",
 "remittance-calculator": "initRemit", "loan-emi-calculator": "initEmi", "visa-free-countries": "initVisa",
 "age-calculator": "initAge", "discount-calculator": "initDiscount", "bmi-calculator": "initBmi",
 "unit-converter": "initUnit", "password-generator": "initPassword", "my-countdown": "initMyCountdown",
 "word-of-the-day": "initWord",
 "gift-finder": "initGiftFinder"
};
/* ---- 3D demo scenes: each one acts out what its tool does ----
   Same scenes as the in-app hub (index.html). {medal} becomes the
   tool's icon in a floating 3D medal. FX numbers match the site's
   dated snapshot ($1 = ৳124.94 → $100 = ৳12,494, $500 = ৳62,468). */
var ICO = {
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z"/></svg>',
  quiz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.2 9a2.8 2.8 0 1 1 4.1 2.5c-.8.35-1.3.8-1.3 1.7"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z" fill="currentColor" stroke="none"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M2 17h20"/><path d="M6 10V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/></svg>',
  fx: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 10l-3 3 3 3"/><path d="M4 13h13"/><path d="M17 6l3 3-3 3"/><path d="M20 9H7"/></svg>',
  gold: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 16l3-6h4l-3 6z"/><path d="M13 16l3-6h4l-3 6z"/><path d="M8.5 20l2.2-4h4.6l2.2 4z"/></svg>',
  card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>',
  brief: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>',
  pig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.5-11 5 0 1.8 1 3 2 4-1 .7-1.3 2-1 3 .3.6 1 .5 2 0 1 .6 2.5 1 4.5 1 5 0 7-2.5 7-5 0-.7-.2-1.4-.5-2 .7-.5 1.5-1.4 1.5-3 0-1.3-1.1-2-2-2z"/><circle cx="7.5" cy="10.5" r="0.6" fill="currentColor"/></svg>',
  scale: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7l7-4 7 4"/><path d="M3 13l2-6 2 6a3.5 3.5 0 0 1-4 0z"/><path d="M17 13l2-6 2 6a3.5 3.5 0 0 1-4 0z"/><path d="M8 21h8"/></svg>',
  tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.6 2.6L21 11a2 2 0 0 1 0 2.8l-7.2 7.2a2 2 0 0 1-2.8 0L2.6 12.6A2 2 0 0 1 2 11.2V4a2 2 0 0 1 2-2h7.2a2 2 0 0 1 1.4.6z"/><circle cx="7.5" cy="7.5" r="0.8" fill="currentColor"/></svg>',
  qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM21 14v.01M14 21v.01M18 18h3v3h-3z"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h6"/></svg>',
  hand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.7-9A5.4 5.4 0 0 1 12 6.2 5.4 5.4 0 0 1 21.7 12c-2.2 4.4-9.7 9-9.7 9z"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-8 9 8"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/></svg>',
  wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 7H4a2 2 0 0 1 0-4h14v4"/><path d="M4 7v12a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1"/><circle cx="16.5" cy="14" r="0.6" fill="currentColor"/></svg>',
  cap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4L2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 9v5"/></svg>',
  plane: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22c4.4 0 7.5-3 7.5-7.3 0-3-2-5.4-3.6-7.2C14.4 5.8 13 4 13 2c-3 2-5.5 5-5.5 8.5-1-.6-1.8-1.6-2.3-2.8C4.6 9.4 4.5 11 4.5 12.7 4.5 18 7.6 22 12 22z"/></svg>',
  baby: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3.5c.8 1.6.6 3-.5 4"/><circle cx="9" cy="11" r="0.5" fill="currentColor"/><circle cx="15" cy="11" r="0.5" fill="currentColor"/><path d="M8.5 15.5c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8"/></svg>'
};
var ICONKEY = { "today": "sun", "emergency-numbers": "phone", "daily-quiz": "quiz", "prayer-times": "moon", "qibla-direction": "compass", "festival-countdown": "clock", "sleep-calculator": "bed", "currency-converter": "fx", "gold-price-calculator": "gold", "subscription-calculator": "card", "freelance-income-calculator": "brief", "savings-goal-calculator": "pig", "product-compare": "scale", "price-drops": "tag", "jobs": "brief", "qr-code-generator": "qr", "cv-maker": "doc", "zakat-calculator": "hand", "rent-vs-buy-calculator": "home", "take-home-pay-calculator": "wallet", "ielts-cgpa-calculator": "cap", "study-abroad-budget-calculator": "plane", "calorie-calculator": "flame", "due-date-calculator": "baby", "fact-check": "quiz", "time-zone-converter": "clock", "remittance-calculator": "fx", "loan-emi-calculator": "card", "visa-free-countries": "plane", "age-calculator": "sun", "discount-calculator": "tag", "bmi-calculator": "scale", "unit-converter": "scale", "password-generator": "card", "my-countdown": "clock", "word-of-the-day": "cap" };
var PLANE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/></svg>';
var QR_CELLS = (function () { var pat = [1,1,1,0,1, 1,0,1,1,0, 1,1,1,0,1, 0,1,0,1,1, 1,0,1,1,0], s = ""; for (var i = 0; i < pat.length; i++) s += '<i' + (pat[i] ? '' : ' class="o"') + ' style="--d:' + i + '"></i>'; return s + '<span class="scan"></span>'; })();
var PASS_DOTS = (function () { var s = ""; for (var i = 0; i < 8; i++) s += '<i style="--d:' + i + '"></i>'; return s; })();
var DEMOS = {
  "today": '{medal}<div class="dm-col left"><span class="dm-chip gold">Gregorian + Hijri date</span><span class="dm-chip">Moon phase · Season</span></div>',
  "emergency-numbers": '<span class="dm-pulse"><span class="dm-bignum">999</span></span><div class="dm-col left"><span class="dm-chip red">Police · Ambulance · Fire</span><span class="dm-chip">Your country · Tap to call</span></div>',
  "daily-quiz": '<span class="dm-flipcard"><span class="in"><span class="fc f">?</span><span class="fc b">\u2713</span></span></span><div class="dm-col left"><span class="dm-chip gold">5 questions</span><span class="dm-chip">Instant score</span></div>',
  "prayer-times": '<div class="dm-col"><span class="dm-moon"></span><span class="dm-pray"><span class="dm-chip sm" style="--d:0">Fajr</span><span class="dm-chip sm" style="--d:1">Dhuhr</span><span class="dm-chip sm" style="--d:2">Asr</span><span class="dm-chip sm" style="--d:3">Maghrib</span><span class="dm-chip sm" style="--d:4">Isha</span></span></div>',
  "qibla-direction": '<span style="position:relative;display:inline-flex;"><span class="dm-dial"><i class="n">N</i><i class="e">E</i><i class="s">S</i><i class="w">W</i><span class="dm-needle"></span></span><span class="dm-kaaba"></span></span><div class="dm-col left"><span class="dm-chip gold">Live compass</span><span class="dm-chip">Drag to turn it too</span></div>',
  "festival-countdown": '<div class="dm-col"><div class="dm-cells"><span class="dm-cell"><b>12</b><span>Days</span></span><span class="dm-cell"><b>08</b><span>Hours</span></span><span class="dm-cell"><b>41</b><span>Mins</span></span><span class="dm-cell tick"><b>59</b><span>Secs</span></span></div><span class="dm-chip gold">Next festival, ticking live</span></div>',
  "sleep-calculator": '<span class="dm-moon"></span><span><span class="dm-z" style="font-size:15px;">Z</span> <span class="dm-z" style="font-size:20px;animation-delay:.5s;">Z</span> <span class="dm-z" style="font-size:27px;animation-delay:1s;">Z</span></span><span class="dm-chip">90-minute cycles</span>',
  "currency-converter": '<span class="dm-chip dm-swap-a">$ 100</span><span class="dm-arrow">\u21c4</span><span class="dm-chip gold dm-swap-b">\u09f3 12,493.65</span>',
  "gold-price-calculator": '<div class="dm-col"><span class="dm-gold"><i></i><i></i></span><span class="dm-gold"><i></i></span><span class="dm-chip gold">24k · 22k · per bhori</span></div>',
  "subscription-calculator": '{medal}<div class="dm-col left"><span class="dm-chip">Netflix + Spotify + apps\u2026</span><span class="dm-chip gold">True monthly &amp; yearly cost</span></div>',
  "freelance-income-calculator": '<span class="dm-bars"><i style="height:18px;"></i><i style="height:32px;animation-delay:.25s;"></i><i style="height:46px;animation-delay:.5s;"></i></span><span class="dm-chip gold">$/hour \u2192 $/month</span>',
  "savings-goal-calculator": '<div class="dm-col"><span class="dm-chip gold">Goal \u09f3 50,000</span><span class="dm-progress"><i></i></span><span class="dm-chip green">Reached by a named month</span></div>',
  "product-compare": '<div class="dm-col"><span class="dm-balance"><span class="dm-beam"><span class="pan l dm-chip sm">Phone A</span><span class="pan r dm-chip sm">Phone B</span></span><span class="dm-post"></span></span><span class="dm-chip green">Cheaper one marked \u2713</span></div>',
  "price-drops": '<span class="dm-tag"><s>\u09f34,999</s>\u09f32,999</span><span class="dm-chip green dm-pop">\u221240% Price drop</span>',
  "jobs": '{medal}<span class="dm-jobs"><span class="trk"><span class="dm-chip gold">bdjobs — Bangladesh</span><span class="dm-chip">LinkedIn — Worldwide</span><span class="dm-chip">Upwork — Freelance</span></span></span>',
  "qr-code-generator": '<span class="dm-qr">' + QR_CELLS + '</span><div class="dm-col left"><span class="dm-chip gold">Colours · Logo · Frame</span><span class="dm-chip">Download PNG</span></div>',
  "cv-maker": '<span class="dm-doc"><span class="av" style="display:block;"></span><span class="hd" style="display:block;"></span><span class="ln" style="display:block;width:92%;"></span><span class="ln" style="display:block;width:78%;animation-delay:.3s;"></span><span class="ln" style="display:block;width:85%;animation-delay:.6s;margin-bottom:0;"></span></span><div class="dm-col left"><span class="dm-chip gold">Live preview</span><span class="dm-chip">Download &amp; print</span></div>',
  "zakat-calculator": '<span class="dm-coin">\u09f3</span><div class="dm-col left"><span class="dm-chip">Nisab checked for you</span><span class="dm-chip gold">Zakat due = 2.5%</span></div>',
  "rent-vs-buy-calculator": '{medal}<span class="dm-chip dm-swap-a">Rent</span><span class="dm-arrow">\u21c4</span><span class="dm-chip gold dm-swap-b">Buy</span>',
  "take-home-pay-calculator": '{medal}<div class="dm-col left"><span class="dm-chip">$70,000 salary</span><span class="dm-chip gold">Take-home after tax \u2192</span></div>',
  "ielts-cgpa-calculator": '{medal}<div class="dm-col left"><span class="dm-chip gold">IELTS Band 7.5</span><span class="dm-chip">CGPA \u2192 GPA · % · UK grade</span></div>',
  "study-abroad-budget-calculator": '<div class="dm-col"><span class="dm-row"><span class="dm-chip">Dhaka</span><span class="dm-route"></span><span class="dm-plane">' + PLANE_SVG + '</span><span class="dm-chip">London</span></span><span class="dm-chip gold">Full degree cost in \u09f3</span></div>',
  "calorie-calculator": '{medal}<div class="dm-col left"><span class="dm-chip">Rice + Egg + Chicken</span><span class="dm-chip gold">Total kcal on your plate</span></div>',
  "due-date-calculator": '{medal}<div class="dm-col left"><span class="dm-progress"><i></i></span><span class="dm-chip gold">Week 24 · Due date &amp; trimester</span></div>',
  "fact-check": '<span class="dm-flipcard"><span class="in"><span class="fc f">!</span><span class="fc b">\u2713</span></span></span><div class="dm-col left"><span class="dm-chip red">Viral claim?</span><span class="dm-chip green">Check before you share</span></div>',
  "time-zone-converter": '<span class="dm-clock"><span class="h"></span><span class="m"></span></span><div class="dm-col left"><span class="dm-chip gold">Dhaka 8:00 PM</span><span class="dm-chip">New York 9:00 AM</span></div>',
  "remittance-calculator": '<div class="dm-col"><span class="dm-row"><span class="dm-chip dm-swap-a">$ 500</span><span class="dm-arrow">\u2192</span><span class="dm-chip gold dm-swap-b">\u09f3 64,029.93</span></span><span class="dm-chip green sm">+ 2.5% govt incentive</span></div>',
  "loan-emi-calculator": '<span class="dm-bars"><i class="flat" style="height:48px;"></i><i class="flat" style="height:38px;animation-delay:.25s;"></i><i class="flat" style="height:28px;animation-delay:.5s;"></i><i class="flat" style="height:18px;animation-delay:.75s;"></i></span><span class="dm-chip gold">EMI · Interest · Balance</span>',
  "visa-free-countries": '{medal}<div class="dm-col left"><span class="dm-row"><span class="dm-chip gold">Visa-free list</span><span class="dm-stamp">VISA</span></span><span class="dm-chip">40+ countries, by passport</span></div>',
  "age-calculator": '<div class="dm-col"><div class="dm-cells"><span class="dm-cell"><b>27</b><span>Years</span></span><span class="dm-cell"><b>4</b><span>Months</span></span><span class="dm-cell"><b>12</b><span>Days</span></span></div><span class="dm-chip gold">+ days to next birthday</span></div>',
  "discount-calculator": '<span class="dm-tag">\u221230%</span><span class="dm-chip gold">\u09f32,000 \u2192 \u09f31,400</span>',
  "bmi-calculator": '<div class="dm-col"><span class="dm-gaugebar"><i></i></span><span class="dm-chip green">BMI 22.4 · Healthy</span></div>',
  "unit-converter": '<span class="dm-chip dm-swap-a">1 kg</span><span class="dm-arrow">\u21c4</span><span class="dm-chip gold dm-swap-b">2.2 lb</span><span class="dm-chip sm">Katha · Mon · \u00b0C</span>',
  "password-generator": '<div class="dm-col"><span class="dm-pass">' + PASS_DOTS + '</span><span class="dm-progress full"><i></i></span><span class="dm-chip green sm">Made on your device only</span></div>',
  "my-countdown": '<div class="dm-col"><div class="dm-cells"><span class="dm-cell"><b>45</b><span>Days</span></span><span class="dm-cell"><b>07</b><span>Hours</span></span><span class="dm-cell tick"><b>30</b><span>Secs</span></span></div><span class="dm-chip gold">Exam · Wedding · Your big day</span></div>',
  "word-of-the-day": '{medal}<div class="dm-col left"><span class="dm-chip gold">\u201cDiligent\u201d</span><span class="dm-chip">Bangla meaning + example</span></div>'
};
function demoStageHtml(slug, lg) {
  var s = DEMOS[slug] || '{medal}<span class="dm-chip gold">Free tool</span>';
  s = s.split("{medal}").join('<span class="dm-medal">' + (ICO[ICONKEY[slug]] || ICO.sun) + '</span>');
  return '<div class="demo-stage' + (lg ? ' lg' : '') + '" aria-hidden="true"><div class="demo-scene">' + s + '</div></div>';
}

/* ================= WORKBENCH ENGINE — the 3D is the work itself ============
   Each config binds a working 3D control to a tool's REAL inputs:
   dragging writes the value in and fires input/change, so the tool
   recalculates live. No decorative demo stage anywhere. */
function wxFire(el) {
  if (!el) return;
  var ev;
  try { ev = new Event("input", { bubbles: true }); } catch (e) { ev = document.createEvent("Event"); ev.initEvent("input", true, false); }
  el.dispatchEvent(ev);
  try { ev = new Event("change", { bubbles: true }); } catch (e) { ev = document.createEvent("Event"); ev.initEvent("change", true, false); }
  el.dispatchEvent(ev);
}
function wxHost(el) {
  var h = el;
  while (h && !(h.classList && h.classList.contains("tool"))) h = h.parentElement;
  return h || el.parentElement;
}
function wxPanel(host, key, title, hint) {
  if (host.querySelector('[data-wx="' + key + '"]')) return null;
  var p = document.createElement("div");
  p.className = "wx"; p.setAttribute("data-wx", key);
  p.innerHTML = '<p class="wx-title">' + title + '</p>' + (hint ? '<p class="wx-hint">' + hint + '</p>' : '');
  host.insertBefore(p, host.firstChild);
  return p;
}
/* -- drag slider (coin or handle) bound to a numeric input -- */
function wxSlider(host, cfg) {
  var input = document.getElementById(cfg.input);
  if (!input || input.type === "hidden") return;
  var panel = wxPanel(host, cfg.input, cfg.title, cfg.hint);
  if (!panel) return;
  var isCoin = cfg.skin !== "bar";
  var track = document.createElement("div");
  track.className = "wx-track" + (isCoin ? "" : " bar");
  track.setAttribute("role", "slider");
  track.setAttribute("aria-label", cfg.title);
  track.innerHTML = '<span class="wx-fill"></span>' + (isCoin ? '<span class="wx-coin">' + (cfg.glyph || "\u09f3") + '</span>' : '<span class="wx-handle"></span>');
  var foot = document.createElement("div"); foot.className = "wx-foot";
  var val = document.createElement("span"); val.className = "wx-val";
  foot.appendChild(val);
  panel.appendChild(track); panel.appendChild(foot);
  var fill = track.querySelector(".wx-fill"), knob = track.firstChild.nextSibling;
  function maxVal() {
    if (cfg.maxFrom) { var m = parseFloat((document.getElementById(cfg.maxFrom) || {}).value); if (m > cfg.min) return m; }
    return cfg.max;
  }
  function render() {
    var v = parseFloat(input.value) || 0, mx = maxVal();
    var pct = Math.max(0, Math.min(1, (v - cfg.min) / (mx - cfg.min || 1)));
    var w = track.clientWidth || 300;
    fill.style.width = (pct * 100) + "%";
    knob.style.transform = "translateX(" + (pct * w) + "px)" + (isCoin ? " rotateY(" + Math.round(pct * 720) + "deg)" : "");
    val.textContent = cfg.label + ": " + (cfg.fmt ? cfg.fmt(v) : (Math.round(v * 100) / 100).toLocaleString("en-US"));
    track.setAttribute("aria-valuenow", v);
  }
  function setFromEvent(e) {
    var r = track.getBoundingClientRect();
    var pct = Math.max(0, Math.min(1, (e.clientX - r.left) / (r.width || 1)));
    var mx = maxVal();
    var v = cfg.min + pct * (mx - cfg.min);
    if (cfg.step) v = Math.round(v / cfg.step) * cfg.step;
    input.value = (cfg.step && cfg.step < 1) ? v.toFixed(2) : Math.round(v);
    wxFire(input); render();
  }
  var dragging = false;
  track.addEventListener("pointerdown", function (e) { dragging = true; try { track.setPointerCapture(e.pointerId); } catch (err) {} setFromEvent(e); e.preventDefault(); });
  track.addEventListener("pointermove", function (e) { if (dragging) setFromEvent(e); });
  track.addEventListener("pointerup", function () { dragging = false; });
  track.addEventListener("pointercancel", function () { dragging = false; });
  input.addEventListener("input", render);
  if (cfg.maxFrom) { var mf = document.getElementById(cfg.maxFrom); if (mf) mf.addEventListener("input", render); }
  window.addEventListener("resize", render);
  render();
}
/* -- pointer drag for chips: drag to a slot, or tap to apply -- */
function wxChipDrag(chip, onDrop, onTap) {
  var startX = 0, startY = 0, ghost = null, moved = false, overEl = null;
  chip.addEventListener("pointerdown", function (e) {
    startX = e.clientX; startY = e.clientY; moved = false;
    chip.setPointerCapture && chip.setPointerCapture(e.pointerId);
  });
  chip.addEventListener("pointermove", function (e) {
    if (startX === 0 && startY === 0) return;
    var dx = e.clientX - startX, dy = e.clientY - startY;
    if (!moved && Math.abs(dx) + Math.abs(dy) > 8) {
      moved = true;
      ghost = chip.cloneNode(true);
      ghost.classList.add("wx-ghost");
      ghost.style.width = chip.offsetWidth + "px";
      document.body.appendChild(ghost);
    }
    if (moved && ghost) {
      ghost.style.left = (e.clientX - chip.offsetWidth / 2) + "px";
      ghost.style.top = (e.clientY - 20) + "px";
      ghost.style.transform = "perspective(500px) rotateY(" + Math.max(-24, Math.min(24, dx / 4)) + "deg) rotateX(" + Math.max(-18, Math.min(18, -dy / 5)) + "deg) scale(1.06)";
      var t = document.elementFromPoint(e.clientX, e.clientY);
      var slot = t && t.closest ? t.closest(".wx-slot") : null;
      if (overEl && overEl !== slot) overEl.classList.remove("over");
      overEl = slot;
      if (overEl) overEl.classList.add("over");
    }
  });
  function end(e) {
    if (ghost) { document.body.removeChild(ghost); ghost = null; }
    if (overEl) { overEl.classList.remove("over"); }
    if (moved && overEl) onDrop(overEl);
    else if (!moved) onTap();
    overEl = null; startX = 0; startY = 0; moved = false;
  }
  chip.addEventListener("pointerup", end);
  chip.addEventListener("pointercancel", end);
}
function wxChipsFromSelect(panel, select, renderChip) {
  var chips = document.createElement("div"); chips.className = "wx-chips";
  for (var i = 0; i < select.options.length; i++) {
    (function (opt) {
      var c = document.createElement("button");
      c.type = "button"; c.className = "wx-chip"; c.textContent = opt.text;
      renderChip(c, opt);
      chips.appendChild(c);
    })(select.options[i]);
  }
  panel.appendChild(chips);
  return chips;
}
/* -- configs: one working 3D control per tool -- */
var WX = [
  { key: "fx", anchor: "fxAmt", run: function (h) { wxSlider(h, { input: "fxAmt", min: 0, max: 1000, step: 1, glyph: "$", title: "Drag the coin", hint: "Drag the coin — the amount changes and the conversion updates instantly. The more the coin spins, the higher the amount.", label: "Amount" }); } },
  { key: "gold", anchor: "goldW", run: function (h) { wxSlider(h, { input: "goldW", min: 0, max: 10, step: 0.1, glyph: "\u2726", title: "Drag the gold coin", hint: "Drag the coin to change the weight — the gold price updates live.", label: "Weight" }); } },
  { key: "remit", anchor: "rmAmt", run: function (h) { wxSlider(h, { input: "rmAmt", min: 0, max: 2000, step: 5, glyph: "$", title: "Drag the coin", hint: "Set the amount you send with the coin — see live below how much Taka your family receives.", label: "You send" }); } },
  { key: "freelance", anchor: "flRate", run: function (h) { wxSlider(h, { input: "flRate", min: 0, max: 100, step: 1, glyph: "$", title: "Drag the coin", hint: "Raise or lower the hourly rate with the coin — weekly, monthly and yearly income update instantly.", label: "Rate / hour" }); } },
  { key: "subs", anchor: "subCost", run: function (h) { wxSlider(h, { input: "subCost", min: 0, max: 200, step: 1, glyph: "$", title: "Drag the coin", hint: "Set the monthly cost with the coin, then tap “Add subscription” to update the total.", label: "Monthly cost" }); } },
  { key: "zakat", anchor: "zkCash", run: function (h) { wxSlider(h, { input: "zkCash", min: 0, max: 1000000, step: 5000, title: "Drag the coin", hint: "Set cash in hand with the coin — the nisab check and zakat update live.", label: "Cash in hand" }); } },
  { key: "rentbuy", anchor: "rbPrice", run: function (h) { wxSlider(h, { input: "rbPrice", min: 50000, max: 1000000, step: 5000, glyph: "\u2302", title: "Drag the coin", hint: "Change the home price with the coin — the mortgage and rent-vs-buy verdict update live.", label: "Home price" }); } },
  { key: "takehome", anchor: "thSalary", run: function (h) { wxSlider(h, { input: "thSalary", min: 0, max: 300000, step: 1000, glyph: "$", title: "Drag the coin", hint: "Set your salary with the coin — see live what is left after tax.", label: "Yearly salary" }); } },
  { key: "emi", anchor: "emAmt", run: function (h) { wxSlider(h, { input: "emAmt", min: 0, max: 2000000, step: 5000, title: "Drag the coin", hint: "Change the loan amount with the coin — EMI and total interest update live.", label: "Loan amount" }); } },
  { key: "unit", anchor: "unAmt", run: function (h) { wxSlider(h, { input: "unAmt", min: 0, max: 100, step: 1, glyph: "\u2696", title: "Drag the coin", hint: "Set the amount with the coin — the conversion shows live below.", label: "Amount" }); } },
  { key: "abroad", anchor: "abTuition", run: function (h) { wxSlider(h, { input: "abTuition", min: 0, max: 80000, step: 500, glyph: "$", title: "Drag the coin", hint: "Change the tuition with the coin — the full degree cost in Taka updates live.", label: "Tuition / year" }); } },
  { key: "savings", anchor: "svHave", run: function (h) { wxSlider(h, { input: "svHave", min: 0, maxFrom: "svGoal", skin: "bar", title: "Drag the handle", hint: "Drag the bar handle — “already saved” changes, and you can see live how long until you reach your goal.", label: "Already saved" }); } },
  { key: "discount", anchor: "dcOff", run: function (h) { wxSlider(h, { input: "dcOff", min: 0, max: 90, step: 1, skin: "bar", title: "Drag the handle", hint: "Drag the handle to set the discount % — the pay and save amounts update live.", label: "Discount %", fmt: function (v) { return Math.round(v) + "%"; } }); } },
  { key: "bmi", anchor: "bmW", run: function (h) { wxSlider(h, { input: "bmW", min: 30, max: 150, step: 0.5, skin: "bar", title: "Drag the handle", hint: "Drag the handle to change your weight — the BMI gauge moves live.", label: "Weight (kg)" }); } },
  { key: "grades", anchor: "cgVal", run: function (h) { wxSlider(h, { input: "cgVal", min: 0, max: 5, step: 0.01, skin: "bar", title: "Drag the handle", hint: "Drag the handle to set your CGPA — percentage, GPA and UK grade update live.", label: "CGPA" }); } },
  { key: "duedate", anchor: "ddCycle", run: function (h) { wxSlider(h, { input: "ddCycle", min: 20, max: 45, step: 1, skin: "bar", title: "Drag the handle", hint: "Set the cycle length with the handle — the due date updates live.", label: "Cycle (days)", fmt: function (v) { return Math.round(v) + " days"; } }); } },
  { key: "password", anchor: "pwLen", run: function (h) { wxSlider(h, { input: "pwLen", min: 8, max: 40, step: 1, skin: "bar", title: "Drag the handle", hint: "Set the password length with the handle — then tap “Generate” to make a new password.", label: "Length", fmt: function (v) { return Math.round(v) + " characters"; } }); } },
  { key: "sleep", anchor: "sleepTime", run: function (h) {
      var input = document.getElementById("sleepTime"); if (!input) return;
      var panel = wxPanel(h, "sleepTime", "Drag the moon handle", "Drag the handle to set your sleep/wake time — the best 90-minute cycle times update live below.");
      if (!panel) return;
      var track = document.createElement("div"); track.className = "wx-track bar"; track.setAttribute("role", "slider"); track.setAttribute("aria-label", "Set time by dragging");
      track.innerHTML = '<span class="wx-fill"></span><span class="wx-handle"></span>';
      var foot = document.createElement("div"); foot.className = "wx-foot";
      var val = document.createElement("span"); val.className = "wx-val"; foot.appendChild(val);
      panel.appendChild(track); panel.appendChild(foot);
      var fill = track.querySelector(".wx-fill"), knob = track.querySelector(".wx-handle");
      var START = 17 * 60, SPAN = 12 * 60; /* 5 PM -> 5 AM */
      function toMin() { var p = (input.value || "07:00").split(":"); var m = (+p[0]) * 60 + (+p[1] || 0); if (m < START) m += 1440; return m; }
      function render() { var pct = Math.max(0, Math.min(1, (toMin() - START) / SPAN)); var w = track.clientWidth || 300; fill.style.width = (pct * 100) + "%"; knob.style.transform = "translateX(" + (pct * w) + "px)"; val.textContent = "Time: " + input.value; }
      function setE(e) { var r = track.getBoundingClientRect(); var pct = Math.max(0, Math.min(1, (e.clientX - r.left) / (r.width || 1))); var m = Math.round((START + pct * SPAN) % 1440); var hh = Math.floor(m / 60), mm = m % 60; input.value = (hh < 10 ? "0" : "") + hh + ":" + (mm < 10 ? "0" : "") + mm; wxFire(input); render(); }
      var dr = false;
      track.addEventListener("pointerdown", function (e) { dr = true; try { track.setPointerCapture(e.pointerId); } catch (err) {} setE(e); e.preventDefault(); });
      track.addEventListener("pointermove", function (e) { if (dr) setE(e); });
      track.addEventListener("pointerup", function () { dr = false; });
      track.addEventListener("pointercancel", function () { dr = false; });
      input.addEventListener("input", render); window.addEventListener("resize", render); render();
    } },
  { key: "compare", anchor: "cmpA", run: function (h) {
      var selA = document.getElementById("cmpA"), selB = document.getElementById("cmpB");
      if (!selA || !selB) return;
      var panel = wxPanel(h, "cmp", "Drag & drop to compare", "Drag a product chip into Slot A / Slot B to compare. Tapping a chip fills the first empty slot.");
      if (!panel) return;
      var slots = document.createElement("div"); slots.className = "wx-slots";
      slots.innerHTML = '<div class="wx-slot" data-slot="A"><span class="wx-slot-lbl">Slot A — drop here</span><span class="wx-slot-val"></span></div><span class="wx-vs">vs</span><div class="wx-slot" data-slot="B"><span class="wx-slot-lbl">Slot B — drop here</span><span class="wx-slot-val"></span></div>';
      panel.appendChild(slots);
      var slotEls = { A: slots.querySelector('[data-slot="A"]'), B: slots.querySelector('[data-slot="B"]') };
      function syncSlots() {
        [["A", selA], ["B", selB]].forEach(function (pair) {
          var el = slotEls[pair[0]], sel = pair[1];
          el.querySelector(".wx-slot-val").textContent = sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : "";
          el.classList.add("filled");
        });
        panel.querySelectorAll(".wx-chip").forEach(function (c) {
          c.classList.toggle("used", c.getAttribute("data-v") === selA.value || c.getAttribute("data-v") === selB.value);
        });
      }
      function apply(which, v) { var sel = which === "A" ? selA : selB; sel.value = v; wxFire(sel); syncSlots(); }
      wxChipsFromSelect(panel, selA, function (chip, opt) {
        chip.setAttribute("data-v", opt.value);
        wxChipDrag(chip, function (slot) { apply(slot.getAttribute("data-slot"), opt.value); },
          function () { apply(selA.value === opt.value || (selB.value !== opt.value && selA.value !== selB.value) ? "B" : "A", opt.value); });
      });
      panel.appendChild(slots);
      selA.addEventListener("change", syncSlots); selB.addEventListener("change", syncSlots);
      syncSlots();
    } },
  { key: "calorie", anchor: "calFood", run: function (h) {
      var sel = document.getElementById("calFood"), btn = document.getElementById("calAdd");
      if (!sel || !btn) return;
      var panel = wxPanel(h, "cal", "Drag food onto the plate", "Drop a food chip onto the plate to add it. Tapping adds it too — the calorie total updates live.");
      if (!panel) return;
      var slots = document.createElement("div"); slots.className = "wx-slots single";
      slots.innerHTML = '<div class="wx-slot"><span class="wx-slot-lbl">Your plate — drop food here</span><span class="wx-slot-val">\uD83C\uDF7D Drop / tap a food chip</span></div>';
      wxChipsFromSelect(panel, sel, function (chip, opt) {
        wxChipDrag(chip, function () { sel.value = opt.value; wxFire(sel); btn.click(); },
          function () { sel.value = opt.value; wxFire(sel); btn.click(); });
      });
      panel.appendChild(slots);
    } },
  { key: "visa", anchor: "vsPass", chipsSelect: true },
  { key: "tz", anchor: "tzFrom", chipsSelect: true },
  { key: "emg", anchor: "emgCountry", chipsSelect: true },
  { key: "abroadC", anchor: "abCountry", chipsSelect: true },
  { key: "factcheck", anchor: "fcClaim", run: function (h) {
      var input = document.getElementById("fcClaim"); if (!input) return;
      var panel = wxPanel(h, "fc", "Try an example claim", "Drag or tap an example chip to put it in the claim box — then tap “Search this claim” to check it.");
      if (!panel) return;
      var samples = ["Drinking hot water cures all diseases", "A famous celebrity has died today", "Government is giving free money to everyone"];
      var wrap = document.createElement("div"); wrap.className = "wx-chips";
      samples.forEach(function (s) {
        var c = document.createElement("button"); c.type = "button"; c.className = "wx-chip"; c.textContent = "\u201C" + s + "\u201D";
        wxChipDrag(c, function () { input.value = s; wxFire(input); input.focus(); }, function () { input.value = s; wxFire(input); input.focus(); });
        wrap.appendChild(c);
      });
      var slots = document.createElement("div"); slots.className = "wx-slots single";
      slots.innerHTML = '<div class="wx-slot"><span class="wx-slot-lbl">Claim box — drop an example here</span><span class="wx-slot-val">Drop / tap a chip</span></div>';
      panel.appendChild(wrap); panel.appendChild(slots);
    } },
  { key: "qr", anchor: "qrText", run: function (h) {
      var styleSel = document.getElementById("qrStyle"); if (!styleSel) return;
      var panel = wxPanel(h, "qr", "Paint the modules", "Drag your finger on the grid to draw modules — dense drawing sets Square style, medium sets Rounded, light sets Dots automatically. This is a style preview; the real QR is built below.");
      if (!panel) return;
      var grid = document.createElement("div"); grid.className = "wx-paint"; grid.setAttribute("aria-label", "Paint QR modules to choose a style");
      var cells = [];
      for (var i = 0; i < 49; i++) { var cell = document.createElement("i"); if ((i * 7 + 3) % 5 < 2) cell.className = "on"; grid.appendChild(cell); cells.push(cell); }
      panel.appendChild(grid);
      var foot = document.createElement("div"); foot.className = "wx-foot";
      var val = document.createElement("span"); val.className = "wx-val"; foot.appendChild(val);
      panel.appendChild(foot);
      function applyStyle() {
        var on = cells.filter(function (c) { return c.classList.contains("on"); }).length;
        var ratio = on / cells.length;
        var v = ratio > 0.55 ? "square" : (ratio > 0.3 ? "rounded" : "dots");
        styleSel.value = v; wxFire(styleSel);
        val.textContent = "Module style: " + styleSel.options[styleSel.selectedIndex].text;
      }
      var painting = false, paintVal = true;
      function paintAt(e) {
        var t = document.elementFromPoint(e.clientX, e.clientY);
        if (t && cells.indexOf(t) !== -1) { t.classList.toggle("on", paintVal); applyStyle(); }
      }
      grid.addEventListener("pointerdown", function (e) {
        var t = document.elementFromPoint(e.clientX, e.clientY);
        painting = true; paintVal = !(t && t.classList.contains("on"));
        try { grid.setPointerCapture(e.pointerId); } catch (err) {}
        paintAt(e); e.preventDefault();
      });
      grid.addEventListener("pointermove", function (e) { if (painting) paintAt(e); });
      grid.addEventListener("pointerup", function () { painting = false; });
      grid.addEventListener("pointercancel", function () { painting = false; });
      applyStyle();
    } },
  { key: "cv", anchor: "cvPreview", run: function (h) {
      var prev = document.getElementById("cvPreview"); if (!prev || prev.classList.contains("wx-tilt")) return;
      prev.classList.add("wx-tilt");
      var note = document.createElement("p"); note.className = "t-note";
      note.textContent = "Tip: drag the CV preview to spin it in 3D — it helps you see how it will look in print.";
      prev.parentNode.insertBefore(note, prev);
      var sx = 0, sy = 0, rx = 0, ry = -8, drag = false;
      prev.addEventListener("pointerdown", function (e) { drag = true; sx = e.clientX; sy = e.clientY; });
      window.addEventListener("pointermove", function (e) {
        if (!drag) return;
        ry = Math.max(-32, Math.min(32, ry + (e.clientX - sx) * 0.25));
        rx = Math.max(-16, Math.min(16, rx - (e.clientY - sy) * 0.15));
        sx = e.clientX; sy = e.clientY;
        prev.style.transform = "perspective(1000px) rotateY(" + ry + "deg) rotateX(" + rx + "deg)";
      });
      window.addEventListener("pointerup", function () { drag = false; });
    } },
  { key: "deals", anchor: null, run: function (h) {
      if (typeof DEAL_ITEMS === "undefined" || !document.querySelector(".deal-grid")) return;
      var panel = wxPanel(h, "deals", "Drag deals into your tray", "Drop deal chips into your tray — your total savings update live. Tapping a chip adds it too.");
      if (!panel) return;
      var chips = document.createElement("div"); chips.className = "wx-chips";
      var slots = document.createElement("div"); slots.className = "wx-slots single";
      slots.innerHTML = '<div class="wx-slot"><span class="wx-slot-lbl">Savings tray — drop deals here</span><span class="wx-slot-val">Empty tray</span></div>';
      var list = document.createElement("ul"); list.className = "wx-tray-list";
      var inTray = {};
      function money(s) { return parseFloat(String(s).replace(/[^0-9.]/g, "")) || 0; }
      function renderTray() {
        var total = 0, html = "";
        Object.keys(inTray).forEach(function (k) {
          var it = DEAL_ITEMS[+k], save = money(it[7]) - money(it[6]); total += save;
          html += "<li><span>" + esc(it[4]) + "</span><b>Save $" + save.toFixed(2) + "</b></li>";
        });
        list.innerHTML = html;
        slots.querySelector(".wx-slot-val").textContent = Object.keys(inTray).length ? "Total saving: $" + total.toFixed(2) : "Empty tray";
      }
      DEAL_ITEMS.forEach(function (it, i) {
        var c = document.createElement("button"); c.type = "button"; c.className = "wx-chip"; c.textContent = it[4];
        wxChipDrag(c, function () { inTray[i] = 1; c.classList.add("used"); renderTray(); },
          function () { if (inTray[i]) { delete inTray[i]; c.classList.remove("used"); } else { inTray[i] = 1; c.classList.add("used"); } renderTray(); });
        chips.appendChild(c);
      });
      panel.appendChild(chips); panel.appendChild(slots); panel.appendChild(list);
    } }
];
function wxChipsSelectRun(cfg) {
  return function (h) {
    var sel = document.getElementById(cfg.anchor);
    if (!sel) return;
    var panel = wxPanel(h, cfg.anchor, "Drag or tap to choose", "Drag a chip into the slot to change the selection — the tool updates instantly. Tapping works too.");
    if (!panel) return;
    var slots = document.createElement("div"); slots.className = "wx-slots single";
    slots.innerHTML = '<div class="wx-slot"><span class="wx-slot-lbl">Drop here</span><span class="wx-slot-val"></span></div>';
    var slotVal = slots.querySelector(".wx-slot-val");
    function sync() { slotVal.textContent = sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : ""; slots.querySelector(".wx-slot").classList.add("filled"); }
    wxChipsFromSelect(panel, sel, function (chip, opt) {
      wxChipDrag(chip, function () { sel.value = opt.value; wxFire(sel); sync(); },
        function () { sel.value = opt.value; wxFire(sel); sync(); });
    });
    panel.appendChild(slots);
    sel.addEventListener("change", sync); sync();
  };
}
function bindWorkbench() {
  for (var i = 0; i < WX.length; i++) {
    (function (cfg) {
      try {
        var anchorEl = cfg.anchor ? document.getElementById(cfg.anchor) : document.querySelector(".deal-grid");
        if (!anchorEl) return;
        var host = wxHost(anchorEl);
        if (!host) return;
        if (cfg.chipsSelect) wxChipsSelectRun(cfg)(host);
        else cfg.run(host);
      } catch (e) { /* a workbench must never break its tool */ }
    })(WX[i]);
  }
}

function renderCurrentTool() {
  /* No separate demo stage anywhere — the 3D lives inside each tool as
     working drag controls (bindWorkbench below). Card demo slots on the
     tools index stay empty and hidden. */
  var root = document.getElementById("tool-root");
  if (!root) return;
  var slug = root.getAttribute("data-tool");
  var gen = GENMAP[slug];
  if (typeof gen !== "function") { root.innerHTML = "<p>This tool could not be loaded.</p>"; return; }
  var body = "";
  try { body = gen(); } catch (e) { body = ""; }
  body = body.replace(/#\/tools\/([a-z0-9-]+)/g, "./$1.html")
             .replace(/href="#\/disclosure"/g, 'href="../../index.html#/disclosure"')
             .replace(/href="#\/"/g, 'href="../../index.html"');
  root.innerHTML = body;
  var initName = INITMAP[slug];
  if (initName && typeof window[initName] === "function") { try { window[initName](); } catch (e) {} }
  try { initPrayer(); } catch (e) {}
  try { bindWorkbench(); } catch (e) {}
}
renderCurrentTool();

/* ---- live FX: free public feed (open.er-api.com, no key needed) ----
   On success the shared FX_RATES object is updated in place. If the
   visitor has not typed or dragged anything yet, the tool re-renders so
   every baked-in rate string matches the live numbers; the rate notes
   are then rewritten as live with the feed's own update time. If the
   feed cannot load, the dated snapshot stays — and stays labelled. */
var toolTouched = false;
document.addEventListener("input", function () { toolTouched = true; }, true);
document.addEventListener("change", function () { toolTouched = true; }, true);
fetch("https://open.er-api.com/v6/latest/USD")
  .then(function (r) { return r.json(); })
  .then(function (d) {
    if (!d || d.result !== "success" || !d.rates) return;
    var changed = false;
    for (var k in FX_RATES) { if (d.rates[k]) { FX_RATES[k] = d.rates[k]; changed = true; } }
    if (!changed) return;
    var when = d.time_last_update_utc ? d.time_last_update_utc.replace(" GMT", " UTC") : "just now";
    if (!toolTouched) { try { renderCurrentTool(); } catch (e) {} }
    var notes = document.querySelectorAll(".fx-note");
    for (var i = 0; i < notes.length; i++) notes[i].textContent = "Live rates: open.er-api.com (mid-market), updated " + when + ". Your bank or money shop will quote its own rate.";
    var rn = document.getElementById("remitNote");
    if (rn) rn.textContent = "Mid-market live rate (open.er-api.com, updated " + when + "): 1 USD = " + fmtNum(FX_RATES.BDT, 2) + " BDT. Providers set their own rate and fee — compare the final Taka figure, not the advertised rate. The 2.5% incentive applies to remittance sent through official banking/mobile-banking channels.";
    var sn = document.getElementById("studyNote");
    if (sn) sn.textContent = "All amounts in USD per year — edit any figure to match your real offer letter. The BDT total uses the live rate (1 USD = " + fmtNum(FX_RATES.BDT, 2) + " BDT, open.er-api.com, updated " + when + ").";
    if (toolTouched) { var amt = document.getElementById("fxAmt"); if (amt) { try { amt.dispatchEvent(new Event("input", { bubbles: true })); } catch (e) {} } }
  })
  .catch(function () {});
