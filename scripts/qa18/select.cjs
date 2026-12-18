const fs = require('node:fs');
function choose(manifest, observed, read) {
  const keys = ['/(site)/page','/(site)/services/vertical-video/page','/(site)/services/reklamnye-roliki/page'];
  const lists = keys.map(k => { const v=manifest.pages[k]; if (!Array.isArray(v)) throw Error('missing manifest route '+k); return new Set(v); });
  const layout = new Set(manifest.pages['/(site)/layout'] || []);
  const matches = [...lists[0]].filter(x => x.endsWith('.js') && lists.every(s=>s.has(x)) && !layout.has(x) && observed.every(s=>s.has('/_next/'+x)) && read(x).includes('next/image'));
  if(matches.length !== 1) throw Error('expected one shared next/image chunk, found '+matches.length+': '+matches.join(', '));
  return '/_next/'+matches[0];
}
module.exports = {choose};
