const fs=require('node:fs'); const report=JSON.parse(fs.readFileSync('qa18-results.json','utf8'));
let cases=[]; function walk(s){ for(const x of s.specs||[]) for(const t of x.tests||[]) cases.push({title:x.title,status:t.status,results:t.results}); for(const child of s.suites||[]) walk(child); } for(const s of report.suites||[]) walk(s);
if(cases.length!==20 || cases.some(x=>x.status!=='expected' || !x.results.length || x.results.some(r=>r.status!=='passed'))) { console.error('QA18 requires exactly 20 passed tests, no skips, retries or failures:',JSON.stringify(cases.filter(x=>x.status!=='expected'||!x.results.length||x.results.some(r=>r.status!=='passed')))); process.exit(1); }
console.log('QA18: 20 passed, no skips');
