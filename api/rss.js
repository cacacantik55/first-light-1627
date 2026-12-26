const {buildFeed}=require('./_lib');
const esc=s=>String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const MIME={jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',avif:'image/avif',gif:'image/gif'};
const enclosure=u=>{const ext=String(u||'').split(/[?#]/)[0].split('.').pop().toLowerCase();return MIME[ext]?`<enclosure url="${esc(u)}" type="${MIME[ext]}"/>`:''};
module.exports=async(req,res)=>{
 try{
  const d=await buildFeed();
  const base='https://first-light-1627-black-2127.vercel.app';
  const items=[...d.stories].sort((a,b)=>Date.parse(b.date)-Date.parse(a.date)).slice(0,50).map(s=>`
  <item>
   <title>${esc(s.title)}</title>
   <link>${base}/s/${s.id}</link>
   <guid isPermaLink="false">first-light-${esc(s.id)}</guid>
   <pubDate>${new Date(s.date).toUTCString()}</pubDate>
   <category>${esc(s.category)}</category>
   <description>${esc(s.excerpt)} Via ${esc(s.source)}: ${esc(s.link)}</description>
   ${enclosure(s.image)}
  </item>`).join('');
  res.setHeader('Content-Type','application/rss+xml; charset=utf-8');
  res.setHeader('Cache-Control','s-maxage=60, stale-while-revalidate=300');
  res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>First Light — good things, then the feed ends</title>
<link>${base}/</link>
<description>Source-linked good news, checked every minute. Built for poidh bounty #1627.</description>
<language>en</language><lastBuildDate>${new Date(d.generatedAt).toUTCString()}</lastBuildDate>${items}
</channel></rss>`);
 }catch(e){res.status(502).send('feed unavailable')}
};
