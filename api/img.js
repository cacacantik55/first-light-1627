// Image fallback proxy: only used when a publisher photo fails to load
// directly in the browser (hotlink/referrer blocks). Strictly validated:
// https only, no private/loopback hosts, image content-type, size cap.
const dns=require('dns').promises;
function isPrivateIp(ip){
 return /^(127\.|10\.|192\.168\.|169\.254\.|0\.)/.test(ip)||
  /^172\.(1[6-9]|2\d|3[01])\./.test(ip)||
  ip==='::1'||/^f[cd]/i.test(ip)||/^fe80/i.test(ip);
}
module.exports=async(req,res)=>{
 try{
  const raw=String(req.query.u||'');
  const u=new URL(raw);
  if(u.protocol!=='https:')throw new Error('https only');
  const host=u.hostname.toLowerCase();
  if(host==='localhost'||host.endsWith('.local')||host.endsWith('.internal'))throw new Error('blocked host');
  let current=u,r=null;
  for(let hop=0;hop<4;hop++){
   const h=current.hostname.toLowerCase();
   if(current.protocol!=='https:'||h==='localhost'||h.endsWith('.local')||h.endsWith('.internal'))throw new Error('blocked host');
   const addrs=await dns.lookup(h,{all:true}).catch(()=>[]);
   if(!addrs.length||addrs.some(a=>isPrivateIp(a.address)))throw new Error('blocked address');
   const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),8000);
   try{r=await fetch(current.href,{signal:ctl.signal,redirect:'manual',headers:{'user-agent':'Mozilla/5.0 (compatible; FirstLight/14.0; +poidh 1627)','accept':'image/*'}})}finally{clearTimeout(t)}
   if(![301,302,303,307,308].includes(r.status))break;
   const loc=r.headers.get('location');if(!loc)throw new Error('redirect');
   current=new URL(loc,current);r=null;
  }
  if(!r)throw new Error('redirects');
  if(!r.ok)throw new Error('HTTP '+r.status);
  const ct=r.headers.get('content-type')||'';
  if(!/^image\//i.test(ct))throw new Error('not an image');
  const reader=r.body.getReader();const chunks=[];let bytes=0;while(true){const{done,value}=await reader.read();if(done)break;bytes+=value.length;if(bytes>6*1024*1024){await reader.cancel();throw new Error('too large')}chunks.push(value)}const buf=Buffer.concat(chunks);
  res.setHeader('Content-Type',ct);
  res.setHeader('Cache-Control','public, s-maxage=86400, stale-while-revalidate=604800');
  res.status(200).send(buf);
 }catch(e){
  res.setHeader('Cache-Control','no-store');
  res.status(502).json({error:'image unavailable'});
 }
};
