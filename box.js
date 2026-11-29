/* DARfood box-run demo. All readings are simulated and every result link says so. */
(function(root){
 'use strict';
 const keys=['v','id','m','at','t','h','g','s'];
 function canonical(x){return Object.fromEntries(keys.map(k=>[k,x[k]]));}
 function valid(x,mealIds){
  return !!x&&x.v===1&&x.s==='demo'&&typeof x.id==='string'&&/^B-[A-Z0-9-]{8,38}$/.test(x.id)&&typeof x.m==='string'&&/^M\d{2,3}$/.test(x.m)&&(!mealIds||mealIds.includes(x.m))&&Number.isSafeInteger(x.at)&&x.at>=1577836800000&&x.at<=Date.now()+300000&&Number.isFinite(x.t)&&x.t>=-40&&x.t<=80&&Number.isFinite(x.h)&&x.h>=0&&x.h<=100&&Number.isFinite(x.g)&&Number.isInteger(x.g)&&x.g>=0&&x.g<=65535;
 }
 function createDemoReading(mealId,options={}){
  const at=options.now??Date.now(),rng=options.rng??Math.random;
  const id='B-'+at.toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,8).toUpperCase().padEnd(6,'0');
  const r={v:1,id,m:mealId,at,t:Math.round((22+rng()*6)*10)/10,h:Math.round(40+rng()*20),g:Math.round(110+rng()*90),s:'demo'};
  if(!valid(r))throw Error('Invalid demo reading');return r;
 }
 function encodeReading(x){
  if(!valid(x))throw Error('Invalid reading');
  const json=JSON.stringify(canonical(x));
  const encoded=typeof btoa==='function'?btoa(json):Buffer.from(json).toString('base64');
  return encoded.replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 }
 function decodeReading(token,mealIds){
  try{
   if(typeof token!=='string'||token.length>1024||!/^[A-Za-z0-9_-]+$/.test(token))return null;
   const base=token.replace(/-/g,'+').replace(/_/g,'/');
   const json=typeof atob==='function'?atob(base):Buffer.from(base,'base64').toString();
   const r=JSON.parse(json);return valid(r,mealIds)?canonical(r):null;
  }catch{return null;}
 }
 function readingUrl(x,base){const u=new URL(base);u.search='';u.hash='';u.searchParams.set('reading',encodeReading(x));return u.href;}
 function parseReadingInput(input,history=[],base='https://darfood.example',mealIds){
  const value=String(input??'').trim();if(!value||value.length>3000)return null;
  const local=history.find(r=>r.id===value.toUpperCase());if(local){try{return decodeReading(encodeReading(local),mealIds)}catch{return null}}
  let token=value;try{const u=new URL(value,base);if(u.searchParams.has('reading'))token=u.searchParams.get('reading');}catch{}
  return decodeReading(token,mealIds);
 }
 const api={createDemoReading,encodeReading,decodeReading,readingUrl,parseReadingInput,validateReading:valid};root.DARfoodBox=api;
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:window);
