const {test}=require('node:test'); const assert=require('node:assert/strict'); const {choose}=require('./select.cjs');
const keys=['/(site)/page','/(site)/services/vertical-video/page','/(site)/services/reklamnye-roliki/page'];
const paths=['static/a.js','static/layout.js']; const pages=Object.fromEntries(keys.map(k=>[k,paths])); pages['/(site)/layout']=['static/layout.js']; const seen=keys.map(()=>new Set(paths.map(x=>'/_next/'+x)));
test('selects shared requested non-layout image chunk',()=>assert.equal(choose({pages},seen,()=> 'next/image'),'/_next/static/a.js'));
test('rejects missing requests',()=>assert.throws(()=>choose({pages},[...seen.slice(0,2),new Set()],()=> 'next/image')));
test('rejects ambiguous chunks',()=>{const p=Object.fromEntries(Object.entries(pages).map(([k,v])=>[k,k==='/(site)/layout'?v:[...v,'static/b.js']]));const s=seen.map(x=>new Set([...x,'/_next/static/b.js']));assert.throws(()=>choose({pages:p},s,()=> 'next/image'));});
