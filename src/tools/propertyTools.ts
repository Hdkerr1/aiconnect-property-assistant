// The tools the visitor's model calls. This demo serves them from the page itself
// (a local ToolSource), so the whole demo is a static site. In production the same
// three tools would sit behind an MCP server with McpToolSource, with no change
// to the chat code.

import type { ToolDefinition, ToolSource } from '@tensorpass/aiconnect';
import { LISTINGS, formatInr, type Listing } from '../data/listings';

const DEFINITIONS: ToolDefinition[] = [
  {
    name: 'search_listings',
    description:
      'Search the BiharAssets demo catalog for properties to buy or rent in Bihar. ' +
      'Always call this before recommending any property. Prices are in Indian rupees: ' +
      'for rent, priceInr is the monthly rent.',
    inputSchema: {
      type: 'object',
      properties: {
        city: {
          type: 'string',
          description: 'City in Bihar, for example Patna, Gaya, Muzaffarpur, Bhagalpur, Darbhanga, Purnia, Begusarai',
        },
        propertyType: {
          type: 'string',
          enum: ['flat', 'house', 'plot', 'shop'],
          description: 'Kind of property the visitor wants',
        },
        listingType: {
          type: 'string',
          enum: ['buy', 'rent'],
          description: 'Whether the visitor wants to buy or rent',
        },
        maxPriceInr: {
          type: 'number',
          description: 'Maximum budget in rupees (monthly rent when listingType is rent). 1 lakh = 100000, 1 crore = 10000000',
        },
        minBhk: { type: 'number', description: 'Minimum bedrooms (BHK) for flats and houses' },
        query: {
          type: 'string',
          description: 'Free-text words to match against locality, title and highlights, for example "near AIIMS" or "metro"',
        },
      },
    },
  },
  {
    name: 'get_listing',
    description: 'Read the full details of one listing by its id, for example pat-003.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'The listing id returned by search_listings' },
      },
      required: ['id'],
    },
  },
  {
    name: 'price_guidance',
    description:
      'Summarise the price range in the demo catalog for a city and property type, ' +
      'so the assistant can set budget expectations before searching.',
    inputSchema: {
      type: 'object',
      properties: {
        city: { type: 'string', description: 'City in Bihar' },
        propertyType: { type: 'string', enum: ['flat', 'house', 'plot', 'shop'] },
        listingType: { type: 'string', enum: ['buy', 'rent'] },
      },
      required: ['city'],
    },
  },
];

function text(value: unknown): string | null {
  return typeof value === 'string' && value.trim() ? value.trim().toLowerCase() : null;
}

function num(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function summary(listing: Listing) {
  return {
    id: listing.id,
    title: listing.title,
    city: listing.city,
    locality: listing.locality,
    propertyType: listing.propertyType,
    listingType: listing.listingType,
    price: listing.listingType === 'rent' ? `${formatInr(listing.priceInr)}/month` : formatInr(listing.priceInr),
    priceInr: listing.priceInr,
    areaSqft: listing.areaSqft,
    bhk: listing.bhk,
    highlights: listing.highlights,
  };
}

function searchListings(args: Record<string, unknown>): string {
  const city = text(args.city);
  const propertyType = text(args.propertyType);
  const listingType = text(args.listingType);
  const maxPrice = num(args.maxPriceInr);
  const minBhk = num(args.minBhk);
  const query = text(args.query);

  const matches = LISTINGS.filter((listing) => {
    if (city && listing.city.toLowerCase() !== city) return false;
    if (propertyType && listing.propertyType !== propertyType) return false;
    if (listingType && listing.listingType !== listingType) return false;
    if (maxPrice !== null && listing.priceInr > maxPrice) return false;
    if (minBhk !== null && (listing.bhk === null || listing.bhk < minBhk)) return false;
    if (query) {
      const haystack = `${listing.title} ${listing.locality} ${listing.city} ${listing.highlights.join(' ')}`.toLowerCase();
      const words = query.split(/\s+/).filter((word) => word.length > 2);
      if (words.length && !words.some((word) => haystack.includes(word))) return false;
    }
    return true;
  }).sort((a, b) => a.priceInr - b.priceInr);

  return JSON.stringify({
    count: matches.length,
    note:
      matches.length === 0
        ? 'No demo listing matches. Suggest widening the budget or trying a nearby locality, then search again.'
        : 'Demo catalog results, cheapest first.',
    listings: matches.slice(0, 6).map(summary),
  });
}

function getListing(args: Record<string, unknown>): string {
  const id = text(args.id);
  const listing = LISTINGS.find((entry) => entry.id === id);
  if (!listing) {
    return JSON.stringify({ error: `No listing with id ${String(args.id)}. Call search_listings first.` });
  }
  return JSON.stringify({ ...summary(listing), description: listing.description });
}

function priceGuidance(args: Record<string, unknown>): string {
  const city = text(args.city);
  const propertyType = text(args.propertyType);
  const listingType = text(args.listingType);
  const pool = LISTINGS.filter((listing) => {
    if (city && listing.city.toLowerCase() !== city) return false;
    if (propertyType && listing.propertyType !== propertyType) return false;
    if (listingType && listing.listingType !== listingType) return false;
    return true;
  });
  if (!pool.length) {
    return JSON.stringify({ count: 0, note: 'The demo catalog has nothing in that slice yet.' });
  }
  const prices = pool.map((listing) => listing.priceInr).sort((a, b) => a - b);
  const mid = Math.floor(prices.length / 2);
  const median = prices.length % 2 === 1 ? prices[mid] : Math.round((prices[mid - 1] + prices[mid]) / 2);
  return JSON.stringify({
    count: pool.length,
    city: pool[0].city,
    range: `${formatInr(prices[0])} to ${formatInr(prices[prices.length - 1])}`,
    median: formatInr(median),
    note: 'Ranges come from the small demo catalog, so treat them as orientation, not a market valuation.',
  });
}

export const propertyTools: ToolSource = {
  listTools: async () => DEFINITIONS,

  async callTool(name, args) {
    switch (name) {
      case 'search_listings':
        return searchListings(args);
      case 'get_listing':
        return getListing(args);
      case 'price_guidance':
        return priceGuidance(args);
      default:
        throw new Error(`Unknown tool ${name}`);
    }
  },
};
