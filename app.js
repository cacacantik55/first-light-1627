
const $=s=>document.querySelector(s),esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.__imgFallback=function(el){if(el.dataset.proxied&&!el.dataset.directTried){el.dataset.directTried='1';el.src=el.dataset.src}else if(!el.dataset.proxied){el.dataset.proxied='1';el.src='/api/img?u='+encodeURIComponent(el.dataset.src||el.src)}else{const w=el.closest('.phwrap,.swipeCard');const p=w&&w.querySelector('.noimg');if(p){p.classList.remove('loading');const sm=p.querySelector('small');if(sm)sm.textContent='No photo could be loaded from '+(el.dataset.source||'the publisher')}el.remove()}};
window.__imgLoaded=function(el){el.classList.add('loaded');const w=el.closest('.phwrap,.swipeCard');const p=w&&w.querySelector('.noimg.loading');if(p)p.hidden=true};
const ACTIONS={'Kindness':'Thank one person today, out loud, by name.','Planet':'Pick up five pieces of litter on your next walk.','Breakthroughs':'Send this story to someone who thinks nothing improves.','Community':'Say hello to a neighbour you usually walk past.','Culture & Joy':'Share one song, poem or photo that made you smile.','Good Things':'Do one small good thing before lunch.'};
const CATCLASS={'Planet':'cat-Planet','Kindness':'cat-Kindness','Breakthroughs':'cat-Breakthroughs','Community':'cat-Community','Culture & Joy':'cat-Culture','Good Things':'cat-Good'};
const FLAGS={'Indonesia':'🇮🇩','India':'🇮🇳','Bhutan':'🇧🇹','Singapore':'🇸🇬','Bangladesh':'🇧🇩','Syria':'🇸🇾','South Korea':'🇰🇷','Japan':'🇯🇵','Thailand':'🇹🇭','Palestine':'🇵🇸','Nepal':'🇳🇵','Sri Lanka':'🇱🇰','Vietnam':'🇻🇳','Philippines':'🇵🇭','Malaysia':'🇲🇾','China':'🇨🇳','Pakistan':'🇵🇰','Cambodia':'🇰🇭','Myanmar':'🇲🇲','Taiwan':'🇹🇼','Israel':'🇮🇱','Turkey':'🇹🇷','United Arab Emirates':'🇦🇪','Qatar':'🇶🇦','Saudi Arabia':'🇸🇦','Iran':'🇮🇷','Iraq':'🇮🇶','Afghanistan':'🇦🇫','Mongolia':'🇲🇳','United Kingdom':'🇬🇧','Ireland':'🇮🇪','France':'🇫🇷','Germany':'🇩🇪','Spain':'🇪🇸','Italy':'🇮🇹','Netherlands':'🇳🇱','Belgium':'🇧🇪','Switzerland':'🇨🇭','Austria':'🇦🇹','Sweden':'🇸🇪','Norway':'🇳🇴','Finland':'🇫🇮','Denmark':'🇩🇰','Iceland':'🇮🇸','Portugal':'🇵🇹','Greece':'🇬🇷','Poland':'🇵🇱','Czechia':'🇨🇿','Hungary':'🇭🇺','Romania':'🇷🇴','Bulgaria':'🇧🇬','Croatia':'🇭🇷','Ukraine':'🇺🇦','Estonia':'🇪🇪','Latvia':'🇱🇻','Lithuania':'🇱🇹','United States':'🇺🇸','Canada':'🇨🇦','Mexico':'🇲🇽','Guatemala':'🇬🇹','Costa Rica':'🇨🇷','Panama':'🇵🇦','Cuba':'🇨🇺','Jamaica':'🇯🇲','Brazil':'🇧🇷','Colombia':'🇨🇴','Peru':'🇵🇪','Chile':'🇨🇱','Argentina':'🇦🇷','Ecuador':'🇪🇨','Bolivia':'🇧🇴','Venezuela':'🇻🇪','Uruguay':'🇺🇾','DR Congo':'🇨🇩','Kenya':'🇰🇪','Nigeria':'🇳🇬','Ghana':'🇬🇭','Ethiopia':'🇪🇹','South Africa':'🇿🇦','Tanzania':'🇹🇿','Uganda':'🇺🇬','Rwanda':'🇷🇼','Zambia':'🇿🇲','Zimbabwe':'🇿🇼','Mozambique':'🇲🇿','Madagascar':'🇲🇬','Egypt':'🇪🇬','Morocco':'🇲🇦','Senegal':'🇸🇳','Cameroon':'🇨🇲','Botswana':'🇧🇼','Namibia':'🇳🇦','Australia':'🇦🇺','New Zealand':'🇳🇿','Fiji':'🇫🇯','Papua New Guinea':'🇵🇬','Trinidad and Tobago':'🇹🇹','Ivory Coast':'🇨🇮','Lebanon':'🇱🇧','Sierra Leone':'🇸🇱','Mali':'🇲🇱','Burkina Faso':'🇧🇫'};
const CATCOLOR={'Planet':'#2e6b3e','Kindness':'#b23a48','Breakthroughs':'#3b4a8c','Community':'#9a5b00','Culture & Joy':'#7a3e7a','Good Things':'#9c4512','All':'#1a1714'};
let DATA=null,cat='All',placeFilter='All',savedOnly=false,EDITION=[];
const openReceipts=new Set();
const openSummaries=new Set();
const plural=(n,w)=>n+' '+(n===1?w:w.endsWith('y')?w.slice(0,-1)+'ies':w+'s');
const HOUR=new Date().getHours();
const DAYPART=HOUR<11?'morning':HOUR<17?'afternoon':'evening';
function store(k,d){try{return JSON.parse(localStorage.getItem(k)||d)}catch{return JSON.parse(d)}}
const savedIds=new Set(store('fl-saved','[]'));
const savedMap=store('fl-saved-map','{}');
const done=new Set(store('fl-done','[]'));
const todayKey='fl-read-'+new Date().toISOString().slice(0,10);
const read=new Set([...store(todayKey,'[]'),...store('fl-read-all','[]')]);
function markRead(id){if(read.has(id))return;read.add(id);try{localStorage.setItem(todayKey,JSON.stringify([...read]));localStorage.setItem('fl-read-all',JSON.stringify([...read].slice(-500)))}catch(e){}updateProg()}
const readPlaces=new Set(store('fl-read-places','[]'));
function age(h){if(h<1/12)return 'just now';if(h<1){const m=Math.max(1,Math.round(h*60));return m+(m===1?' minute ago':' minutes ago')}if(h<24){const hh=Math.max(1,Math.round(h));return hh+(hh===1?' hour ago':' hours ago')};const d=Math.round(h/24);return d+(d===1?' day ago':' days ago')}
function ageHoursLive(s){const t=new Date(s.date).getTime();return isNaN(t)?(s.ageHours||0):Math.max(0,(Date.now()-t)/36e5)}
function utcTime(iso){const d=iso?new Date(iso):new Date();return d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'UTC'})+' UTC'}
function newestOf(list){return list&&list.length?list.reduce((a,b)=>new Date(b.date)>new Date(a.date)?b:a):null}
function freshnessText(){if(!DATA)return '';const n=newestOf(DATA.stories);return n?('newest story '+age(ageHoursLive(n))+' ('+utcTime(n.date)+')'):''}
function renderCheckLog(){
 const el=$('#checkLog');if(!el)return;
 const server=(DATA&&DATA.checks)||[];
 const mine=store('fl-checks','[]');
 const all=[...server,...mine].filter(x=>x&&x.checkedAt)
  .sort((a,b)=>Date.parse(b.checkedAt)-Date.parse(a.checkedAt));
 const dedup=[];
 for(const c of all){if(dedup.some(d=>Math.abs(Date.parse(d.checkedAt)-Date.parse(c.checkedAt))<20000))continue;dedup.push(c);if(dedup.length>=5)break}
 el.innerHTML=dedup.length?'<span><b>Last '+dedup.length+' checks</b> (server rebuilds + this page):</span>'+dedup.map(c=>'<span>'+utcTime(c.checkedAt)+(c.count?' · '+c.count+' stories':'')+(c.sourcesTotal?' · '+c.sourcesOk+'/'+c.sourcesTotal+' publishers':'')+(c.keptLastGood?' · kept last good feed':'')+'</span>').join('')
  :'<span>Last checks: checking…</span>';
}
function recordClientCheck(count){
 try{const mine=store('fl-checks','[]');mine.unshift({checkedAt:new Date().toISOString(),count:count||(DATA?DATA.count:0)});
  localStorage.setItem('fl-checks',JSON.stringify(mine.slice(0,5)))}catch(e){}
 renderCheckLog();
}
function updateFreshness(checkedIso){
 if(!DATA)return;const n=newestOf(DATA.stories);
 const ns=$('#newestStory');if(ns)ns.textContent=n?age(ageHoursLive(n)):'—';
 const l24=$('#last24');if(l24)l24.textContent=DATA.stories.filter(s=>Date.now()-new Date(s.date).getTime()<=864e5).length;
 const lc=$('#lastChecked');if(lc&&checkedIso)lc.textContent=utcTime(checkedIso);
 const fl=$('#footerLive');if(fl&&checkedIso)fl.textContent='Live · '+DATA.count+' stories · last checked '+utcTime(checkedIso)+' · checks again every minute';
 const byId={};DATA.stories.forEach(s=>byId[s.id]=s);
 document.querySelectorAll('[data-age]').forEach(el=>{const s=byId[el.dataset.age];if(s)el.textContent=age(ageHoursLive(s))});
}
const CATMARK={'Planet':'☀','Kindness':'♥','Breakthroughs':'✦','Community':'⌂','Culture & Joy':'♪','Good Things':'☀'};
function placeholder(s,loading){return loading?`<div class="noimg loading" aria-hidden="true"><span>${CATMARK[s.category]||'☀'}<br><small>Photo loading…<br>from ${esc(s.source)}</small></span></div>`:`<div class="noimg" role="img" aria-label="No photo supplied by ${esc(s.source)}"><span>${CATMARK[s.category]||'☀'}<br><small>No photo from ${esc(s.source)}<br>${esc(s.category)} · ${esc(s.place)}</small></span></div>`}
function photo(s,eager){const src=eager?'/api/img?u='+encodeURIComponent(s.image):s.image;return s.image?`<div class="phwrap">${placeholder(s,true)}<img src="${esc(src)}" alt="Photo from ${esc(s.source)} for: ${esc(s.title)}" loading="${eager?'eager':'lazy'}" fetchpriority="${eager?'high':'auto'}" decoding="async" referrerpolicy="no-referrer" onload="__imgLoaded(this)" onerror="__imgFallback(this)" data-src="${esc(s.image)}" ${eager?'data-proxied="1"':''} data-source="${esc(s.source)}"></div>`:`<div class="phwrap">${placeholder(s)}</div>`}
function kicker(s,extra){return `<div class="kicker ${CATCLASS[s.category]||'cat-Good'}"><span class="dot"></span><span class="kseg">${esc(s.category)}</span><span class="ksep">·</span><span class="kseg">${esc(s.place==='Global'?'Several countries':s.place)}${s.placeKind==='global'?' (no single country named)':''}</span><span class="ksep">·</span><span class="kseg" data-age="${s.id}">${age(ageHoursLive(s))}</span>${extra?`<span class="kseg">${extra}</span>`:''}${read.has(s.id)?'<span class="kseg openedTag">Opened ✓</span>':''}</div>`}
function stripTitleEcho(s,text){const norm=x=>String(x||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().split(' ').filter(Boolean);const tw=norm(s.title).filter(w=>w.length>1),xw=String(text||'').split(/\s+/);let n=0,xi=0;while(n<tw.length&&xi<xw.length){const w=norm(xw[xi]).filter(v=>v.length>1)[0];if(!w){xi++;continue}if(w!==tw[n])break;n++;xi++}return n>=Math.min(6,tw.length)&&n>=Math.min(6,tw.length)?xw.slice(xi).join(' ').replace(/^[\s:—-]+/,''):text}
function summaryBlock(s){
 const full=stripTitleEcho(s,s.summary||s.excerpt||'');
 const lead=stripTitleEcho(s,s.excerpt||full);
 const rest=full.length>lead.length?full.slice(lead.length).trim():'';
 return `<p class="ex">${esc(lead)}</p>`+(rest?`<details data-summary="${s.id}" ${openSummaries.has(s.id)?'open':''}><summary>Full summary from ${esc(s.source)}</summary><p class="full">${esc(rest)}</p></details>`:'');
}
function alsoLine(s){return (s.alsoReportedBy||[]).length?`<p class="also">Also reported by ${s.alsoReportedBy.map(x=>`<a href="${esc(x.link)}" target="_blank" rel="noopener">${esc(x.source)}</a>`).join(', ')}</p>`:''}
function receipt(s){return `<p class="receiptLine">Source: ${esc(s.source)} · Published ${esc(String(s.date).slice(0,10))} · ${age(ageHoursLive(s))} · ${esc(s.category)} · ${esc(s.place==='Global'?'No single country named':s.place)}</p><details data-receipt="${s.id}" ${openReceipts.has(s.id)?'open':''}><summary>Why we kept it · 5 checks passed · freshness and outcome score ${s.score}/100</summary><ul>${s.gates.map(g=>`<li>${esc(g)}</li>`).join('')}${(s.alsoReportedBy||[]).map(x=>`<li>Corroborated by <a href="${esc(x.link)}" target="_blank" rel="noopener">${esc(x.source)}</a> (${esc(x.host)})</li>`).join('')}</ul></details>`}
function passBox(s){return `<div class="pass"><strong>Pass it on:</strong> ${esc(ACTIONS[s.category]||ACTIONS['Good Things'])}<br>
<label><input type="checkbox" data-done="${s.id}" ${done.has(s.id)?'checked':''}> I did this</label></div>`}
function actions(s){const isSaved=savedIds.has(s.id);return `<div class="actions">
<a class="btn primary" href="${esc(s.link)}" target="_blank" rel="noopener" data-read="${s.id}">Read the original at ${esc(s.source)}</a>
<a class="btn" href="/s/${slugOf(s)}" data-read="${s.id}">Share page</a>
<button type="button" data-save="${s.id}" class="${isSaved?'on':''}" aria-pressed="${isSaved}">${isSaved?'Saved':'Save'}</button>
<a class="btn" target="_blank" rel="noopener" href="https://x.com/intent/post?text=${encodeURIComponent(s.title+' — via First Light')}&url=${encodeURIComponent(location.origin+'/s/'+slugOf(s))}">X</a>
<a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(s.title+' '+location.origin+'/s/'+slugOf(s))}">WhatsApp</a>
<button type="button" data-share="${s.id}">Copy link</button></div>`}
function cardBody(s,extra){return `<div class="body">${kicker(s,extra)}
<h3><a href="${esc(s.link)}" target="_blank" rel="noopener" data-read="${s.id}">${esc(s.title)}</a></h3>
${summaryBlock(s)}${alsoLine(s)}${receipt(s)}${passBox(s)}
<p class="src">Photo and story via <strong>${esc(s.source)}</strong> · ${esc(s.host)}</p>${actions(s)}</div>`}
function slugOf(s){return s.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)+'-'+s.id}
function card(s,extra,rank,eager){return `<article class="card"><div class="ph">${photo(s,eager)}</div>${rank?`<div class="body" style="padding-bottom:0"><span class="rankTag">#${rank} in this list</span></div>`:''}${cardBody(s,extra)}</article>`}
function ecard(s,i,lead){
 if(lead)return `<article class="ecard lead"><div class="ph">${photo(s,true)}
 <span class="step">${i+1} / ${EDITION.length} · ${esc(s.place)}</span><span class="stamp">5 checks passed</span></div>${cardBody(s)}</article>`;
 return `<article class="ecard"><div class="body">
 <div class="thumbRow"><div>
 <div class="kicker ${CATCLASS[s.category]||'cat-Good'}"><span class="dot"></span><span class="kseg">${i+1} / ${EDITION.length}</span><span class="ksep">·</span><span class="kseg">${esc(s.category)}</span><span class="ksep">·</span><span class="kseg">${esc(s.place)}</span><span class="ksep">·</span><span class="kseg" data-age="${s.id}">${age(ageHoursLive(s))}</span></div>
 <h3><a href="${esc(s.link)}" target="_blank" rel="noopener" data-read="${s.id}">${esc(s.title)}</a></h3>
 </div>${s.image?`<img class="thumb" src="${esc(s.image)}" alt="Photo from ${esc(s.source)}" loading="lazy" referrerpolicy="no-referrer" onload="__imgLoaded(this)" onerror="__imgFallback(this)" data-src="${esc(s.image)}">`:''}</div>
 ${summaryBlock(s)}${alsoLine(s)}${receipt(s)}${passBox(s)}
 <p class="src">Photo and story via <strong>${esc(s.source)}</strong> · ${esc(s.host)}</p>${actions(s)}</div></article>`;
}
function morningEdition(list){
 const cutoff=Date.parse(new Date().toISOString().slice(0,10)+'T00:00:00Z');
 const blocked=/assassination|hamas|hezbollah|militant|airstrike|missile|invasion|hostage|war crime|genocide|murder|shooting|crime|weekly roundup|roundup|more good news from this week|ancient (scythia|egyptian|greek|roman)|herodotus|myths|expert explains|where to stay|resort & spa/i;
 const pool=list.filter(x=>x.title.length>=12&&Date.parse(x.date)<cutoff&&(cutoff-Date.parse(x.date))<=36*36e5&&!blocked.test(x.title+' '+(x.excerpt||''))&&(x.excerpt||'').length>=70&&x.category!=='Good Things');
 const ageAt=x=>Math.max(0,(cutoff-Date.parse(x.date))/36e5);
 const rank=x=>(ageAt(x)<=12?18:ageAt(x)<=24?8:-8)+(x.placeKind==='reported'?10:-14)+(x.image?8:-20)-(/^(how|why)\b/i.test(x.title)?10:0);
 return [...pool].sort((a,b)=>rank(b)-rank(a)||a.id.localeCompare(b.id))
  .filter((x,i,a)=>a.findIndex(y=>y.source===x.source)===i).slice(0,5)
  .sort((a,b)=>b.lon-a.lon||a.id.localeCompare(b.id));
}
function streak(){
 const days=new Set(store('fl-streak-days','[]'));let n=0;const d=new Date();
 if(!days.has(d.toDateString()))d.setDate(d.getDate()-1);
 while(days.has(d.toDateString())){n++;d.setDate(d.getDate()-1)}
 return n;
}
function dayCopy(){
 const t={morning:['While you slept,<br>the world did<br>some good.',"Five source-linked good things, frozen for today (UTC), ordered east to west. Each one links to its original publisher and shows its receipts. <strong>Then the feed ends.</strong>",'Today\'s sunrise edition','Five stories, five publishers, ordered east to west the way the light reached you. Read one, pass one good thing on, then close the tab. That is the whole product.'],
 afternoon:['Since this morning,<br>the world did<br>some good.','Five source-linked good things from the last day, ordered east to west. Each one links to its original publisher and shows its receipts. <strong>Then the feed ends.</strong>','Today\'s five good things','Five stories, five publishers, east to west. Read one, pass one good thing on, then close the tab. That is the whole product.'],
 evening:['Today,<br>the world did<br>some good.','Five source-linked good things to end the day with, ordered east to west. Each one links to its original publisher and shows its receipts. <strong>Then the feed ends.</strong>','Today\'s five good things','Five stories, five publishers, east to west. Read one, pass one good thing on, then close the tab. That is the whole product.']}[DAYPART];
 $('#heroTitle').innerHTML=t[0];$('#lede').innerHTML=t[1];$('#edH').textContent=t[2];$('#edSub').textContent=t[3];
}
function updateProg(){
 const n=EDITION.filter(s=>read.has(s.id)).length;
 $('#progText').textContent=!EDITION.length?'':n===EDITION.length?'Edition complete. Officially caught up on the good stuff.':n+' of '+EDITION.length+' edition '+(EDITION.length===1?'story':'stories')+' opened.';
 const sb2=$('#savedBtn');if(sb2)sb2.textContent='Only my saved'+(savedIds.size?' ('+savedIds.size+')':'');const nav=$('#navSaved .lb');if(nav)nav.textContent='Saved';const nc=$('#navSavedCount');if(nc){nc.textContent=savedIds.size;nc.hidden=!savedIds.size}
}
let currentList=[],renderedCount=0,lastGeneratedAt='';
function allStories(){
 const live=DATA?DATA.stories:[];
 if(!savedOnly)return live;
 const ids=new Set(live.map(s=>s.id));
 const rotated=Object.values(savedMap).filter(s=>s&&s.id&&!ids.has(s.id));
 return [...live,...rotated];
}
function q0(){return $('#q').value.trim()}
function matchesQuery(text,q){
 if(!q)return true;const hay=' '+String(text||'').toLowerCase()+' ';
 return q.split(/\s+/).filter(Boolean).every(term=>{
  const escT=term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  // Short words must be whole words: searching "war" must not match
  // "warm" or "award". Longer terms may match a word's beginning.
  const re=term.length<=3?new RegExp('\\b'+escT+'(?:s|es)?\\b'):new RegExp('\\b'+escT);
  return re.test(hay)});
}
function feedList(){
 const all=allStories(),q=$('#q').value.trim().toLowerCase();
 const edIds=new Set(EDITION.map(x=>x.id)),dedupe=!q&&!savedOnly&&placeFilter==='All';
 let list=all.filter(x=>(cat==='All'||x.category===cat)&&(placeFilter==='All'||x.place===placeFilter)&&(!savedOnly||savedIds.has(x.id))&&
  (!dedupe||!edIds.has(x.id))&&
  matchesQuery(x.title+' '+(x.summary||x.excerpt)+' '+x.place+' '+x.continent+' '+x.source+' '+x.category,q));
 const sort=$('#sort').value;
 return sort==='new'?[...list].sort((a,b)=>new Date(b.date)-new Date(a.date))
  :sort==='east'?[...list].sort((a,b)=>b.lon-a.lon||b.score-a.score)
  :[...list].sort((a,b)=>b.score-a.score||new Date(b.date)-new Date(a.date));
}
function feedListBase(){
 const all=allStories(),q=$('#q').value.trim().toLowerCase();
 const edIds=new Set(EDITION.map(x=>x.id)),dedupe=!q&&!savedOnly&&placeFilter==='All';
 return all.filter(x=>(placeFilter==='All'||x.place===placeFilter)&&(!savedOnly||savedIds.has(x.id))&&
  (!dedupe||!edIds.has(x.id))&&
  matchesQuery(x.title+' '+(x.summary||x.excerpt)+' '+x.place+' '+x.continent+' '+x.source+' '+x.category,q));
}
function renderFeed(append,keepCount){
 if(!DATA)return;
 if(!append){currentList=feedList();renderedCount=0;$('#grid').innerHTML=''}
 const want=append?18:Math.max(18,keepCount||0);
 const next=currentList.slice(renderedCount,renderedCount+want);
 if(next.length)$('#grid').insertAdjacentHTML('beforeend',next.map((s,i)=>card(s,'',renderedCount+i+1,renderedCount+i===0)).join(''));
 renderedCount+=next.length;
 $('#empty').hidden=currentList.length>0;
 const et=$('#emptyText');if(et)et.textContent=savedOnly&&!savedIds.size?'You have not saved any stories yet. Tap Save on a story first, then it will appear here and on the Saved page.':savedOnly?'None of your saved stories match these filters.':'Nothing matches that yet. Try a kinder word.';
 const fe=$('#feedEnd');if(fe){const done=currentList.length>0&&renderedCount>=currentList.length;fe.hidden=!done;
  if(done)fe.innerHTML='<p class="big">That is the end.</p><p>You have seen all '+plural(currentList.length,'matching story')+'. Nothing more loads underneath — no endless scrolling. Come back tomorrow for a fresh five.</p>'}
 $('#more').hidden=renderedCount>=currentList.length;
 $('#more').textContent='Show more good things ('+Math.max(0,currentList.length-renderedCount)+' left, then it ends)';
 const note=$('#feedCountNote');if(note){const edN=EDITION.length;
  // One denominator per state, stated in one place. The default list
  // excludes today's five to avoid repeats, so 267 listed + 5 today =
  // 272 kept. Search includes today's five, so its match count is the
  // only denominator for that search.
  note.textContent=(!q0()&&cat==='All'&&placeFilter==='All'&&!savedOnly)
   ?currentList.length+' stories are listed here. Total kept is '+DATA.count+': '+currentList.length+' here + today\'s '+edN+' on Today, not repeated ('+currentList.length+' + '+edN+' = '+DATA.count+'). Showing the first '+renderedCount+' of the '+currentList.length+' listed. Category counts use this same listed set.'
   :'Showing '+renderedCount+' of '+plural(currentList.length,'story')+' that match. '+currentList.length+' is the only denominator for this search/filter result; total kept overall is '+DATA.count+(q0()?' (search includes today\'s five too).':'.')}
 $('#feedSub').textContent='Everything that passed the five checks in the last 30 days, from '+plural(DATA.reportedCountryCount||DATA.countryCount,'country')+' named in the stories. Each publisher is capped so one cannot flood the list. “Best first” counts good-outcome words, a real photo, freshness and a solid summary.';
 document.querySelectorAll('#cats button').forEach(b=>{
  const on=b.dataset.cat===cat;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);
  b.style.borderBottomColor=on?(CATCOLOR[b.dataset.cat]||'#1a1714'):'transparent'});
 const sb=$('#savedBtn');sb.classList.toggle('on',savedOnly);sb.setAttribute('aria-pressed',savedOnly);
 sb.textContent='Only my saved'+(savedIds.size?' ('+savedIds.size+')':'');syncNav();
}
function renderAtlas(){
 const byPlace={};
 for(const s of DATA.stories){if(s.placeKind==='global')continue;
  byPlace[s.place]=byPlace[s.place]||{place:s.place,continent:s.continent,lon:s.lon,lat:s.lat,n:0,reported:0};
  byPlace[s.place].n++;if(s.placeKind==='reported')byPlace[s.place].reported++}
 const places=Object.values(byPlace).sort((a,b)=>b.n-a.n||a.place.localeCompare(b.place));
 $('#placeStats').innerHTML=
  `<div class="stat"><div class="n">${DATA.count}</div><div class="l">checked stories kept</div></div>
   <div class="stat"><div class="n">${DATA.reportedCountryCount||DATA.countryCount}</div><div class="l">countries named in reporting</div></div>
   <div class="stat"><div class="n">${DATA.countryCount}</div><div class="l">countries named in the stories</div></div>
   <div class="stat"><div class="n">${DATA.continentCount}</div><div class="l">continents</div></div>
   <div class="stat"><div class="n">${DATA.withPhoto}</div><div class="l">with a real photo</div></div>`;
 globeState.markers=places;
 if(places.length){
  const want=new URLSearchParams(location.search).get('country');
  const keep=places.find(x=>x.place===globeState.selected);
  const first=keep||places.find(x=>x.place===want)||places.find(x=>x.place==='Indonesia')||places[0];
  // Re-render the panel on every live refresh so counts and previews stay
  // current, but never re-spin the globe under the reader.
  selectCountry(first.place,!keep&&!!want);
 }
 const cap=$('#globeCap');
 if(cap){const named=DATA.reportedCountryCount||places.length,extra=Math.max(0,places.length-named);cap.textContent='● Live globe · '+plural(places.length,'country')+' glowing ('+named+' named in stories'+') · drag to spin · gold line = sunrise now'}
 $('#countryChips').innerHTML=places.map(p=>
  `<button type="button" data-place="${esc(p.place)}">${FLAGS[p.place]||'🌍'} ${esc(p.place)} <b>${p.n}</b></button>`).join('');
 const pp=$('#passport');const passportText=readPlaces.size?
  'Countries you have read here (just a fun list on this device, not a real passport): '+[...readPlaces].sort().join(' · ')+' — '+plural(readPlaces.size,'country')+' read so far. Stored only in your browser.':
  'Countries you have read here: none yet. Open any story and its country is added to this list. It is only a fun list stored in your browser, not a real passport and no account.';
 if(pp)pp.textContent=passportText;const pp2=$('#passport2');if(pp2)pp2.textContent=passportText;
}
let rejShown=50;
function renderFiltered(){
 const reasons=Object.entries(DATA.rejectedReasons||{}).sort((a,b)=>b[1]-a[1]);
 const sum=reasons.reduce((a,x)=>a+x[1],0);
 $('#rejStats').innerHTML=
  `<div class="stat"><div class="n">${DATA.rejectedCount}</div><div class="l">headlines kept out in total</div></div>`+
  reasons.map(([r,n])=>`<div class="stat"><div class="n">${n}</div><div class="l">${esc(r)}</div></div>`).join('');
 rejShown=50;renderRejected('');
}
function renderRejected(q){
 const list=(DATA.rejected||[]).filter(r=>matchesQuery(r.title+' '+r.source+' '+r.reason,q));
 const page=list.slice(0,rejShown);
 $('#rejected').innerHTML=page.map(r=>`<tr><td>${esc(r.title)}</td><td>${esc(r.source)}</td><td>${esc(r.reason)}</td></tr>`).join('')
  ||'<tr><td colspan="3">Nothing turned away matches that search.</td></tr>';
 $('#rejNote').textContent='Showing '+page.length+' of '+plural(list.length,'kept-out example')+' we keep for display (up to six per publisher, so one busy news service cannot fill the page). The full total kept out is '+DATA.rejectedCount+'; each headline is counted once, under its first failed check, so the reason counts add up to that total. That first reason can be imperfect and is not the only possible reason. Searching only filters these examples.';
 const rm=$('#rejMore');if(rm){rm.hidden=page.length>=list.length;rm.textContent='Show more kept-out examples ('+(list.length-page.length)+' more examples, then it ends)'}
}
let currentView='today';
function syncNav(){
 document.querySelectorAll('#navlinks a').forEach(a=>{
  const on=a.dataset.nav===currentView;
  a.classList.toggle('active',on);
  if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
}
function showToast(msg){
 document.querySelectorAll('.toast').forEach(x=>x.remove());
 const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');
 t.innerHTML='<span></span>';t.querySelector('span').textContent=msg;
 document.body.appendChild(t);setTimeout(()=>t.remove(),4500);
}
function showUndo(id,story){
 document.querySelectorAll('.toast').forEach(x=>x.remove());
 const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');
 t.innerHTML='<span>Removed from Saved.</span><button type="button">Undo</button>';
 t.querySelector('button').onclick=()=>{
  savedIds.add(id);if(story)savedMap[id]=story;
  localStorage.setItem('fl-saved',JSON.stringify([...savedIds]));
  localStorage.setItem('fl-saved-map',JSON.stringify(savedMap));
  t.remove();updateProg();renderSaved();if(DATA)renderFeed(false,renderedCount)};
 document.body.appendChild(t);setTimeout(()=>t.remove(),7000);
}
function renderSaved(){
 const grid=$('#savedGrid');if(!grid)return;
 const live=DATA?DATA.stories:[];
 const byId={};live.forEach(x=>byId[x.id]=x);
 const list=[...savedIds].map(id=>byId[id]||savedMap[id]).filter(Boolean);
 grid.innerHTML=list.map((x,i)=>card(x,'',i+1)).join('');
 $('#savedEmpty').hidden=list.length>0;
 const st=$('#savedStatus');if(st)st.textContent=list.length?plural(list.length,'saved story')+' on this device.':'';
}
function render(){
 if(!DATA)return;const all=DATA.stories;
 $('#count').textContent=DATA.count;
 $('#countryCount').textContent=DATA.reportedCountryCount||DATA.countryCount;
 const okN=DATA.sources.filter(x=>x.ok).length;$('#srcCount').textContent=okN+' of '+DATA.sources.length;const srcLab=$('#srcLabel');if(srcLab)srcLab.textContent='publishers responded'+(okN<DATA.sources.length?' ('+(DATA.sources.length-okN)+' did not respond this check)':'');
 $('#rejCount').textContent=DATA.rejectedCount;
 $('#updated').textContent=utcTime(DATA.generatedAt);updateFreshness(DATA.generatedAt);
 EDITION=(DATA.editionIds&&DATA.editionIds.length?DATA.editionIds.map(id=>all.find(x=>x.id===id)).filter(Boolean):morningEdition(all));
 if(EDITION.length<5){const fill=morningEdition(all).filter(x=>!EDITION.some(e=>e.id===x.id));EDITION=[...EDITION,...fill].slice(0,5).sort((a,b)=>b.lon-a.lon||a.id.localeCompare(b.id))}
 if(EDITION.length){
  const pubs=new Set(EDITION.map(x=>x.source)).size,catsN=new Set(EDITION.map(x=>x.category)).size,
   conts=new Set(EDITION.filter(x=>x.continent!=='Global').map(x=>x.continent)).size,
   countries=new Set(EDITION.filter(x=>x.placeKind!=='global').map(x=>x.place)).size,
   newest=Math.min(...EDITION.map(x=>ageHoursLive(x))),oldest=Math.max(...EDITION.map(x=>ageHoursLive(x)));
  $('#edBadge').textContent=`Edition No. ${DATA.editionNumber||''} · ${DATA.editionDate||''} UTC · ${plural(pubs,'publisher')} · ${plural(catsN,'category')} · ${plural(countries,'country')} · ${plural(conts,'continent')} · frozen for today · newest ${age(newest)} · oldest ${age(oldest)}`;
  $('#edGrid').innerHTML=`<div class="edgrid">${ecard(EDITION[0],0,true)}<div class="edside">${EDITION.slice(1).map((s,i)=>ecard(s,i+1,false)).join('')}</div></div>`;
  $('#edDots').innerHTML=EDITION.map((s,i)=>{
   const t=EDITION.length>1?i/(EDITION.length-1):.5,left=10+t*80,bottom=30+Math.sin(t*Math.PI)*26;
   return `<span class="eddot" style="left:${left}%;bottom:${bottom}px" title="${i+1}. ${esc(s.place)}">${i+1}</span>`}).join('');
  const lg=$('#arcLegend');if(lg)lg.innerHTML=EDITION.map((s,i)=>`<span><b>${i+1}</b>${esc(s.place)}</span>`).join('');
 }else{
  $('#edBadge').textContent='No edition could be formed honestly at the last refresh.';
  $('#edGrid').innerHTML='<div class="panel"><p>The publishers are quiet right now. The full feed below still has checked good things.</p></div>';
 }
 const proof=$('#proofText');if(proof)proof.textContent=`Feed checked ${utcTime(DATA.generatedAt)} · edition frozen for ${DATA.editionDate||''} UTC · ${DATA.count} checked stories kept · ${DATA.reportedCountryCount||DATA.countryCount} countries named in the stories themselves · ${DATA.corroboratedCount||0} also reported by another publisher · feed checks again every minute while a page is open.`;
 renderCheckLog();
 const st=streak();
 $('#endBand').innerHTML=`<div class="endband"><p class="big">You are caught up.</p>
 <p>Five good things, five minutes. No infinite scroll, no outrage refill.
 ${st?`Pass-it-on streak: <strong>${st} day${st>1?'s':''}</strong> in a row. `:''}${DAYPART==='evening'?'Sleep well, come back tomorrow.':'Go touch grass, come back tomorrow.'}</p>
 <div class="actions"><a class="btn" href="/edition">Morning card</a>
 <a class="btn" target="_blank" rel="noopener" href="https://x.com/intent/post?text=${encodeURIComponent('Five good things that happened while you slept, then the feed ends.')}&url=${encodeURIComponent(location.origin+'/edition')}">X</a>
 <a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('Five good things that happened while you slept '+location.origin+'/edition')}">WhatsApp</a>
 <button type="button" id="copyMorning">Copy link</button>
 <button type="button" id="again">Check for fresher good news</button></div></div>`;
 updateProg();const fl=$('#footerLive');if(fl)fl.textContent='Live · '+DATA.count+' stories · checked '+utcTime(DATA.generatedAt)+' · checks again every minute';
 const edIds=new Set(EDITION.map(x=>x.id));
 $('#teaser').innerHTML=[...all].sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,6)
  .map((s,i)=>card(s,ageHoursLive(s)<24?' · NEW':'',0,i===0)).join('');
 const cats=['All',...new Set(all.map(x=>x.category))];
 if(!cats.includes(cat))cat='All';
 const chipsEl=$('#cats'),keepScroll=chipsEl.scrollLeft;
 const chipBase=feedListBase();
 chipsEl.innerHTML=cats.map(c=>{const n=c==='All'?chipBase.length:chipBase.filter(x=>x.category===c).length;const label=c==='All'?'All listed':c;
  return `<button type="button" data-cat="${esc(c)}" class="${c===cat?'on':''}" aria-pressed="${c===cat}"><span class="dot" style="background:${CATCOLOR[c]||'#9c4512'}"></span>${esc(label)} ${n}</button>`}).join('');
 chipsEl.scrollLeft=keepScroll;
 const placeSel=$('#placeSel');
 const namedN=DATA.reportedCountryCount||DATA.countryCount,homeOnlyN=Math.max(0,(DATA.countryCount||0)-namedN);
 placeSel.innerHTML='<option value="All">All countries ('+namedN+' named in stories'+')</option>'+DATA.countries.map(c=>{const n=all.filter(x=>x.place===c).length,rep=all.filter(x=>x.place===c&&x.placeKind==='reported').length;return `<option value="${esc(c)}" ${c===placeFilter?'selected':''}>${esc(c)} (${n})</option>`}).join('')+`<option value="Global" ${placeFilter==='Global'?'selected':''}>Several countries / no single country (${all.filter(x=>x.placeKind==='global').length})</option>`;
 const tierName=t=>({'good-news':'Good-news publisher','wire':'General news wire (stricter check)','planet':'Planet publisher','community':'Community publisher','kindness':'Kindness publisher'}[t]||t);$('#sources').innerHTML=DATA.sources.map(x=>`<tr><td><strong>${esc(x.name)}</strong></td><td>${esc(tierName(x.tier))}</td><td>${x.ok?'Responded':'Did not respond'}</td><td>${plural(x.kept,'story')}</td></tr>`).join('');
 renderAtlas();renderFiltered();renderFeed(false,renderedCount);renderSaved();
}
document.addEventListener('click',async e=>{
 const placeBtn=e.target.closest('[data-place]');
 if(placeBtn){
  if(!document.querySelector('[data-view="places"]').hidden){selectCountry(placeBtn.dataset.place,true);return}
  location.href='/feed?place='+encodeURIComponent(placeBtn.dataset.place);return}
 const catBtn=e.target.closest('[data-cat]');
 if(catBtn){cat=catBtn.dataset.cat;renderFeed(false);return}
 if(e.target.closest('#again')){load(true,e.target.closest('#again'));return}
 const cm=e.target.closest('#copyMorning');
 if(cm){const url=location.origin+'/edition';const old=cm.textContent;
  try{if(navigator.share){await navigator.share({title:'First Light morning card',text:'Five good things that happened while you slept, then the feed ends.',url});cm.textContent='Shared ✓';$('#edStatus').textContent='Morning card share sheet opened.';showToast('Morning card share sheet opened.')}
   else{await navigator.clipboard.writeText(url);cm.textContent='Link copied ✓';
   $('#edStatus').textContent='Morning card link copied: '+url;showToast('Morning card link copied ✓')}}
  catch(err){if(err&&err.name==='AbortError'){cm.textContent=old;return}$('#edStatus').textContent='Copy this morning card link: '+url;showToast('Copy this morning card link: '+url)}
  setTimeout(()=>cm.textContent=old,2000);return}
 const saveBtn=e.target.closest('[data-save]');
 if(saveBtn){const id=saveBtn.dataset.save;
  const wasSaved=savedIds.has(id);const removedStory=wasSaved?(allStories().find(x=>x.id===id)||savedMap[id]):null;
  if(wasSaved){savedIds.delete(id);delete savedMap[id]}
  else{savedIds.add(id);const st=allStories().find(x=>x.id===id);if(st)savedMap[id]=st}
  localStorage.setItem('fl-saved',JSON.stringify([...savedIds]));
  localStorage.setItem('fl-saved-map',JSON.stringify(savedMap));
  document.querySelectorAll('[data-save="'+id+'"]').forEach(x=>{const on=savedIds.has(id);
   x.textContent=on?'Saved':'Save';x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
  updateProg();renderSaved();if(savedOnly)renderFeed(false);if(wasSaved)showUndo(id,removedStory);return}
 const readLink=e.target.closest('[data-read]');
 if(readLink){const id=readLink.dataset.read;
  markRead(id)
  const st=allStories().find(x=>x.id===id);
  if(st&&st.placeKind!=='global'&&!readPlaces.has(st.place)){readPlaces.add(st.place);
   localStorage.setItem('fl-read-places',JSON.stringify([...readPlaces]));if(DATA)renderAtlas()}}
 const shareBtn=e.target.closest('[data-share]');
 if(shareBtn&&DATA){const st=allStories().find(x=>x.id===shareBtn.dataset.share);if(!st)return;
  const url=location.origin+'/s/'+slugOf(st);
  const payload={title:st.title,text:'A good thing that happened while you slept: '+st.title,url};
  const copied=async()=>{await navigator.clipboard.writeText(url);
   shareBtn.textContent='Link copied ✓';$('#status').textContent='Share link copied.';$('#edStatus').textContent='Share link copied.';setTimeout(()=>shareBtn.textContent='Copy link',2000)};
  try{if(navigator.share)await navigator.share(payload);else await copied()}
  catch(err){if(err&&err.name==='AbortError')return;
   try{await copied()}catch{$('#status').textContent='Copy this share link: '+url;
    $('#edStatus').textContent='Copy this share link: '+url}}}
});
document.addEventListener('change',e=>{
 const c=e.target.closest('[data-done]');if(!c)return;
 c.checked?done.add(c.dataset.done):done.delete(c.dataset.done);
 document.querySelectorAll('[data-done="'+c.dataset.done+'"]').forEach(x=>x.checked=c.checked);
 localStorage.setItem('fl-done',JSON.stringify([...done]));
 if(c.checked){const days=new Set(store('fl-streak-days','[]'));days.add(new Date().toDateString());
  localStorage.setItem('fl-streak-days',JSON.stringify([...days]));if(DATA)render()}
});
document.addEventListener('toggle',e=>{
 const d=e.target.closest&&e.target.closest('[data-receipt]');
 if(d){d.open?openReceipts.add(d.dataset.receipt):openReceipts.delete(d.dataset.receipt);return}
 const sm=e.target.closest&&e.target.closest('[data-summary]');
 if(sm)sm.open?openSummaries.add(sm.dataset.summary):openSummaries.delete(sm.dataset.summary);
},true);
// ---- Live feed engine ----
// The globe rotates every animation frame and the sunrise line follows the
// real UTC clock. News itself is checked every 60 seconds (publishers do
// not publish every second, and reading 54 newsrooms every second would
// hammer them), with ETag revalidation so an unchanged minute costs a
// tiny 304. New stories, globe markers, counters and the edition update
// in place: no reload, scroll/filter/search/open receipts all preserved.
const LIVE_MS=60*1000;
let liveTimer=0,nextCheckAt=Date.now()+LIVE_MS,checking=false,liveFailures=0,lastVersion='';
function setLive(text,stale){
 const el=$('#liveStatus'),dot=$('#liveDot');
 if(el)el.textContent=text;
 if(dot)dot.classList.toggle('stale',!!stale);
}
function scheduleLive(delay){
 clearTimeout(liveTimer);
 nextCheckAt=Date.now()+delay;
 liveTimer=setTimeout(()=>{if(document.hidden){scheduleLive(5000);return}load(false)},delay);
}
async function load(manual,btn){
 if(checking){if(manual)showToast('Already checking publishers…');return}checking=true;let manualMsg='';
 const label=btn?btn.textContent:'';
 if(manual){$('#status').textContent='Checking publishers for new stories…';$('#edStatus').textContent='Checking publishers for new stories…';
  if(btn){btn.disabled=true;btn.setAttribute('aria-busy','true');
   if(btn.id==='refresh')btn.innerHTML='<span class="spin" aria-hidden="true">↻</span><span>Checking…</span>';
   else btn.textContent='Checking…'}}
 setLive('Live · checking…',false);
 try{
  const r=await fetch('/api/feed',{cache:'no-cache'});
  if(r.status===304){liveFailures=0;scheduleLive(LIVE_MS);
   const built=r.headers.get('x-feed-generated-at');
   if(built){lastGeneratedAt=built;const u=$('#updated');if(u)u.textContent=utcTime(built)}
   updateFreshness(new Date().toISOString());recordClientCheck(DATA?DATA.count:0);
   const msg='● Live · checked '+utcTime()+', no new story since the last check · '+freshnessText()+'.';
   $('#status').textContent=msg;$('#edStatus').textContent=msg;manualMsg='Checked just now — no new story since the last check.';
   return}
  if(!r.ok)throw new Error(r.status);
  const fresh=await r.json();
  liveFailures=0;
  const changed=!DATA||(fresh.version?fresh.version!==lastVersion:fresh.generatedAt!==lastGeneratedAt);
  if(changed){
   const oldIds=new Set(DATA?DATA.stories.map(x=>x.id):[]);
   const landed=fresh.stories.filter(x=>!oldIds.has(x.id)).length;
   const y=window.scrollY,active=document.activeElement;
   const focusId=active&&active.id,selStart=active&&active.selectionStart,selEnd=active&&active.selectionEnd;
   // Reading anchor: the card nearest the top of the viewport stays at
   // the same offset after refresh, so new stories above never shove
   // the paragraph being read down the page.
   let anchorId=null,anchorOffset=0;
   document.querySelectorAll('#grid .card,#edGrid .ecard,#teaser .card').forEach(cardEl=>{
    const r=cardEl.getBoundingClientRect();
    if(anchorId===null&&r.bottom>80){const link=cardEl.querySelector('[data-read]');
     if(link){anchorId=link.dataset.read;anchorOffset=r.top}}});
   DATA=fresh;lastGeneratedAt=fresh.generatedAt;lastVersion=fresh.version||'';
   render();
   let restored=false;
   if(anchorId&&y>80){const link=document.querySelector('[data-read="'+anchorId+'"]');
    const cardEl=link&&link.closest('.card,.ecard');
    if(cardEl){window.scrollTo(0,window.scrollY+cardEl.getBoundingClientRect().top-anchorOffset);restored=true}}
   if(!restored)window.scrollTo(0,y);
   if(focusId){const el=document.getElementById(focusId);
    if(el&&document.activeElement!==el){el.focus({preventScroll:true});
     try{el.setSelectionRange(selStart,selEnd)}catch(e){}}}
   if(landed>0&&oldIds.size){
    const msg='● Live · '+plural(landed,'new good thing')+' just landed, globe and counters updated.';
    $('#status').textContent=msg;$('#edStatus').textContent=msg;manualMsg=msg.replace('● Live · ','Checked — ');
   }
  }
  if(!changed){DATA=fresh;lastGeneratedAt=fresh.generatedAt;const u=$('#updated');if(u)u.textContent=utcTime(fresh.generatedAt);const c=$('#count');if(c)c.textContent=fresh.count;const rc=$('#rejCount');if(rc)rc.textContent=fresh.rejectedCount}
  scheduleLive(Math.max(15,(fresh.refreshIntervalSeconds||60))*1000);
  updateFreshness(new Date().toISOString());recordClientCheck(fresh.count);
  if(manual||changed){const msg='● Live · checked '+utcTime()+' · '+fresh.count+' stories · '+freshnessText()+'.';
   if(!$('#status').textContent.includes('just landed')){$('#status').textContent=msg;$('#edStatus').textContent=msg;manualMsg='Checked just now · '+fresh.count+' stories · '+freshnessText()+'.'}}
 }catch(e){
  liveFailures++;
  scheduleLive(Math.min(5*60*1000,LIVE_MS*Math.pow(2,Math.min(3,liveFailures-1))));
  setLive('Live · reconnecting…',true);
  const msg=DATA?'Refresh failed, showing the last good edition. Retrying automatically.':'Publishers are slow right now. Retrying automatically.';
  $('#status').textContent=msg;$('#edStatus').textContent=msg;manualMsg=msg;
 }finally{
  if(manual&&manualMsg)showToast(manualMsg);
  checking=false;
  if(btn&&document.contains(btn)){btn.disabled=false;btn.removeAttribute('aria-busy');
   if(btn.id==='refresh')btn.innerHTML='<span class="spin" aria-hidden="true">↻</span><span>Check new</span>';
   else btn.textContent=label}
 }
}
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&Date.now()>=nextCheckAt-1000)load(false)});
window.addEventListener('focus',()=>{if(Date.now()>=nextCheckAt-1000)load(false)});
window.addEventListener('online',()=>load(false));
let qTimer=0;
$('#q').oninput=()=>{$('#clearQ').hidden=!$('#q').value;clearTimeout(qTimer);qTimer=setTimeout(()=>renderFeed(false),160)};
$('#clearQ').onclick=()=>{$('#q').value='';$('#clearQ').hidden=true;renderFeed(false);$('#q').focus()};
$('#clearFilters').onclick=()=>{$('#q').value='';$('#clearQ').hidden=true;cat='All';placeFilter='All';$('#placeSel').value='All';$('#sort').value='bright';savedOnly=false;renderFeed(false)};
$('#sort').onchange=()=>renderFeed(false);
$('#placeSel').onchange=e=>{placeFilter=e.target.value;renderFeed(false)};
$('#savedBtn').onclick=()=>{savedOnly=!savedOnly;renderFeed(false)};
$('#refresh').onclick=e=>load(true,e.currentTarget);
$('#more').onclick=()=>{const before=renderedCount;renderFeed(true);const first=document.querySelectorAll('#grid .card')[before];if(first){first.scrollIntoView({behavior:'smooth',block:'start'});const h=first.querySelector('h3 a');if(h)h.focus({preventScroll:true})}$('#status').textContent='Showing '+renderedCount+' of '+currentList.length+' stories.'};
$('#rejQ').oninput=e=>{if(DATA){rejShown=50;renderRejected(e.target.value.trim().toLowerCase())}};
const rejMoreBtn=$('#rejMore');if(rejMoreBtn)rejMoreBtn.onclick=()=>{rejShown+=50;renderRejected($('#rejQ').value.trim().toLowerCase());rejMoreBtn.scrollIntoView({behavior:'smooth',block:'center'})};
// One-second heartbeat: UTC clock, sunrise dot and live countdown tick
// every second even between the one-minute news checks.
function tickClock(){
 const now=new Date(),mins=now.getHours()*60+now.getMinutes()+now.getSeconds()/60;
 const t=Math.min(1,Math.max(0,(mins-300)/(1140-300)));
 const dot=$('#sunDot');
 if(dot){const left=3+t*94,bottom=52+Math.sin(t*Math.PI)*24;dot.style.left=left+'%';dot.style.bottom=bottom+'px';const lab=$('#sunLabel');if(lab){lab.style.left=Math.min(91,Math.max(9,left))+'%';lab.style.bottom=(bottom+27)+'px'}}
 const clock=$('#localClock');
 if(clock)clock.textContent=now.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})+' · '+now.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'UTC'})+' UTC';
 if(DATA&&now.getSeconds()===0)updateFreshness(null);
 if(!checking){
  const secs=Math.max(0,Math.round((nextCheckAt-Date.now())/1000));
  setLive(document.hidden?'Live · paused in background':'Live · next check in '+secs+'s',liveFailures>0);
 }
}
setInterval(tickClock,1000);

// ---- V7 globe: dot-matrix earth, drag to spin, real sunrise terminator ----
const LAND_ROWS="28.#4.2#4.4#2.21#15.2#.#31.#33./25.4#.#.2#.#.#.3#9.16#32.2#12.9#9.3#.#14./23.3#4.#2.#.2#.#.#.#9.13#32.2#5.#3.11#.4#3.2#21./8.4#14.6#3.#2.8#6.#.10#.#19.2#10.2#4.2#.35#9./#5.22#6.#.#2.2#3.3#6.8#.#18.10#2.#2.#.5#.46#/.3#.34#5.3#.#4.7#6.3#11.9#3.58#/3.#4.29#2.#5.#.#6.4#9.#11.4#.65#./6.30#7.2#10.2#20.5#2.56#3.4#3./10.#7.18#6.7#28.2#.2#2.50#8.#7./8.#11.18#5.6#23.2#4.4#2.49#7.3#7./21.20#.8#21.#2.#4.53#2.#5.2#8./22.19#.9#22.2#2.58#5.#8.#/22.#.24#3.2#21.59#.#15./23.25#26.16#.5#.36#.#15./23.23#.#26.6#.6#4.3#2.36#2.#15./23.23#25.5#4.#2.4#5.3#2.32#4.#16./23.21#27.4#8.2#.10#.28#2.#5.#16./24.19#28.3#10.#2.9#.29#2.#4.#16./25.18#29.8#10.35#3.#.3#17./26.15#30.10#2.2#5.36#3.#20./28.10#.2#30.24#.30#24./27.#.5#7.#27.20#.5#2.28#25./28.#.4#35.21#.6#3.#2.22#25./31.3#6.2#26.22#.9#4.19#27./31.4#2.2#4.#24.22#2.8#5.6#3.5#31./32.6#9.#20.23#.6#7.5#4.5#6.#24./36.4#28.23#2.4#9.2#8.4#5.#24./39.#9.#18.26#12.2#8.5#4.2#23./39.#4.3#22.24#.2#11.#10.2#30./40.10#19.27#11.2#7.#9.2#22./43.8#20.4#2.18#13.#8.#5.#.#24./43.11#25.16#20.#.#4.2#26./42.12#25.14#23.3#.4#.#2.#21./41.15#23.13#25.#3.3#.#3.2#19./41.18#21.12#26.#6.#2.7#15./41.19#20.11#42.3#.#12./42.18#21.10#31.3#.#6.2#.#4.#8./43.17#21.11#58./43.16#21.12#3.#33.3#2.#15./44.15#21.12#2.2#31.5#2.2#8.#5./45.14#21.10#3.3#30.10#14./46.12#23.8#4.2#29.13#6.#6./46.12#23.9#3.2#27.16#12./46.9#26.8#33.17#11./45.10#26.8#34.16#11./45.9#28.6#35.16#11./45.8#30.4#36.4#4.8#11./45.6#72.#7.#.5#12./44.7#82.5#12./44.5#99.#./45.3#88.#9.2#2./45.3#97.#4./43.4#103./43.4#103./44.2#4.#99./45.2#103./150.".split('/').map(r=>r.replace(/(\d+)([.#])/g,(_,n,c)=>c.repeat(+n)));
const LAND=[];LAND_ROWS.forEach((row,r)=>{const lat=78-r*2.4;for(let c=0;c<row.length;c++)if(row[c]==='#')LAND.push([-178.8+c*2.4,lat])});
const RAD=Math.PI/180;
function sunLon(){const d=new Date();return 180-((d.getUTCHours()+d.getUTCMinutes()/60)/24)*360}
let globeState={rot:100,tilt:14,auto:true,sun:true,markers:[],selected:null,target:null,heroRot:100};
function project(lon,lat,rot,tilt,R,cx,cy){
 const lam=(lon-rot)*RAD,phi=lat*RAD,til=tilt*RAD;
 const x=Math.cos(phi)*Math.sin(lam);
 const y=Math.sin(phi)*Math.cos(til)-Math.cos(phi)*Math.cos(lam)*Math.sin(til);
 const z=Math.sin(phi)*Math.sin(til)+Math.cos(phi)*Math.cos(lam)*Math.cos(til);
 return {x:cx+x*R,y:cy-y*R,z};
}
function drawGlobe(cv,rot,markers,opts){
 opts=opts||{};const ctx=cv.getContext('2d'),W=cv.width,H=cv.height,cx=W/2,cy=H/2,R=Math.min(W,H)/2-14;
 ctx.clearRect(0,0,W,H);
 const dark=document.documentElement.dataset.theme==='dark'||opts.stage;
 const g=ctx.createRadialGradient(cx-R*.35,cy-R*.4,R*.1,cx,cy,R);
 if(opts.stage||dark){g.addColorStop(0,'#3a2c1e');g.addColorStop(.65,'#241b12');g.addColorStop(1,'#17110b')}
 else{g.addColorStop(0,'#fdf6e3');g.addColorStop(.7,'#f3e5c3');g.addColorStop(1,'#e8d5ab')}
 ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fillStyle=g;ctx.fill();
 ctx.lineWidth=2;ctx.strokeStyle=opts.stage||dark?'#6b5a44':'#c9b183';ctx.stroke();
 const sl=sunLon();
 for(const [lon,lat] of LAND){
  const p=project(lon,lat,rot,globeState.tilt,R,cx,cy);
  if(p.z<=0.02)continue;
  let dl=Math.abs(((lon-sl+540)%360)-180); // 0 = noon
  const day=globeState.sun?Math.max(0,Math.cos(dl*RAD)):1;
  const a=.25+.75*p.z;
  if(opts.stage||dark){
   ctx.fillStyle=day>.15?`rgba(232,164,90,${a})`:`rgba(120,130,170,${a*.8})`;
  }else{
   ctx.fillStyle=day>.15?`rgba(156,69,18,${a})`:`rgba(90,100,140,${a*.75})`;
  }
  const r=(opts.small?2.1:2.6)*(.55+.65*p.z);
  ctx.beginPath();ctx.arc(p.x,p.y,r,0,7);ctx.fill();
 }
 // Sunrise line: the actual terminator great circle (where the sun is
 // rising now), drawn as a clear gold arc, plus a soft daylight glow.
 if(globeState.sun){
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.clip();
  const sp=project(sl,0,rot,globeState.tilt,R,cx,cy);
  const tg=ctx.createRadialGradient(sp.x,sp.y,10,sp.x,sp.y,R*1.5);
  tg.addColorStop(0,'rgba(255,190,90,.28)');tg.addColorStop(.55,'rgba(255,170,80,.07)');tg.addColorStop(1,'rgba(20,20,60,.16)');
  ctx.fillStyle=tg;ctx.fillRect(cx-R,cy-R,R*2,R*2);ctx.restore();
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.clip();
  ctx.beginPath();let started=false;
  for(let lat=-88;lat<=88;lat+=2){
   for(const lon of [sl+90,sl-90]){
    const p=project(lon,lat,rot,globeState.tilt,R,cx,cy);
    if(p.z<=0.01)continue;
    if(!started){ctx.moveTo(p.x,p.y);started=true}else ctx.lineTo(p.x,p.y);
   }
  }
  ctx.lineWidth=4;ctx.strokeStyle='rgba(255,176,66,.95)';
  ctx.setLineDash([10,7]);ctx.stroke();ctx.setLineDash([]);ctx.restore();
 }
 const hits=[];const labelQueue=[];
 const drawOrder=[...markers].sort((a,b)=>((globeState.selected===a.place)-(globeState.selected===b.place))||a.n-b.n);
 for(const m of drawOrder){
  const p=project(m.lon,m.lat,rot,globeState.tilt,R,cx,cy);
  if(p.z<=0.05)continue;
  const r=(opts.small?3.5:5)+Math.min(7,m.n*(opts.small?.55:.85));
  const pulse=opts.reduced?0:Math.sin(Date.now()/420+m.lon)*.8;
  ctx.beginPath();ctx.arc(p.x,p.y,r+3+pulse,0,7);
  ctx.fillStyle='rgba(217,119,6,.22)';ctx.fill();
  ctx.beginPath();ctx.arc(p.x,p.y,r,0,7);
  ctx.fillStyle=globeState.selected===m.place?'#fff3d6':'#d97706';ctx.fill();
  ctx.lineWidth=2;ctx.strokeStyle=opts.stage||dark?'#f3ead9':'#7c3f0e';ctx.stroke();
  // On Countries, once a country is selected only its label is drawn.
  // Other country labels beside it made the selected place look wrong.
  if(!opts.small&&globeState.selected===m.place){
   labelQueue.push({m,p,r,sel:true});
  }
  hits.push({x:p.x,y:p.y,r:r+14,place:m.place});
 }
 // Labels: selected first, then biggest, at most six. Each label tries
 // above, below, left and right of its marker and is only drawn where it
 // fits fully inside the canvas without covering another label or marker,
 // so Brazil at the edge is shifted in, never cut or stacked.
 labelQueue.sort((a,b)=>(b.sel-a.sel)||b.m.n-a.m.n);
 const placed=[];let drawn=0;
 ctx.font='700 25px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
 for(const {m,p,r,sel} of labelQueue){
  if(drawn>=5&&!sel)continue;
  const text=m.place+' · '+m.n;
  const w=ctx.measureText(text).width+22,h=36;
  const spots=[
   {x:p.x,y:p.y-r-26},{x:p.x,y:p.y+r+26},
   {x:p.x-w/2-r-10,y:p.y},{x:p.x+w/2+r+10,y:p.y},
   {x:p.x-w/3,y:p.y-r-26},{x:p.x+w/3,y:p.y-r-26},
   {x:p.x-w/3,y:p.y+r+26},{x:p.x+w/3,y:p.y+r+26}];
  let chosen=null;
  for(const s of spots){
   const x=Math.min(Math.max(s.x,w/2+6),W-w/2-6);
   const y=Math.min(Math.max(s.y,h/2+6),H-h/2-6);
   const rect={x:x-w/2,y:y-h/2,w,h};
   const hitsLabel=placed.some(q=>rect.x<q.x+q.w+4&&rect.x+rect.w+4>q.x&&rect.y<q.y+q.h+4&&rect.y+rect.h+4>q.y);
   const hitsMarker=hits.some(q=>q.place!==m.place&&rect.x<q.x+q.r&&rect.x+rect.w>q.x-q.r&&rect.y<q.y+q.r&&rect.y+rect.h>q.y-q.r);
   if(!hitsLabel&&!hitsMarker){chosen={x,y,rect};break}
  }
  if(!chosen)continue;
  // While spinning to / showing one country, other labels near it (India
  // next to Czechia) only confuse: keep the selected label clear.
  if(!sel&&labelQueue.some(q2=>q2.sel&&Math.hypot(chosen.x-q2.p.x,chosen.y-q2.p.y)<190))continue;
  placed.push(chosen.rect);drawn++;
  ctx.beginPath();
  if(ctx.roundRect)ctx.roundRect(chosen.rect.x,chosen.rect.y,w,h,18);else ctx.rect(chosen.rect.x,chosen.rect.y,w,h);
  ctx.fillStyle=sel?'#e8934a':'rgba(20,16,12,.82)';ctx.fill();
  ctx.fillStyle=sel?'#171310':'#f3ead9';
  ctx.fillText(text,chosen.x,chosen.y+1);
 }
 return hits;
}
let globeHits=[],heroHits=[];
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
function markersFromData(){
 if(!DATA)return[];
 const by={};
 for(const s of DATA.stories){if(s.placeKind==='global')continue;
  by[s.place]=by[s.place]||{place:s.place,lon:s.lon,lat:s.lat,n:0};by[s.place].n++}
 return Object.values(by);
}
function selectCountry(place,spin){
 globeState.selected=place;
 const list=DATA?DATA.stories.filter(s=>s.place===place):[];
 const m=globeState.markers.find(x=>x.place===place);
 if(spin&&m)globeState.target=m.lon;
 const panel=$('#countryPanel');if(!panel)return;
 const cats=[...new Set(list.map(s=>s.category))];
 panel.innerHTML=`<div class="kicker cat-Good"><span class="dot"></span>${esc(list[0]?list[0].continent:'')}</div>
 <h3>${FLAGS[place]||'🌍'} ${esc(place)}</h3>
 <p>${plural(list.length,'checked good thing')} linked to ${esc(place)} right now: ${list.filter(s=>s.placeKind==='reported').length} ${list.filter(s=>s.placeKind==='reported').length===1?'names':'name'} ${esc(place)} in the story itself, and ${list.filter(s=>s.placeKind==='publisher-base').length} ${list.filter(s=>s.placeKind==='publisher-base').length===1?'comes':'come'} from a publisher based there${cats.length?' · '+esc(cats.join(' · ')) :''}. Newest ${list.length?age(Math.min(...list.map(s=>ageHoursLive(s)))):''}.</p>
 <div class="mini">${list.slice(0,4).map(s=>`<a href="/s/${slugOf(s)}">
  ${s.image?`<img src="${esc(s.image)}" alt="" loading="lazy" referrerpolicy="no-referrer" onload="__imgLoaded(this)" onerror="__imgFallback(this)" data-src="${esc(s.image)}">`:'<span></span>'}
  <span><span class="t">${esc(s.title)}</span><br><span class="m">${esc(s.category)} · via ${esc(s.source)} · ${age(ageHoursLive(s))}</span></span></a>`).join('')}</div>
 <p style="margin-top:14px"><a class="btn primary" href="/feed?place=${encodeURIComponent(place)}">Read all ${list.length} from ${esc(place)}</a></p>`;
 document.querySelectorAll('#countryChips button').forEach(b=>b.classList.toggle('on',b.dataset.place===place));
 const hint=$('#globeHint');if(hint)hint.textContent=spin?'Spinning to '+place+'…':'Now showing '+place+' · '+plural(list.length,'good thing')+' there. Only the selected country is labelled on the globe. Drag to spin, or tap another glowing country.';
}
let lastGlobeFrame=0;
function globeLoop(ts){
 if(document.hidden||ts-lastGlobeFrame<33){requestAnimationFrame(globeLoop);return}lastGlobeFrame=ts;
 const placesVisible=!document.querySelector('[data-view="places"]').hidden;
 const todayVisible=!document.querySelector('[data-view="today"]').hidden;
 if(globeState.target!==null){
  let diff=((globeState.target-globeState.rot+540)%360)-180;
  globeState.rot+=diff*.07;
  if(Math.abs(diff)<.4){globeState.rot=globeState.target;globeState.target=null;
   const hint=$('#globeHint');const sel=globeState.markers.find(x=>x.place===globeState.selected);
   if(hint&&sel)hint.textContent='Now showing '+sel.place+' · '+plural(sel.n,'good thing')+' there. Drag to spin, or tap another glowing country.'}
 }else if(globeState.auto&&!reducedMotion&&placesVisible){
  globeState.rot+=.14;
 }
 if(placesVisible){
  const cv=$('#globe');if(cv)globeHits=drawGlobe(cv,globeState.rot,globeState.markers,{stage:true,reduced:reducedMotion});
 }
 if(todayVisible){
  if(globeState.auto&&!reducedMotion)globeState.heroRot+=.12;
  const hv=$('#heroGlobe');
  if(hv)heroHits=drawGlobe(hv,globeState.heroRot,globeState.markers,{small:true,reduced:reducedMotion});
 }
 requestAnimationFrame(globeLoop);
}
function bindGlobeDrag(cv,getRot,setRot,getHits,onTap){
 if(!cv)return;let drag=null,moved=0;
 cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,rot:getRot(),tilt:globeState.tilt};moved=0;cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',e=>{if(!drag)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;moved=Math.max(moved,Math.abs(dx)+Math.abs(dy));
  setRot(drag.rot-dx*.45);
  globeState.tilt=Math.max(-38,Math.min(48,drag.tilt+dy*.25));globeState.target=null});
 cv.addEventListener('pointerup',e=>{
  const wasDrag=moved>7;drag=null;
  if(wasDrag||!onTap)return;
  const r=cv.getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width*cv.width,y=(e.clientY-r.top)/r.height*cv.height;
  const hit=getHits().find(h=>(x-h.x)**2+(y-h.y)**2<=h.r*h.r);
  if(hit)onTap(hit.place);
 });
}
bindGlobeDrag($('#globe'),()=>globeState.rot,v=>globeState.rot=v,()=>globeHits,p=>selectCountry(p,false));
bindGlobeDrag($('#heroGlobe'),()=>globeState.heroRot,v=>globeState.heroRot=v,()=>heroHits,p=>{location.href='/places?country='+encodeURIComponent(p)});
const spinBtn=$('#spinBtn');
if(spinBtn)spinBtn.onclick=()=>{
 if(!globeState.markers.length)return;
 const m=globeState.markers[Math.floor(Math.random()*globeState.markers.length)];
 selectCountry(m.place,true);
 $('#globeHint').textContent='Spinning to '+m.place+'…';
};
const sunBtn=$('#sunBtn');
if(sunBtn)sunBtn.onclick=()=>{globeState.sun=!globeState.sun;
 sunBtn.textContent='Sunrise line: '+(globeState.sun?'on':'off');
 sunBtn.classList.toggle('on',globeState.sun);sunBtn.setAttribute('aria-pressed',globeState.sun)};
const pauseBtn=$('#pauseBtn');
if(pauseBtn)pauseBtn.onclick=()=>{globeState.auto=!globeState.auto;
 pauseBtn.textContent=globeState.auto?'Pause rotation':'Resume rotation';
 pauseBtn.setAttribute('aria-pressed',!globeState.auto)};
requestAnimationFrame(globeLoop);
// theme toggle
const themeBtn=$('#themeBtn');
function paintTheme(){const dark=document.documentElement.dataset.theme==='dark';
 if(themeBtn){themeBtn.textContent=dark?'☀':'☾';themeBtn.setAttribute('aria-pressed',dark)}}
if(themeBtn)themeBtn.onclick=()=>{
 const dark=document.documentElement.dataset.theme!=='dark';
 document.documentElement.dataset.theme=dark?'dark':'light';
 try{localStorage.setItem('fl-theme',dark?'dark':'light')}catch(e){}
 paintTheme()};
paintTheme();

// View routing: real URLs, one honest page each.
(function route(){
 const path=location.pathname.replace(/\/+$/,'')||'/';
 const view={'/':'today','/today':'today','/feed':'feed','/places':'places','/filtered':'filtered','/method':'method','/submit':'submit','/proven':'proven','/saved':'saved'}[path]||'today';
 currentView=view;
 document.querySelectorAll('[data-view]').forEach(el=>el.hidden=el.dataset.view!==view);
 const params=new URLSearchParams(location.search);
 if(params.get('saved')==='1')savedOnly=true;
 if(params.get('place'))placeFilter=params.get('place');
 if(params.get('q')){$('#q').value=params.get('q');$('#clearQ').hidden=false}
syncNav();
 const titles={today:'First Light — good things that happened while you slept',
  feed:'The full feed · First Light',places:'Good news by country · First Light',
  filtered:'Filtered out, in public · First Light',method:'Method · First Light',
  submit:'Send news · First Light',proven:'Proof · First Light',saved:'Your saved stories · First Light'};
 document.title=titles[view]||titles.today;
 if(view!=='today')document.querySelector('header').style.display='none';
})();

// ---- Proven on-chain: live from the poidh public API via /api/proven ----
let provenLoaded=false;
async function loadProven(){
 if(provenLoaded)return;provenLoaded=true;
 try{
  const r=await fetch('/api/proven');if(!r.ok)throw new Error(r.status);
  const d=await r.json();
  const rate=d.ethRate&&d.ethRate.idr?d.ethRate.idr:null;
  const rp=eth=>rate?'≈ Rp'+Math.round(Number(eth)*rate).toLocaleString('id-ID'):'';
  $('#provenStats').innerHTML=
   `<div class="stat"><div class="n">${d.items.length}</div><div class="l">finished prizes shown</div></div>
    <div class="stat"><div class="n">${d.totalEth} ETH</div><div class="l">prize money accepted ${rp(d.totalEth)}</div></div>
    <div class="stat"><div class="n">${rate?'Rp'+Math.round(rate).toLocaleString('id-ID'):d.chains}</div><div class="l">${rate?'rough price of 1 ETH today':'public records checked'}</div></div>
    <div class="stat"><div class="n">100%</div><div class="l">you can verify each one</div></div>`;
  $('#provenGrid').innerHTML=d.items.map(it=>`<article class="card">
   <div class="ph"><div class="phwrap"><div class="noimg ${it.image?'loading':''}" aria-hidden="true"><span>🏆<br><small>${it.image?'Photo loading…':'No photo on the prize record'}</small></span></div>${it.image?`<img src="${esc(it.image)}" alt="Winning claim photo for ${esc(it.title)}" loading="eager" referrerpolicy="no-referrer" data-src="${esc(it.image)}" data-source="the prize record" onload="__imgLoaded(this)" onerror="__imgFallback(this)">`:''}</div></div>
   <div class="body">
   <div><span class="chainTag">${esc(it.chain)} public record · finished</span></div>
   <h3>${esc(it.title)}</h3>
   <div class="prize">${esc(it.prizeEth)} ETH <span style="font-size:16px;color:var(--muted)">${rp(it.prizeEth)}</span></div>
   <p class="ex">Winning proof entry #${it.claimId}: “${esc(it.claimTitle)}”${it.winnerName?' by <strong>'+esc(it.winnerName)+'</strong>':''}. The prize giver accepted it as done.</p>
   <p class="src">${esc(it.note||'')}</p>
   <div class="actions">
   <a class="btn primary" href="${esc(it.bountyUrl)}" target="_blank" rel="noopener">Check the prize page</a>
   <a class="btn" href="${esc(it.txUrl||it.bountyUrl)}" target="_blank" rel="noopener">${it.txUrl?'Check the payment record':'Payment record on the prize page'}</a>
   <a class="btn" href="${esc(it.explorerUrl)}" target="_blank" rel="noopener">Check the winner's public account</a>
   </div></div></article>`).join('');
  $('#provenNote').textContent='Checked live at '+new Date(d.generatedAt).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'UTC'})+' UTC. Prize amounts are exactly as recorded in public; rupiah figures are rough conversions'+(rate?' at about Rp'+Math.round(rate).toLocaleString('id-ID')+' per ETH':'')+' and move with the market. The public record shows the prize was accepted; it does not prove the winner has cashed it out, so we do not claim that.';
 }catch(e){
  $('#provenGrid').innerHTML='<div class="panel"><p>The chain check is slow right now. The bounties themselves are public at <a href="https://poidh.xyz/base/bounty/1069">poidh #1069</a> and <a href="https://poidh.xyz/base/bounty/1104">poidh #1104</a>.</p></div>';
 }
}
if(location.pathname.replace(/\/+$/,'')==='/proven')loadProven();

const PUBLISHERS=['goodnewsnetwork.org','goodgoodgood.co','optimistdaily.com','reasonstobecheerful.world','thebetterindia.com','nicenews.com','dailygood.org','squirrel-news.net','tanksgoodnews.com','thehappybroadcast.com','happyeconews.com','mongabay.com','fixthenews.com','shareable.net','kindness.org','upworthy.com','grist.org','canarymedia.com','yourstory.com','bbc.co.uk','bbc.com','abc.net.au','cbc.ca','rnz.co.nz','channelnewsasia.com','japantimes.co.jp','aljazeera.com'];
const AGGREGATORS=['facebook.com','instagram.com','x.com','twitter.com','tiktok.com','youtube.com','reddit.com','news.google.com','flipboard.com','apple.news','msn.com','yahoo.com','aol.com'];
$('#addForm').onsubmit=async e=>{e.preventDefault();
 const url=$('#addUrl').value.trim(),why=$('#addWhy').value.trim(),catSel=$('#addCat').value;
 const btn=$('#addBtn');btn.disabled=true;btn.textContent='Running the five checks…';
 $('#ticketBox').innerHTML='';
 const fail=(msg,gates)=>{$('#addStatus').textContent=msg;$('#addOut').hidden=true;$('#addShare').hidden=true;$('#addIssue').hidden=true;
  if(gates)$('#ticketBox').innerHTML='<div class="ticket"><strong>Check result</strong><ul class="gateList">'+
   gates.map(g=>`<li class="${g.ok?'':'fail'}">${esc(g.label)}${g.detail?' — '+esc(g.detail):''}</li>`).join('')+'</ul></div>'};
 try{
  const r=await fetch('/api/submit',{method:'POST',headers:{'content-type':'application/json'},
   body:JSON.stringify({url,why,category:catSel})});
  const d=await r.json();
  if(!d.ok){fail(d.message||'That did not pass the checks.',d.gates);return}
  $('#addStatus').textContent='Received — all five checks passed. Send the ticket to the public queue to put it in review.';try{localStorage.setItem('fl-my-ticket',JSON.stringify({ticket:d.ticket,status:'received',at:d.queuedAt}))}catch(e){}
  $('#ticketBox').innerHTML=`<div class="ticket"><div class="sub" style="margin:0">Queue ticket · ${esc(d.queuedAt)}</div>
   <div class="code">${esc(d.ticket)}</div>
   <ul class="gateList">${d.gates.map(g=>`<li>${esc(g.label)}${g.detail?' — '+esc(g.detail):''}</li>`).join('')}</ul>
   <div class="steps" aria-label="Submission status"><span class="stepPill on">1 · Received ✓</span><span>→</span><span class="stepPill">2 · In review</span><span>→</span><span class="stepPill">3 · Reviewed</span></div>
   <p style="margin:0">Status now: <strong>${esc(d.statusLabel||'Received')}</strong>. ${esc(d.nextStep||'A maintainer reviews every ticket before it can enter the feed.')} Keep the ticket code; the public queue link below carries it.</p></div>`;
  const out=$('#addOut');out.hidden=false;
  out.value='A good thing worth sharing: '+why+'\nOriginal source: '+url+'\nFirst Light queue ticket: '+d.ticket+'\nvia First Light (poidh #1627)';
  const issue='https://github.com/cacacantik55/first-light-1627/issues/new?title='+
   encodeURIComponent('Good thing submission ['+d.ticket+']: '+why.slice(0,70))+'&body='+
   encodeURIComponent('**Queue ticket:** '+d.ticket+'\n\n**Why it is good:** '+why+'\n\n**Original source:** '+url+(catSel?'\n\n**Suggested category:** '+catSel:'')+'\n\nSubmitted via First Light /submit. Server check result: all five checks passed. Please review before adding it to the feed.');
  const a=$('#addIssue');a.href=issue;a.hidden=false;a.textContent='Send ticket to the public queue';
  $('#addShare').hidden=false;
 }catch(err){
  fail('The checker is unreachable right now. Copy your link and sentence, then try again in a moment — nothing was submitted.');
 }finally{btn.disabled=false;btn.textContent='Run the five checks'}
};
$('#addShare').onclick=async()=>{
 const out=$('#addOut');
 try{await navigator.clipboard.writeText(out.value);$('#addStatus').textContent='Submission text copied.'}
 catch{out.select();$('#addStatus').textContent='Select and copy the submission text above.'}
};

// ---- Dawn Queue: real visitor tickets, public and un-auto-published ----
async function loadQueue(){
 const targets=[$('#dawnQueue'),$('#dawnQueueSubmit')].filter(Boolean);if(!targets.length)return;
 try{
  const r=await fetch('/api/queue');const d=await r.json();
  const html=d.items&&d.items.length?d.items.map(x=>`<article class="queueCard">
   <p><strong>${esc(x.ticket||'Visitor ticket')}</strong> <span class="statusPill ${esc(x.status||'received')}">${esc(x.statusLabel||'Received — waiting for review')}</span> · sent ${new Date(x.createdAt).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'})} UTC${x.updatedAt&&x.updatedAt!==x.createdAt?' · updated '+new Date(x.updatedAt).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'})+' UTC':''}</p>
   <h3>${esc(x.title)}</h3>
   <p>${x.host?'Original source: '+esc(x.host):'Original source in ticket'}${x.by?' · sent by @'+esc(x.by):''}</p>
   <p>${x.reactions?'♥ '+x.reactions+' · ':''}${x.comments?x.comments+' comments · ':''}<a href="${esc(x.url)}" target="_blank" rel="noopener">See the public ticket</a></p></article>`).join('')
   :`<article class="queueCard"><h3>No visitor tickets yet</h3><p>${esc(d.note||'Yours could be the first one in the Dawn Queue.')}</p><p><a href="/submit">Send the first good thing</a></p></article>`;
  targets.forEach(el=>el.innerHTML=html);
  try{const mine=JSON.parse(localStorage.getItem('fl-my-ticket')||'null');
   const hit=mine&&(d.items||[]).find(x=>x.ticket===mine.ticket);
   if(hit&&hit.status!==mine.status){mine.status=hit.status;localStorage.setItem('fl-my-ticket',JSON.stringify(mine));
    showToast('Your ticket '+mine.ticket+' is now: '+(hit.statusLabel||hit.status))}}catch(e){}
 }catch(e){targets.forEach(el=>el.innerHTML='<article class="queueCard"><h3>The Dawn Queue is reconnecting</h3><p>Submissions still work. Nothing is hidden and nothing auto-publishes.</p></article>')}
}
loadQueue();setInterval(()=>{if(!document.hidden)loadQueue()},5*60*1000);
// ---- Sunrise swipe: five cards, east to west, then it ends ----
let swipeIndex=0,swipeStartX=null,lastFocus=null;
function hiRes(u){return String(u||'').replace('fit-in/800x600','fit-in/1280x960').replace(/-(\d{3,4})x(\d{3,4})(\.(?:jpe?g|png|webp))/i,'-1280x720$3').replace(/([?&](?:w|width)=)\d+/i,'$11280')}
function paintSwipe(){
 const ov=$('#swipeOverlay');if(!ov||!EDITION.length)return;
 const doneSwipe=swipeIndex>=EDITION.length;
 $('#swipeCount').textContent=doneSwipe?'Caught up':(swipeIndex+1)+' / '+EDITION.length;
 const prevBtn=$('#swipePrev'),nextBtn=$('#swipeNext');
 prevBtn.disabled=swipeIndex===0;
 prevBtn.setAttribute('aria-disabled',swipeIndex===0);
 prevBtn.title=swipeIndex===0?'Back is unavailable on the first story':'Back to the previous story';
 prevBtn.textContent=doneSwipe?'Back to story 5':(swipeIndex===0?'Back (first story)':'Back');
 nextBtn.textContent=doneSwipe?'Close':(swipeIndex===EDITION.length-1?'Finish':'Next good thing');
 nextBtn.title=doneSwipe?'Close Sunrise swipe':(swipeIndex===EDITION.length-1?'Finish today’s five':'Next good thing');
 $('#swipeClose').hidden=doneSwipe;
 const readBtn=$('#swipeRead');
 if(doneSwipe){
  $('#swipeCard').innerHTML=`<div class="swipeText" style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;background:none;padding-top:20px"><p>FIRST LIGHT · EDITION NO. ${DATA?DATA.editionNumber||'':''}</p><h3>You are caught up.</h3><p>Five good things, east to west. No infinite scroll, no outrage refill. Come back tomorrow.</p><ol style="line-height:1.7;color:#e7dcc8">${EDITION.map((x,i)=>`<li>${esc(x.place)} — ${esc(x.title)}</li>`).join('')}</ol><p><a class="btn" href="/feed" style="background:#f3ead9;color:#14110d">Browse all news</a></p></div>`;
  readBtn.href='/edition';readBtn.textContent='Morning card';return;
 }
 const s=EDITION[swipeIndex];
 const nextS=EDITION[swipeIndex+1];if(nextS&&nextS.image){const pre=new Image();pre.referrerPolicy='no-referrer';pre.src=hiRes(nextS.image)}
 $('#swipeCard').innerHTML=`<div class="noimg ${s.image?'loading':''}" aria-hidden="true" style="background:#241b12;color:#e7dcc8"><span>☀<br><small>${s.image?'Photo loading… from '+esc(s.source):'No photo from '+esc(s.source)}</small></span></div>${s.image?`<img src="${esc(hiRes(s.image))}" data-src="${esc(s.image)}" data-source="${esc(s.source)}" alt="Photo from ${esc(s.source)} for: ${esc(s.title)}" referrerpolicy="no-referrer" onload="__imgLoaded(this)" onerror="__imgFallback(this)">`:''}
 <div class="swipeText"><p>${esc(s.category)} · ${esc(s.place)} · ${age(ageHoursLive(s))}</p><h3>${esc(s.title)}</h3>
 <p>${esc(s.excerpt||s.summary||s.title)}</p><p>via <strong>${esc(s.source)}</strong>${(s.alsoReportedBy||[]).length?' · also reported by '+esc(s.alsoReportedBy.map(x=>x.source).join(', ')):''}</p>
 <p><strong>Pass it on:</strong> ${esc(ACTIONS[s.category]||ACTIONS['Good Things'])}</p></div>`;
 readBtn.href=s.link;readBtn.textContent='Read original';
 markRead(s.id)
}
function openSwipe(){if(!EDITION.length)return;lastFocus=document.activeElement;swipeIndex=0;$('#swipeOverlay').hidden=false;document.body.style.overflow='hidden';paintSwipe();$('#swipeNext').focus()}
function closeSwipe(){$('#swipeOverlay').hidden=true;document.body.style.overflow='';if(lastFocus)lastFocus.focus()}
const swipeStartBtn=$('#swipeStart');if(swipeStartBtn)swipeStartBtn.onclick=openSwipe;
$('#swipeClose').onclick=closeSwipe;
$('#swipePrev').onclick=()=>{swipeIndex=Math.max(0,swipeIndex-1);paintSwipe()};
$('#swipeNext').onclick=()=>{if(swipeIndex>=EDITION.length)closeSwipe();else{swipeIndex++;paintSwipe()}};
$('#swipeCard').addEventListener('pointerdown',e=>swipeStartX=e.clientX);
$('#swipeCard').addEventListener('pointerup',e=>{if(swipeStartX===null)return;const dx=e.clientX-swipeStartX;swipeStartX=null;
 if(dx<-45&&swipeIndex<EDITION.length){swipeIndex++;paintSwipe()}else if(dx>45&&swipeIndex>0){swipeIndex--;paintSwipe()}});
document.addEventListener('keydown',e=>{if($('#swipeOverlay').hidden)return;
 if(e.key==='Escape')closeSwipe();if(e.key==='ArrowRight')$('#swipeNext').click();if(e.key==='ArrowLeft')$('#swipePrev').click()});
// ---- Installable morning ritual + offline last edition ----
let installPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;const b=$('#installBtn');if(b)b.hidden=false});
const installBtn=$('#installBtn');
if(installBtn)installBtn.onclick=async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;installBtn.hidden=true};
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));

dayCopy();updateProg();tickClock();
if(window.__FEED__){
 DATA=window.__FEED__;lastGeneratedAt=DATA.generatedAt;lastVersion=DATA.version||'';render();
 const ageMs=Date.now()-new Date(DATA.generatedAt).getTime();
 scheduleLive(Math.max(5000,LIVE_MS-(isNaN(ageMs)?0:ageMs)));
}else load(false);
