const fs=require('fs'),path=require('path');
const {buildFeed}=require('./_lib');
const esc=s=>String(s||'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug=s=>s.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)+'-'+s.id;
const age=s=>{const h=Math.max(0,(Date.now()-Date.parse(s.date))/36e5);if(h<1/12)return'just now';if(h<1){const m=Math.max(1,Math.round(h*60));return m+(m===1?' minute ago':' minutes ago')}if(h<24){const hh=Math.max(1,Math.round(h));return hh+(hh===1?' hour ago':' hours ago')};const d=Math.round(h/24);return d+(d===1?' day ago':' days ago')};
const CATCLASS={'Planet':'cat-Planet','Kindness':'cat-Kindness','Breakthroughs':'cat-Breakthroughs','Community':'cat-Community','Culture & Joy':'cat-Culture','Good Things':'cat-Good'};
function ssrCard(s,i,lead){
 const also=(s.alsoReportedBy||[]).length?` · also reported by ${s.alsoReportedBy.map(x=>esc(x.source)).join(', ')}`:'';
 if(lead)return `<article class="ecard lead"><div class="ph"><div class="phwrap"><img src="/api/img?u=${encodeURIComponent(s.image)}" alt="Photo from ${esc(s.source)} for: ${esc(s.title)}" fetchpriority="high" referrerpolicy="no-referrer" data-src="${esc(s.image)}" onerror="this.onerror=null;this.src='/api/img?u='+encodeURIComponent(this.dataset.src)"></div><span class="step">1 / 5 · ${esc(s.place)}</span><span class="stamp">5 checks passed</span></div><div class="body"><div class="kicker ${CATCLASS[s.category]||'cat-Good'}"><span class="dot"></span>${esc(s.category)} · ${esc(s.place)} · ${age(s)}</div><h3><a href="${esc(s.link)}" rel="noopener">${esc(s.title)}</a></h3><p class="ex">${esc(s.excerpt)}</p><p class="src">via <strong>${esc(s.source)}</strong> · ${esc(s.host)}${also}</p><div class="actions"><a class="btn primary" href="${esc(s.link)}" rel="noopener">Read the original at ${esc(s.source)}</a><a class="btn" href="/s/${slug(s)}">Share page</a></div></div></article>`;
 return `<article class="ecard"><div class="body"><div class="thumbRow"><div><div class="kicker ${CATCLASS[s.category]||'cat-Good'}"><span class="dot"></span>${i+1} / 5 · ${esc(s.category)} · ${esc(s.place)} · ${age(s)}</div><h3><a href="${esc(s.link)}" rel="noopener">${esc(s.title)}</a></h3></div>${s.image?`<img class="thumb" src="${esc(s.image)}" alt="Photo from ${esc(s.source)}" loading="lazy" referrerpolicy="no-referrer" onload="this.classList.add('loaded');var p=this.parentElement.querySelector('.noimg.loading');if(p)p.hidden=true" onerror="var p=this.parentElement.querySelector('.noimg');if(p){p.classList.remove('loading');p.querySelector('small').textContent='No photo could be loaded'}this.remove()">`:''}</div><p class="ex">${esc(s.excerpt)}</p><p class="src">via <strong>${esc(s.source)}</strong> · ${esc(s.host)}${also}</p><div class="actions"><a class="btn primary" href="${esc(s.link)}" rel="noopener">Read the original at ${esc(s.source)}</a><a class="btn" href="/s/${slug(s)}">Share page</a></div></div></article>`;
}
function latestCard(s){
 return `<article class="card"><div class="ph"><div class="phwrap">${s.image?`<div class="noimg loading" aria-hidden="true"><span>☀<br><small>Photo loading…<br>from ${esc(s.source)}</small></span></div><img src="${esc(s.image)}" alt="Photo from ${esc(s.source)} for: ${esc(s.title)}" loading="lazy" referrerpolicy="no-referrer" onload="this.classList.add('loaded');var p=this.parentElement.querySelector('.noimg.loading');if(p)p.hidden=true" onerror="var p=this.parentElement.querySelector('.noimg');if(p){p.classList.remove('loading');p.querySelector('small').textContent='No photo could be loaded'}this.remove()">`:`<div class="noimg" role="img" aria-label="No photo supplied by ${esc(s.source)}"><span>☀<br><small>No photo from ${esc(s.source)}</small></span></div>`}</div></div><div class="body"><div class="kicker ${CATCLASS[s.category]||'cat-Good'}"><span class="dot"></span>${esc(s.category)} · ${esc(s.place)} · ${age(s)}${Date.now()-Date.parse(s.date)<864e5?' · NEW':''}</div><h3><a href="${esc(s.link)}" rel="noopener">${esc(s.title)}</a></h3><p class="ex">${esc(s.excerpt)}</p><p class="src">via <strong>${esc(s.source)}</strong> · ${esc(s.host)}</p><div class="actions"><a class="btn primary" href="${esc(s.link)}" rel="noopener">Read the original at ${esc(s.source)}</a><a class="btn" href="/s/${slug(s)}">Share page</a></div></div></article>`;
}
const ROUTES={
 '/':['First Light — good things that happened while you slept','Five source-linked good things, frozen for today, then the feed ends. Built for poidh bounty #1627.'],
 '/today':['Today · First Light','Today’s frozen five good things, east to west, with original sources and why we kept them.'],
 '/feed':['The full feed · First Light','A finite, auto-refreshing feed of source-linked good news from around the world.'],
 '/places':['Good news by country · First Light','Spin the sunrise globe and read good news by country.'],
 '/proven':['Proven on-chain · First Light','Completed poidh bounties, accepted claims and exact ETH pots, linked to source.'],
 '/filtered':['Filtered out, in public · First Light','Headlines First Light turned away, with the reason shown.'],
 '/method':['How it works · First Light','Sources, five public checks, ranking, refresh and honest limits.'],
 '/saved':['Your saved stories · First Light','Stories you bookmarked on this device. No account, stored only in your browser.'],
 '/submit':['Send news · First Light','Share a good thing. The same five checks run on the server.'],
};
module.exports=async(req,res)=>{
 try{
  const [html,data]=await Promise.all([fs.promises.readFile(path.join(process.cwd(),'app.html'),'utf8'),buildFeed()]);
  const route=(req.url||'/').split('?')[0].replace(/\/+$/,'')||'/';
  const [title,desc]=ROUTES[route]||ROUTES['/'];
  const base='https://first-light-1627-black-2127.vercel.app';
  const edition=data.editionIds.map(id=>data.stories.find(x=>x.id===id)).filter(Boolean);
  const latest=[...data.stories].sort((a,b)=>Date.parse(b.date)-Date.parse(a.date)).slice(0,6);
  const pubs=new Set(edition.map(x=>x.source)).size,cats=new Set(edition.map(x=>x.category)).size;
  const countries=new Set(edition.filter(x=>x.placeKind!=='global').map(x=>x.place)).size;
  const conts=new Set(edition.filter(x=>x.continent!=='Global').map(x=>x.continent)).size;
  const badge=`Edition No. ${data.editionNumber} · ${data.editionDate} UTC · ${pubs} publishers · ${cats} categories · ${countries} countries · ${conts} continents · frozen for this UTC date`;
  let out=html
   .replace(/<title>.*?<\/title>/,`<title>${esc(title)}</title>`)
   .replace(/<meta name="description" content="[^"]*">/,`<meta name="description" content="${esc(desc)}">`)
   .replace(/<link rel="canonical" href="[^"]*">/,`<link rel="canonical" href="${base}${route==='/'?'':route}">`)
   .replace(/<meta property="og:title" content="[^"]*">/,`<meta property="og:title" content="${esc(title)}">`)
   .replace(/<meta property="og:description" content="[^"]*">/,`<meta property="og:description" content="${esc(desc)}">`)
   .replace(/<meta property="og:url" content="[^"]*">/,`<meta property="og:url" content="${base}${route==='/'?'':route}">`)
   .replace('<span id="issueNo">Vol. sunrise · No doom · No infinite scroll</span>',`<span id="issueNo">Edition No. ${data.editionNumber} · ${data.editionDate} UTC</span>`)
   .replace('<b id="count">…</b>',`<b id="count">${data.count}</b>`)
   .replace('<b id="countryCount">…</b>',`<b id="countryCount">${data.reportedCountryCount||data.countryCount}</b>`)
   .replace('<b id="srcCount">…</b>',`<b id="srcCount">${data.sources.filter(x=>x.ok).length} / ${data.sources.length}</b>`)
   .replace('<b id="rejCount">…</b>',`<b id="rejCount">${data.rejectedCount}</b>`)
   .replace('<b id="newestStory">…</b>',`<b id="newestStory">${latest[0]?age(latest[0]):'—'}</b>`)
   .replace('<b id="last24">…</b>',`<b id="last24">${data.storiesLast24h}</b>`)
   .replace('<span class="badge" id="edBadge">Checking this morning\'s light…</span>',`<span class="badge" id="edBadge">${esc(badge)}</span>`)
   .replace('<div id="edGrid"><div class="skel" aria-hidden="true"></div></div>',edition.length?`<div id="edGrid"><div class="edgrid">${ssrCard(edition[0],0,true)}<div class="edside">${edition.slice(1).map((s,i)=>ssrCard(s,i+1,false)).join('')}</div></div></div>`:'<div id="edGrid"></div>')
   .replace('<div class="arcLegend" id="arcLegend" aria-label="Sunrise edition countries east to west"></div>',`<div class="arcLegend" id="arcLegend" aria-label="Sunrise edition countries east to west">${edition.map((s,i)=>`<span><b>${i+1}</b>${esc(s.place)}</span>`).join('')}</div>`)
   .replace('<div class="teaser" id="teaser"></div>',`<div class="teaser" id="teaser">${latest.map(latestCard).join('')}</div>`);
  if(edition[0]&&edition[0].image)out=out.replace('</head>','<link rel="preload" as="image" href="'+esc(edition[0].image)+'" fetchpriority="high"></head>');
  const safe=JSON.stringify(data).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
  out=out.replace('<script>','<script>window.__FEED__='+safe+'</script>\n<script>');
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.setHeader('Cache-Control','s-maxage=15, stale-while-revalidate=60');
  res.status(200).send(out);
 }catch(e){res.setHeader('Location','/app.html');res.status(302).send('')}
};
