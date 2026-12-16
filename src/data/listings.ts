// Sample catalog for the AI Connect demo. These are illustrative demo listings,
// not real properties for sale or rent. Real listings live on biharassets.com.

export type PropertyType = 'flat' | 'house' | 'plot' | 'shop';
export type ListingType = 'buy' | 'rent';

export interface Listing {
  id: string;
  title: string;
  city: string;
  locality: string;
  propertyType: PropertyType;
  listingType: ListingType;
  /** Sale price, or monthly rent when listingType is 'rent'. */
  priceInr: number;
  areaSqft: number;
  bhk: number | null;
  highlights: string[];
  description: string;
}

export const LISTINGS: Listing[] = [
  {
    id: 'pat-001',
    title: '3BHK flat near Boring Road crossing',
    city: 'Patna',
    locality: 'Boring Road',
    propertyType: 'flat',
    listingType: 'buy',
    priceInr: 7800000,
    areaSqft: 1450,
    bhk: 3,
    highlights: ['Ready to move', 'Lift + power backup', 'Near schools and hospitals'],
    description: 'East-facing 3BHK on the 5th floor of a gated society, two balconies, modular kitchen, covered parking.',
  },
  {
    id: 'pat-002',
    title: '2BHK flat in Kankarbagh, near the main road',
    city: 'Patna',
    locality: 'Kankarbagh',
    propertyType: 'flat',
    listingType: 'buy',
    priceInr: 4600000,
    areaSqft: 980,
    bhk: 2,
    highlights: ['Registry ready', 'Metro corridor nearby', 'Low maintenance'],
    description: 'Compact 2BHK ideal for a small family or first-time buyer; daily-needs market within walking distance.',
  },
  {
    id: 'pat-003',
    title: 'Residential plot near AIIMS Patna',
    city: 'Patna',
    locality: 'Phulwari Sharif (near AIIMS)',
    propertyType: 'plot',
    listingType: 'buy',
    priceInr: 2700000,
    areaSqft: 1800,
    bhk: null,
    highlights: ['Clear title', '20 ft road', 'Fast-developing area'],
    description: '1,800 sq ft residential plot about 1.5 km from AIIMS Patna; boundary wall done, water and electricity lines at the plot.',
  },
  {
    id: 'pat-004',
    title: '4BHK independent house in Rajendra Nagar',
    city: 'Patna',
    locality: 'Rajendra Nagar',
    propertyType: 'house',
    listingType: 'buy',
    priceInr: 16500000,
    areaSqft: 2600,
    bhk: 4,
    highlights: ['G+1 with terrace', 'Car parking', 'Quiet residential lane'],
    description: 'Duplex house with a small garden, puja room and store; schools and the Rajendra Nagar terminal are minutes away.',
  },
  {
    id: 'pat-005',
    title: '2BHK flat for rent on Bailey Road',
    city: 'Patna',
    locality: 'Bailey Road',
    propertyType: 'flat',
    listingType: 'rent',
    priceInr: 16000,
    areaSqft: 1050,
    bhk: 2,
    highlights: ['Semi-furnished', 'Family preferred', 'Near offices'],
    description: 'Semi-furnished 2BHK with wardrobes and RO; suitable for working couples and small families.',
  },
  {
    id: 'pat-006',
    title: '1BHK for rent in Danapur, near the station',
    city: 'Patna',
    locality: 'Danapur',
    propertyType: 'flat',
    listingType: 'rent',
    priceInr: 7500,
    areaSqft: 550,
    bhk: 1,
    highlights: ['Bachelor friendly', '5 min to station'],
    description: 'Single-bedroom unit with attached kitchen; a practical base for students and young professionals.',
  },
  {
    id: 'pat-007',
    title: '3BHK flat in Danapur, near Khagaul Road',
    city: 'Patna',
    locality: 'Danapur (Khagaul Road)',
    propertyType: 'flat',
    listingType: 'buy',
    priceInr: 5400000,
    areaSqft: 1220,
    bhk: 3,
    highlights: ['Ready to move', 'New Danapur station nearby', 'Society with lift'],
    description: '3BHK in a growing Danapur society; the new railway station and NH-30 make daily Patna commutes easy.',
  },
  {
    id: 'gay-001',
    title: '2BHK flat for rent in Civil Lines',
    city: 'Gaya',
    locality: 'Civil Lines',
    propertyType: 'flat',
    listingType: 'rent',
    priceInr: 9500,
    areaSqft: 900,
    bhk: 2,
    highlights: ['Family preferred', 'Near AN College'],
    description: 'Bright 2BHK on the second floor with a large balcony; water supply twice a day plus storage tank.',
  },
  {
    id: 'gay-002',
    title: '3BHK house near Tekari Road',
    city: 'Gaya',
    locality: 'Tekari Road',
    propertyType: 'house',
    listingType: 'buy',
    priceInr: 5200000,
    areaSqft: 1750,
    bhk: 3,
    highlights: ['New construction', 'Borewell + municipal water'],
    description: 'Single-storey 3BHK with front verandah and parking for one car; loan assistance available through the seller.',
  },
  {
    id: 'gay-003',
    title: 'Plot on the Gaya–Bodh Gaya road',
    city: 'Gaya',
    locality: 'Bodh Gaya Road',
    propertyType: 'plot',
    listingType: 'buy',
    priceInr: 1900000,
    areaSqft: 2400,
    bhk: null,
    highlights: ['Highway facing', 'Good for home + shop'],
    description: 'Corner plot suitable for a home with a small shop; the Bodh Gaya tourist route keeps demand steady.',
  },
  {
    id: 'muz-001',
    title: '3BHK flat in Mithanpura',
    city: 'Muzaffarpur',
    locality: 'Mithanpura',
    propertyType: 'flat',
    listingType: 'buy',
    priceInr: 4900000,
    areaSqft: 1280,
    bhk: 3,
    highlights: ['Ready to move', 'Society with park'],
    description: '3BHK in a small gated society with a children\'s park; Mithanpura market and schools nearby.',
  },
  {
    id: 'muz-002',
    title: '2BHK for rent in Ahiyapur',
    city: 'Muzaffarpur',
    locality: 'Ahiyapur',
    propertyType: 'flat',
    listingType: 'rent',
    priceInr: 8000,
    areaSqft: 850,
    bhk: 2,
    highlights: ['Near MIT campus', 'Students welcome'],
    description: '2BHK a short ride from MIT Muzaffarpur; suits students sharing or a small family.',
  },
  {
    id: 'muz-003',
    title: 'Shop space on Station Road',
    city: 'Muzaffarpur',
    locality: 'Station Road',
    propertyType: 'shop',
    listingType: 'rent',
    priceInr: 22000,
    areaSqft: 420,
    bhk: null,
    highlights: ['High footfall', 'Main-road frontage'],
    description: 'Ground-floor shop with shutter and storage loft; strong daily footfall from the station crowd.',
  },
  {
    id: 'bha-001',
    title: '3BHK flat near Tilka Manjhi',
    city: 'Bhagalpur',
    locality: 'Tilka Manjhi',
    propertyType: 'flat',
    listingType: 'buy',
    priceInr: 4400000,
    areaSqft: 1200,
    bhk: 3,
    highlights: ['Near university', 'Vastu-friendly layout'],
    description: '3BHK with two balconies in a low-rise building; Bhagalpur University and the main market are close.',
  },
  {
    id: 'bha-002',
    title: 'Residential plot in Sabour',
    city: 'Bhagalpur',
    locality: 'Sabour',
    propertyType: 'plot',
    listingType: 'buy',
    priceInr: 1500000,
    areaSqft: 2000,
    bhk: null,
    highlights: ['Near agriculture university', 'Clear papers'],
    description: '2,000 sq ft plot in a developing residential pocket near Sabour; good for a family home.',
  },
  {
    id: 'dar-001',
    title: '2BHK flat for rent in Laheriasarai',
    city: 'Darbhanga',
    locality: 'Laheriasarai',
    propertyType: 'flat',
    listingType: 'rent',
    priceInr: 7000,
    areaSqft: 800,
    bhk: 2,
    highlights: ['Near DMCH', 'Family preferred'],
    description: '2BHK close to Darbhanga Medical College; a practical option for medical staff and families.',
  },
  {
    id: 'dar-002',
    title: '4BHK house near Darbhanga Tower',
    city: 'Darbhanga',
    locality: 'Tower Chowk',
    propertyType: 'house',
    listingType: 'buy',
    priceInr: 6800000,
    areaSqft: 2200,
    bhk: 4,
    highlights: ['Central location', 'Terrace + store room'],
    description: 'Double-storey house in the heart of the city with a wide staircase and a rooftop terrace.',
  },
  {
    id: 'pur-001',
    title: '3BHK flat in Line Bazar',
    city: 'Purnia',
    locality: 'Line Bazar',
    propertyType: 'flat',
    listingType: 'buy',
    priceInr: 3900000,
    areaSqft: 1150,
    bhk: 3,
    highlights: ['Ready to move', 'Near market'],
    description: '3BHK with a modular kitchen; Line Bazar\'s market, clinics and coaching centres are within a kilometre.',
  },
  {
    id: 'beg-001',
    title: 'Plot near Begusarai refinery township',
    city: 'Begusarai',
    locality: 'Refinery Township side',
    propertyType: 'plot',
    listingType: 'buy',
    priceInr: 2100000,
    areaSqft: 1900,
    bhk: null,
    highlights: ['Industrial demand area', '20 ft road'],
    description: 'Residential plot in a locality with steady demand from refinery and industrial staff.',
  },
];

export const CITIES = [...new Set(LISTINGS.map((listing) => listing.city))].sort();

/** ₹45 lakh / ₹1.2 crore / ₹9,500 style formatting. */
export function formatInr(amount: number): string {
  if (amount >= 10000000) {
    const crore = amount / 10000000;
    return `₹${Number.isInteger(crore) ? crore : crore.toFixed(2).replace(/0$/, '')} crore`;
  }
  if (amount >= 100000) {
    const lakh = amount / 100000;
    return `₹${Number.isInteger(lakh) ? lakh : lakh.toFixed(1)} lakh`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function priceLabel(listing: Listing): string {
  return listing.listingType === 'rent' ? `${formatInr(listing.priceInr)}/month` : formatInr(listing.priceInr);
}
