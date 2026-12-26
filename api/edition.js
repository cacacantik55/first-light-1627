const {buildFeed,morningEdition}=require('./_lib');
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// The shareable morning card: today's five headlines on one page,
// so the ritual itself can be shared, not only single stories.
module.exports=async(req,res)=>{
 const d=await buildFeed();const ed=(d.editionIds&&d.editionIds.length?d.editionIds.map(id=>d.stories.find(x=>x.id===id)).filter(Boolean):morningEdition(d.stories));
 const host=req.headers.host,base='https://'+host;
 const date=new Date(d.generatedAt).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
 const pubs=new Set(ed.map(s=>s.source)).size,cats=new Set(ed.map(s=>s.category)).size,conts=new Set(ed.filter(s=>s.continent!=='Global').map(s=>s.continent)).size,countries=new Set(ed.filter(s=>s.placeKind!=='global').map(s=>s.place)).size;
 const desc='Five good things that happened while you slept: '+ed.map(s=>s.title).join(' · ');
 res.setHeader('Content-Type','text/html; charset=utf-8');
 res.setHeader('Cache-Control','s-maxage=30, stale-while-revalidate=300');
 res.status(200).send(`<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>First Light morning card · ${esc(date)}</title><meta name="description" content="${esc(desc.slice(0,300))}">
<link rel="canonical" href="${base}/edition">
<meta property="og:title" content="While you slept: five good things (${esc(date)})">
<meta property="og:description" content="${esc(desc.slice(0,300))}">
<meta property="og:image" content="${base}/og.png"><meta property="og:type" content="website"><meta property="og:url" content="${base}/edition">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="While you slept: five good things">
<meta name="twitter:description" content="Five good things. Five minutes. Then I closed the tab. Built for poidh bounty #1627.">
<meta name="twitter:image" content="${base}/og.png">
<style>body{font-family:Georgia,serif;margin:0;color:#1a1714;background:#faf7f0;min-height:100vh}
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
main{max-width:700px;margin:auto;padding:26px 18px 44px}
h1{font-size:clamp(34px,9vw,54px);line-height:1.05;font-weight:500;margin:10px 0}
.badge{display:block;border-top:1px solid #d8d0c2;border-bottom:1px solid #d8d0c2;padding:9px 2px;font-family:system-ui;font-size:13px;font-weight:650;color:#4a4238}
ol{list-style:none;padding:0;display:grid;gap:0}li{background:#fffdf8;border:1px solid #e3dccf;border-radius:6px;padding:16px;margin-top:12px}
li a{color:inherit;text-decoration:none}li a:hover{text-decoration:underline}
.k{font-family:system-ui;font-size:11px;font-weight:850;letter-spacing:.14em;text-transform:uppercase;color:#9c4512}
.t{font-size:20px;line-height:1.32;margin:5px 0}.s{font-family:system-ui;font-size:13px;color:#8a7f6f}
.btn{display:inline-block;white-space:nowrap;font-family:system-ui;cursor:pointer;border:1px solid #1a1714;background:#1a1714;color:#faf7f0;text-decoration:none;font-weight:650;border-radius:4px;padding:12px 19px;margin:8px 8px 0 0}
.btn.ghost{background:transparent;color:#1a1714;border-color:#c9c0ae}
small{font-family:system-ui;color:#8a7f6f}small a{color:#9c4512}</style></head>
<body><nav aria-label="First Light menu"><a class="brand" href="/">☀ First Light</a><span class="menuHint">Menu — tap one, nothing is hidden:</span><span class="links"><a href="/" aria-label="Today: five good things"><span class="ic" aria-hidden="true">☀️</span><span>Today</span></a><a href="/feed" aria-label="All news"><span class="ic" aria-hidden="true">📰</span><span>All news</span></a><a href="/places" aria-label="Countries: good news by country"><span class="ic" aria-hidden="true">🌍</span><span>Countries</span></a><a href="/proven" aria-label="Proof: good things proven on-chain"><span class="ic" aria-hidden="true">🏆</span><span>Proof</span></a><a href="/filtered" aria-label="Kept out: headlines we turned away"><span class="ic" aria-hidden="true">🚫</span><span>Kept out</span></a><a href="/method" aria-label="How it works"><span class="ic" aria-hidden="true">ℹ️</span><span>How it works</span></a><a href="/submit" aria-label="Send news: share a good thing"><span class="ic" aria-hidden="true">✉️</span><span>Send news</span></a><a href="/feed?saved=1" aria-label="Saved stories"><span class="ic" aria-hidden="true">🔖</span><span>Saved</span></a></span></nav><main><p><small>FIRST LIGHT · MORNING CARD</small></p>
<h1>While you slept,<br>five good things happened.</h1>
<p><span class="badge">${esc(date)} · ${pubs} publisher${pubs===1?'':'s'} · ${cats} categor${cats===1?'y':'ies'} · ${countries} countr${countries===1?'y':'ies'} · ${conts} continent${conts===1?'':'s'}</span></p>
<ol>${ed.map((s,i)=>`<li><div class="k">${i+1} / ${ed.length} · ${esc(s.category)} · ${esc(s.place)}${s.placeKind==='publisher-base'?' (publisher base)':''}</div>
<div class="t"><a href="/s/${s.id}">${esc(s.title)}</a></div>
<div class="s">via ${esc(s.source)} · <a href="${esc(s.link)}" rel="noopener">original story</a></div></li>`).join('')}</ol>
<p>Five good things. Five minutes. Then close the tab.</p>
<p><a class="btn" href="/">Open today's edition</a>
<a class="btn ghost" target="_blank" rel="noopener" href="https://x.com/intent/post?text=${encodeURIComponent('Five good things that happened while you slept, then the feed ends.')}&url=${encodeURIComponent(base+'/edition')}">Post on X</a>
<a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('Five good things that happened while you slept '+base+'/edition')}">WhatsApp</a>
<button class="btn ghost" id="shareBtn" type="button">Copy link</button></p>
<p><small id="shareStatus" role="status"></small></p>
<p><small id="liveNote">● Live · checking for fresher good news every minute…</small></p>
<script>
document.getElementById('shareBtn').onclick=async()=>{
 const url=location.href;
 const payload={title:document.title,text:'Five good things that happened while you slept, then the feed ends.',url};
 const st=document.getElementById('shareStatus');
 try{
  if(navigator.share){await navigator.share(payload);st.textContent='Share sheet opened.'}
  else{await navigator.clipboard.writeText(url);st.textContent='Link copied: '+url}
 }catch(e){
  if(e&&e.name==='AbortError'){st.textContent='Share cancelled.'}
  else{try{await navigator.clipboard.writeText(url);st.textContent='Link copied: '+url}catch{st.textContent='Copy this link: '+url}}
 }
};
(function(){
 var current=${JSON.stringify(ed.map(s=>s.id))};
 var note=document.getElementById('liveNote');
 function check(){
  fetch('/api/feed',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(d){
   if(!d)return;
   var ids=d.editionIds||[];
   if(ids.join(',')!==current.join(',')){note.textContent='● Live · a fresher edition just landed, updating…';location.reload();return}
   note.textContent='● Live · checked '+new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'UTC'})+' UTC · next check in a minute';
  }).catch(function(){note.textContent='● Live · reconnecting…'});
 }
 setInterval(function(){if(!document.hidden)check()},60000);
 document.addEventListener('visibilitychange',function(){if(!document.hidden)check()});
})();
</script>
<p><small>Built for <a href="https://poidh.xyz/base/bounty/1627">poidh bounty #1627</a> · every headline links to its original publisher</small></p>
</main></body></html>`)};
