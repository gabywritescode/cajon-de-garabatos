// Old Ghost URLs (www.cajondegarabatos.com, until December 2026) and where
// they live now. Astro turns each into a small page that forwards visitors
// and tells search engines the new address. Taken from Ghost's sitemaps.
const SUBSTACK = 'https://cajondegarabatos.substack.com';
const post = (slug) => `${SUBSTACK}/p/${slug}`;

export const GHOST_REDIRECTS = {
  // Posts → the same issue on Substack
  '/coming-soon': post('bienvenido-a-cajon-de-garabatos'),
  '/flores-en-la-literatura': post('las-flores-en-la-literatura-como'),
  '/para-que-escribimos-y-leemos': post('para-que-escribimos-y-leemos'),
  '/el-amor-en-la-literatura': post('viaje-al-centro-de-la-historia-el'),
  '/estructura-narrativa-tipos-de-trama': post('el-estuche-la-estructura-narrativa'),
  '/escribir-la-verdad-en-la-ficcion': post('escribir-la-verdad'),
  '/la-identidad-como-tema-literario': post('escribir-la-identidad-espejos-deseos'),
  '/la-humedad-en-la-escritura-creativa': post('sensoralia-la-humedad-como-pegamento'),

  // Pages → this site
  '/sobre': '/sobre-mi/',
  '/about': '/en/about/',
  '/author/gabrielle': '/sobre-mi/',
  '/author/gaby': '/sobre-mi/',

  // Tags → the Substack archive
  '/tag/news': `${SUBSTACK}/archive`,
  '/tag/sensoralia': `${SUBSTACK}/archive`,
  '/tag/el-estuche': `${SUBSTACK}/archive`,
  '/tag/ejes': `${SUBSTACK}/archive`,
  '/tag/es': `${SUBSTACK}/archive`,
  '/tag/notas-al-margen': `${SUBSTACK}/archive`,
};
