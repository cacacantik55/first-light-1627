
const $=s=>document.querySelector(s),esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ACTIONS={'Kindness':'Thank one person today, out loud, by name.','Planet':'Pick up five pieces of litter on your next walk.','Breakthroughs':'Send this story to someone who thinks nothing improves.','Community':'Say hello to a neighbour you usually walk past.','Culture & Joy':'Share one song, poem or photo that made you smile.','Good Things':'Do one small good thing before lunch.'};
const CATCLASS={'Planet':'cat-Planet','Kindness':'cat-Kindness','Breakthroughs':'cat-Breakthroughs','Community':'cat-Community','Culture & Joy':'cat-Culture','Good Things':'cat-Good'};
const FLAGS={'Indonesia':'🇮🇩','India':'🇮🇳','Bhutan':'🇧🇹','Singapore':'🇸🇬','Bangladesh':'🇧🇩','Syria':'🇸🇾','South Korea':'🇰🇷','Japan':'🇯🇵','Thailand':'🇹🇭','Palestine':'🇵🇸','Nepal':'🇳🇵','Sri Lanka':'🇱🇰','Vietnam':'🇻🇳','Philippines':'🇵🇭','Malaysia':'🇲🇾','China':'🇨🇳','Pakistan':'🇵🇰','Cambodia':'🇰🇭','Myanmar':'🇲🇲','Taiwan':'🇹🇼','Israel':'🇮🇱','Turkey':'🇹🇷','United Arab Emirates':'🇦🇪','Qatar':'🇶🇦','Saudi Arabia':'🇸🇦','Iran':'🇮🇷','Iraq':'🇮🇶','Afghanistan':'🇦🇫','Mongolia':'🇲🇳','United Kingdom':'🇬🇧','Ireland':'🇮🇪','France':'🇫🇷','Germany':'🇩🇪','Spain':'🇪🇸','Italy':'🇮🇹','Netherlands':'🇳🇱','Belgium':'🇧🇪','Switzerland':'🇨🇭','Austria':'🇦🇹','Sweden':'🇸🇪','Norway':'🇳🇴','Finland':'🇫🇮','Denmark':'🇩🇰','Iceland':'🇮🇸','Portugal':'🇵🇹','Greece':'🇬🇷','Poland':'🇵🇱','Czechia':'🇨🇿','Hungary':'🇭🇺','Romania':'🇷🇴','Bulgaria':'🇧🇬','Croatia':'🇭🇷','Ukraine':'🇺🇦','Estonia':'🇪🇪','Latvia':'🇱🇻','Lithuania':'🇱🇹','United States':'🇺🇸','Canada':'🇨🇦','Mexico':'🇲🇽','Guatemala':'🇬🇹','Costa Rica':'🇨🇷','Panama':'🇵🇦','Cuba':'🇨🇺','Jamaica':'🇯🇲','Brazil':'🇧🇷','Colombia':'🇨🇴','Peru':'🇵🇪','Chile':'🇨🇱','Argentina':'🇦🇷','Ecuador':'🇪🇨','Bolivia':'🇧🇴','Venezuela':'🇻🇪','Uruguay':'🇺🇾','DR Congo':'🇨🇩','Kenya':'🇰🇪','Nigeria':'🇳🇬','Ghana':'🇬🇭','Ethiopia':'🇪🇹','South Africa':'🇿🇦','Tanzania':'🇹🇿','Uganda':'🇺🇬','Rwanda':'🇷🇼','Zambia':'🇿🇲','Zimbabwe':'🇿🇼','Mozambique':'🇲🇿','Madagascar':'🇲🇬','Egypt':'🇪🇬','Morocco':'🇲🇦','Senegal':'🇸🇳','Cameroon':'🇨🇲','Botswana':'🇧🇼','Namibia':'🇳🇦','Australia':'🇦🇺','New Zealand':'🇳🇿','Fiji':'🇫🇯','Papua New Guinea':'🇵🇬'};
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
const todayKey='fl-read-'+new Date().toDateString();
const read=new Set(store(todayKey,'[]'));
const readPlaces=new Set(store('fl-read-places','[]'));
function age(h){if(h<1)return 'just now';if(h<24)return h+(h===1?' hour ago':' hours ago');const d=Math.round(h/24);return d+(d===1?' day ago':' days ago')}
const CATMARK={'Planet':'☀','Kindness':'♥','Breakthroughs':'✦','Community':'⌂','Culture & Joy':'♪','Good Things':'☀'};
function placeholder(s){return `<div class="noimg" aria-hidden="true"><span>${CATMARK[s.category]||'☀'} ${esc(s.category)}<br><small>via ${esc(s.source)}</small></span></div>`}
function photo(s,eager){return s.image?`<div class="phwrap">${placeholder(s)}<img src="${esc(s.image)}" alt="Photo from ${esc(s.source)} for: ${esc(s.title)}" loading="${eager?'eager':'lazy'}" referrerpolicy="no-referrer" onerror="this.remove()"></div>`:placeholder(s)}
function kicker(s,extra){return `<div class="kicker ${CATCLASS[s.category]||'cat-Good'}"><span class="dot"></span>${esc(s.category)} · ${esc(s.place)}${s.placeKind==='publisher-base'?' (publisher base)':''} · ${age(s.ageHours)}${extra||''}</div>`}
function summaryBlock(s){
 const full=s.summary||s.excerpt||'';
 const lead=s.excerpt||full;
 const rest=full.length>lead.length?full.slice(lead.length).trim():'';
 return `<p class="ex">${esc(lead)}</p>`+(rest?`<details data-summary="${s.id}" ${openSummaries.has(s.id)?'open':''}><summary>Full summary from ${esc(s.source)}</summary><p class="full">${esc(rest)}</p></details>`:'');
}
function receipt(s){return `<details data-receipt="${s.id}" ${openReceipts.has(s.id)?'open':''}><summary>Receipt · 5/5 gates passed · score ${s.score}</summary><ul>${s.gates.map(g=>`<li>${esc(g)}</li>`).join('')}</ul></details>`}
function passBox(s){return `<div class="pass"><strong>Pass it on:</strong> ${esc(ACTIONS[s.category]||ACTIONS['Good Things'])}<br>
<label><input type="checkbox" data-done="${s.id}" ${done.has(s.id)?'checked':''}> I did this</label></div>`}
function actions(s){const isSaved=savedIds.has(s.id);return `<div class="actions">
<a class="btn primary" href="${esc(s.link)}" target="_blank" rel="noopener" data-read="${s.id}">Read the original at ${esc(s.source)}</a>
<a class="btn" href="/s/${slugOf(s)}" data-read="${s.id}">Share page</a>
<button type="button" data-save="${s.id}" class="${isSaved?'on':''}" aria-pressed="${isSaved}">${isSaved?'Saved':'Save'}</button>
<a class="btn" target="_blank" rel="noopener" href="https://x.com/intent/post?text=${encodeURIComponent(s.title+' — via First Light')}&url=${encodeURIComponent(location.origin+'/s/'+slugOf(s))}">Post on X</a>
<a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(s.title+' '+location.origin+'/s/'+slugOf(s))}">WhatsApp</a>
<button type="button" data-share="${s.id}">Copy link</button></div>`}
function cardBody(s){return `<div class="body">${kicker(s)}
<h3><a href="${esc(s.link)}" target="_blank" rel="noopener" data-read="${s.id}">${esc(s.title)}</a></h3>
${summaryBlock(s)}${receipt(s)}${passBox(s)}
<p class="src">via <strong>${esc(s.source)}</strong> · ${esc(s.host)}</p>${actions(s)}</div>`}
function slugOf(s){return s.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)+'-'+s.id}
function card(s){return `<article class="card"><div class="ph">${photo(s)}</div>${cardBody(s)}</article>`}
function ecard(s,i,lead){
 if(lead)return `<article class="ecard lead"><div class="ph">${photo(s,true)}
 <span class="step">1 / ${EDITION.length} · ${esc(s.place)}</span><span class="stamp">5/5 gates</span></div>${cardBody(s)}</article>`;
 return `<article class="ecard"><div class="body">
 <div class="thumbRow"><div>
 <div class="kicker ${CATCLASS[s.category]||'cat-Good'}"><span class="dot"></span>${i+1} / ${EDITION.length} · ${esc(s.category)} · ${esc(s.place)} · ${age(s.ageHours)}</div>
 <h3><a href="${esc(s.link)}" target="_blank" rel="noopener" data-read="${s.id}">${esc(s.title)}</a></h3>
 </div>${s.image?`<img class="thumb" src="${esc(s.image)}" alt="Photo from ${esc(s.source)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`:''}</div>
 ${summaryBlock(s)}${receipt(s)}${passBox(s)}
 <p class="src">via <strong>${esc(s.source)}</strong> · ${esc(s.host)}</p>${actions(s)}</div></article>`;
}
function morningEdition(list){
 const pool=list.filter(s=>s.image&&(s.summary||s.excerpt).length>=60);
 const scary=/burning|inmates?|cobra|snake|earthquake|flood|\bfire\b/i;
 const rank=s=>s.score-(scary.test(s.title)?18:0)-Math.max(0,s.ageHours-72)/6-(/upworthy/i.test(s.source)?10:0)+(s.placeKind==='reported'?3:0);
 const sorted=[...pool].sort((a,b)=>rank(b)-rank(a));
 for(const [maxAge,varyCat,varyPlace] of [[72,true,true],[72,false,true],[168,true,true],[168,false,false],[9999,false,false]]){
  const out=[],srcs=new Set(),cats=new Set(),places=new Set();
  for(const s of sorted){if(out.length>=5)break;if(s.ageHours>maxAge||srcs.has(s.source))continue;
   if(varyCat&&cats.has(s.category))continue;
   if(varyPlace&&s.placeKind!=='global'&&places.has(s.place))continue;
   out.push(s);srcs.add(s.source);cats.add(s.category);places.add(s.place)}
  if(out.length===5)return out.sort((a,b)=>b.lon-a.lon);
 }
 return sorted.slice(0,5);
}
function streak(){
 const days=new Set(store('fl-streak-days','[]'));let n=0;const d=new Date();
 if(!days.has(d.toDateString()))d.setDate(d.getDate()-1);
 while(days.has(d.toDateString())){n++;d.setDate(d.getDate()-1)}
 return n;
}
function dayCopy(){
 const t={morning:['While you slept,<br>the world did<br>some good.',"Five verified good things, following this morning's sunrise to your timezone. Each one links to its original publisher and shows its receipts. <strong>Then the feed ends.</strong>",'Today\'s sunrise edition','Five stories, five publishers, ordered east to west the way the light reached you. Read one, pass one good thing on, then close the tab. That is the whole product.'],
 afternoon:['Since this morning,<br>the world did<br>some good.','Five verified good things from the last day, ordered east to west. Each one links to its original publisher and shows its receipts. <strong>Then the feed ends.</strong>','Today\'s five good things','Five stories, five publishers, east to west. Read one, pass one good thing on, then close the tab. That is the whole product.'],
 evening:['Today,<br>the world did<br>some good.','Five verified good things to end the day with, ordered east to west. Each one links to its original publisher and shows its receipts. <strong>Then the feed ends.</strong>','Tonight\'s five good things','Five stories, five publishers, east to west. Read one, pass one good thing on, then close the tab. That is the whole product.']}[DAYPART];
 $('#heroTitle').innerHTML=t[0];$('#lede').innerHTML=t[1];$('#edH').textContent=t[2];$('#edSub').textContent=t[3];
}
function updateProg(){
 const n=EDITION.filter(s=>read.has(s.id)).length;
 $('#progText').textContent=!EDITION.length?'':n===EDITION.length?'Edition complete. Officially caught up on the good stuff.':n+' of '+EDITION.length+' edition '+(EDITION.length===1?'story':'stories')+' opened.';
 const nav=$('#navSaved .lb');if(nav)nav.textContent='Saved'+(savedIds.size?' ('+savedIds.size+')':'');
}
let currentList=[],renderedCount=0,lastGeneratedAt='';
function allStories(){
 const live=DATA?DATA.stories:[];
 if(!savedOnly)return live;
 const ids=new Set(live.map(s=>s.id));
 const rotated=Object.values(savedMap).filter(s=>s&&s.id&&!ids.has(s.id));
 return [...live,...rotated];
}
function feedList(){
 const all=allStories(),q=$('#q').value.trim().toLowerCase();
 const edIds=new Set(EDITION.map(x=>x.id)),dedupe=!q&&!savedOnly&&placeFilter==='All'&&cat==='All';
 let list=all.filter(x=>(cat==='All'||x.category===cat)&&(placeFilter==='All'||x.place===placeFilter)&&(!savedOnly||savedIds.has(x.id))&&
  (!dedupe||!edIds.has(x.id))&&
  (!q||(x.title+' '+(x.summary||x.excerpt)+' '+x.place+' '+x.continent+' '+x.source+' '+x.category).toLowerCase().includes(q)));
 const sort=$('#sort').value;
 return sort==='new'?[...list].sort((a,b)=>new Date(b.date)-new Date(a.date))
  :sort==='east'?[...list].sort((a,b)=>b.lon-a.lon||b.score-a.score)
  :[...list].sort((a,b)=>b.score-a.score||new Date(b.date)-new Date(a.date));
}
function renderFeed(append,keepCount){
 if(!DATA)return;
 if(!append){currentList=feedList();renderedCount=0;$('#grid').innerHTML=''}
 const want=append?18:Math.max(18,keepCount||0);
 const next=currentList.slice(renderedCount,renderedCount+want);
 if(next.length)$('#grid').insertAdjacentHTML('beforeend',next.map(card).join(''));
 renderedCount+=next.length;
 $('#empty').hidden=currentList.length>0;
 $('#more').hidden=renderedCount>=currentList.length;
 $('#more').textContent='Show more good things ('+Math.max(0,currentList.length-renderedCount)+' left, then it ends)';
 $('#feedSub').textContent='Showing '+renderedCount+' of '+plural(currentList.length,'matching story')+' · '+
  plural(DATA.count,'story')+' passed the gates in the last 30 days across '+plural(DATA.countryCount,'country')+', capped per publisher. Brightest = outcome signals + photo + freshness + summary.';
 document.querySelectorAll('#cats button').forEach(b=>{
  const on=b.dataset.cat===cat;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);
  b.style.borderBottomColor=on?(CATCOLOR[b.dataset.cat]||'#1a1714'):'transparent'});
 const sb=$('#savedBtn');sb.classList.toggle('on',savedOnly);sb.setAttribute('aria-pressed',savedOnly);
 sb.textContent='Saved'+(savedIds.size?' ('+savedIds.size+')':'');
}
function renderAtlas(){
 const byPlace={};
 for(const s of DATA.stories){if(s.placeKind==='global')continue;
  byPlace[s.place]=byPlace[s.place]||{place:s.place,continent:s.continent,lon:s.lon,lat:s.lat,n:0,reported:0};
  byPlace[s.place].n++;if(s.placeKind==='reported')byPlace[s.place].reported++}
 const places=Object.values(byPlace).sort((a,b)=>b.n-a.n||a.place.localeCompare(b.place));
 $('#placeStats').innerHTML=
  `<div class="stat"><div class="n">${DATA.count}</div><div class="l">verified stories</div></div>
   <div class="stat"><div class="n">${DATA.countryCount}</div><div class="l">countries</div></div>
   <div class="stat"><div class="n">${DATA.continentCount}</div><div class="l">continents</div></div>
   <div class="stat"><div class="n">${DATA.withPhoto}</div><div class="l">with a real photo</div></div>`;
 globeState.markers=places;
 if(places.length){
  const want=new URLSearchParams(location.search).get('country');
  const keep=places.find(x=>x.place===globeState.selected);
  const first=keep||places.find(x=>x.place===want)||places[0];
  // Re-render the panel on every live refresh so counts and previews stay
  // current, but never re-spin the globe under the reader.
  selectCountry(first.place,!keep&&!!want);
 }
 const cap=$('#globeCap');
 if(cap)cap.textContent='● Live globe · '+plural(places.length,'country')+' glowing · drag to spin · lit by the real sunrise line';
 $('#countryChips').innerHTML=places.map(p=>
  `<button type="button" data-place="${esc(p.place)}">${FLAGS[p.place]||'🌍'} ${esc(p.place)} <b>${p.n}</b></button>`).join('');
 const pp=$('#passport'); if(pp)pp.textContent=readPlaces.size?
  'Your country passport: '+[...readPlaces].sort().join(' · ')+' ('+plural(readPlaces.size,'country')+' read so far, stored only in your browser).':
  'Your country passport is empty. Open a story and its country gets stamped here, stored only in your browser.';
}
function renderFiltered(){
 const reasons=Object.entries(DATA.rejectedReasons||{}).sort((a,b)=>b[1]-a[1]);
 $('#rejStats').innerHTML=
  `<div class="stat"><div class="n">${DATA.rejectedCount}</div><div class="l">kept out at the gate</div></div>`+
  reasons.slice(0,3).map(([r,n])=>`<div class="stat"><div class="n">${n}</div><div class="l">${esc(r)}</div></div>`).join('');
 renderRejected('');
}
function renderRejected(q){
 const list=(DATA.rejected||[]).filter(r=>!q||(r.title+' '+r.source+' '+r.reason).toLowerCase().includes(q));
 $('#rejected').innerHTML=list.map(r=>`<tr><td>${esc(r.title)}</td><td>${esc(r.source)}</td><td>${esc(r.reason)}</td></tr>`).join('')
  ||'<tr><td colspan="3">Nothing turned away matches that search.</td></tr>';
 $('#rejNote').textContent='Showing '+list.length+' turned-away headlines from the last refresh (up to six per publisher, so one busy wire cannot fill the tray). Total kept out: '+DATA.rejectedCount+'.';
}
function render(){
 if(!DATA)return;const all=DATA.stories;
 $('#count').textContent=DATA.count;
 $('#countryCount').textContent=DATA.countryCount;
 $('#srcCount').textContent=DATA.sources.filter(x=>x.ok).length+' / '+DATA.sources.length;
 $('#rejCount').textContent=DATA.rejectedCount;
 $('#updated').textContent=new Date(DATA.generatedAt).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'UTC'})+' UTC';
 EDITION=(DATA.editionIds&&DATA.editionIds.length?DATA.editionIds.map(id=>all.find(x=>x.id===id)).filter(Boolean):morningEdition(all));
 if(EDITION.length<5)EDITION=morningEdition(all);
 if(EDITION.length){
  const pubs=new Set(EDITION.map(x=>x.source)).size,catsN=new Set(EDITION.map(x=>x.category)).size,
   conts=new Set(EDITION.filter(x=>x.continent!=='Global').map(x=>x.continent)).size,
   countries=new Set(EDITION.filter(x=>x.placeKind!=='global').map(x=>x.place)).size,
   newest=Math.min(...EDITION.map(x=>x.ageHours)),oldest=Math.max(...EDITION.map(x=>x.ageHours));
  $('#edBadge').textContent=`${plural(pubs,'publisher')} · ${plural(catsN,'category')} · ${plural(countries,'country')} · ${plural(conts,'continent')} · newest ${age(newest)} · oldest ${age(oldest)}`;
  $('#edGrid').innerHTML=`<div class="edgrid">${ecard(EDITION[0],0,true)}<div class="edside">${EDITION.slice(1).map((s,i)=>ecard(s,i+1,false)).join('')}</div></div>`;
  $('#edDots').innerHTML=EDITION.map((s,i)=>{
   const t=(s.lon+180)/360,left=4+t*92,bottom=20+Math.sin(t*Math.PI)*30;
   return `<span class="eddot" style="left:${left}%;bottom:${bottom}px" title="${esc(s.place)}">${i+1}</span>`}).join('');
  const lg=$('#arcLegend');if(lg)lg.innerHTML=EDITION.map((s,i)=>`<span><b>${i+1}</b>${esc(s.place)}</span>`).join('');
 }else{
  $('#edBadge').textContent='No edition could be formed honestly at the last refresh.';
  $('#edGrid').innerHTML='<div class="panel"><p>The publishers are quiet right now. The full feed below still has verified good things.</p></div>';
 }
 const st=streak();
 $('#endBand').innerHTML=`<div class="endband"><p class="big">You are caught up.</p>
 <p>Five good things, five minutes. No infinite scroll, no outrage refill.
 ${st?`Pass-it-on streak: <strong>${st} day${st>1?'s':''}</strong> in a row. `:''}${DAYPART==='evening'?'Sleep well, come back tomorrow.':'Go touch grass, come back tomorrow.'}</p>
 <div class="actions"><a class="btn" href="/edition">Morning card</a>
 <a class="btn" target="_blank" rel="noopener" href="https://x.com/intent/post?text=${encodeURIComponent('Five good things that happened while you slept, then the feed ends.')}&url=${encodeURIComponent(location.origin+'/edition')}">Post on X</a>
 <a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('Five good things that happened while you slept '+location.origin+'/edition')}">WhatsApp</a>
 <button type="button" id="again">Check for fresher good news</button></div></div>`;
 updateProg();
 const edIds=new Set(EDITION.map(x=>x.id));
 $('#teaser').innerHTML=all.filter(s=>!edIds.has(s.id)).slice(0,6).map(card).join('');
 const cats=['All',...new Set(all.map(x=>x.category))];
 if(!cats.includes(cat))cat='All';
 const chipsEl=$('#cats'),keepScroll=chipsEl.scrollLeft;
 chipsEl.innerHTML=cats.map(c=>{const n=c==='All'?all.length:all.filter(x=>x.category===c).length;
  return `<button type="button" data-cat="${esc(c)}" class="${c===cat?'on':''}" aria-pressed="${c===cat}"><span class="dot" style="background:${CATCOLOR[c]||'#9c4512'}"></span>${esc(c)} ${n}</button>`}).join('');
 chipsEl.scrollLeft=keepScroll;
 const placeSel=$('#placeSel');
 placeSel.innerHTML='<option value="All">All countries</option>'+DATA.countries.map(c=>`<option value="${esc(c)}" ${c===placeFilter?'selected':''}>${esc(c)}</option>`).join('');
 $('#sources').innerHTML=DATA.sources.map(x=>`<tr><td><strong>${esc(x.name)}</strong></td><td>${esc(x.tier)}</td><td>${x.ok?'answering':'unavailable right now'}</td><td>${plural(x.kept,'story')}</td></tr>`).join('');
 renderAtlas();renderFiltered();renderFeed(false,renderedCount);
}
document.addEventListener('click',async e=>{
 const placeBtn=e.target.closest('[data-place]');
 if(placeBtn){
  if(!document.querySelector('[data-view="places"]').hidden){selectCountry(placeBtn.dataset.place,true);return}
  location.href='/feed?place='+encodeURIComponent(placeBtn.dataset.place);return}
 const catBtn=e.target.closest('[data-cat]');
 if(catBtn){cat=catBtn.dataset.cat;renderFeed(false);return}
 if(e.target.closest('#again')){load(true,e.target.closest('#again'));return}
 const saveBtn=e.target.closest('[data-save]');
 if(saveBtn){const id=saveBtn.dataset.save;
  if(savedIds.has(id)){savedIds.delete(id);delete savedMap[id]}
  else{savedIds.add(id);const st=allStories().find(x=>x.id===id);if(st)savedMap[id]=st}
  localStorage.setItem('fl-saved',JSON.stringify([...savedIds]));
  localStorage.setItem('fl-saved-map',JSON.stringify(savedMap));
  document.querySelectorAll('[data-save="'+id+'"]').forEach(x=>{const on=savedIds.has(id);
   x.textContent=on?'Saved':'Save';x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
  updateProg();if(savedOnly)renderFeed(false);return}
 const readLink=e.target.closest('[data-read]');
 if(readLink){const id=readLink.dataset.read;
  if(!read.has(id)){read.add(id);localStorage.setItem(todayKey,JSON.stringify([...read]));updateProg()}
  const st=allStories().find(x=>x.id===id);
  if(st&&st.placeKind!=='global'&&!readPlaces.has(st.place)){readPlaces.add(st.place);
   localStorage.setItem('fl-read-places',JSON.stringify([...readPlaces]));if(DATA)renderAtlas()}}
 const shareBtn=e.target.closest('[data-share]');
 if(shareBtn&&DATA){const st=allStories().find(x=>x.id===shareBtn.dataset.share);if(!st)return;
  const url=location.origin+'/s/'+slugOf(st);
  const payload={title:st.title,text:'A good thing that happened while you slept: '+st.title,url};
  const copied=async()=>{await navigator.clipboard.writeText(url);
   shareBtn.textContent='Link copied';setTimeout(()=>shareBtn.textContent='Copy link',1800)};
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
// ---- Live 24/7 engine ----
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
 if(checking)return;checking=true;
 const label=btn?btn.textContent:'';
 if(manual){$('#status').textContent='Checking publishers…';$('#edStatus').textContent='Checking publishers…';
  if(btn){btn.disabled=true;btn.textContent='Checking…'}}
 setLive('Live · checking…',false);
 try{
  const r=await fetch('/api/feed',{cache:'no-cache'});
  if(r.status===304){liveFailures=0;scheduleLive(LIVE_MS);
   if(manual){const msg='Already showing the freshest good news.';
    $('#status').textContent=msg;$('#edStatus').textContent=msg}
   return}
  if(!r.ok)throw new Error(r.status);
  const fresh=await r.json();
  liveFailures=0;
  const changed=fresh.generatedAt!==lastGeneratedAt||(fresh.version&&fresh.version!==lastVersion);
  if(changed){
   const oldIds=new Set(DATA?DATA.stories.map(x=>x.id):[]);
   const landed=fresh.stories.filter(x=>!oldIds.has(x.id)).length;
   const y=window.scrollY,active=document.activeElement;
   const focusId=active&&active.id,selStart=active&&active.selectionStart,selEnd=active&&active.selectionEnd;
   DATA=fresh;lastGeneratedAt=fresh.generatedAt;lastVersion=fresh.version||'';
   render();window.scrollTo(0,y);
   if(focusId){const el=document.getElementById(focusId);
    if(el&&document.activeElement!==el){el.focus({preventScroll:true});
     try{el.setSelectionRange(selStart,selEnd)}catch(e){}}}
   if(landed>0&&oldIds.size){
    const msg='● Live · '+plural(landed,'new good thing')+' just landed, globe and counters updated.';
    $('#status').textContent=msg;$('#edStatus').textContent=msg;
   }
  }
  scheduleLive(Math.max(15,(fresh.refreshIntervalSeconds||60))*1000);
  if(manual){const msg='Fresh good news loaded at '+new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'UTC'})+' UTC.';
   $('#status').textContent=msg;$('#edStatus').textContent=msg}
 }catch(e){
  liveFailures++;
  scheduleLive(Math.min(5*60*1000,LIVE_MS*Math.pow(2,Math.min(3,liveFailures-1))));
  setLive('Live · reconnecting…',true);
  const msg=DATA?'Refresh failed, showing the last good edition. Retrying automatically.':'Publishers are slow right now. Retrying automatically.';
  $('#status').textContent=msg;$('#edStatus').textContent=msg;
 }finally{
  checking=false;
  if(btn&&document.contains(btn)){btn.disabled=false;btn.textContent=label}
 }
}
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&Date.now()>=nextCheckAt-1000)load(false)});
window.addEventListener('focus',()=>{if(Date.now()>=nextCheckAt-1000)load(false)});
window.addEventListener('online',()=>load(false));
let qTimer=0;
$('#q').oninput=()=>{$('#clearQ').hidden=!$('#q').value;clearTimeout(qTimer);qTimer=setTimeout(()=>renderFeed(false),160)};
$('#clearQ').onclick=()=>{$('#q').value='';$('#clearQ').hidden=true;renderFeed(false);$('#q').focus()};
$('#clearFilters').onclick=()=>{$('#q').value='';$('#clearQ').hidden=true;cat='All';placeFilter='All';$('#placeSel').value='All';savedOnly=false;renderFeed(false)};
$('#sort').onchange=()=>renderFeed(false);
$('#placeSel').onchange=e=>{placeFilter=e.target.value;renderFeed(false)};
$('#savedBtn').onclick=()=>{savedOnly=!savedOnly;renderFeed(false)};
$('#refresh').onclick=e=>load(true,e.currentTarget);
$('#more').onclick=()=>renderFeed(true);
$('#rejQ').oninput=e=>{if(DATA)renderRejected(e.target.value.trim().toLowerCase())};
// One-second heartbeat: UTC clock, sunrise dot and live countdown tick
// every second even between the one-minute news checks.
function tickClock(){
 const now=new Date(),mins=now.getHours()*60+now.getMinutes()+now.getSeconds()/60;
 const t=Math.min(1,Math.max(0,(mins-300)/(1140-300)));
 const dot=$('#sunDot');
 if(dot){dot.style.left=(4+t*92)+'%';dot.style.bottom=(20+Math.sin(t*Math.PI)*40)+'px'}
 const clock=$('#localClock');
 if(clock)clock.textContent=now.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})+' · '+now.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'UTC'})+' UTC';
 if(!checking){
  const secs=Math.max(0,Math.round((nextCheckAt-Date.now())/1000));
  setLive(document.hidden?'Live · paused in background':'Live · next check in '+secs+'s',liveFailures>0);
 }
}
setInterval(tickClock,1000);

// ---- V7 globe: dot-matrix earth, drag to spin, real sunrise terminator ----
const LAND_ROWS="............................#....##....####..#####################...............##.#...............................#................................./.........................####.#.##.#.#.###.........################................................##............#########.........###.#............../.......................###....#..#.##.#.#.#.........#############................................##.....#...###########.####...##...................../........####..............######...#..########......#.##########.#...................##..........##....##.###################################........./#.....######################......#.#..##...###......########.#..................##########..#..#.#####.##############################################/.###.##################################.....###.#....#######......###...........#########...##########################################################/...#....#############################..#.....#.#......####.........#...........####.#################################################################./......##############################.......##..........##....................#####..########################################################...####.../..........#.......##################......#######............................##.##..##################################################........#......./........#...........##################.....######.......................##....####..#################################################.......###......./.....................####################.########.....................#..#....#####################################################..#.....##......../......................###################.#########......................##..##########################################################.....#........#/......................#.########################...##.....................###########################################################.#.............../.......................#########################..........................################.#####.####################################.#.............../.......................#######################.#..........................######.######....###..####################################..#.............../.......................#######################.........................#####....#..####.....###..################################....#................/.......................#####################...........................####........##.##########.############################..#.....#................/........................###################............................###..........#..#########.#############################..#....#................/.........................##################.............................########..........###################################...#.###................./..........................###############..............................##########..##.....####################################...#..................../............................##########.##..............................########################.##############################......................../...........................#.#####.......#...........................####################.#####..############################........................./............................#.####...................................#####################.######...#..######################........................./...............................###......##..........................######################.#########....###################.........................../...............................####..##....#........................######################..########.....######...#####.............................../................................######.........#....................#######################.######.......#####....#####......#......................../....................................####............................#######################..####.........##........####.....#......................../.......................................#.........#..................##########################............##........#####....##......................./.......................................#....###......................########################.##...........#..........##............................../........................................##########...................###########################...........##.......#.........##....................../...........................................########....................####..##################.............#........#.....#.#......................../...........................................###########.........................################....................#.#....##........................../..........................................############.........................##############.......................###.####.#..#...................../.........................................###############.......................#############.........................#...###.#...##.................../.........................................##################.....................############..........................#......#..#######.............../.........................................###################....................###########..........................................###.#............/..........................................##################.....................##########...............................###.#......##.#....#......../...........................................#################.....................###########........................................................../...........................................################.....................############...#.................................###..#.............../............................................###############.....................############..##...............................#####..##........#...../.............................................##############.....................##########...###..............................##########............../..............................................############.......................########....##.............................#############......#....../..............................................############.......................#########...##...........................################............/..............................................#########..........................########.................................#################.........../.............................................##########..........................########..................................################.........../.............................................#########............................######...................................################.........../.............................................########..............................####....................................####....########.........../.............................................######........................................................................#.......#.#####............/............................................#######..................................................................................#####............/............................................#####...................................................................................................#./.............................................###........................................................................................#.........##../.............................................###.................................................................................................#..../...........................................####......................................................................................................./...........................................####......................................................................................................./............................................##....#.................................................................................................../.............................................##......................................................................................................./......................................................................................................................................................".split('/');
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
 // terminator glow arc
 if(globeState.sun){
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.clip();
  const sp=project(sl,0,rot,globeState.tilt,R,cx,cy);
  const tg=ctx.createRadialGradient(sp.x,sp.y,10,sp.x,sp.y,R*1.5);
  tg.addColorStop(0,'rgba(255,190,90,.28)');tg.addColorStop(.55,'rgba(255,170,80,.07)');tg.addColorStop(1,'rgba(20,20,60,.16)');
  ctx.fillStyle=tg;ctx.fillRect(cx-R,cy-R,R*2,R*2);ctx.restore();
 }
 const hits=[];
 for(const m of markers){
  const p=project(m.lon,m.lat,rot,globeState.tilt,R,cx,cy);
  if(p.z<=0.05)continue;
  const r=(opts.small?5:8)+Math.min(11,m.n*(opts.small?.8:1.3));
  const pulse=opts.reduced?0:Math.sin(Date.now()/420+m.lon)*1.4;
  ctx.beginPath();ctx.arc(p.x,p.y,r+5+pulse,0,7);
  ctx.fillStyle='rgba(217,119,6,.22)';ctx.fill();
  ctx.beginPath();ctx.arc(p.x,p.y,r,0,7);
  ctx.fillStyle=globeState.selected===m.place?'#fff3d6':'#d97706';ctx.fill();
  ctx.lineWidth=2;ctx.strokeStyle=opts.stage||dark?'#f3ead9':'#7c3f0e';ctx.stroke();
  if(!opts.small&&(m.n>=5||globeState.selected===m.place)){
   ctx.font='700 25px system-ui';ctx.textAlign='center';
   ctx.fillStyle=opts.stage||dark?'#f3ead9':'#1a1714';
   ctx.fillText(m.place+' '+m.n,p.x,p.y-r-12);
  }
  hits.push({x:p.x,y:p.y,r:r+14,place:m.place});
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
 <p>${plural(list.length,'verified good thing')} from ${esc(place)} right now (${list.filter(s=>s.placeKind==='reported').length} named in the reporting, ${list.filter(s=>s.placeKind==='publisher-base').length} via a publisher based there)${cats.length?' · '+esc(cats.join(' · ')) :''}. Newest ${list.length?age(Math.min(...list.map(s=>s.ageHours))):''}.</p>
 <div class="mini">${list.slice(0,4).map(s=>`<a href="/s/${slugOf(s)}">
  ${s.image?`<img src="${esc(s.image)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`:'<span></span>'}
  <span><span class="t">${esc(s.title)}</span><br><span class="m">${esc(s.category)} · via ${esc(s.source)} · ${age(s.ageHours)}</span></span></a>`).join('')}</div>
 <p style="margin-top:14px"><a class="btn primary" href="/feed?place=${encodeURIComponent(place)}">Read all ${list.length} from ${esc(place)}</a></p>`;
 document.querySelectorAll('#countryChips button').forEach(b=>b.classList.toggle('on',b.dataset.place===place));
}
function globeLoop(){
 const placesVisible=!document.querySelector('[data-view="places"]').hidden;
 const todayVisible=!document.querySelector('[data-view="today"]').hidden;
 if(globeState.target!==null){
  let diff=((globeState.target-globeState.rot+540)%360)-180;
  globeState.rot+=diff*.07;
  if(Math.abs(diff)<.4){globeState.rot=globeState.target;globeState.target=null}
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
 $('#globeHint').textContent='Spinning to '+m.place+'… '+plural(m.n,'good thing')+' waiting there.';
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
 const view={'/':'today','/today':'today','/feed':'feed','/places':'places','/filtered':'filtered','/method':'method','/submit':'submit','/proven':'proven'}[path]||'today';
 document.querySelectorAll('[data-view]').forEach(el=>el.hidden=el.dataset.view!==view);
 const params=new URLSearchParams(location.search);
 if(params.get('saved')==='1')savedOnly=true;
 if(params.get('place'))placeFilter=params.get('place');
 if(params.get('q')){$('#q').value=params.get('q');$('#clearQ').hidden=false}
 document.querySelectorAll('#navlinks a').forEach(a=>{
  const on=a.dataset.nav===view||(savedOnly&&a.dataset.nav==='saved');
  a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','page')});
 const titles={today:'First Light — good things that happened while you slept',
  feed:'The full feed · First Light',places:'Good news by country · First Light',
  filtered:'Filtered out, in public · First Light',method:'Method · First Light',
  submit:'Submit a good thing · First Light',proven:'Proven on-chain · First Light'};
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
  $('#provenStats').innerHTML=
   `<div class="stat"><div class="n">${d.items.length}</div><div class="l">completed bounties shown</div></div>
    <div class="stat"><div class="n">${d.totalEth}</div><div class="l">ETH in accepted pots</div></div>
    <div class="stat"><div class="n">${d.chains}</div><div class="l">chains verified</div></div>
    <div class="stat"><div class="n">100%</div><div class="l">linked to source</div></div>`;
  $('#provenGrid').innerHTML=d.items.map(it=>`<article class="card">
   ${it.image?`<div class="ph"><div class="phwrap"><img src="${esc(it.image)}" alt="Winning claim photo for ${esc(it.title)}" loading="eager" referrerpolicy="no-referrer" onerror="this.closest('.ph').remove()"></div></div>`:''}
   <div class="body">
   <div><span class="chainTag">${esc(it.chain)} · completed</span></div>
   <h3>${esc(it.title)}</h3>
   <div class="prize">${esc(it.prizeEth)} ETH</div>
   <p class="ex">Winning claim #${it.claimId}: “${esc(it.claimTitle)}”${it.winnerName?' by <strong>'+esc(it.winnerName)+'</strong>':''}, accepted by the bounty creator.</p>
   <p class="src">${esc(it.note||'')}</p>
   <div class="actions">
   <a class="btn primary" href="${esc(it.bountyUrl)}" target="_blank" rel="noopener">Verify on poidh</a>
   ${it.txUrl?`<a class="btn" href="${esc(it.txUrl)}" target="_blank" rel="noopener">Resolution tx</a>`:''}
   <a class="btn" href="${esc(it.explorerUrl)}" target="_blank" rel="noopener">Winner on explorer</a>
   </div></div></article>`).join('');
  $('#provenNote').textContent='Read live from the poidh public API at '+new Date(d.generatedAt).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'UTC'})+' UTC'+'. Pots are shown exactly as recorded on-chain; the API does not prove a winner has withdrawn, so we do not claim that. This very bounty, #1627, joins this page when its winner is accepted.';
 }catch(e){
  $('#provenGrid').innerHTML='<div class="panel"><p>The chain check is slow right now. The bounties themselves are public at <a href="https://poidh.xyz/base/bounty/1069">poidh #1069</a> and <a href="https://poidh.xyz/base/bounty/1104">poidh #1104</a>.</p></div>';
 }
}
if(location.pathname.replace(/\/+$/,'')==='/proven')loadProven();

const PUBLISHERS=['goodnewsnetwork.org','goodgoodgood.co','optimistdaily.com','reasonstobecheerful.world','thebetterindia.com','nicenews.com','dailygood.org','squirrel-news.net','tanksgoodnews.com','thehappybroadcast.com','happyeconews.com','mongabay.com','fixthenews.com','shareable.net','kindness.org','upworthy.com','grist.org','canarymedia.com','yourstory.com','bbc.co.uk','bbc.com','abc.net.au','cbc.ca','rnz.co.nz','channelnewsasia.com','japantimes.co.jp','aljazeera.com'];
const AGGREGATORS=['facebook.com','instagram.com','x.com','twitter.com','tiktok.com','youtube.com','reddit.com','news.google.com','flipboard.com','apple.news','msn.com','yahoo.com','aol.com'];
$('#addForm').onsubmit=async e=>{e.preventDefault();
 const url=$('#addUrl').value.trim(),why=$('#addWhy').value.trim(),catSel=$('#addCat').value;
 const btn=$('#addBtn');btn.disabled=true;btn.textContent='Running the five gates on the server…';
 $('#ticketBox').innerHTML='';
 const fail=(msg,gates)=>{$('#addStatus').textContent=msg;$('#addOut').hidden=true;$('#addShare').hidden=true;$('#addIssue').hidden=true;
  if(gates)$('#ticketBox').innerHTML='<div class="ticket"><strong>Gate verdict</strong><ul class="gateList">'+
   gates.map(g=>`<li class="${g.ok?'':'fail'}">${esc(g.label)}${g.detail?' — '+esc(g.detail):''}</li>`).join('')+'</ul></div>'};
 try{
  const r=await fetch('/api/submit',{method:'POST',headers:{'content-type':'application/json'},
   body:JSON.stringify({url,why,category:catSel})});
  const d=await r.json();
  if(!d.ok){fail(d.message||'The gate turned that away.',d.gates);return}
  $('#addStatus').textContent='All five gates passed on the server. Your queue ticket is below.';
  $('#ticketBox').innerHTML=`<div class="ticket"><div class="sub" style="margin:0">Queue ticket · ${esc(d.queuedAt)}</div>
   <div class="code">${esc(d.ticket)}</div>
   <ul class="gateList">${d.gates.map(g=>`<li>${esc(g.label)}${g.detail?' — '+esc(g.detail):''}</li>`).join('')}</ul>
   <p style="margin:0">A maintainer reviews every ticket before it can enter the feed. Keep the ticket code; the public queue link below carries it.</p></div>`;
  const out=$('#addOut');out.hidden=false;
  out.value='A good thing worth sharing: '+why+'\nOriginal source: '+url+'\nFirst Light queue ticket: '+d.ticket+'\nvia First Light (poidh #1627)';
  const issue='https://github.com/cacacantik55/first-light-1627/issues/new?title='+
   encodeURIComponent('Good thing submission ['+d.ticket+']: '+why.slice(0,70))+'&body='+
   encodeURIComponent('**Queue ticket:** '+d.ticket+'\n\n**Why it is good:** '+why+'\n\n**Original source:** '+url+(catSel?'\n\n**Suggested category:** '+catSel:'')+'\n\nSubmitted via First Light /submit. Server gate verdict: all five gates passed. Please review before adding it to the feed.');
  const a=$('#addIssue');a.href=issue;a.hidden=false;a.textContent='Send ticket to the public queue';
  $('#addShare').hidden=false;
 }catch(err){
  fail('The gate server is unreachable right now. Copy your link and sentence, then try again in a moment — nothing was submitted.');
 }finally{btn.disabled=false;btn.textContent='Send it to the gate'}
};
$('#addShare').onclick=async()=>{
 const out=$('#addOut');
 try{await navigator.clipboard.writeText(out.value);$('#addStatus').textContent='Submission text copied.'}
 catch{out.select();$('#addStatus').textContent='Select and copy the submission text above.'}
};
dayCopy();updateProg();tickClock();
if(window.__FEED__){
 DATA=window.__FEED__;lastGeneratedAt=DATA.generatedAt;lastVersion=DATA.version||'';render();
 const ageMs=Date.now()-new Date(DATA.generatedAt).getTime();
 scheduleLive(Math.max(5000,LIVE_MS-(isNaN(ageMs)?0:ageMs)));
}else load(false);
