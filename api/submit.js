// Real submit gate: the same five gates as the feed, run on the server.
// Passing earns a queue ticket; nothing auto-publishes. A maintainer
// reviews every ticket before it can enter the feed.
const {buildFeed,SOURCES}=require('./_lib');const dns=require('dns').promises;const net=require('net');
const AGGREGATORS=['facebook.com','instagram.com','x.com','twitter.com','tiktok.com','youtube.com','reddit.com','news.google.com','flipboard.com','apple.news','msn.com','yahoo.com','aol.com'];
const DOOM=/\b(killed|murder\w*|shooting|bomb\w*|terror\w*|rape|abuse|scandal|outrage|furious|slams|death toll|dies in|deadly|crisis worsens|devastat\w*|horrific|nightmare|you won'?t believe|shocking|viral video|giveaway|discount|coupon|shop now|sponsored|donate now|lottery|casino|betting)\b/i;
const GOOD=/\b(saved?|rescu\w+|recover\w+|restor\w+|protect\w+|help\w*|kindness|community|volunteer\w*|plant\w*|clean\w*|reunit\w+|adopt\w+|heal\w*|cure|breakthrough|discov\w+|wins?|won|award|celebrat\w+|donat\w+|gift\w*|support\w*|built|opened|launched|achiev\w+|hope|joy|returned|released|freed|restored|honou?r\w*)\b/i;
function ticket(url,why){
 let h=5381;const s=url+'|'+why;
 for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;
 return 'FL-'+h.toString(36).toUpperCase().padStart(7,'0');
}

function privateIp(ip){
 if(net.isIPv4(ip)){const[a,b]=ip.split('.').map(Number);return a===10||a===127||a===0||(a===172&&b>=16&&b<=31)||(a===192&&b===168)||(a===169&&b===254)||a>=224}
 const v=ip.toLowerCase();return v==='::1'||v.startsWith('fe8')||v.startsWith('fe9')||v.startsWith('fea')||v.startsWith('feb')||v.startsWith('fc')||v.startsWith('fd')||v.startsWith('::ffff:127.')||v.startsWith('::ffff:10.')||v.startsWith('::ffff:192.168.');
}
async function publicHttpUrl(raw){
 const u=new URL(raw);
 if(!['http:','https:'].includes(u.protocol)||u.username||u.password)throw new Error('protocol');
 const host=u.hostname.replace(/^\[|\]$/g,'').toLowerCase();
 if(host==='localhost'||host.endsWith('.local')||host.endsWith('.internal'))throw new Error('host');
 if(net.isIP(host)){if(privateIp(host))throw new Error('private')}
 else{const records=await dns.lookup(host,{all:true});if(!records.length||records.some(r=>privateIp(r.address)))throw new Error('private')}
 return u;
}
async function safeFetch(raw){
 let current=await publicHttpUrl(raw);
 for(let hop=0;hop<4;hop++){
  const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),6000);
  let r;try{r=await fetch(current,{signal:ctl.signal,redirect:'manual',headers:{'user-agent':'Mozilla/5.0 (compatible; FirstLight/13.0; +poidh 1627 submit gate)'}})}finally{clearTimeout(t)}
  if([301,302,303,307,308].includes(r.status)){
   const loc=r.headers.get('location');if(!loc)throw new Error('redirect');
   current=await publicHttpUrl(new URL(loc,current).href);continue;
  }
  return r;
 }
 throw new Error('redirects');
}

module.exports=async(req,res)=>{
 if(req.method!=='POST'){res.status(405).json({ok:false,message:'POST only'});return}
 let body=req.body;
 if(typeof body==='string'){try{body=JSON.parse(body)}catch{body={}}}
 body=body||{};
 const url=String(body.url||'').trim().slice(0,600);
 const why=String(body.why||'').trim().slice(0,400);
 const gates=[];
 const done=(ok,message,extra)=>{gates.sort((a,b)=>a.label.localeCompare(b.label));return res.status(ok?200:422).json({ok,message,gates,...(extra||{})})};
 let host='';
 try{const parsed=new URL(url);if(!['http:','https:'].includes(parsed.protocol))throw new Error('protocol');host=parsed.hostname.replace(/^www\./,'')}catch{
  gates.push({ok:false,label:'Check 1 of 5 · original publisher',detail:'that link does not look like a real URL'});
  return done(false,'Gate 1 failed: that link does not look like a real URL.');
 }
 if(AGGREGATORS.some(d=>host===d||host.endsWith('.'+d))){
  gates.push({ok:false,label:'Check 1 of 5 · original publisher',detail:host+' is a social feed or aggregator'});
  return done(false,'Gate 1 failed: link the original story itself, not a social feed or aggregator.');
 }
 const known=SOURCES.some(s=>host===s.domain||host.endsWith('.'+s.domain));
 gates.push({ok:true,label:'Check 1 of 5 · original publisher',
  detail:known?host+' is a publisher we already read':host+' would be a new publisher for us'});

 const slug=decodeURIComponent(url).replace(/[-_/]+/g,' ');
 if(DOOM.test(slug+' '+why)){
  gates.push({ok:false,label:'Check 4 of 5 · no doom, outrage, sales or bait',detail:'the framing reads like doom or bait'});
  return done(false,'Gate 4 failed: a clear good outcome, told plainly, please.');
 }
 if(why.length<25||!GOOD.test(why)){
  gates.push({ok:false,label:'Check 3 of 5 · clear good outcome',detail:'one honest sentence: who did what, and what changed'});
  return done(false,'Gate 3 failed: one honest sentence with a clear good outcome, please.');
 }

 // Gate 2: the page must answer, and declare a fresh date when it has one.
 let freshDetail='page answered; maintainer confirms the date';let pageTitleForDup='';
 try{
  const r=await safeFetch(url);
  const type=r.headers.get('content-type')||'';
  if(type&&!/text\/html|application\/xhtml|text\/plain/i.test(type))throw new Error('content-type');
  if(!r.ok){gates.push({ok:false,label:'Check 2 of 5 · fresh and reachable',detail:'publisher answered HTTP '+r.status});
   return done(false,'Gate 2 failed: the publisher page did not answer cleanly.');}
  const reader=r.body.getReader();let bytes=0;const chunks=[];while(bytes<200000){const{done,value}=await reader.read();if(done)break;chunks.push(value);bytes+=value.length}try{await reader.cancel()}catch(e){}const html=Buffer.concat(chunks).toString('utf8').slice(0,200000);
  const pageTitle=pageTitleForDup=(html.match(/property=["']og:title["'][^>]+content=["']([^"']+)["']/i)||html.match(/<title[^>]*>([^<]+)<\/title>/i)||[])[1]||'';
  const pageDesc=(html.match(/property=["']og:description["'][^>]+content=["']([^"']+)["']/i)||html.match(/name=["']description["'][^>]+content=["']([^"']+)["']/i)||[])[1]||'';
  if(DOOM.test(pageTitle+' '+pageDesc)){gates.push({ok:false,label:'Check 4 of 5 · no doom, outrage, sales or bait',detail:'the publisher headline/description reads like doom or bait'});return done(false,'Gate 4 failed: the publisher page itself does not read as a plain good-news story.')}
  if(pageTitle&&!GOOD.test(pageTitle+' '+pageDesc)){gates.push({ok:false,label:'Check 3 of 5 · clear good outcome',detail:'the publisher headline does not state a clear good outcome'});return done(false,'Gate 3 failed: the publisher headline does not state a clear good outcome.')}
  const m=html.match(/article:published_time["'][^>]+content=["']([^"']+)["']/i)
    ||html.match(/"datePublished"\s*:\s*"([^"]+)"/i);
  if(m){const age=(Date.now()-Date.parse(m[1]))/864e5;
   if(age>30||age<-1){gates.push({ok:false,label:'Check 2 of 5 · fresh within 30 days',detail:'published '+m[1].slice(0,10)});
    return done(false,'Gate 2 failed: First Light keeps the last 30 days so the morning stays honest.');}
   freshDetail='published '+m[1].slice(0,10)+', inside 30 days';}
 }catch(e){
  gates.push({ok:false,label:'Check 2 of 5 · fresh and reachable',detail:'publisher did not answer in time'});
  return done(false,'Gate 2 failed: the publisher page did not answer. Try again in a moment.');
 }
 gates.push({ok:true,label:'Check 2 of 5 · fresh and reachable',detail:freshDetail});

 gates.push({ok:true,label:'Check 3 of 5 · clear good outcome',detail:'stated plainly in your sentence'});
 gates.push({ok:true,label:'Check 4 of 5 · no doom, outrage, sales or bait',detail:'clean framing'});

 try{
  const feed=await buildFeed();
  const norm=x=>String(x||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();const canon=x=>{try{const u=new URL(x);u.hash='';u.search='';return u.href.replace(/\/$/,'')}catch{return x}};if(feed.stories.some(s=>canon(s.link)===canon(url)||(pageTitleForDup&&norm(s.title)===norm(pageTitleForDup)))){
   gates.push({ok:false,label:'Check 5 of 5 · not a duplicate',detail:'already in the feed'});
   return done(false,'Gate 5: that story is already in the feed. Good eye.');
  }
 }catch(e){/* duplicate check is best-effort */}
 gates.push({ok:true,label:'Check 5 of 5 · not a duplicate',detail:'not in the current feed'});

 return done(true,'Received. All five checks passed; send the ticket to the public queue to put it in review.',{
  ticket:ticket(url,why),
  status:'received',
  statusLabel:'Received — checks passed, not yet in review',
  nextStep:'Send the ticket to the public Dawn Queue; it then shows as In review until a maintainer decides.',
  queuedAt:new Date().toISOString().slice(0,16).replace('T',' ')+' UTC',
 });
};
