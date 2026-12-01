// Prototype settings for the "Рядом с тобой" block.
//
// googleKey: the ProAici Google Maps browser key only works on proaici.com (it is referrer-restricted,
// which is correct). To see the real Google map here, either add this prototype's address
// (e.g. http://localhost:8765/*) to the key's allowed referrers in Google Cloud Console, or paste a
// separate dev key below. While it is empty or not allowed, the page falls back to an OpenStreetMap preview.
window.PROAICI_CONFIG = {
  googleKey: '',
  googleMapId: '5d3d3fcd16a95ec9cf970e15',        // same map style as proaici.com/map
  listingsUrl: 'https://proaici.com/api/v1/listings-map',
  listingsFallback: new URL('data/listings-map.json', document.currentScript.src).href, // saved copy, used when the live API is not reachable
  venueUrl: slug => 'https://proaici.com/venues/' + slug,
  // Demo "you are here" point: Piața Marii Adunări Naționale, Chișinău.
  // In the real app this comes from the phone's location (after the user allows it).
  here: { lat: 47.0245, lng: 28.8323 },
  nearbyCategories: ['restaurants', 'cafes', 'bars-clubs'],
};
