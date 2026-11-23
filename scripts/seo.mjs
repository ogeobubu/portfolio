export const title = 'Oge Obubu — Senior Full-Stack & Frontend Engineer in Lagos';
export const description = 'Lagos engineer Oge Obubu builds with React, React Native, TypeScript, Node.js, Nest.js and PostgreSQL. Available for select web, mobile and full-stack projects.';
export function siteUrl(value = 'https://ogeobubu.dev') {
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash || url.pathname !== '/') throw new Error('VITE_SITE_URL must be an HTTP(S) origin without a path, query or fragment');
  return url.origin + '/';
}
export const escapeHtml = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
