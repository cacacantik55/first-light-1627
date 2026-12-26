// Proven on-chain: completed poidh bounties read live from the public
// poidh API. Pots are shown exactly as recorded; the API does not prove
// withdrawal, so we never claim a winner has withdrawn.
const ITEMS=[
 {chain:'base',id:1069,note:'A shared public space, cleaned and documented by a stranger.'},
 {chain:'base',id:1104,note:'A local community garden, highlighted and photographed.'},
 {chain:'base',id:1602,note:'From the issuer of this very bounty: a bad day is not a bad life, written by hand.'},
 {chain:'mainnet',id:57,note:'From the same issuer: what is Ethereum to you, answered in one honest line.'},
 {chain:'base',id:1596,note:'A Christmas theme built for poidh itself.'},
 {chain:'base',id:1593,note:'So signed: a signature, proven and accepted.'},
];
async function fetchBounty(chain,id){
 const r=await fetch(`https://poidh.xyz/${chain}/bounty/${id}/data`,{
  headers:{'user-agent':'Mozilla/5.0 (compatible; FirstLight/7.0; +poidh 1627 proven page)'}});
 if(!r.ok)throw new Error('HTTP '+r.status);
 return r.json();
}
async function ethIdr(){
 try{
  const r=await fetch('https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=idr,usd',
   {headers:{'user-agent':'Mozilla/5.0 (compatible; FirstLight/14.0)'}});
  if(r.ok){const d=await r.json();if(d.ethereum&&d.ethereum.idr)return{idr:d.ethereum.idr,usd:d.ethereum.usd||null,at:new Date().toISOString(),source:'CoinGecko'}}
 }catch(e){}
 return null;
}
module.exports=async(req,res)=>{
 try{
  const rate=await ethIdr();
  const settled=await Promise.allSettled(ITEMS.map(async it=>{
   const d=await fetchBounty(it.chain,it.id);
   if(d.status!=='completed'||!d.winningClaim)return null;
   const wc=d.winningClaim;
   const prizeEth=(Number(BigInt(d.amount))/1e18).toString();
   const explorer=it.chain==='base'?'https://basescan.org':'https://etherscan.io';
   const img=wc.uri&&/^https?:\/\//.test(wc.uri)?wc.uri:null;
   // The claim uri points at metadata JSON on IPFS; resolve its image.
   let image=null;
   if(img){
    try{
     const mr=await fetch(img,{headers:{'user-agent':'Mozilla/5.0 (compatible; FirstLight/7.0)'}});
     const ct=mr.headers.get('content-type')||'';
     if(ct.includes('image'))image=img;
     else{const meta=await mr.json();if(meta&&/^https?:\/\//.test(meta.image||''))image=meta.image}
    }catch(e){/* photo is a bonus, never a blocker */}
   }
   return {
    chain:it.chain==='base'?'Base':'Ethereum',
    bountyId:it.id,
    title:d.title,
    prizeEth,
    claimId:wc.claimId,
    claimTitle:wc.title,
    winnerName:(wc.winner&&(wc.winner.farcasterHandle||wc.winner.name))||null,
    winnerAddress:wc.winner?wc.winner.address:null,
    image,
    note:it.note,
    bountyUrl:`https://poidh.xyz/${it.chain}/bounty/${it.id}`,
    txUrl:d.voteResolution&&d.voteResolution.tx?explorer+'/tx/'+d.voteResolution.tx:null,
    explorerUrl:explorer+'/address/'+(wc.winner?wc.winner.address:''),
   };
  }));
  const rows=settled.filter(x=>x.status==='fulfilled').map(x=>x.value);
  const items=rows.filter(Boolean);
  const totalEth=items.reduce((a,x)=>a+Number(x.prizeEth),0).toFixed(4).replace(/0+$/,'').replace(/\.$/,'');
  res.setHeader('Cache-Control','s-maxage=1800, stale-while-revalidate=3600');
  res.status(200).json({generatedAt:new Date().toISOString(),items,totalEth,ethRate:rate,
   chains:new Set(items.map(x=>x.chain)).size});
 }catch(e){
  res.status(502).json({error:'chain check failed, try again in a moment'});
 }
};
