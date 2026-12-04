/*
 * Programmes beyond a single visit: service contracts, extended warranty and
 * fleet maintenance (same structure as the Pitstop360 reference pages).
 * SAMPLE CONTENT: tiers, coverage and terms need Pioneer's sign-off. Prices
 * depend on the car, so every page asks for a quote instead of showing one.
 */

/* ---------- Service contracts ---------- */
export const PLANS = [
  { id: 'essential', name: 'Essential', term: '1 year or 20,000 km', highlight: false },
  { id: 'plus', name: 'Plus', term: '2 years or 40,000 km', highlight: true },
  { id: 'premium', name: 'Premium', term: '3 years or 60,000 km', highlight: false },
];

export const PLAN_FEATURES = [
  { label: 'Periodic oil and oil filter services', plans: ['essential', 'plus', 'premium'] },
  { label: '360° multi-point inspection at every visit', plans: ['essential', 'plus', 'premium'] },
  { label: 'Air and cabin filter replacement', plans: ['essential', 'plus', 'premium'] },
  { label: 'Online estimate approval and service history', plans: ['essential', 'plus', 'premium'] },
  { label: 'Brake fluid and spark plug replacement', plans: ['plus', 'premium'] },
  { label: 'A/C performance check', plans: ['plus', 'premium'] },
  { label: 'Wheel alignment and balancing', plans: ['premium'] },
  { label: 'Front brake pads and wiper blades', plans: ['premium'] },
  { label: 'Interior deep cleaning and polish', plans: ['premium'] },
];

export const CONTRACT_WHY = [
  { icon: 'bi-lock', title: 'Today\'s price, locked', text: 'One price for the whole term, safe from future price rises.' },
  { icon: 'bi-calendar2-check', title: 'Manufacturer schedule', text: 'Every service follows your car\'s own maintenance plan.' },
  { icon: 'bi-ev-front', title: 'Any engine type', text: 'Petrol, diesel, hybrid and electric cars.' },
  { icon: 'bi-journal-check', title: 'Full service history', text: 'Each visit logged to your car, useful when you sell.' },
];

export const PLAN_STEPS = [
  { title: 'Tell us about your car', text: 'Make, model, year and how far you drive in a year.' },
  { title: 'Pick your plan', text: 'We send a fixed price for the whole term, for your car.' },
  { title: 'Book and relax', text: 'Each service is booked online and logged to your car\'s history.' },
];

/* ---------- Extended warranty ---------- */
export const WARRANTY_WHY = [
  { icon: 'bi-cash-coin', title: 'No surprise repair bills', text: 'Major mechanical and electrical failures are covered.' },
  { icon: 'bi-layers', title: 'Four levels of cover', text: 'From the core engine and gearbox up to near-full cover.' },
  { icon: 'bi-battery-charging', title: 'EV and hybrid batteries', text: 'Dedicated cover for high-voltage parts.' },
  { icon: 'bi-tools', title: 'Repairs at Pioneer', text: 'Claims repaired by our own technicians at any branch.' },
  { icon: 'bi-graph-up-arrow', title: 'Better resale value', text: 'Cover that can help when you sell the car.' },
  { icon: 'bi-emoji-smile', title: 'Peace of mind', text: 'Drive on after the factory warranty ends.' },
];

export const WARRANTY_AUDIENCE = [
  { icon: 'bi-stars', title: 'New cars', text: 'Extend cover beyond the manufacturer\'s warranty before it expires.' },
  { icon: 'bi-arrow-repeat', title: 'Used cars', text: 'Cover for pre-owned cars, including those already out of warranty.' },
  { icon: 'bi-ev-station', title: 'EV, PHEV and hybrid', text: 'Plans that include the battery and electric drive components.' },
];

export const WARRANTY_TIERS = [
  { id: 'core', name: 'Core', text: 'Engine and gearbox internal parts.' },
  { id: 'advanced', name: 'Advanced', text: 'Core plus drivetrain, cooling and fuel systems.' },
  { id: 'executive', name: 'Executive', text: 'Advanced plus steering, brakes, suspension and A/C.', highlight: true },
  { id: 'ultimate', name: 'Ultimate', text: 'Executive plus electrical systems and turbocharger.' },
  { id: 'ev', name: 'EV Ultimate', text: 'For EV, PHEV and hybrid: battery, motor and inverter included.' },
];

export const WARRANTY_COVERED = [
  { icon: 'bi-gear-wide-connected', label: 'Engine' },
  { icon: 'bi-gear', label: 'Gearbox' },
  { icon: 'bi-diagram-3', label: 'Drivetrain' },
  { icon: 'bi-thermometer-half', label: 'Cooling system' },
  { icon: 'bi-disc', label: 'Braking system' },
  { icon: 'bi-sliders', label: 'Suspension' },
  { icon: 'bi-lightning-charge', label: 'Electrical' },
  { icon: 'bi-life-preserver', label: 'Steering' },
  { icon: 'bi-fuel-pump', label: 'Fuel system' },
  { icon: 'bi-snow', label: 'A/C' },
  { icon: 'bi-wind', label: 'Turbocharger' },
  { icon: 'bi-battery-full', label: 'Hybrid and EV battery' },
];

/* ---------- Fleet maintenance ---------- */
export const FLEET_WHY = [
  { icon: 'bi-stopwatch', title: 'Short turnaround', text: 'Jobs planned around your operations to keep vehicles on the road.' },
  { icon: 'bi-receipt', title: 'Transparent rates', text: 'Agreed labour rates and itemised estimates for every job.' },
  { icon: 'bi-ui-checks', title: 'Online approvals', text: 'Estimates by link: approve or decline each line.' },
  { icon: 'bi-person-badge', title: 'Dedicated account advisor', text: 'One contact for every vehicle in your fleet.' },
  { icon: 'bi-speedometer2', title: 'Live vehicle status', text: 'From check-in to ready for collection, per vehicle.' },
  { icon: 'bi-bar-chart-line', title: 'Fleet reports', text: 'Cost, downtime and service history per vehicle.' },
  { icon: 'bi-credit-card-2-front', title: 'On-account billing', text: 'Monthly invoices for your company, nothing to pay at the gate.' },
  { icon: 'bi-geo-alt', title: 'Four branches', text: 'Abu Dhabi, Dubai, Sharjah and Al Ain.' },
  { icon: 'bi-palette', title: 'Body and paint shop', text: 'Accident repairs under the same agreement.' },
  { icon: 'bi-wrench-adjustable-circle', title: 'Multi-brand expertise', text: 'Cars, pick-ups, vans, buses and light trucks.' },
];

export const FLEET_AUDIENCE = [
  { icon: 'bi-bank', title: 'Government and semi-government' },
  { icon: 'bi-buildings', title: 'Large companies' },
  { icon: 'bi-shop', title: 'Small and medium businesses' },
  { icon: 'bi-truck', title: 'Transport and logistics operators' },
  { icon: 'bi-key', title: 'Car rental and leasing companies' },
  { icon: 'bi-taxi-front', title: 'Taxi, limousine and chauffeur services' },
];

export const FLEET_PACKAGES = [
  { title: 'Annual Maintenance Contract', text: 'Fixed-term contract with scheduled servicing for every vehicle and agreed rates for repairs.' },
  { title: 'Lump-Sum Package', text: 'An agreed amount for a defined list of services across the fleet.' },
  { title: 'Pay as You Go', text: 'Agreed rates with no long-term commitment; pay for each job when it is done.' },
];

export const FLEET_SERVICE_GROUPS = [
  'Routine and preventive maintenance',
  'Mechanical and electrical repairs',
  'Body and paint, accident repairs',
  'EV, hybrid and specialist work',
  'Car care and detailing',
];

export const FLEET_STEPS = [
  { title: 'Share your fleet details', text: 'Number and types of vehicles, locations and how you run them.' },
  { title: 'Receive a tailored proposal', text: 'Rates, service plan and reporting, built around your fleet.' },
  { title: 'Onboard and start', text: 'Vehicles registered, account advisor assigned, first services booked.' },
];
