import Bike from '../models/Bike.js';

// Starting content for an empty database. Prices, stock and any figure the client hasn't confirmed
// are examples: change them in the admin panel.
export const SEED_BIKES = [
  {
    slug: 'regen-2-0',
    name: 'Regen 2.0',
    order: 1,
    tagline: 'A classic street motorcycle in gloss black, with a 2000 W electric hub motor.',
    description:
      'Teardrop tank, flat ribbed seat and spoked wheels: it looks like the bike you grew up with. Under the tank there is a sealed lithium battery, and the rear wheel hides a 2000 W hub motor. No petrol, no chain, no oil changes.',
    topSpeed: 75,
    mileage: 120,
    chargeTime: 4.5,
    battery: '72V 40Ah',
    motor: '2000 W BLDC hub motor',
    price: 325000,
    colors: [
      { name: 'Gloss black', hex: '#0d0d0d' },
      { name: 'Midnight gold', hex: '#e2a93b' },
    ],
    inStock: { qty: 6, price: 325000 },
    production: { qty: 20, price: 315000, edd: new Date('2027-01-15') },
    advanceBooking: { enabled: true, price: 310000, percent: 20, condition: 'The balance is due on delivery. Delivery within 10 weeks of booking.' },
    images: [
      { url: '/images/front-three-quarter.webp', kind: 'photo', title: 'Round LED headlamp', body: 'A classic round lamp with a modern LED projector, plus a digital cluster that shows speed, charge and range at a glance.' },
      { url: '/images/side-profile.webp', kind: 'photo', title: 'Low, long and familiar', body: 'Teardrop tank, flat ribbed seat, spoked wheels. It looks like the bike you grew up with. It just has no fuel cap.' },
      { url: '/images/rear-three-quarter.webp', kind: 'photo', title: 'Made for errands and a pillion', body: 'A full rear rack takes a crate or a bag, and a steel grab rail keeps your passenger steady. The big tail lamp means you get seen.' },
      { url: '/images/top-view.webp', kind: 'photo', title: '', body: '' },
      { url: '/images/battery-box.webp', kind: 'battery', title: 'A battery where the engine was', body: 'The sealed lithium pack sits low in the frame, so the bike feels planted at walking pace and in traffic. Charge it overnight from a regular home socket.' },
      { url: '/images/hub-motor.webp', kind: 'motor', title: '2000 W, inside the wheel', body: "The motor is built into the rear hub and drives the wheel directly. There's no chain to oil, no clutch and no gears. Twist the throttle and go." },
    ],
    anatomy: {
      image: '/images/side-profile.webp',
      hotspots: [
        { x: 30.4, y: 20.6, title: 'Digital cluster', body: 'Speed, battery level, range and ride mode on one backlit screen that stays readable in daylight.' },
        { x: 28.6, y: 44, title: 'LED headlamp', body: 'A round LED projector in a classic housing, with a separate low and high beam.' },
        { x: 26.2, y: 69, title: 'Front disc brake', body: 'A drilled front disc with a hydraulic caliper for confident stops in traffic.' },
        { x: 45.4, y: 52, title: 'Lithium battery box', body: 'A sealed, ribbed battery box sits where the engine used to be, keeping the weight low and central.' },
        { x: 69.4, y: 52, title: 'Twin rear shocks', body: 'Chrome spring shocks on both sides soak up potholes and speed breakers, even with a pillion.' },
        { x: 75.9, y: 71.5, title: '2000 W hub motor', body: 'The motor lives inside the rear wheel: no chain, no oil changes, nothing to tune.' },
      ],
    },
  },
  {
    slug: 'classic',
    name: 'Classic',
    order: 2,
    tagline: 'The everyday commuter shape, in gloss green, with a 1500 W hub motor and a 1.5 kWh battery.',
    description:
      'The Classic keeps the upright seat, wide bars and big rear rack that commuters rely on, and swaps the engine for a lithium battery box and a 1500 W BLDC hub motor. Three speed modes, cruise control and a reverse button make it easy in traffic and in tight parking.',
    topSpeed: 60,
    mileage: 70,
    chargeTime: 4,
    battery: '1.5 kWh lithium',
    motor: '1500 W BLDC hub motor',
    price: 265000,
    colors: [
      { name: 'Racing green', hex: '#13a058' },
      { name: 'Pearl white', hex: '#eeeeea' },
      { name: 'Jet black', hex: '#111111' },
    ],
    inStock: { qty: 3, price: 265000 },
    production: { qty: 15, price: 258000, edd: new Date('2027-01-05') },
    advanceBooking: { enabled: true, price: 255000, percent: 15, condition: 'Reserves your colour. The balance is due when your bike is ready.' },
    images: [
      { url: '/images/classic/showroom-rear.webp', kind: 'photo', title: 'Built for the daily run', body: 'A full steel rack, a wide flat seat and a big tail lamp. It carries the shopping, the school bag and a pillion without fuss.' },
      { url: '/images/classic/side-profile.webp', kind: 'photo', title: 'Classic lines, no engine', body: 'The shape you know, in gloss green. Where the engine used to be there is now a sealed battery box with the Voltshark mark.' },
      { url: '/images/classic/front.webp', kind: 'photo', title: 'Wide bars, clear lamp', body: 'Upright bars for easy steering in traffic and a bright square headlamp with high and low beam.' },
      { url: '/images/classic/tank.webp', kind: 'photo', title: '', body: '' },
      { url: '/images/classic/rear-three-quarter.webp', kind: 'photo', title: '', body: '' },
      { url: '/images/classic/battery-box.webp', kind: 'battery', title: '1.5 kWh, where the engine was', body: 'The lithium battery sits in a locked steel box low in the frame. The charging port is on the side, so you can plug in without lifting the seat.' },
    ],
    anatomy: {
      image: '/images/classic/side-profile.webp',
      hotspots: [
        { x: 29.5, y: 20, title: 'Switchgear', body: 'Three speed modes, cruise control, parking mode, a headlight switch and a reverse button for backing out of tight spots.' },
        { x: 26.5, y: 33, title: 'Headlamp', body: 'A bright headlamp with separate high and low beam.' },
        { x: 39, y: 31, title: 'Gloss tank', body: 'The classic tank shape stays, finished in gloss paint with the Voltshark wordmark.' },
        { x: 41, y: 58, title: '1.5 kWh battery box', body: 'A lithium battery in a locked steel box, low in the frame. Up to 60 to 70 km per charge.' },
        { x: 65, y: 46, title: 'Twin rear shocks', body: 'Chrome spring shocks on both sides for broken roads and a passenger on the back.' },
        { x: 72, y: 69, title: '1500 W hub motor', body: 'A BLDC motor inside the rear wheel drives it directly. No chain, no clutch, no oil.' },
        { x: 88, y: 15, title: 'Rear rack', body: 'A full steel carrier for bags, boxes and crates.' },
      ],
    },
  },
  {
    slug: 'e-26',
    name: 'E-26',
    order: 3,
    tagline: "A scrambler-style electric with a 1000 W motor, rear disc brake and a combination lock.",
    description: "The E-26 pairs an olive green frame with gloss black panels and a quilted seat. A 1000 W motor with 35 mm magnets drives the rear wheel, a disc brake stops it, and the frame has extra storage space built in. Instead of a standard key, it uses a combination lock.",
    topSpeed: 65,
    mileage: 80,
    chargeTime: 5,
    battery: '72V 30Ah',
    motor: "1000 W motor, 35 mm magnet",
    price: 295000,
    colors: [{ name: 'Olive green', hex: '#55652f' }],
    inStock: { qty: 0, price: 0 },
    production: { qty: 0, price: 0, edd: null },
    advanceBooking: { enabled: true, price: 295000, percent: 10, condition: 'Fully refundable until we confirm the delivery date.' },
    images: [
      { url: "/images/e26/side-profile.webp", kind: "photo", title: "Scrambler lines", body: "An olive green frame, gloss black panels, round headlamp and a long quilted seat. It looks as good parked as it does moving." },
      { url: "/images/e26/outdoor.webp", kind: "photo", title: "Made for every road", body: "Chunky tyres, telescopic forks and a rear shock soak up broken roads, while the rear disc brake keeps stops sure-footed." },
      { url: "/images/e26/extra-space.webp", kind: "photo", title: "Extra space", body: "There is extra storage space built into the frame, so the things you carry every day ride with you." },
      { url: "/images/e26/hub-motor.webp", kind: "motor", title: "1000 W, 35 mm magnets", body: "A 1000 W motor with 35 mm magnets powers the rear wheel, with a disc brake right beside it for strong, even stopping." },
    ],
    anatomy: {
      image: '/images/e26/side-profile.webp',
      hotspots: [
        { x: 27, y: 15, title: "Digital display", body: "Speed, battery level and range on one screen in front of you." },
        { x: 23, y: 27.5, title: "Round headlamp", body: "A classic round headlamp in a black housing." },
        { x: 43.6, y: 42, title: "Combination lock", body: "An advanced combination lock instead of a standard key lock." },
        { x: 46, y: 54, title: "Extra space", body: "Storage space built into the frame for the things you carry every day." },
        { x: 65, y: 31.5, title: "Quilted seat", body: "A long diamond-stitched seat with room for a passenger." },
        { x: 72, y: 52, title: "Rear shock", body: "A spring shock absorber at the back for bumpy roads." },
        { x: 76.5, y: 66, title: "1000 W motor and disc brake", body: "A 1000 W motor with 35 mm magnets powers the rear wheel, with a disc brake right beside it." },
      ],
    },
  },
  {
    slug: 'vs-3-0',
    name: 'VS 3.0',
    order: 4,
    tagline: 'Classic street styling with a pinstriped tank, in six colour schemes from black and gold to racing green.',
    description:
      'The VS 3.0 keeps the classic street-bike shape: a pinstriped teardrop tank, a long flat seat, a full rear carrier and spoked wheels with a front disc brake. Pick from six colour schemes, from black with gold or silver stripes to matte grey, racing green and maroon.',
    topSpeed: 70,
    mileage: 100,
    chargeTime: 5,
    battery: '',
    motor: '',
    price: 0,
    colors: [
      { name: 'Black and gold', hex: '#141414', accent: '#d4a640', image: '/images/vs3/black-gold.webp' },
      { name: 'Black and silver', hex: '#141414', accent: '#c9ccd1', image: '/images/vs3/black-silver.webp' },
      { name: 'Matte grey', hex: '#8a8d8f', accent: '#1a1a1a', image: '/images/vs3/matte-grey.webp' },
      { name: 'Racing green', hex: '#0e4a2b', accent: '#d4a640', image: '/images/vs3/green.webp' },
      { name: 'Green with tan seat', hex: '#0e4a2b', accent: '#8a5a3b', image: '/images/vs3/green-tan.webp' },
      { name: 'Maroon', hex: '#7a1418', accent: '#d4a640', image: '/images/vs3/maroon.webp' },
    ],
    inStock: { qty: 0, price: 0 },
    production: { qty: 0, price: 0, edd: null },
    advanceBooking: { enabled: false, price: 0, percent: 0, condition: '' },
    images: [
      { url: '/images/vs3/black-gold.webp', kind: 'photo', title: 'Black and gold', body: 'Gloss black paint with hand-style gold pinstripes on the tank and side panel. The classic choice.' },
      { url: '/images/vs3/green.webp', kind: 'photo', title: 'Racing green', body: 'Deep green with gold pinstripes, for a bike that looks like it came out of a 1980s showroom.' },
      { url: '/images/vs3/maroon.webp', kind: 'photo', title: 'Maroon', body: 'A rich maroon with gold striping that stands out in any parking lot.' },
      { url: '/images/vs3/black-silver.webp', kind: 'photo', title: '', body: '' },
      { url: '/images/vs3/matte-grey.webp', kind: 'photo', title: '', body: '' },
      { url: '/images/vs3/green-tan.webp', kind: 'photo', title: '', body: '' },
    ],
    anatomy: {
      image: '/images/vs3/black-gold.webp',
      hotspots: [
        { x: 75.5, y: 25, title: 'Headlamp and visor', body: 'A round headlamp with a small visor above it.' },
        { x: 63.5, y: 34, title: 'Pinstriped tank', body: 'A classic teardrop tank with pinstripes and the Volt Shark wordmark.' },
        { x: 36.5, y: 33, title: 'Long flat seat', body: 'A long seat with room for a passenger.' },
        { x: 18, y: 29, title: 'Rear carrier', body: 'A full steel carrier for bags and boxes.' },
        { x: 34, y: 45, title: 'Rear shocks', body: 'Spring shock absorbers at the back for broken roads.' },
        { x: 58.5, y: 55, title: 'Battery box', body: 'The battery sits in a box low in the frame, where the engine used to be.' },
        { x: 80.5, y: 67, title: 'Front disc brake', body: 'A disc brake on the front wheel for confident stops.' },
      ],
    },
  },
];

export async function seedBikes() {
  if (await Bike.estimatedDocumentCount()) return;
  await Bike.insertMany(SEED_BIKES);
  console.log(`Seeded ${SEED_BIKES.length} bike models`);
}

// Adds seed models that aren't in the database yet (matched by slug) and leaves existing ones untouched.
// Used to bring a live database up to date when a new model ships with the code: npm run add-new-bikes
export async function addMissingBikes() {
  const existing = new Set((await Bike.find().select('slug').lean()).map((b) => b.slug));
  const missing = SEED_BIKES.filter((b) => !existing.has(b.slug));
  if (!missing.length) return [];
  const last = await Bike.findOne().sort({ order: -1 }).select('order').lean();
  let order = last?.order ?? 0;
  await Bike.insertMany(missing.map((b) => ({ ...b, order: ++order })));
  return missing.map((b) => b.name);
}
