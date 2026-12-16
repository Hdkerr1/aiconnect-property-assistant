import { propertyTools } from '../src/tools/propertyTools';

async function main() {
  const tools = await propertyTools.listTools();
  console.log('tools:', tools.map((t) => t.name).join(', '));
  console.log(
    'search Patna 3BHK <=60L:',
    await propertyTools.callTool('search_listings', {
      city: 'Patna',
      propertyType: 'flat',
      listingType: 'buy',
      maxPriceInr: 6000000,
      minBhk: 3,
    }),
  );
  console.log(
    'search plots near AIIMS:',
    await propertyTools.callTool('search_listings', { propertyType: 'plot', query: 'AIIMS', maxPriceInr: 3000000 }),
  );
  console.log(
    'search rent Gaya <=10000:',
    await propertyTools.callTool('search_listings', { city: 'Gaya', listingType: 'rent', maxPriceInr: 10000 }),
  );
  console.log(
    'guidance Patna flat buy:',
    await propertyTools.callTool('price_guidance', { city: 'Patna', propertyType: 'flat', listingType: 'buy' }),
  );
  console.log(
    'empty search:',
    await propertyTools.callTool('search_listings', { city: 'Patna', propertyType: 'shop' }),
  );
  console.log('get_listing pat-003:', await propertyTools.callTool('get_listing', { id: 'pat-003' }));
}

void main();
