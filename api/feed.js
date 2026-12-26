const {buildFeed}=require('./_lib');
// Live endpoint: CDN-fresh for 60 seconds, stale-while-revalidate for five
// minutes after that, and ETag revalidation so a browser polling every
// minute gets a tiny 304 when nothing changed instead of the full feed.
module.exports=async(req,res)=>{
 try{
  const d=await buildFeed();
  const etag='"fl-'+(d.version||d.generatedAt)+'"';
  res.setHeader('ETag',etag);
  res.setHeader('Cache-Control','public, s-maxage=30, stale-while-revalidate=300');
  if(req.headers['if-none-match']===etag)return res.status(304).send('');
  res.status(200).json(d);
 }catch(e){res.status(500).json({error:'feed failed, try again in a moment'})}
};
