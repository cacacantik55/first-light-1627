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
  const addrs=await dns.lookup(host,{all:true}).catch(()=>[]);
  if(addrs.some(a=>isPrivateIp(a.address)))throw new Error('blocked address');
  const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),8000);
  const r=await fetch(u.href,{signal:ctl.signal,redirect:'follow',
   headers:{'user-agent':'Mozilla/5.0 (compatible; FirstLight/14.0; +poidh 1627)','accept':'image/*'}});
  clearTimeout(t);
  if(!r.ok)throw new Error('HTTP '+r.status);
  const ct=r.headers.get('content-type')||'';
  if(!/^image\//i.test(ct))throw new Error('not an image');
  const buf=Buffer.from(await r.arrayBuffer());
  if(buf.length>6*1024*1024)throw new Error('too large');
  res.setHeader('Content-Type',ct);
  res.setHeader('Cache-Control','public, s-maxage=86400, stale-while-revalidate=604800');
  res.status(200).send(buf);
 }catch(e){
  res.setHeader('Cache-Control','no-store');
  res.status(502).json({error:'image unavailable'});
 }
};
