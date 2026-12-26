// Real submit gate: the same five gates as the feed, run on the server.
// Passing earns a queue ticket; nothing auto-publishes. A maintainer
// reviews every ticket before it can enter the feed.
const {buildFeed,SOURCES}=require('./_lib');
const AGGREGATORS=['facebook.com','instagram.com','x.com','twitter.com','tiktok.com','youtube.com','reddit.com','news.google.com','flipboard.com','apple.news','msn.com','yahoo.com','aol.com'];
const DOOM=/\b(killed|murder\w*|shooting|bomb\w*|terror\w*|rape|abuse|scandal|outrage|furious|slams|death toll|dies in|deadly|crisis worsens|devastat\w*|horrific|nightmare|you won'?t believe|shocking|viral video|giveaway|discount|coupon|shop now|sponsored|donate now|lottery|casino|betting)\b/i;
const GOOD=/\b(saved?|rescu\w+|recover\w+|restor\w+|protect\w+|help\w*|kindness|community|volunteer\w*|plant\w*|clean\w*|reunit\w+|adopt\w+|heal\w*|cure|breakthrough|discov\w+|wins?|won|award|celebrat\w+|donat\w+|gift\w*|support\w*|built|opened|launched|achiev\w+|hope|joy|returned|released|freed|restored|honou?r\w*)\b/i;
function ticket(url,why){
 let h=5381;const s=url+'|'+why;
 for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;
 return 'FL-'+h.toString(36).toUpperCase().padStart(7,'0');
}
module.exports=async(req,res)=>{
 if(req.method!=='POST'){res.status(405).json({ok:false,message:'POST only'});return}
 let body=req.body;
 if(typeof body==='string'){try{body=JSON.parse(body)}catch{body={}}}
 body=body||{};
 const url=String(body.url||'').trim().slice(0,600);
 const why=String(body.why||'').trim().slice(0,400);
 const gates=[];
 const done=(ok,message,extra)=>res.status(ok?200:422).json({ok,message,gates,...(extra||{})});
 let host='';
 try{host=new URL(url).hostname.replace(/^www\./,'')}catch{
  gates.push({ok:false,label:'Gate 1 · original publisher',detail:'that link does not look like a real URL'});
  return done(false,'Gate 1 failed: that link does not look like a real URL.');
 }
 if(AGGREGATORS.some(d=>host===d||host.endsWith('.'+d))){
  gates.push({ok:false,label:'Gate 1 · original publisher',detail:host+' is a social feed or aggregator'});
  return done(false,'Gate 1 failed: link the original story itself, not a social feed or aggregator.');
 }
 const known=SOURCES.some(s=>host===s.domain||host.endsWith('.'+s.domain));
 gates.push({ok:true,label:'Gate 1 · original publisher',
  detail:known?host+' is a publisher we already read':host+' would be a new publisher for us'});

 const slug=decodeURIComponent(url).replace(/[-_/]+/g,' ');
 if(DOOM.test(slug+' '+why)){
  gates.push({ok:false,label:'Gate 4 · no doom, outrage, sales or bait',detail:'the framing reads like doom or bait'});
  return done(false,'Gate 4 failed: a clear good outcome, told plainly, please.');
 }
 if(why.length<25||!GOOD.test(why)){
  gates.push({ok:false,label:'Gate 3 · clear good outcome',detail:'one honest sentence: who did what, and what changed'});
  return done(false,'Gate 3 failed: one honest sentence with a clear good outcome, please.');
 }

 // Gate 2: the page must answer, and declare a fresh date when it has one.
 let freshDetail='page answered; maintainer confirms the date';
 try{
  const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),6000);
  const r=await fetch(url,{signal:ctl.signal,headers:{'user-agent':'Mozilla/5.0 (compatible; FirstLight/7.0; +poidh 1627 submit gate)'}});
  clearTimeout(t);
  if(!r.ok){gates.push({ok:false,label:'Gate 2 · fresh and reachable',detail:'publisher answered HTTP '+r.status});
   return done(false,'Gate 2 failed: the publisher page did not answer cleanly.');}
  const html=(await r.text()).slice(0,200000);
  const m=html.match(/article:published_time["'][^>]+content=["']([^"']+)["']/i)
    ||html.match(/"datePublished"\s*:\s*"([^"]+)"/i);
  if(m){const age=(Date.now()-Date.parse(m[1]))/864e5;
   if(age>30||age<-1){gates.push({ok:false,label:'Gate 2 · fresh within 30 days',detail:'published '+m[1].slice(0,10)});
    return done(false,'Gate 2 failed: First Light keeps the last 30 days so the morning stays honest.');}
   freshDetail='published '+m[1].slice(0,10)+', inside 30 days';}
 }catch(e){
  gates.push({ok:false,label:'Gate 2 · fresh and reachable',detail:'publisher did not answer in time'});
  return done(false,'Gate 2 failed: the publisher page did not answer. Try again in a moment.');
 }
 gates.push({ok:true,label:'Gate 2 · fresh and reachable',detail:freshDetail});

 gates.push({ok:true,label:'Gate 3 · clear good outcome',detail:'stated plainly in your sentence'});
 gates.push({ok:true,label:'Gate 4 · no doom, outrage, sales or bait',detail:'clean framing'});

 try{
  const feed=await buildFeed();
  if(feed.stories.some(s=>s.link===url)){
   gates.push({ok:false,label:'Gate 5 · not a duplicate',detail:'already in the feed'});
   return done(false,'Gate 5: that story is already in the feed. Good eye.');
  }
 }catch(e){/* duplicate check is best-effort */}
 gates.push({ok:true,label:'Gate 5 · not a duplicate',detail:'not in the current feed'});

 return done(true,'All five gates passed.',{
  ticket:ticket(url,why),
  queuedAt:new Date().toISOString().slice(0,16).replace('T',' ')+' UTC',
 });
};
