// Where the site is served. The deploy workflow fills these in from GitHub Pages, so before the domain is connected the
// site works at https://<owner>.github.io/<repo>/. Once the domain is live, set SITE_URL to it and BASE_PATH to '/'.
export const SITE_URL = process.env.SITE_URL || 'https://technnis.github.io';
export const BASE_PATH = process.env.BASE_PATH || '/';

// Contact channels. A button only shows when its value is filled in.
// email: 'hola@example.com' · whatsapp: digits with country code, e.g. '5215512345678' · instagram: handle without @
export const CONTACT = {
  email: 'hola@technnis.net',
  whatsapp: '525529113569',
  instagram: 'technnis',
};

// Studio address, used for the map link and structured data.
export const ADDRESS = {
  street: 'Av. Toluca 1086',
  area: 'Olivar de los Padres',
  city: 'Álvaro Obregón, Ciudad de México',
  mapsUrl: 'https://maps.google.com/?q=Av.+Toluca+1086+Olivar+de+los+Padres+CDMX',
};

// Keep search engines away until the site is public. Set to true on launch day.
export const INDEXABLE = false;
