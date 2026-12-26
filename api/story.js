const {buildFeed}=require('./_lib');
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CATCOLOR={'Planet':'#2e6b3e','Kindness':'#b23a48','Breakthroughs':'#3b4a8c','Community':'#9a5b00','Culture & Joy':'#7a3e7a','Good Things':'#9c4512'};
const ACTIONS={'Kindness':'Thank one person today, out loud, by name.','Planet':'Pick up five pieces of litter on your next walk.','Breakthroughs':'Send this story to someone who thinks nothing improves.','Community':'Say hello to a neighbour you usually walk past.','Culture & Joy':'Share one song, poem or photo that made you smile.','Good Things':'Do one small good thing before lunch.'};
const CSS=`html[data-theme="dark"] body{background:#14110d;color:#f3ead9}
html[data-theme="dark"] nav{background:#14110d;border-bottom-color:#453b2c}
html[data-theme="dark"] nav .brand{color:#f3ead9}
html[data-theme="dark"] nav .links a{color:#b8ab94}
html[data-theme="dark"] li,html[data-theme="dark"] .receipt{background:#1e1a15;border-color:#332c22}
html[data-theme="dark"] .badge{color:#d8cbb2;border-color:#453b2c}
html[data-theme="dark"] .btn{background:#f3ead9;color:#14110d;border-color:#f3ead9}
html[data-theme="dark"] .btn.ghost{background:transparent;color:#f3ead9;border-color:#55483a}
html[data-theme="dark"] p.body,html[data-theme="dark"] .pass{color:#d8cbb2}
#themeBtn{float:right;margin-left:10px;width:38px;height:38px;border-radius:50%;border:1px solid #c9c0ae;background:transparent;color:inherit;cursor:pointer;font-size:16px}
@media(max-width:760px){nav .links a{background:#fffdf8}html[data-theme="dark"] nav .links a{background:#1e1a15;border-color:#453b2c;color:#f3ead9}}
body{font-family:Georgia,serif;background:#faf7f0;color:#1a1714;margin:0;padding:0}
nav{position:relative;background:#faf7f0;border-bottom:1px solid #d8d0c2;padding:12px 18px;font-family:system-ui}
nav .brand{color:#1a1714;text-decoration:none;font-weight:700;font-family:Georgia,serif;font-size:19px}
nav .menuHint{display:none}
nav .links{float:right;font-size:13.5px}
nav .links a{color:#6b6257;font-weight:650;margin-left:12px;text-decoration:none;display:inline-flex;align-items:center;gap:5px;padding:6px 2px}
nav .links a .ic{font-size:15px;line-height:1}
@media(max-width:760px){
 nav{padding:10px 14px 12px}
 nav .menuHint{display:block;font-size:12.5px;font-weight:700;color:#6b6257;margin:10px 0 7px}
 nav .links{float:none;display:grid;grid-template-columns:repeat(4,1fr);gap:7px}
 nav .links a{flex-direction:column;justify-content:center;gap:3px;text-align:center;margin-left:0;border:1px solid #d8d0c2;border-radius:9px;background:#fffdf8;padding:9px 2px 8px;height:64px;font-size:12px;line-height:1.15;color:#1a1714}
 nav .links a .ic{font-size:20px}
}
main{max-width:700px;margin:auto;padding:24px 18px 44px}
.kicker{font-family:system-ui;font-size:11px;font-weight:850;letter-spacing:.14em;text-transform:uppercase}
h1{line-height:1.16;font-weight:500;font-size:clamp(28px,7vw,42px)}
img{width:100%;border-radius:6px;display:block}
.caption{font-family:system-ui;font-size:12.5px;color:#8a7f6f;margin-top:7px}
p.body{font-size:17px;line-height:1.75;color:#33302a}
.receipt{font-family:system-ui;font-size:13.5px;background:#fffdf8;border:1px solid #e3dccf;border-radius:6px;padding:13px 17px;line-height:1.65}
.pass{font-family:system-ui;font-size:14px;border-top:1px solid #e3dccf;padding:11px 2px;color:#4a4238}
.btn{display:inline-block;background:#1a1714;color:#faf7f0;text-decoration:none;font-family:system-ui;font-weight:650;border-radius:4px;padding:11px 17px;margin:8px 8px 0 0}
.btn.ghost{background:transparent;color:#1a1714;border:1px solid #c9c0ae}
small{font-family:system-ui;color:#8a7f6f}small a{color:#9c4512}
.rel{border-top:3px double #1a1714;margin-top:30px;padding-top:14px}
.rel a{color:inherit;text-decoration:none}.rel a:hover{text-decoration:underline}
.rel .t{font-size:19px;line-height:1.35;margin:3px 0 12px}`;
const NAV=`<nav aria-label="First Light menu"><a class="brand" href="/">First Light</a><span class="menuHint">Menu — tap one, nothing is hidden:</span><span class="links"><a href="/" aria-label="Today: five good things"><span>Today</span></a><a href="/feed" aria-label="All news"><span>All news</span></a><a href="/places" aria-label="Countries: good news by country"><span>Countries</span></a><a href="/proven" aria-label="Proof: good things proven on-chain"><span>Proof</span></a><a href="/filtered" aria-label="Kept out: headlines we turned away"><span>Kept out</span></a><a href="/method" aria-label="How it works"><span>How it works</span></a><a href="/submit" aria-label="Send news: share a good thing"><span>Send news</span></a><a href="/saved" data-saved-link aria-label="Saved stories"><span>Saved</span></a></span><button id="themeBtn" type="button" aria-label="Toggle dark theme" title="Dark / light">☾</button></nav>`;
module.exports=async(req,res)=>{
 const rawId=String(req.query.id||'');const id=(rawId.match(/-([a-z0-9]{4,16})$/i)||[])[1]||rawId;
 if(!/^[a-z0-9]{4,16}$/i.test(id)){
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.setHeader('Cache-Control','no-store');
  return res.status(404).send(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script>try{var q=new URLSearchParams(location.search).get('theme');var t=q||localStorage.getItem('fl-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}</script><title>Story not found · First Light</title><meta name="robots" content="noindex"><style>${CSS}</style></head><body>${NAV}<main><h1>That story link is not valid.</h1><p class="body">Share links look like /s/ followed by a short story code. This one does not, so there is nothing to show here.</p><p><a class="btn" href="/">See today's five good things</a> <a class="btn ghost" href="/feed">All news</a> <a class="btn ghost" href="/places">Countries</a></p><script>(function(){try{var n=JSON.parse(localStorage.getItem('fl-saved')||'[]').length;var a=document.querySelector('[data-saved-link] span');if(a&&n)a.textContent='Saved · '+n;a.style.whiteSpace='nowrap'}catch(e){}
var b=document.getElementById('themeBtn');function paint(){if(b)b.textContent=document.documentElement.dataset.theme==='dark'?'☀':'☾'}paint();
if(b)b.onclick=function(){var dark=document.documentElement.dataset.theme!=='dark';document.documentElement.dataset.theme=dark?'dark':'light';try{localStorage.setItem('fl-theme',dark?'dark':'light')}catch(e){}paint()};})();</script></main></body></html>`);
 }
 const d=await buildFeed();const s=d.stories.find(x=>x.id===id);
 const host=req.headers.host,base='https://'+host;
 const title=s?s.title:'First Light — while you slept';
 const desc=s?(s.excerpt||s.summary):'Five source-linked good things that happened while you slept, each linked to its original publisher. Built for poidh bounty #1627.';
 const img=s&&s.image?s.image:base+'/og.png';
 const slug=s?s.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)+'-'+s.id:id;
 const related=s?d.stories.filter(x=>x.id!==s.id&&(x.category===s.category||x.place===s.place)).slice(0,3):[];
 res.setHeader('Content-Type','text/html; charset=utf-8');
 res.setHeader('Cache-Control',s?'s-maxage=30, stale-while-revalidate=300':'no-store');
 res.status(s?200:404).send(`<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><script>try{var q=new URLSearchParams(location.search).get('theme');var t=q||localStorage.getItem('fl-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
<title>${esc(title)} · First Light</title><meta name="description" content="${esc(desc.slice(0,300))}">
<link rel="canonical" href="${s?base+'/s/'+esc(slug):base+'/'}">${s?'':'<meta name="robots" content="noindex">'}
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc.slice(0,300))}">
<meta property="og:image" content="${esc(img)}"><meta property="og:type" content="article"><meta property="og:url" content="${s?base+'/s/'+esc(slug):base+'/'}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc.slice(0,300))}"><meta name="twitter:image" content="${esc(img)}">
<style>${CSS}</style></head>
<body>${NAV}<main>
${s?`<p class="kicker" style="color:${CATCOLOR[s.category]||'#9c4512'}">● ${esc(s.category)} · ${esc(s.place)}${s.placeKind==='publisher-base'?' (publisher home country)':''} · via ${esc(s.source)}</p>
<h1>${esc(s.title)}</h1>${s.image?`<img src="${esc(s.image)}" alt="Photo from ${esc(s.source)}" onerror="this.outerHTML='<div class=receipt>No photo could be loaded from the publisher.</div>'"><p class="caption">Photo via ${esc(s.source)} · ${esc(s.host)}</p>`:''}
<p class="body">${esc(s.summary||s.excerpt)}</p>
<div class="receipt"><strong>Why it is here · 5 checks passed · score ${s.score}</strong>
<ul>${s.gates.map(g=>`<li>${esc(g)}</li>`).join('')}</ul></div>
${(s.alsoReportedBy||[]).length?`<div class="receipt"><strong>Also reported by</strong><ul>${s.alsoReportedBy.map(x=>`<li><a href="${esc(x.link)}" rel="noopener">${esc(x.source)}</a> · ${esc(x.host)}</li>`).join('')}</ul></div>`:''}
<p class="pass"><strong>Pass it on:</strong> ${esc(ACTIONS[s.category]||ACTIONS['Good Things'])}</p>
<p><a class="btn" href="${esc(s.link)}" rel="noopener">Read the original at ${esc(s.source)}</a>
<a class="btn ghost" href="/">Today's sunrise edition</a>
<a class="btn ghost" href="/places">More by country</a>
<a class="btn ghost" target="_blank" rel="noopener" href="https://x.com/intent/post?text=${encodeURIComponent(s.title+' — via First Light')}&url=${encodeURIComponent(base+'/s/'+slug)}">Post on X</a>
<a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(s.title+' '+base+'/s/'+id)}">WhatsApp</a>
<button class="btn ghost" type="button" id="copyBtn">Share / copy link</button><span id="copyStatus" role="status" style="font-family:system-ui;font-size:13.5px"></span>
<script>document.getElementById('copyBtn').onclick=async function(){var url='${base}/s/${slug}';var st=document.getElementById('copyStatus');try{await navigator.clipboard.writeText(url);this.textContent='Link copied ✓';st.textContent=' Share link copied.'}catch(e){st.textContent=' Copy this link: '+url}var b=this;setTimeout(function(){b.textContent='Share / copy link'},2000)};</script></p>
${related.length?`<div class="rel"><p class="kicker" style="color:#6b6257">More good things like this</p>${related.map(r=>`<div class="kicker" style="color:${CATCOLOR[r.category]||'#9c4512'}">● ${esc(r.category)} · ${esc(r.place)}</div><div class="t"><a href="/s/${r.id}">${esc(r.title)}</a></div>`).join('')}</div>`:''}`
:'<h1>This story has rotated out of the fresh feed.</h1><p class="body">First Light keeps the last 30 days so the morning stays honest. There is newer good news waiting.</p><p><a class="btn" href="/">See today\'s edition</a></p>'}
<p><small>Menu: <a href="/">Today</a> · <a href="/feed">All news</a> · <a href="/places">Countries</a> · <a href="/saved">Saved</a> · <a href="/edition">Morning card</a></small></p><p><small>Built for <a href="https://poidh.xyz/base/bounty/1627">poidh bounty #1627</a> · headlines, summaries and photos belong to their publishers</small></p>
<script>(function(){try{var n=JSON.parse(localStorage.getItem('fl-saved')||'[]').length;var a=document.querySelector('[data-saved-link] span');if(a&&n)a.textContent='Saved · '+n;a.style.whiteSpace='nowrap'}catch(e){}
var b=document.getElementById('themeBtn');function paint(){if(b)b.textContent=document.documentElement.dataset.theme==='dark'?'☀':'☾'}paint();
if(b)b.onclick=function(){var dark=document.documentElement.dataset.theme!=='dark';document.documentElement.dataset.theme=dark?'dark':'light';try{localStorage.setItem('fl-theme',dark?'dark':'light')}catch(e){}paint()};})();</script></main></body></html>`);
};
