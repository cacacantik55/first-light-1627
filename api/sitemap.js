const {buildFeed}=require('./_lib');
module.exports=async(req,res)=>{
 const base='https://first-light-1627-black-2127.vercel.app';
 let stories=[];
 try{const d=await buildFeed();stories=d.stories.slice(0,200)}catch(e){}
 const routes=['/','/feed','/places','/proven','/filtered','/method','/submit','/edition'];
 const urls=[...routes.map(r=>`<url><loc>${base}${r}</loc><changefreq>hourly</changefreq></url>`),
  ...stories.map(s=>`<url><loc>${base}/s/${s.id}</loc><lastmod>${String(s.date).slice(0,10)}</lastmod></url>`)].join('');
 res.setHeader('Content-Type','application/xml; charset=utf-8');
 res.setHeader('Cache-Control','s-maxage=3600, stale-while-revalidate=86400');
 res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
};
