/*
 * The online service menu: 16 categories (the same structure as the
 * Pitstop360 reference site, written for Pioneer) and the packages a customer
 * can add to the cart. Each package:
 *   duration  approximate time in the workshop
 *   interval  when the manufacturer usually recommends it (optional)
 *   warranty  workmanship warranty text (optional; shown only when set)
 *   price     AED, or null = "Price after inspection"
 *   was       AED before a discount (optional; shows the saving)
 *   includes  what the package covers
 * Each category also has `about` ("Good to know") and `faqs`.
 *
 * TO CONFIRM WITH PIONEER: which categories each branch offers, and prices.
 * Until then every price is null: the service advisor confirms the final
 * price on the estimate before any work starts.
 */

export const SERVICE_CATEGORIES = [
  {
    slug: 'periodic-services', title: 'Periodic Services', icon: 'bi-calendar2-check', img: '/assets/img/pioneer/tech-lift.webp',
    summary: 'Manufacturer-schedule servicing packages by mileage, for every make.',
    about: 'Following the service schedule in your owner\'s manual protects the engine, keeps resale value up and keeps any manufacturer warranty valid. Each package below follows the usual 10,000 / 20,000 / 40,000 km intervals; your advisor checks your car\'s own schedule at check-in.',
    faqs: [
      { q: 'Will servicing at Pioneer affect my dealer warranty?', a: 'No. Servicing to the manufacturer schedule with suitable parts keeps your warranty valid; every visit is logged to your car\'s history.' },
      { q: 'Which package do I need?', a: 'Go by your odometer: Basic every 10,000 km, Intermediate every 20,000 km and Major every 40,000 km. Not sure? Add Basic and tell us your mileage.' },
    ],
    packages: [
      { id: 'pm-basic', title: 'Basic Service', recommended: true, duration: '90 min', interval: 'Every 10,000 km / 6 months', price: null,
        includes: ['Engine oil change', 'Oil filter replacement', '360° multi-point inspection', 'Top up all fluids', 'Air and A/C filter cleaning', 'Service indicator reset'] },
      { id: 'pm-intermediate', title: 'Intermediate Service', duration: '3 hours', interval: 'Every 20,000 km / 12 months', price: null,
        includes: ['Everything in Basic Service', 'Air filter replacement', 'Cabin (A/C) filter replacement', 'Brake inspection and cleaning', 'Battery health test', 'Tyre rotation and pressure check'] },
      { id: 'pm-major', title: 'Major Service', duration: '5 hours', interval: 'Every 40,000 km / 24 months', price: null,
        includes: ['Everything in Intermediate Service', 'Spark plug replacement', 'Brake fluid replacement', 'Coolant check and top up', 'Throttle body cleaning', 'Computerised diagnostic scan', 'Wheel balancing'] },
    ],
  },
  {
    slug: 'sos-services', title: 'SOS Services', icon: 'bi-exclamation-triangle', img: '/assets/img/pioneer/workshop-floor.webp',
    summary: 'Flat battery, flat tyre or a car that will not move: call and we come to you.',
    about: 'Roadside help is arranged by phone so we can dispatch the right vehicle. For anything urgent, call 80077799 instead of booking online; the request below is for help you can schedule, such as a car that will not start at home.',
    faqs: [
      { q: 'Where do you cover?', a: 'Areas around our Abu Dhabi, Dubai, Sharjah and Al Ain branches. Call us and we confirm the arrival time.' },
      { q: 'Can you take my car to the workshop?', a: 'Yes, recovery to the nearest Pioneer branch can be arranged, and the repair is then booked as a normal visit.' },
    ],
    packages: [
      { id: 'sos-jump', title: 'Battery Jump Start', recommended: true, duration: 'On site', price: null,
        includes: ['Technician comes to your location', 'Jump start', 'Battery and alternator quick test', 'Replacement battery on request'] },
      { id: 'sos-tyre', title: 'Flat Tyre Help', duration: 'On site', price: null,
        includes: ['Spare wheel fitted', 'Pressure check', 'Puncture repair booked at the branch'] },
      { id: 'sos-recovery', title: 'Recovery to Workshop', duration: 'Quoted by distance', price: null,
        includes: ['Recovery truck', 'Delivery to the nearest Pioneer branch', 'Inspection on arrival'] },
    ],
  },
  {
    slug: 'inspection-rta-passing', title: 'Inspection & RTA Passing', icon: 'bi-clipboard2-check', img: '/assets/img/pioneer/advisors.webp',
    summary: 'Get ready for the annual test, or let us take the car through it for you.',
    about: 'Most test failures come from small things: lights, tyres, wipers, brakes and emissions. Our pre-test check finds them first, so the car passes at the first attempt.',
    faqs: [
      { q: 'Do you take the car to the test centre?', a: 'With the RTA Passing Service we fix what is needed and take the car through the test for you. Bring the registration card and insurance.' },
      { q: 'What if the car fails?', a: 'We explain the reason, quote the fix and re-test once you approve it.' },
    ],
    packages: [
      { id: 'rta-precheck', title: 'Pre-Test Inspection', recommended: true, duration: '45 min', price: null,
        includes: ['Lights, indicators and horn', 'Tyres and brakes', 'Wipers and windscreen', 'Emissions and leaks', 'Written list of anything to fix'] },
      { id: 'rta-passing', title: 'RTA Passing Service', duration: 'Half a day', price: null,
        includes: ['Pre-test inspection', 'Fixes after your approval', 'We take the car to the test', 'Car returned with the result'] },
    ],
  },
  {
    slug: 'body-paint-repairs', title: 'Body & Paint Repairs', icon: 'bi-palette', img: '/assets/img/pioneer/tech-lift.webp',
    summary: 'Dents, scratches and full panels, with computerised colour matching.',
    about: 'Paint is mixed by computer to your car\'s colour code and sprayed in a dust-free booth, so the repair matches the rest of the car in daylight.',
    faqs: [
      { q: 'How long does a paint repair take?', a: 'A single panel is usually one to two days, including curing time. Your estimate gives the exact time.' },
      { q: 'Will the colour match?', a: 'We mix to the factory code and blend into the next panel where needed for an invisible repair.' },
    ],
    packages: [
      { id: 'bp-dent', title: 'Dent and Scratch Repair', recommended: true, duration: '1 day', price: null,
        includes: ['Dent removal', 'Scratch repair', 'Colour-matched touch up', 'Polish of the repaired area'] },
      { id: 'bp-panel', title: 'Panel Paint', duration: '2 days', price: null,
        includes: ['Panel preparation', 'Computerised colour matching', 'Paint booth finish', 'Clear coat and polish'] },
      { id: 'bp-bumper', title: 'Bumper Repair', duration: '1 day', price: null,
        includes: ['Crack and scuff repair', 'Clip and bracket check', 'Paint and finish', 'Sensor check after refit'] },
    ],
  },
  {
    slug: 'windshield-lights', title: 'Windshield & Lights', icon: 'bi-lightbulb', img: '/assets/img/pioneer/tech-diagnostics.webp',
    summary: 'Chipped glass, cloudy headlights and dead bulbs, fixed for safe driving.',
    about: 'A small chip can spread into a crack with the UAE heat. Repairing it early is quicker and cheaper than replacing the windshield, and clear headlights matter for night driving and the annual test.',
    faqs: [
      { q: 'Repair or replace the windshield?', a: 'Chips smaller than a coin and away from the driver\'s view can usually be repaired. Larger cracks need a new windshield.' },
      { q: 'Do you recalibrate cameras?', a: 'Cars with lane cameras need recalibration after a new windshield; we tell you on the estimate.' },
    ],
    packages: [
      { id: 'wl-chip', title: 'Windshield Chip Repair', recommended: true, duration: '45 min', price: null,
        includes: ['Resin injection', 'Curing and polish', 'Stops the chip spreading'] },
      { id: 'wl-replace', title: 'Windshield Replacement', duration: '3 hours', price: null,
        includes: ['New windshield to your model', 'Seal and moulding', 'Camera recalibration if fitted', 'Leak test'] },
      { id: 'wl-headlight', title: 'Headlight Restoration', duration: '90 min', price: null,
        includes: ['Sanding of both lenses', 'Machine polish', 'UV protective coat', 'Beam alignment check'] },
      { id: 'wl-bulbs', title: 'Bulb Replacement', duration: '30 min', price: null,
        includes: ['All lights checked', 'Bulbs replaced as needed', 'Warning light reset'] },
    ],
  },
  {
    slug: 'quick-mechanical-repairs', title: 'Quick Mechanical Repairs', icon: 'bi-wrench-adjustable', img: '/assets/img/pioneer/tech-lift.webp',
    summary: 'Brakes, belts, hoses, cooling and exhaust: common repairs done fast.',
    about: 'These are the repairs most cars need at some point. Parts for common models are usually in stock, so most jobs are finished the same day once you approve the estimate.',
    faqs: [
      { q: 'How do I know my brakes need work?', a: 'Squeaking or grinding, a soft pedal or the car pulling to one side. Book a brake service and we check pads, discs and fluid.' },
      { q: 'Can I wait while you work?', a: 'For short jobs yes. For longer ones we tell you the collection time and keep you updated.' },
    ],
    packages: [
      { id: 'qm-brakes', title: 'Brake Service', recommended: true, duration: '2 hours', price: null,
        includes: ['Brake pad and disc inspection', 'Pad or disc replacement if worn', 'Caliper cleaning and lubrication', 'Brake fluid level check', 'Road test'] },
      { id: 'qm-belts', title: 'Belts and Hoses', duration: '2 hours', price: null,
        includes: ['Drive belt inspection and replacement', 'Hose and clamp check', 'Tensioner check'] },
      { id: 'qm-cooling', title: 'Radiator and Cooling', duration: '2 hours', price: null,
        includes: ['Cooling system pressure test', 'Radiator and fan check', 'Coolant flush on request', 'Thermostat check'] },
      { id: 'qm-exhaust', title: 'Exhaust Repair', duration: '90 min', price: null,
        includes: ['Leak and noise check', 'Mountings and gaskets', 'Section replacement if needed'] },
    ],
  },
  {
    slug: 'car-evaluation', title: 'Car Evaluation', icon: 'bi-clipboard-data', img: '/assets/img/pioneer/tech-lift.webp',
    summary: 'Buying or selling? Get an independent report on the car\'s real condition.',
    about: 'Our technicians check the car the way a workshop would before taking it on: mechanics, electronics, body and accident history signs. You get a written report you can use to negotiate.',
    faqs: [
      { q: 'Does the seller need to be there?', a: 'No, but the car must be brought to the branch. Bring the keys and registration card.' },
      { q: 'Do I get the report the same day?', a: 'Yes, the written report is shared when the inspection is finished.' },
    ],
    packages: [
      { id: 'ev-prepurchase', title: 'Pre-Purchase Inspection', recommended: true, duration: '2 hours', price: null,
        includes: ['Engine, gearbox and chassis check', 'Body and paint condition', 'Computerised diagnostic scan', 'Road test', 'Written inspection report'] },
      { id: 'ev-condition', title: 'Condition Report for Selling', duration: '90 min', price: null,
        includes: ['Multi-point inspection', 'Photos of condition', 'List of recommended repairs', 'Report you can share with buyers'] },
    ],
  },
  {
    slug: 'suspension-steering-repairs', title: 'Suspension & Steering Repairs', icon: 'bi-sliders', img: '/assets/img/pioneer/tech-lift.webp',
    summary: 'A smooth, straight and quiet ride: shocks, bushes, joints and steering.',
    about: 'Worn suspension shows up as knocking over bumps, a floaty ride or uneven tyre wear. Fixing it early protects your tyres and keeps braking distances short.',
    faqs: [
      { q: 'Why does my car pull to one side?', a: 'Usually alignment, tyre pressure or a worn steering part. A suspension and steering check finds which.' },
      { q: 'Do shock absorbers need replacing in pairs?', a: 'Yes, per axle, so the car stays balanced.' },
    ],
    packages: [
      { id: 'ss-check', title: 'Suspension and Steering Check', recommended: true, duration: '90 min', price: null,
        includes: ['Shock absorber and strut check', 'Bushes, links and ball joints', 'Steering rack and tie rods', 'Noise and vibration diagnosis', 'Repair estimate before any work'] },
      { id: 'ss-shocks', title: 'Shock Absorber Replacement', duration: '3 hours', price: null,
        includes: ['Pair of shock absorbers per axle', 'Mountings check', 'Wheel alignment after fitting'] },
      { id: 'ss-alignment', title: 'Wheel Alignment', duration: '60 min', price: null,
        includes: ['Computerised 4-wheel alignment', 'Steering centre check', 'Before and after printout'] },
    ],
  },
  {
    slug: 'car-care-detailing', title: 'Car Care & Detailing', icon: 'bi-stars', img: '/assets/img/pioneer/advisors.webp',
    summary: 'Deep interior cleaning, polishing and protection, inside and out.',
    about: 'Dust and heat wear interiors fast. Detailing removes what a normal wash leaves behind and protects paint and trim from the sun.',
    faqs: [
      { q: 'How long does full detailing take?', a: 'Plan for most of a day; your advisor gives a collection time when you drop the car off.' },
      { q: 'Is it safe for leather?', a: 'Yes, we use leather-safe cleaners and conditioners.' },
    ],
    packages: [
      { id: 'cd-full', title: 'Full Detailing', recommended: true, duration: '6 hours', price: null,
        includes: ['Exterior wash and decontamination', 'Machine polish', 'Interior deep cleaning', 'Seats and carpets shampoo', 'Protective wax'] },
      { id: 'cd-interior', title: 'Interior Deep Cleaning', duration: '3 hours', price: null,
        includes: ['Vacuum and steam cleaning', 'Seats and carpets shampoo', 'Dashboard and trim care', 'A/C vent sanitising'] },
      { id: 'cd-polish', title: 'Machine Polish', duration: '4 hours', price: null,
        includes: ['Exterior wash', 'Swirl and light scratch removal', 'High-gloss polish', 'Protective wax'] },
    ],
  },
  {
    slug: 'electrical-software-services', title: 'Electrical & Software Services', icon: 'bi-cpu', img: '/assets/img/pioneer/tech-diagnostics.webp',
    summary: 'Computerised diagnostics, electrical faults, software updates and keys.',
    about: 'Modern cars are run by dozens of control modules. We read them all with dealer-level equipment to find the real cause before replacing anything.',
    faqs: [
      { q: 'My check-engine light is on. Is it safe to drive?', a: 'A steady light means book a diagnosis soon; a flashing light means stop and call us.' },
      { q: 'Do I get the fault report?', a: 'Yes, we explain the codes and share the report with you.' },
    ],
    packages: [
      { id: 'es-scan', title: 'Full Diagnostic Scan', recommended: true, duration: '45 min', price: null,
        includes: ['All control modules scanned', 'Fault codes explained', 'Live data check', 'Report shared with you'] },
      { id: 'es-check-engine', title: 'Check-Engine Light', duration: '60 min', price: null,
        includes: ['Fault code scan', 'Sensor and ignition checks', 'Root-cause diagnosis', 'Repair estimate before any work'] },
      { id: 'es-fault', title: 'Electrical Fault Finding', duration: '2 hours', price: null,
        includes: ['Warning lights and fuses', 'Wiring and connector checks', 'Lights, windows and locks', 'Written repair estimate'] },
      { id: 'es-software', title: 'Software Update and Coding', duration: '90 min', price: null,
        includes: ['Control module updates', 'New part coding', 'Key programming', 'Function test'] },
    ],
  },
  {
    slug: 'tyres-batteries', title: 'Tyres & Batteries', icon: 'bi-battery-charging', img: '/assets/img/pioneer/tech-lift.webp',
    summary: 'Tyres, puncture repair, balancing, alignment and batteries for every size.',
    about: 'UAE heat is hard on tyres and batteries. Check tyre pressure monthly, replace tyres older than five years whatever the tread, and test the battery before summer.',
    faqs: [
      { q: 'Can I choose the tyre brand?', a: 'Yes. Tell us in the notes, or choose genuine or after-market when you book and we quote the options.' },
      { q: 'How long do batteries last here?', a: 'Usually two to three years in UAE heat. A free test at any service tells you how much life is left.' },
    ],
    packages: [
      { id: 'tb-tyres', title: 'Tyre Replacement', recommended: true, duration: '60 min', price: null,
        includes: ['Tyre supply to your size', 'Fitting and valve change', 'Wheel balancing', 'Pressure set to spec'] },
      { id: 'tb-puncture', title: 'Puncture Repair', duration: '30 min', price: null,
        includes: ['Leak location', 'Plug and patch repair', 'Balancing check', 'Pressure set to spec'] },
      { id: 'tb-align-balance', title: 'Alignment and Balancing', duration: '90 min', price: null,
        includes: ['Computerised 4-wheel alignment', 'Balancing of all four wheels', 'Tyre wear check', 'Before and after printout'] },
      { id: 'tb-battery', title: 'Battery Test and Replacement', duration: '30 min', price: null,
        includes: ['Battery and charging system test', 'Starter motor check', 'Terminal cleaning', 'Battery replacement if needed'] },
    ],
  },
  {
    slug: 'ev-hybrid-vehicle-services', title: 'EV & Hybrid Vehicle Services', icon: 'bi-ev-station', img: '/assets/img/pioneer/advisors.webp',
    summary: 'Servicing and diagnostics for hybrid and electric cars by trained technicians.',
    about: 'Hybrids and EVs still need brakes, tyres, suspension, A/C and coolant care, plus checks of the high-voltage system. Our technicians are trained to work safely on high-voltage vehicles.',
    faqs: [
      { q: 'Do EVs need regular servicing?', a: 'Less than petrol cars, but brakes, tyres, cabin filter, coolant and the high-voltage system still need regular checks.' },
      { q: 'Can you check my hybrid battery?', a: 'Yes, the health check reports the battery\'s condition and cell balance.' },
    ],
    packages: [
      { id: 'evh-battery', title: 'Hybrid / EV Battery Health Check', recommended: true, duration: '60 min', price: null,
        includes: ['High-voltage battery scan', 'Cell balance report', 'Cooling system check', 'Written health report'] },
      { id: 'evh-service', title: 'EV Periodic Service', duration: '2 hours', price: null,
        includes: ['Brake and tyre inspection', 'Cabin filter replacement', 'Coolant check', 'Software and fault scan', 'Multi-point inspection'] },
      { id: 'evh-hybrid', title: 'Hybrid System Diagnosis', duration: '90 min', price: null,
        includes: ['Hybrid fault scan', 'Inverter and motor checks', 'Repair estimate before any work'] },
    ],
  },
  {
    slug: 'accident-collision-repairs', title: 'Accident & Collision Repairs', icon: 'bi-car-front', img: '/assets/img/pioneer/tech-diagnostics.webp',
    summary: 'Back to pre-accident condition, with help on the insurance paperwork.',
    about: 'After an accident, bring the police report and insurance details. We assess the damage with photos, prepare the estimate for your insurer and keep you updated through the repair.',
    faqs: [
      { q: 'Do you work with insurance companies?', a: 'We prepare the damage report and estimate your insurer asks for, and help you with the claim paperwork.' },
      { q: 'What documents do I need?', a: 'The police report, your registration card and your insurance policy.' },
    ],
    packages: [
      { id: 'ac-assess', title: 'Accident Damage Assessment', recommended: true, duration: '60 min', price: null,
        includes: ['Damage inspection with photos', 'Hidden damage check', 'Written repair estimate', 'Help with your insurance paperwork'] },
      { id: 'ac-repair', title: 'Collision Repair', duration: 'Quoted after assessment', price: null,
        includes: ['Panel and structure repair', 'Parts replacement', 'Paint and finish', 'Quality check and road test'] },
    ],
  },
  {
    slug: 'regular-maintenance', title: 'Regular Maintenance', icon: 'bi-tools', img: '/assets/img/pioneer/tech-engine.webp',
    summary: 'Single maintenance jobs: oil, filters, plugs, fluids and wipers.',
    about: 'Need just one thing done? Pick it here. If your car is due its scheduled service, the Periodic Services packages usually cover these items at once.',
    faqs: [
      { q: 'Which oil do you use?', a: 'The grade and specification in your owner\'s manual. Ask if you prefer a particular brand.' },
      { q: 'Can I bring my own parts?', a: 'Please ask your advisor first; parts we supply are covered by our workmanship.' },
    ],
    packages: [
      { id: 'rm-oil', title: 'Oil and Filter Change', recommended: true, duration: '45 min', price: null,
        includes: ['Engine oil to your car\'s spec', 'Oil filter replacement', 'Fluid levels check', 'Service indicator reset'] },
      { id: 'rm-filters', title: 'Filters Replacement', duration: '45 min', price: null,
        includes: ['Air filter', 'Cabin (A/C) filter', 'Fuel filter if due'] },
      { id: 'rm-plugs', title: 'Spark Plugs Replacement', duration: '60 min', price: null,
        includes: ['Spark plugs to spec', 'Ignition coil check', 'Idle check'] },
      { id: 'rm-fluids', title: 'Fluids Flush', duration: '90 min', price: null,
        includes: ['Brake fluid', 'Coolant', 'Power steering fluid if fitted'] },
      { id: 'rm-wipers', title: 'Wiper Blades', duration: '15 min', price: null,
        includes: ['Front wiper blades', 'Washer jets check', 'Washer fluid top up'] },
    ],
  },
  {
    slug: 'ac-services', title: 'A/C Services', icon: 'bi-snow', img: '/assets/img/pioneer/tech-engine.webp',
    summary: 'Cold A/C all summer: checks, gas refill, full service and repairs.',
    about: 'If the A/C takes long to cool or smells musty, have it checked before the summer peak. A leak test comes first, so gas is not refilled into a system that will lose it again.',
    faqs: [
      { q: 'How often should the A/C be serviced?', a: 'Once a year, ideally before summer, with a cabin filter change.' },
      { q: 'Why does my A/C blow warm air?', a: 'Often low gas from a leak, but it can be the compressor, fan or a sensor. The A/C check finds the cause.' },
    ],
    packages: [
      { id: 'acs-check', title: 'A/C Check and Gas Refill', recommended: true, duration: '60 min', price: null,
        includes: ['A/C performance test', 'Leak test', 'Refrigerant recovery and refill', 'Cabin filter check', 'Vent temperature report'] },
      { id: 'acs-full', title: 'A/C Full Service', duration: '3 hours', price: null,
        includes: ['Everything in A/C Check', 'Compressor and clutch check', 'Condenser and evaporator cleaning', 'Blower and fan check', 'Cabin filter replacement'] },
      { id: 'acs-repair', title: 'A/C Repair', duration: 'Quoted after inspection', price: null,
        includes: ['Compressor, condenser or evaporator repair', 'Leak repair', 'Refill and performance test'] },
    ],
  },
  {
    slug: 'engine-transmission', title: 'Engine & Transmission', icon: 'bi-gear-wide-connected', img: '/assets/img/pioneer/tech-engine.webp',
    summary: 'Diagnosis, gearbox service and full overhauls for engines and gearboxes.',
    about: 'Pioneer overhauls engines, gearboxes and differentials for private cars and fleet vehicles. Every overhaul starts with an inspection and a written estimate.',
    faqs: [
      { q: 'Does my automatic gearbox need an oil change?', a: 'Many do, every 60,000 to 80,000 km in UAE conditions, even when sold as "lifetime" fluid.' },
      { q: 'Repair or replace an engine?', a: 'After the inspection we show both options with prices, so you can choose.' },
    ],
    packages: [
      { id: 'et-diagnosis', title: 'Engine and Gearbox Diagnosis', recommended: true, duration: '2 hours', price: null,
        includes: ['Fault code scan', 'Leak and noise inspection', 'Gearbox behaviour check', 'Road test with a technician', 'Written repair estimate'] },
      { id: 'et-atf', title: 'Gearbox Oil Service', duration: '90 min', price: null,
        includes: ['Gearbox fluid change', 'Filter where fitted', 'Adaptation reset', 'Road test'] },
      { id: 'et-engine', title: 'Engine Overhaul', duration: 'Quoted after inspection', price: null,
        includes: ['Strip-down and inspection', 'Machining as required', 'Gaskets, seals and wear parts', 'Reassembly and run-in test'] },
      { id: 'et-gearbox', title: 'Gearbox and Differential Overhaul', duration: 'Quoted after inspection', price: null,
        includes: ['Automatic or manual gearbox', 'Differential and axle', 'Bearings, seals and clutch packs', 'Road test'] },
    ],
  },
];

export const findCategory = (slug) => SERVICE_CATEGORIES.find((c) => c.slug === slug);

export const ALL_PACKAGES = SERVICE_CATEGORIES.flatMap((c) =>
  c.packages.map((p) => ({ ...p, categorySlug: c.slug, categoryTitle: c.title })),
);

export const formatAed = (n) => `AED ${Number(n).toLocaleString('en-AE', { maximumFractionDigits: 0 })}`;
