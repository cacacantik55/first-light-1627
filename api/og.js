const {buildFeed,morningEdition,editionNumberFor}=require('./_lib');
const esc=s=>String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const wrap=(t,n)=>{const words=String(t||'').split(/\s+/);const lines=[];let line='';
 for(const w of words){if((line+' '+w).trim().length>n){lines.push(line.trim());line=w}else line+=' '+w}
 if(line.trim())lines.push(line.trim());return lines.slice(0,2)};
module.exports=async(req,res)=>{
 try{
  const d=await buildFeed();
  const date=/^\d{4}-\d{2}-\d{2}$/.test(req.query.date||'')?req.query.date:d.editionDate;
  const ed=date===d.editionDate?d.editionIds.map(id=>d.stories.find(x=>x.id===id)).filter(Boolean):morningEdition(d.stories,date);
  const colors=['#2e6b3e','#b23a48','#3b4a8c','#9a5b00','#7a3e7a'];
  const rows=ed.map((s,i)=>{
   const lines=wrap(s.title,58);
   return `<g transform="translate(72 ${218+i*72})"><circle cx="14" cy="14" r="14" fill="${colors[i%5]}"/><text x="14" y="20" text-anchor="middle" font-family="Arial" font-size="15" font-weight="700" fill="#faf7f0">${i+1}</text>
   <text x="48" y="10" font-family="Arial" font-size="15" font-weight="700" letter-spacing="2" fill="${colors[i%5]}">${esc((s.category+' · '+s.place+' · '+String(s.date).slice(0,10)).toUpperCase())}</text>
   ${lines.map((l,j)=>`<text x="48" y="${38+j*27}" font-family="Georgia,serif" font-size="25" fill="#1a1714">${esc(l)}</text>`).join('')}</g>`;
  }).join('');
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#faf7f0"/><rect width="1200" height="10" fill="#1a1714"/>
<circle cx="1055" cy="92" r="46" fill="#d97706"/><path d="M72 150 Q600 40 1128 150" fill="none" stroke="#d8d0c2" stroke-width="3" stroke-dasharray="4 9"/>
<text x="72" y="72" font-family="Georgia,serif" font-size="46" font-weight="700" fill="#1a1714">FIRST LIGHT</text>
<text x="72" y="108" font-family="Arial" font-size="19" font-weight="700" letter-spacing="3" fill="#6b6257">EDITION NO. ${editionNumberFor(date)} · ${esc(date)} UTC · WHILE YOU SLEPT</text>
<text x="72" y="178" font-family="Georgia,serif" font-size="42" fill="#1a1714">Five good things. Then the feed ends.</text>
${rows}
<text x="72" y="596" font-family="Arial" font-size="20" font-weight="700" fill="#9c4512">Built for poidh bounty #1627 · original sources · receipts shown</text>
</svg>`;
  res.setHeader('Content-Type','image/svg+xml; charset=utf-8');
  res.setHeader('Cache-Control','s-maxage=300, stale-while-revalidate=3600');
  res.status(200).send(svg);
 }catch(e){res.status(502).send('og unavailable')}
};
