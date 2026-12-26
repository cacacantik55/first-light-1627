const {buildFeed}=require('./_lib');
// Live endpoint: CDN-fresh for 30 seconds, stale-while-revalidate after
// that, and ETag revalidation so a browser polling every minute gets a
// tiny 304 when the story set is unchanged. Freshness headers ride along
// even on a 304, so the page can prove it just checked (last-checked time,
// newest story) instead of looking frozen when no publisher has posted.
module.exports=async(req,res)=>{
 try{
  const d=await buildFeed();
  const etag='"fl-'+(d.version||d.generatedAt)+'"';
  res.setHeader('ETag',etag);
  res.setHeader('X-Feed-Generated-At',d.generatedAt||'');
  res.setHeader('X-Feed-Newest-Story-At',d.newestStoryAt||'');
  res.setHeader('X-Feed-Count',String(d.count||0));
  res.setHeader('Cache-Control','public, s-maxage=15, stale-while-revalidate=60');
  if(req.headers['if-none-match']===etag)return res.status(304).send('');
  res.status(200).json(d);
 }catch(e){res.status(500).json({error:'feed failed, try again in a moment'})}
};
