// Dawn Queue: the public review queue for visitor submissions, read live
// from the open-source repo's GitHub issues. Nothing here auto-publishes;
// a maintainer reviews every ticket before it can enter the feed.
module.exports=async(req,res)=>{
 try{
  const r=await fetch('https://api.github.com/repos/cacacantik55/first-light-1627/issues?state=open&per_page=30&sort=created&direction=desc',{
   headers:{'user-agent':'FirstLight/13.0 (+poidh 1627 dawn queue)','accept':'application/vnd.github+json'}});
  if(!r.ok)throw new Error('HTTP '+r.status);
  const issues=await r.json();
  const items=(Array.isArray(issues)?issues:[])
   .filter(x=>!x.pull_request&&/good thing submission/i.test(x.title||''))
   .slice(0,12)
   .map(x=>{
    const ticket=(x.title.match(/\[(FL-[A-Z0-9]+)\]/i)||[])[1]||'';
    const source=(String(x.body||'').match(/Original source:\*\*\s*(\S+)/i)||[])[1]||'';
    let host='';try{host=new URL(source).hostname.replace(/^www\./,'')}catch(e){}
    return {ticket,title:x.title.replace(/^Good thing submission \[[^\]]+\]:\s*/i,''),
     state:x.state,url:x.html_url,createdAt:x.created_at,reactions:(x.reactions&&x.reactions.total_count)||0,
     comments:x.comments||0,source,host,by:x.user&&x.user.login};
   });
  res.setHeader('Cache-Control','s-maxage=120, stale-while-revalidate=600');
  res.status(200).json({generatedAt:new Date().toISOString(),count:items.length,items,
   note:items.length?'Open visitor discoveries waiting for a maintainer, in public. Closed tickets are not shown as waiting.':'No visitor tickets yet. Yours could be the first one in the Dawn Queue.'});
 }catch(e){
  res.setHeader('Cache-Control','s-maxage=30, stale-while-revalidate=120');
  res.status(200).json({generatedAt:new Date().toISOString(),count:0,items:[],note:'The Dawn Queue is reconnecting. Submissions still work below.'});
 }
};
