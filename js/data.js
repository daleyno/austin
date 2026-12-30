/* ==========================================================================
   AUSTIN ITINERARY DATA. Everything you would want to edit lives here.

   ENTRY FIELDS
     t      time as shown (Central unless tz is set)      tz   "PT"
     k      kind: wake walk drive ride meal coffee see shop hotel sky drinks
                  music swim airport car flight
     n, d   name, one-line description (from the PDF)
     state  confirmed | rsvp | optional | verify          (reservation sign)
     hold   "deadline"  time that cannot slip             (red sign)
     sky    [status, note]  along | leash | patio | turns | check   (only where she is with us)
     at     address         map  Apple Maps search text
     more   [[label, text], ...]                          (Details)
     links  [[label, url], ...]
     walk   miles that count towards the day; est:true when not map-measured
   ROUTE    {route:{...}} a walking route sign, placed above the entries it covers
   CHOICE   {choice:"id"}  a plan selector followed by the entries it controls
            part: "Afternoon" starts that part of the day at the selector

   Distances marked "measured" were routed on OpenStreetMap footpaths on
   28 and 30 Dec 2026. Everything else is an estimate and is labelled that way.
   ========================================================================== */
window.AUS = window.AUS || {};

AUS.STEPS_PER_MILE = 2200;

AUS.trip = {
  flights: [
    { code: "AA 1711", line: "American Airlines", from: ["LAX", "Los Angeles", "3:22 PM", "PT"], to: ["AUS", "Austin", "8:15 PM", "CT"], date: "Mon 28 Dec 2026" },
    { code: "AS 352", line: "Alaska Airlines", from: ["AUS", "Austin", "3:33 PM", "CT"], to: ["SEA", "Seattle", "6:19 PM", "PT"], date: "Sat 2 Jan 2027" }
  ]
};

AUS.days = [
/* ------------------------------------------------------------------ MONDAY */
{ id: "mon", num: 1, wk: "Mon", day: "Monday", dd: "28", date: "December 28, 2026",
  title: "Arrival & cocktails", place: "Los Angeles → Austin",
  glance: "Rental pickup, check-in and a nightcap.", key: "AA 1711 lands about 8:15 PM",
  intro: "AA 1711 from Los Angeles, the rental car, then a drink near home. All times are Central unless marked PT.",
  around: "Flight, then rental car", fixed: "National pickup at 9:00 PM",
  entries: [
    { t: "3:22 PM", tz: "PT", k: "flight", n: "Depart Los Angeles", d: "American Airlines AA 1711.", flight: 0 },
    { t: "8:15 PM", k: "airport", n: "Arrive in Austin", d: "Estimate. Scheduled arrival 8:23 PM." },
    { t: "8:30 PM", k: "airport", n: "Baggage claim", d: "Collect bags and take Sky outside.", sky: ["along", "First stop outside"] },
    { t: "8:50 PM", k: "walk", n: "Walk to National", d: "Cross through the garage.", walk: 0.2, est: true,
      more: [["Way there", "Leave the terminal and take one of the marked crosswalks across the garage to the Rental Car Facility."]] },
    { t: "9:00 PM", k: "car", n: "Pick up rental car", d: "Inspect the car and load luggage.", at: "3819 Presidential Blvd", map: "National Car Rental, 3819 Presidential Blvd, Austin, TX",
      links: [["National at AUS", "https://www.nationalcar.com/en/car-rental-locations/us/tx/austin-bergstrom-international-airport-65x2.html"]] },
    { t: "9:20 PM", k: "drive", n: "Drive to the Carpenter", d: "Allow 25 minutes.", at: "400 Josephine St", map: "Carpenter Hotel, 400 Josephine St, Austin, TX" },
    { t: "9:45 PM", k: "hotel", n: "Park and check in", d: "The Carpenter Hotel, your home for five nights.", at: "400 Josephine St", map: "Carpenter Hotel, 400 Josephine St, Austin, TX",
      more: [["Unloading", "Use the 15-minute space on Josephine Street, in front of the hotel."], ["Parking", "On site, $35 per night. Spaces are limited and first come, first served; one car per reservation. Metered street parking is nearby."], ["Sky", "Dogs stay free. The hotel supplies a bed and bowl."], ["Phone", "512-682-5300"], ["Address", "400 Josephine St, Austin, TX 78704"]],
      links: [["Hotel FAQ", "https://www.bunkhousehotels.com/carpenter-hotel/faq"]] },
    { t: "10:00 PM", k: "sky", n: "Settle Sky", d: "Unpack essentials and take a walk.", sky: ["along", "Evening walk"], walk: 0.3, est: true },
    { choice: "monbar" },
    { t: "11:45 PM", k: "hotel", n: "Back to the room", d: "Wind down for the night." },
    { t: "Midnight", k: "hotel", n: "Bed", d: "9 AM wake-up tomorrow." }
  ],
  late: { drop: ["Carpenters Hall, if check-in runs close to its 11 PM last call. Switch to Half Step.", "The nightcap altogether. Tomorrow starts at 9 AM."], protect: "The rental pickup and Sky’s walk before anyone goes out." },
  notes: [["Parking", "Use the 15-minute space on Josephine to unload. Parking is limited."]] },

/* ----------------------------------------------------------------- TUESDAY */
{ id: "tue", num: 2, wk: "Tue", day: "Tuesday", dd: "29", date: "December 29, 2026",
  title: "Waterfront & western wear", place: "Lady Bird Lake · South Congress · East Austin",
  glance: "Breakfast tacos, the Capitol, boots with Anna, Suerte and two-stepping.", key: "Suerte, 5:00 PM",
  intro: "Walk with Sky in the morning. Meet Anna on South Congress at 3:30 PM.",
  around: "On foot, then short drives and a rideshare", fixed: "Leave the shops at 4:10 PM · Suerte at 5:00 PM",
  entries: [
    { t: "9:00 AM", k: "wake", n: "Wake up", d: "Shower and get ready." },
    { route: { no: 1, name: "The waterfront", t: "10:00–11:30 AM", mi: 2.3, min: "about 50 min moving", counted: true, basis: "Measured on the map, without detours or photo stops.",
        stops: [["The Carpenter", "Carpenter Hotel, 400 Josephine St, Austin, TX"], ["Butler Shores", "Butler Shores, Austin, TX", "0.3 mi"], ["Auditorium Shores", "Auditorium Shores, Austin, TX", "0.6 mi"], ["Congress Avenue Bridge", "Congress Avenue Bridge, Austin, TX", "0.7 mi"], ["The Confluence", "The Confluence, Waterloo Greenway, Austin, TX", "0.5 mi"], ["88 Rainey St", "88 Rainey St, Austin, TX", "0.2 mi"]],
        note: "Follow posted detours near the Confluence. Allow time for photos.",
        more: [["Pace", "The schedule gives this 90 minutes, so there is roughly 40 minutes for pictures and Sky."], ["Ends at", "La Santa Barbacha, 88 Rainey St, at 11:30 AM."]],
        links: [["Whole route in Google Maps", "https://www.google.com/maps/dir/?api=1&origin=Carpenter+Hotel+Austin+TX&destination=88+Rainey+St+Austin+TX&waypoints=Butler+Shores+Austin+TX%7CAuditorium+Shores+Austin+TX%7CCongress+Avenue+Bridge+Austin+TX%7CThe+Confluence+Waterloo+Greenway+Austin+TX&travelmode=walking"]] } },
    { t: "10:00 AM", k: "walk", n: "Leave the Carpenter", d: "Start Sky’s walk on foot.", sky: ["along", "All morning"] },
    { t: "10:10 AM", k: "walk", n: "Butler Shores", d: "Join the waterfront trail.", map: "Butler Shores, Austin, TX" },
    { t: "10:25 AM", k: "see", n: "Auditorium Shores", d: "Photograph the skyline.", map: "Auditorium Shores, Austin, TX" },
    { t: "10:45 AM", k: "walk", n: "Congress Avenue Bridge", d: "Cross toward downtown.", map: "Congress Avenue Bridge, Austin, TX" },
    { t: "11:00 AM", k: "see", n: "Lady Bird Lake & Confluence", d: "Explore Waterloo Greenway.", map: "The Confluence, Waterloo Greenway, Austin, TX", more: [["Detours", "Follow the posted signs near the Confluence."]] },
    { t: "11:30 AM", k: "meal", n: "La Santa Barbacha", d: "Breakfast tacos at 88 Rainey St.", at: "88 Rainey St", map: "La Santa Barbacha, 88 Rainey St, Austin, TX" },
    { t: "Noon", k: "coffee", n: "Fleet Coffee", d: "Next door on Rainey.", at: "88 Rainey St", map: "Fleet Coffee, Rainey St, Austin, TX" },
    { choice: "capitol" },
    { t: "12:30 PM", k: "see", n: "Texas State Capitol", d: "Explore the grounds and architecture.", sky: ["turns", "One of you waits outside"], map: "Texas State Capitol, Austin, TX", more: [["Sky", "Take turns inside. One of you stays on the grounds with her."]] },
    { t: "1:45 PM", k: "drive", n: "Return to the Carpenter", d: "Allow time for the trip back." },
    { t: "2:00 PM", k: "hotel", n: "Downtime", d: "Freshen up for dinner." },
    { t: "3:00 PM", k: "drive", n: "Leave for South Congress", d: "Bring Sky.", sky: ["along", "Back at the hotel by 4:20"] },
    { route: { no: 2, name: "South Congress boots", t: "3:30–4:10 PM", mi: 0.1, min: "1–2 min between doors", counted: true, basis: "Measured on the map. Time inside the shops isn’t counted.",
        stops: [["Allens Boots", "Allens Boots, 1522 S Congress Ave, Austin, TX"], ["Tecovas", "Tecovas, 1500 S Congress Ave, Austin, TX", "0.1 mi"]],
        note: "Two shops on the same side of the street. Stop at 4:10 PM.",
        more: [["Split", "Twenty minutes at Allens, twenty at Tecovas."], ["If you need more time", "South Congress is back on the plan Thursday at 4:15 PM."]] } },
    { t: "3:30 PM", k: "shop", n: "Meet Anna at Allens Boots", d: "1522 S Congress Ave", sky: ["check", "Ask at the door before going in"], at: "1522 S Congress Ave", map: "Allens Boots, 1522 S Congress Ave, Austin, TX", more: [["Phone", "(512) 447-1413"]], links: [["Allens Boots", "https://www.allensboots.com/"]] },
    { t: "3:50 PM", k: "shop", n: "Tecovas", d: "1500 S Congress Ave", sky: ["check", "Ask at the door before going in"], at: "1500 S Congress Ave", map: "Tecovas, 1500 S Congress Ave, Austin, TX", more: [["Hours", "Monday to Saturday, 10 AM–8 PM. Holiday hours may vary."]], links: [["Tecovas South Congress", "https://www.tecovas.com/stores/austin-tx-south-congress"]] },
    { t: "4:10 PM", k: "drive", n: "Leave South Congress", d: "Head back to the Carpenter.", hold: "Shopping cutoff", why: "Leaving on time protects the 5 PM reservation." },
    { t: "4:20 PM", k: "hotel", n: "Drop Sky off", d: "Back at the hotel." },
    { t: "4:30 PM", k: "drive", n: "Leave for Suerte", d: "Allow 30 minutes for traffic." },
    { t: "5:00 PM", k: "meal", n: "Suerte with Anna", d: "Confirmed for three outdoors.", state: "confirmed", at: "1800 E 6th St", map: "Suerte, 1800 E 6th St, Austin, TX", more: [["Address", "1800 East 6th Street, Austin, TX 78702"], ["Text", "512-522-3031"]], links: [["Suerte", "https://www.suerteatx.com/"]] },
    { t: "6:45 PM", k: "drive", n: "Return to the Carpenter", d: "Head back after dinner." },
    { t: "7:00 PM", k: "sky", n: "Walk Sky and relax", d: "Change into western wear.", sky: ["along", "Evening walk"], walk: 0.3, est: true },
    { t: "8:15 PM", k: "ride", n: "Leave for Sagebrush", d: "Take a rideshare." },
    { t: "8:45 PM", k: "music", n: "Sagebrush", d: "Live country and two-stepping.", at: "5500 S Congress Ave", map: "Sagebrush, 5500 S Congress Ave, Austin, TX", more: [["Address", "5500 S Congress Ave, Austin, TX 78745"], ["Hours", "3 PM–2 AM daily."]], links: [["Sagebrush", "https://sagebrushtexas.com/"]] },
    { t: "10:30 PM", k: "ride", n: "Return to the hotel", d: "Wind down." }
  ],
  late: { drop: ["Fleet Coffee. Take it to go.", "The Capitol interior. See the grounds only.", "Tecovas. South Congress is on the plan again Thursday."], protect: "The 4:10 PM shopping cutoff, Sky’s 4:20 drop-off and Suerte at 5:00 PM." },
  notes: [["Walking route", "Follow posted detours near the Confluence. Allow time for photos."], ["Sky", "Take turns inside the Capitol."], ["Timing", "Keep 4:10 PM as the cutoff for shopping to protect the reservation."]] },

/* --------------------------------------------------------------- WEDNESDAY */
{ id: "wed", num: 3, wk: "Wed", day: "Wednesday", dd: "30", date: "December 30, 2026",
  title: "Waco & the Broken Spoke", place: "Austin → Waco → Temple → Austin",
  glance: "Magnolia with Sky, then live country at the Broken Spoke.", key: "Magnolia by day, music at 9 PM",
  intro: "A day at Magnolia with Sky, a slow evening back at the Carpenter, then live country music at the Broken Spoke.",
  around: "Rental car by day, then rideshare", fixed: "Leave Waco at 3:30 PM · Michael Monroe Goodman at 9:00 PM",
  entries: [
    { t: "10:00 AM", k: "wake", n: "Wake up", d: "Coffee, shower and a morning walk with Sky.", sky: ["along", "Before the drive"], walk: 0.3, est: true },
    { t: "11:00 AM", k: "drive", n: "Depart the Carpenter", d: "Allow about two hours for the drive to Waco.", sky: ["along", "With you all day"] },
    { choice: "takeaway", part: "Afternoon" },
    { t: "1:30 PM", k: "drive", n: "Arrive at the Silos", d: "Free lot at 9th and Webster.", map: "S 9th St and Webster Ave, Waco, TX", sky: ["leash", "Off the artificial lawn"], more: [["Parking", "Free lot at the corner of 9th Street and Webster Avenue. Street parking runs along 6th, 8th and Webster."], ["Dogs", "Welcome on the property, leashed and off the green artificial turf. Not permitted at ticketed events."], ["Hours", "Monday to Saturday, 9 AM–6 PM. Holiday hours may vary."]], links: [["Magnolia shops", "https://magnolia.com/pages/shops"], ["Dog policy at the Silos", "https://help.magnolia.com/hc/en-us/articles/31170271426452-Dog-Policy-at-the-Silos"]] },
    { route: { no: 1, name: "Around the Silos", t: "1:30–3:30 PM", mi: 0.9, min: "spread over two hours", counted: true, est: true, basis: "Estimate. The lot to the Silos is a measured 0.3 mi each way; the rest is moving between shops.",
        stops: [["9th & Webster lot", "S 9th St and Webster Ave, Waco, TX"], ["The Old Church", "Old Church, Magnolia Market at the Silos, Waco, TX", "0.3 mi"], ["Magnolia Market", "Magnolia Market, 601 Webster Ave, Waco, TX"], ["Magnolia Home", "Magnolia Home, Waco, TX"], ["No. 16", "Magnolia Market, 601 Webster Ave, Waco, TX"], ["Shops at the Silos", "Magnolia Market, 601 Webster Ave, Waco, TX"], ["Silos Baking Co.", "Silos Baking Co, Waco, TX"], ["Magnolia Press", "Magnolia Press, Waco, TX"], ["9th & Webster lot", "S 9th St and Webster Ave, Waco, TX", "0.3 mi"]],
        note: "Keep Sky leashed and off the artificial lawn.",
        more: [["Food stops", "Take turns going inside the bakery and the coffee shop. Staff can help if you ask."], ["Time check", "Be back at the car for 3:30 PM. Skip the bakery and coffee if the lines are long."]] } },
    { t: "1:40 PM", k: "see", n: "The Old Church", d: "Photograph the restored historic church.", map: "Old Church, Magnolia Market at the Silos, Waco, TX" },
    { t: "1:50 PM", k: "shop", n: "Magnolia Market", d: "Browse the main market and the Sale Shop downstairs.", at: "601 Webster Ave", map: "Magnolia Market, 601 Webster Ave, Waco, TX" },
    { t: "2:20 PM", k: "shop", n: "Magnolia Home", d: "Furniture, interiors and home accessories.", map: "Magnolia Home, Waco, TX" },
    { t: "2:45 PM", k: "shop", n: "No. 16 & Shops at the Silos", d: "Browse Chip’s shop and the surrounding boutiques.", map: "Magnolia Market, 601 Webster Ave, Waco, TX" },
    { t: "3:05 PM", k: "coffee", n: "Silos Baking Co. & Magnolia Press", d: "Something sweet, and coffee for the drive. Skip long lines.", sky: ["turns", "Not inside the bakery or coffee shop"], links: [["Silos Baking Co. in Apple Maps", "map:Silos Baking Co, Waco, TX"], ["Magnolia Press in Apple Maps", "map:Magnolia Press, Waco, TX"]] },
    { t: "3:30 PM", k: "drive", n: "Depart Waco", d: "Head south on I-35.", hold: "Firm departure", why: "Leaving on time protects the evening." },
    { t: "4:15 PM", k: "car", n: "Buc-ee’s, Temple", d: "Gas, road-trip snacks and a bathroom break for Sky.", sky: ["along", "Break outside"], at: "4155 N General Bruce Dr, Temple", map: "Buc-ee's, 4155 N General Bruce Dr, Temple, TX" },
    { t: "4:35 PM", k: "drive", n: "Depart Buc-ee’s", d: "Continue south toward Austin." },
    { t: "6–6:30 PM", k: "drive", n: "Return to the Carpenter", d: "Arrival depends on I-35 traffic." },
    { t: "6:30–7:00 PM", k: "walk", n: "Evening walk with Sky", d: "A relaxed neighborhood walk after the drive.", sky: ["leash", "Around the neighborhood"], walk: 0.7, est: true },
    { t: "7:00–7:30 PM", k: "hotel", n: "Hotel downtime", d: "Feed Sky, shower, decompress and change into western wear." },
    { t: "7:30–8:10 PM", k: "meal", n: "Carpenters Hall", d: "Cocktails and a light dinner at the hotel.", at: "400 Josephine St", map: "Carpenters Hall, 400 Josephine St, Austin, TX" },
    { t: "8:15 PM", k: "ride", n: "Uber to Broken Spoke", d: "Leave the rental car at the hotel." },
    { t: "8:30 PM", k: "drinks", n: "Arrive at Broken Spoke", d: "Grab a drink, settle in and catch the end of the two-step lessons.", at: "3201 S Lamar Blvd", map: "Broken Spoke, 3201 S Lamar Blvd, Austin, TX", more: [["Lessons", "8–9 PM, Wednesday to Saturday."], ["Doors", "The dance hall opens at 7:15 PM."]], links: [["Broken Spoke calendar", "https://www.brokenspokeaustintx.net/events-calendar"]] },
    { t: "9:00 PM", k: "music", n: "Michael Monroe Goodman", d: "Live in the Broken Spoke dance hall. Traditional honky-tonk, classic country and ’90s country influences.", hold: "Fixed event", why: "The rest of the evening is planned around this." },
    { t: "11:00 PM", k: "ride", n: "Return to the Carpenter", d: "Take an Uber. Leave whenever you’re ready." }
  ],
  late: { drop: ["The lines at Silos Baking Co. and Magnolia Press.", "Time at Buc-ee’s. Keep it to gas and Sky’s break.", "A full dinner at the hotel. Order something quick at Carpenters Hall."], protect: "The 3:30 PM departure from Waco, and Michael Monroe Goodman at 9 PM." },
  notes: [["At the Silos", "Keep Sky leashed and off the artificial lawn."], ["Food stops", "Take turns going inside Magnolia Take Away, the bakery and the coffee shop."], ["Broken Spoke", "The music starts at 9 PM. Leave the rental car at the hotel."]] },

/* ---------------------------------------------------------------- THURSDAY */
{ id: "thu", num: 4, wk: "Thu", day: "Thursday", dd: "31", date: "December 31, 2026",
  title: "New Year’s Eve", place: "Zilker · South Congress · Auditorium Shores", burst: true,
  glance: "Poolside cocktails, dinner with Anna and fireworks over Austin.", key: "Fireworks at midnight",
  intro: "A swim, South Congress and dinner with Anna before the midnight countdown.",
  around: "Rental car by day, on foot after 10:45 PM", fixed: "Elizabeth Street Café at 6:00 PM",
  entries: [
    { t: "9:00 AM", k: "wake", n: "Wake up", d: "Take the morning slowly." },
    { route: { no: 1, name: "Zilker Park", t: "9:45–10:30 AM", mi: 1.0, min: "about 45 min at Sky’s pace", counted: true, est: true, basis: "Estimate for an easy loop. The plan sets no fixed path.",
        stops: [["Zilker Park", "Zilker Metropolitan Park, Austin, TX"], ["Back to the car", "Zilker Metropolitan Park, Austin, TX"]],
        note: "A loose loop with Sky. Be back at the car by 10:30 AM.", more: [["Shape", "Walk out for about 20 minutes, then turn around."]] } },
    { t: "9:45 AM", k: "walk", n: "Zilker Park", d: "Morning walk with Sky.", sky: ["leash", "Morning walk"], map: "Zilker Metropolitan Park, Austin, TX" },
    { t: "10:30 AM", k: "drive", n: "Drive to Noble Joe", d: "Head toward East Riverside." },
    { t: "10:45 AM", k: "coffee", n: "Noble Joe Coffee Co.", d: "Coffee by the lake.", map: "Noble Joe Coffee Co, East Riverside, Austin, TX", sky: ["check", "Check pet access"] },
    { t: "11:15 AM", k: "drive", n: "Drive to Loro", d: "South Lamar location." },
    { t: "11:35 AM", k: "meal", n: "Loro Asian Smokehouse", d: "Walk-in patio brunch with Sky.", sky: ["patio", "Dog-friendly patio"], at: "2115 S Lamar Blvd", map: "Loro, 2115 S Lamar Blvd, Austin, TX", more: [["Seating", "Walk-in. No reservation needed."], ["Hours", "Sunday to Thursday, 11 AM–10 PM. Check for holiday changes."], ["Phone", "512-916-4858"]], links: [["Loro South Lamar", "https://www.loroeats.com/locations/austin/south-lamar/"]] },
    { t: "12:50 PM", k: "drive", n: "Back to the Carpenter", d: "Change for the pool." },
    { choice: "pool" },
    { t: "3:15 PM", k: "hotel", n: "Shower and change", d: "Get ready for South Congress." },
    { t: "4:00 PM", k: "drive", n: "Head to South Congress", d: "Allow time for holiday traffic.", more: [["Closures", "West Riverside Drive is closed from Lee Barton Drive to South First Street, 9 AM–1 AM. Go around it."]] },
    { route: { no: 2, name: "South Congress", t: "4:15–5:20 PM", mi: 0.6, min: "about 15 min moving", counted: true, est: true, basis: "Estimate for up and back. One way is a measured 0.3 mi.",
        stops: [["STAG Provisions", "STAG Provisions, 1423 S Congress Ave, Austin, TX"], ["Hotel San José", "Hotel San Jose, 1316 S Congress Ave, Austin, TX"], ["1500 block", "1500 S Congress Ave, Austin, TX"], ["Back to the start", "STAG Provisions, 1423 S Congress Ave, Austin, TX"]],
        note: "Shopping and photographs. Leave at 5:20 PM.",
        more: [["Worth noting", "You pass Hotel San José, where the party is tonight."], ["Protects", "Feeding Sky and the 6 PM reservation."]] } },
    { t: "4:15 PM", k: "shop", n: "STAG Provisions", d: "Menswear at 1423 S Congress Ave.", at: "1423 S Congress Ave", map: "STAG Provisions, 1423 S Congress Ave, Austin, TX", more: [["Hours", "Thursday, 10 AM–7 PM. Check for holiday changes."], ["Phone", "(512) 373-7824"]], links: [["STAG Austin", "https://stagprovisions.com/pages/austin-texas-location-page"]] },
    { t: "4:45 PM", k: "shop", n: "Walk South Congress", d: "Shopping and photographs." },
    { t: "5:20 PM", k: "drive", n: "Return to the Carpenter", d: "Feed Sky and freshen up." },
    { t: "5:45 PM", k: "drive", n: "Leave for dinner", d: "Bring Sky to the patio.", sky: ["along", "To dinner"] },
    { t: "6:00 PM", k: "meal", n: "Elizabeth Street Café", d: "Confirmed for three outdoors with Anna.", state: "confirmed", sky: ["patio", "With you on the patio"], at: "1501 S 1st St", map: "Elizabeth Street Cafe, 1501 S 1st St, Austin, TX", more: [["Address", "1501 South First Street, Austin, TX 78704"], ["Phone", "(512) 291-2881"]], links: [["Elizabeth Street Café", "https://elizabethstreetcafe.com/austin"]] },
    { t: "7:45 PM", k: "hotel", n: "Back to the Carpenter", d: "Drop Sky off at the hotel." },
    { t: "8:30 PM", k: "music", n: "Hotel San José with Anna", d: "Pump the Jam. Free with RSVP.", state: "rsvp", at: "1316 S Congress Ave", map: "Hotel San Jose, 1316 S Congress Ave, Austin, TX", more: [["RSVP", "Free, for three. Check entry before going."], ["Party", "8 PM–1 AM, with DJs Tad Aggin and Planet Dev."]], links: [["RSVP on Eventbrite", "https://www.eventbrite.com/e/pump-the-jam-tickets-2005993242789"]] },
    { route: { no: 3, name: "To the fireworks and home", t: "10:45 PM–12:20 AM +", mi: 1.7, min: "about 20 min there, 15 min back, plus crowds", counted: true, basis: "Measured on the map before event detours. Expect it to run longer.",
        stops: [["Hotel San José", "Hotel San Jose, 1316 S Congress Ave, Austin, TX"], ["Auditorium Shores", "Auditorium Shores, 900 W Riverside Dr, Austin, TX", "1.0 mi"], ["The Carpenter", "Carpenter Hotel, 400 Josephine St, Austin, TX", "0.7 mi"]],
        note: "The trail through the event is closed. Use the designated gates.",
        more: [["Trail", "The south-shore trail closes at 4:30 PM, from just east of South Lamar to the South First Street Bridge."], ["Streets", "West Riverside Drive is closed 9 AM–1 AM and South First Street 8 PM–1 AM, both near the event."], ["Gates", "There is an East and a West entrance."]],
        links: [["Event map & rules", "https://austinnewyear.com/"]] } },
    { t: "10:45 PM", k: "walk", n: "Walk to Auditorium Shores", d: "Allow for crowds and entry checks.", at: "900 W Riverside Dr", map: "Auditorium Shores, 900 W Riverside Dr, Austin, TX",
      alert: [["Cameras", "No removable-lens cameras. Leave the Fuji if that applies."], ["Bags", "Clear bag up to 14 × 14 × 6 in. Small clutch up to 5 × 9 × 1.5 in."]],
      more: [["Admission", "Free and open to all. Every bag is searched; arriving without one is quickest."], ["Leave behind", "Glass, outside alcohol, sparklers and backpacks with frames."], ["On stage", "Shakey Graves, 10:35–11:45 PM and 12:15–12:30 AM."]], links: [["Event map & rules", "https://austinnewyear.com/"]] },
    { t: "11:30 PM", k: "see", n: "Find a viewing spot", d: "Look toward the downtown skyline." },
    { t: "Midnight", k: "see", n: "Happy New Year, 2027!", d: "Countdown and fireworks.", burst: true },
    { t: "12:20 AM", tz: "Fri 1 Jan", k: "walk", n: "Walk back to the hotel", d: "Follow posted pedestrian detours." }
  ],
  late: { drop: ["Noble Joe. Go straight to Loro.", "The second hour at the pool.", "The South Congress stroll. Keep STAG only.", "The party. Go straight to Auditorium Shores."], protect: "Elizabeth Street Café at 6:00 PM, Sky’s 7:45 drop-off and enough time to clear the gates before midnight." },
  notes: [["Entry rules", "No removable-lens cameras. Leave the Fuji if that applies."], ["Bags", "Clear bag up to 14 × 14 × 6 in. Small clutch up to 5 × 9 × 1.5 in."], ["Walking", "The trail through the event is closed. Use the designated gates."]] },

/* ------------------------------------------------------------------ FRIDAY */
{ id: "fri", num: 5, wk: "Fri", day: "Friday", dd: "01", date: "January 1, 2027",
  title: "Polar dip & Lockhart", place: "Austin → Lockhart → East Austin",
  glance: "The SOS Polar Bear Splash, barbecue in Lockhart and a honky-tonk night in East Austin.", key: "10 AM plunge, 8 PM honky-tonk",
  intro: "A New Year’s plunge at Barton Springs, barbecue and murals in Lockhart, then tacos and a honky-tonk in East Austin.",
  around: "On foot, rental car to Lockhart, then rideshare", fixed: "Group jump about 10 AM · Leave Lockhart at 4 PM",
  entries: [
    { route: { no: 1, name: "Barton Springs and back", t: "9:15–9:35 AM", mi: 1.8, min: "about 18 min each way", counted: true, basis: "Measured on the map, 0.9 mi each way.",
        stops: [["The Carpenter", "Carpenter Hotel, 400 Josephine St, Austin, TX"], ["Barton Springs Pool, north entrance", "2201 William Barton Dr, Austin, TX", "0.9 mi"], ["The Carpenter", "Carpenter Hotel, 400 Josephine St, Austin, TX", "0.9 mi"]],
        note: "Bring towels and a change of clothes. Walk back the same way after the plunge.", more: [["Protects", "The 10 AM group jump and the 11:30 AM drive to Lockhart."]] } },
    { t: "9:15 AM", k: "walk", n: "Walk to Barton Springs Pool", d: "Head for the north entrance.", at: "2201 William Barton Dr", map: "2201 William Barton Dr, Austin, TX" },
    { t: "10:00 AM", k: "swim", n: "SOS Polar Bear Splash", d: "Austin’s New Year’s Day group plunge. Free.", key: true, sky: ["turns", "She can’t go inside the pool grounds"], at: "Barton Springs Pool, 2201 William Barton Dr", map: "Barton Springs Pool, 2201 William Barton Dr, Austin, TX",
      more: [["Group jump", "Around 10 AM, with lifeguards on duty."], ["Water", "Typically 68–70°F."], ["Bring", "Towels and a change of clothes."], ["Sky", "Dogs can’t enter the fenced pool grounds. If she comes, take turns in the water."]], links: [["SOS Polar Bear Splash", "https://www.sosalliance.org/news/barton-springs-nyd-polar-bear-splash-rings-in-2027-with-soup-costumes-community"]] },
    { t: "10:30–11:30 AM", k: "hotel", n: "Return to the Carpenter", d: "Shower, change, get Sky ready and pack water for the day." },
    { t: "11:30 AM", k: "drive", n: "Drive to Lockhart", d: "Go direct. Allow 45 to 55 minutes.", sky: ["along", "With you for the afternoon"] },
    { t: "12:15–1:30 PM", k: "meal", n: "Original Black’s Barbecue", d: "The original family-run smokehouse, open since 1932.", key: true, sky: ["patio", "Dog-friendly outdoor patio"], at: "215 N Main St, Lockhart", map: "Black's Barbecue, 215 N Main St, Lockhart, TX",
      order: [["Order", "Brisket, homemade sausage and sides"]],
      more: [["In line", "Take turns ordering while one of you sits with Sky. Allow extra time for the holiday lunch rush."], ["Friday hours", "10 AM–8:30 PM."], ["New Year’s Day", "The restaurant’s site lists regular hours."], ["Phone", "512-398-2712"]], links: [["Black’s in Lockhart", "https://www.blacksbbq.com/locations/lockhart"]] },
    { route: { no: 2, name: "Historic Lockhart", t: "1:30–2:15 PM", mi: 0.4, min: "about 8 min moving, plus photos", counted: true, basis: "Measured on the map, stop to stop from Black’s to Chaparral Coffee. The optional stops add a block or two.",
        stops: [["Original Black’s Barbecue", "Black's Barbecue, 215 N Main St, Lockhart, TX"], ["Caldwell County Courthouse", "Caldwell County Courthouse, 110 S Main St, Lockhart, TX"], ["Welcome to Lockhart mural", "201 S Main St, Lockhart, TX"], ["Old Pal Texas Tavern", "Old Pal Texas Tavern, 100 E Market St, Lockhart, TX"], ["BBQ Capital mural", "S Commerce St and E Market St, Lockhart, TX"], ["Chaparral Coffee", "Chaparral Coffee, 106 E Market St, Lockhart, TX"]],
        note: "Keep Sky on leash and use the public sidewalks.", more: [["Optional", "Smitty’s Market and the Dr. Eugene Clark Library, exterior photos only."]] } },
    { t: "1:30–2:15 PM", k: "see", n: "Lockhart photo walk", d: "The courthouse, two murals and vintage signs around the square.", sky: ["leash", "On the public sidewalks"], map: "Caldwell County Courthouse, 110 S Main St, Lockhart, TX",
      more: [["Courthouse", "110 S Main St. Historic stone façade and ornate roofline. Exterior only. Restoration is funded, and whether scaffolding is up isn’t confirmed."], ["Vintage mural", "“Welcome to Lockhart, The Bar-B-Que Capital of Texas.” North wall of the Henderson Building, 201 S Main St at Market St."], ["Color mural", "The BBQ Capital mural, southeast corner of S Commerce St and E Market St."], ["Old Pal", "Old Pal Texas Tavern, 100 E Market St. Vintage corner signage and architectural details."], ["Optional", "Smitty’s Market, 208 S Commerce St, and the Dr. Eugene Clark Library, 217 S Main St. Exterior photos only."]],
      links: [["Smitty’s Market", "map:Smitty's Market, 208 S Commerce St, Lockhart, TX"], ["Clark Library", "map:Dr. Eugene Clark Library, 217 S Main St, Lockhart, TX"]] },
    { t: "2:15–2:45 PM", k: "coffee", n: "Chaparral Coffee", d: "Mexican mocha or espresso on the patio.", state: "verify", stateText: "Check holiday hours", sky: ["patio", "Dog-friendly patio"], at: "106 E Market St, Lockhart", map: "Chaparral Coffee, 106 E Market St, Lockhart, TX", more: [["Regular hours", "7 AM–7 PM."], ["New Year’s Day", "Hours aren’t confirmed. Skip this stop if it’s closed."]], links: [["Chaparral Coffee", "https://chaparrallockhart.com/"]] },
    { t: "2:45–4:00 PM", k: "shop", n: "Vintage shops on the square", d: "Pick from six, all within a few blocks.", state: "optional", sky: ["turns", "Where she isn’t allowed in"],
      more: [["New Year’s Day", "Hours aren’t confirmed for any of these. See who’s open."], ["The Attic", "119A N Main St. Curated antiques, design objects and vintage finds."], ["Potter’s Field Vintage", "117 E Walnut St. Vintage clothing."], ["Made for Walkin’", "209 E Market St. Vintage cowboy boots and antiques."], ["Fringe House Vintage", "111 E San Antonio St. Vintage clothing and homeware."], ["Golden Hour / Colossus Books", "115 W San Antonio St. Vintage, books and lifestyle goods."], ["Get Lucky Gallery", "113 S Main St. Handmade goods and contemporary Texas art."]],
      links: [["The Attic", "map:The Attic, 119A N Main St, Lockhart, TX"], ["Potter’s Field", "map:Potter's Field Vintage, 117 E Walnut St, Lockhart, TX"], ["Made for Walkin’", "map:Made for Walkin', 209 E Market St, Lockhart, TX"], ["Fringe House", "map:Fringe House Vintage, 111 E San Antonio St, Lockhart, TX"], ["Golden Hour", "map:Golden Hour, 115 W San Antonio St, Lockhart, TX"], ["Get Lucky", "map:Get Lucky Gallery, 113 S Main St, Lockhart, TX"]] },
    { t: "4:00 PM", k: "drive", n: "Drive back to Austin", d: "Aim to reach the Carpenter around 4:50 PM.", hold: "Firm departure", why: "Leaving on time protects the sunset walk and dinner." },
    { route: { no: 3, name: "Lady Bird Lake at sunset", t: "5:00–5:40 PM", mi: 1.5, min: "about 40 min with Sky", counted: true, est: true, basis: "Estimate for an out-and-back. Butler Shores is a measured 0.3 mi from the hotel.",
        stops: [["The Carpenter", "Carpenter Hotel, 400 Josephine St, Austin, TX"], ["Butler Shores", "Butler Shores, Austin, TX", "0.3 mi"], ["South shore of Lady Bird Lake", "Ann and Roy Butler Hike-and-Bike Trail, Austin, TX"], ["The Carpenter", "Carpenter Hotel, 400 Josephine St, Austin, TX"]],
        note: "Sunset and the skyline. No need for the full loop.", more: [["Turn back", "Around 5:20 PM, to be at the hotel by 5:40."]] } },
    { t: "5:00–5:40 PM", k: "walk", n: "Waterfront walk with Sky", d: "Toward Butler Shores, then along the south shore.", sky: ["leash", "Evening walk"], map: "Butler Shores, Austin, TX" },
    { t: "5:40–6:15 PM", k: "hotel", n: "Hotel reset", d: "Feed Sky, settle her in at the hotel and change for dinner." },
    { t: "6:15 PM", k: "ride", n: "Leave for De Nada", d: "Take a rideshare to East Austin." },
    { t: "6:30 PM", k: "meal", n: "De Nada Cantina", d: "Blue-corn tacos and margaritas at the East Austin original.", key: true, state: "verify", stateText: "Not booked yet", at: "4715 E Cesar Chavez St", map: "De Nada Cantina, 4715 E Cesar Chavez St, Austin, TX",
      more: [["To book", "A table for two at 6:30 PM. No reservation has been made."], ["Availability", "On Dec 30, OpenTable showed indoor tables every 15 minutes from 6 to 8 PM."], ["Patio", "Dog-friendly. Whether patio tables can be reserved isn’t confirmed."], ["Setting", "Handmade blue-corn tacos and a greenhouse-style atmosphere."]], links: [["Book on OpenTable", "https://www.opentable.com/r/de-nada-cantina-austin"]] },
    { t: "7:45 PM", k: "ride", n: "Leave for The White Horse", d: "Rideshare, about 7 to 10 minutes." },
    { t: "8:00–10:45 PM", k: "music", n: "The White Horse", d: "Honky-tonk and two-stepping. Stay for the first two acts.", key: true, at: "500 Comal St", map: "The White Horse, 500 Comal St, Austin, TX", more: [["8–9:45 PM", "Katrina Cain"], ["10–11:45 PM", "Taylor Graves"], ["Late night", "Kayla Jane"], ["Cover", "Listed at $10."], ["Tomorrow", "Saturday is a flight day. Leave when you’re ready."]], links: [["The White Horse", "https://www.thewhitehorseaustin.com/"]] },
    { t: "10:45 PM", k: "ride", n: "Return to the hotel", d: "Take a rideshare. Last night in Austin." }
  ],
  late: { drop: ["The shops on the square.", "Chaparral Coffee.", "The optional photo stops.", "Part of the waterfront walk. Turn back at Butler Shores."], protect: "The 4:00 PM departure from Lockhart, Sky’s dinner and 6:30 PM at De Nada." },
  notes: [["Dinner", "De Nada isn’t booked yet. Aim for a table for two at 6:30 PM."], ["Holiday hours", "Black’s lists regular New Year’s hours. Chaparral Coffee and the shops aren’t confirmed."], ["Barton Springs", "Dogs can’t enter the pool grounds. Take turns if Sky comes."]] },

/* ---------------------------------------------------------------- SATURDAY */
{ id: "sat", num: 6, wk: "Sat", day: "Saturday", dd: "02", date: "January 2, 2027",
  title: "Brunch & home", place: "Austin → Seattle",
  glance: "One last waterfront walk with Sky and brunch with Manolo at Toasty Badger.", key: "Leave for AUS by 11:45 AM",
  intro: "AS 352, Austin to Seattle. Brunch with Manolo first. Leave Toasty Badger by 11:45 AM.",
  around: "Rental car to AUS, then the flight", fixed: "Leave for AUS at 11:45 AM · AS 352 at 3:33 PM",
  entries: [
    { t: "9:00 AM", k: "wake", n: "Wake up", d: "Shower and get dressed." },
    { route: { no: 1, name: "Butler Shores", t: "9:30–10:00 AM", mi: 0.5, min: "about 12 min moving", counted: true, basis: "Measured on the map, there and back.",
        stops: [["The Carpenter", "Carpenter Hotel, 400 Josephine St, Austin, TX"], ["Butler Shores", "Butler Shores, Austin, TX", "0.3 mi"], ["The Carpenter", "Carpenter Hotel, 400 Josephine St, Austin, TX", "0.3 mi"]],
        note: "Short enough to linger by the water. Back at 10:00 AM.", more: [["Protects", "Checkout at 10:15 AM and brunch with Manolo at 10:30 AM."]] } },
    { t: "9:30 AM", k: "walk", n: "Butler Shores", d: "One last waterfront walk with Sky.", sky: ["leash", "Last Austin walk"], map: "Butler Shores, Austin, TX" },
    { t: "10:00 AM", k: "hotel", n: "Return to the Carpenter", d: "Final room sweep and collect bags." },
    { t: "10:15 AM", k: "hotel", n: "Check out", d: "Load the rental car. Checkout is noon at the latest." },
    { t: "10:25 AM", k: "drive", n: "Arrive at Toasty Badger", d: "2206 S Congress Ave", at: "2206 S Congress Ave", map: "Toasty Badger, 2206 S Congress Ave, Austin, TX", more: [["Drive", "About 2 miles from the Carpenter."]] },
    { t: "10:30 AM", k: "meal", n: "Brunch with Manolo", d: "Toasty Badger, a diner on South Congress.", sky: ["check", "Call ahead to ask about Sky"], more: [["Hours", "Listed as opening at 7 AM daily."], ["Weekends", "It gets busy. Ask about a table when you call."], ["Phone", "737-419-5924"]], links: [["Toasty Badger", "https://www.loboshospitality.com/Toasty-Badger.asp"]] },
    { t: "11:30 AM", k: "meal", n: "Finish eating", d: "Get ready for the airport." },
    { t: "11:45 AM", k: "drive", n: "Depart for AUS", d: "Leave by this time, even if service is slow.", hold: "Hard departure", why: "Everything after this is counted back from the 3:33 PM flight." },
    { t: "12:10 PM", k: "car", n: "Refuel the rental", d: "Allow 15 minutes." },
    { t: "12:25 PM", k: "car", n: "National rental return", d: "Unload bags and return keys.", at: "3819 Presidential Blvd", map: "National Car Rental, 3819 Presidential Blvd, Austin, TX", links: [["National at AUS", "https://www.nationalcar.com/en/car-rental-locations/us/tx/austin-bergstrom-international-airport-65x2.html"]] },
    { t: "12:40 PM", k: "walk", n: "Walk to the terminal", d: "Allow 15 minutes.", walk: 0.2, est: true },
    { t: "12:55 PM", k: "airport", n: "Alaska Airlines counter", d: "Check bags and check in with Sky.", sky: ["along", "Check her in at the counter"], more: [["Buffer", "The plan leaves 2 hours 38 minutes from the counter to departure."]], links: [["Alaska at AUS", "https://www.alaskaair.com/content/airports/texas/austin/austin-bergstrom-international"]] },
    { t: "1:25 PM", k: "airport", n: "TSA security", d: "Allow 30 minutes." },
    { t: "1:55 PM", k: "airport", n: "Airside", d: "Pet relief and gate check.", sky: ["along", "Pet relief first"] },
    { t: "2:10 PM", k: "airport", n: "Downtime", d: "Stay near the departure gate." },
    { t: "2:45 PM", k: "airport", n: "At the gate", d: "Ready for boarding." },
    { t: "3:33 PM", k: "flight", n: "AS 352 departs Austin", d: "Austin–Bergstrom to Seattle–Tacoma.", flight: 1 },
    { t: "6:19 PM", tz: "PT", k: "airport", n: "Arrive in Seattle", d: "Local Pacific time." }
  ],
  late: { drop: ["The Butler Shores walk. Take Sky around the block.", "Sitting down at Toasty Badger. Order to go."], protect: "The 11:45 AM departure, 15 minutes to refuel, and the airport buffers." },
  notes: [["Airport buffer", "The plan leaves 2 hours 38 minutes from the counter to departure."]] }
];

/* ==========================================================================
   PLAN CHOICES. The first option is the default. Each option supplies the
   timeline entries shown while it is selected. addWalk is in miles.
   ========================================================================== */
AUS.choices = {
  monbar: { day: "mon", label: "Choose one", title: "Monday nightcap", intro: "Carpenters Hall if check-in goes to plan. Half Step if it runs late.",
    options: [
      { id: "a", tag: "Option A", name: "Carpenters Hall", sub: "Stay downstairs", facts: [["Getting there", "Downstairs at the hotel"], ["Bar open until", "11 PM on Monday"], ["Kitchen", "Dinner ends at 9 PM"]],
        entries: [{ t: "10:25 PM", k: "drinks", n: "Carpenters Hall", d: "Stay downstairs for drinks.", at: "400 Josephine St", map: "Carpenters Hall, 400 Josephine St, Austin, TX", more: [["Hours", "Monday bar service runs until 11 PM. Dinner ends at 9 PM."]], links: [["Carpenters Hall late hours", "https://www.bunkhousehotels.com/carpenter-hotel/events/late-night-at-carpenters-hall"]] }] },
      { id: "b", tag: "Option B", name: "Half Step", sub: "Late arrival", facts: [["Getting there", "Rideshare to Rainey Street"], ["Bar open until", "2 AM"], ["Choose this if", "Check-in runs late"]],
        entries: [{ t: "10:25 PM", k: "drinks", n: "Half Step", d: "Rideshare to 75½ Rainey St.", at: "75½ Rainey St", map: "Half Step, 75 1/2 Rainey St, Austin, TX", more: [["Hours", "Open until 2 AM. Choose this if check-in runs late."], ["Getting back", "Take a rideshare back to the Carpenter by 11:45 PM."]], links: [["Half Step", "https://www.halfstepbar.com/"]] }] }
    ] },
  capitol: { day: "tue", label: "The plan leaves this open", title: "Rainey Street to the Capitol", intro: "There’s half an hour between coffee and the Capitol. Walking uses nearly all of it.",
    options: [
      { id: "ride", tag: "Keeps time", name: "Take a ride", sub: "No walking added", facts: [["Getting there", "Rideshare from Rainey Street. Confirm Sky can ride."]], entries: [] },
      { id: "walk", tag: "+1.3 mi", name: "Walk it", sub: "About 28 minutes", addWalk: 1.3, facts: [["Getting there", "1.3 mi on foot, measured, through downtown"], ["Leave by", "Noon. Take the coffee with you."]], entries: [] }
    ] },
  takeaway: { day: "wed", label: "Optional stop", title: "Lunch before the Silos", intro: "Magnolia Take Away closes at 3:30 PM.",
    options: [
      { id: "stop", tag: "As planned", name: "Stop for lunch", sub: "Magnolia Take Away", facts: [],
        entries: [{ t: "1:00 PM", k: "meal", n: "Magnolia Take Away", d: "Quick takeaway lunch. Closes at 3:30 PM.", state: "optional", sky: ["turns", "Not inside the restaurant"], at: "2132 S Valley Mills Dr", map: "Magnolia Table, 2132 S Valley Mills Dr, Waco, TX", more: [["Where", "At Magnolia Table, a drive from the Silos."], ["Sky", "Take turns going inside."]] }] },
      { id: "skip", tag: "Skip", name: "Drive straight in", sub: "More time at the Silos", facts: [],
        entries: [{ t: "1:00 PM", k: "drive", n: "Straight to the Silos", d: "Lunch skipped. The spare half hour goes to the shops." }] }
    ] },
  pool: { day: "thu", label: "Weather permitting", title: "Afternoon at the pool", intro: "Decide after brunch, when you can see the sky.",
    options: [
      { id: "swim", tag: "As planned", name: "Poolside", sub: "Cocktails and a swim", facts: [],
        entries: [{ t: "1:15–3:15 PM", k: "swim", n: "Poolside cocktails and swim", d: "Weather permitting.", state: "optional", stateText: "Weather permitting", more: [["Pool", "Open 7 AM–9 PM for guests."], ["Drinks", "Outside food and drinks aren’t allowed. Carpenters Hall brings orders to your chair."]], links: [["Hotel FAQ", "https://www.bunkhousehotels.com/carpenter-hotel/faq"]] }] },
      { id: "rest", tag: "If it’s cold or wet", name: "Stay in", sub: "Rest before tonight", facts: [],
        entries: [{ t: "1:15–3:15 PM", k: "hotel", n: "Downtime at the hotel", d: "Pool skipped. Rest up for a late night." }] }
    ] }
};
