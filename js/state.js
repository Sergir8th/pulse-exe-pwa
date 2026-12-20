/* js/state.js: Game state, defaults, save/load and small helpers. */
let s,busy=false,mg=null,shot=null,W=160,H=144;
const fresh=()=>({stage:0,age:0,full:70,mood:70,pow:100,bond:0,bugs:0,neg:0,wins:0,sleep:false,form:"",last:Date.now()});
try{s=JSON.parse(localStorage.getItem(SAVE_KEY))}catch(e){}
if(!s||typeof s!=="object")s=fresh();
const save=()=>{try{localStorage.setItem(SAVE_KEY,JSON.stringify(s))}catch(e){}};
const cl=v=>Math.max(0,Math.min(100,v));
const say=t=>{$("msg").textContent=t};
const key=()=>s.stage===0?"egg":s.stage===1?"sprite":s.stage===2?"navi":s.form;
