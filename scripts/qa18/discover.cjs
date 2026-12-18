const fs = require('node:fs');
const { chromium } = require('playwright');
const {choose} = require('./select.cjs');
(async()=>{
  const browser=await chromium.launch();
  try {
    const observed=[];
    for(const route of ['/','/services/vertical-video','/services/reklamnye-roliki']) {
      const page=await browser.newPage(); const paths=new Set();
      page.on('response', r=>{const u=new URL(r.url()); if(u.origin==='http://127.0.0.1:3100' && r.status()===200) paths.add(u.pathname);});
      const response=await page.goto('http://127.0.0.1:3100'+route,{waitUntil:'networkidle'});
      if(!response || response.status()!==200) throw Error('route unavailable '+route);
      observed.push(paths); await page.close();
    }
    const manifest=JSON.parse(fs.readFileSync('.next/app-build-manifest.json','utf8'));
    console.log(choose(manifest,observed,p=>fs.readFileSync('.next/'+p,'utf8')));
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
