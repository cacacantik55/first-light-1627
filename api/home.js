const fs=require('fs'),path=require('path');
const {buildFeed}=require('./_lib');
// Server-rendered first paint: the page with today's feed already inside
// it, injected BEFORE the app script runs, so the first screen is stories,
// never a loading spinner.
module.exports=async(req,res)=>{
 try{
  const [html,data]=await Promise.all([
   fs.promises.readFile(path.join(process.cwd(),'app.html'),'utf8')
     .catch(()=>fetch('https://'+req.headers.host+'/app.html').then(r=>{if(!r.ok)throw new Error(r.status);return r.text()})),
   buildFeed()]);
  const safe=JSON.stringify(data).replace(/</g,'\\u003c');
  const out=html.replace('<script>','<script>window.__FEED__='+safe+'</script>\n<script>');
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.setHeader('Cache-Control','s-maxage=1800, stale-while-revalidate=3600');
  res.status(200).send(out);
 }catch(e){
  res.setHeader('Location','/app.html');res.status(302).send('');
 }
};
