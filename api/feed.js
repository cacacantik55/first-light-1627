const {buildFeed}=require('./_lib');
module.exports=async(req,res)=>{try{const d=await buildFeed();res.setHeader('Cache-Control','s-maxage=1800, stale-while-revalidate=3600');res.status(200).json(d)}catch(e){res.status(500).json({error:'feed failed, try again in a moment'})}};
