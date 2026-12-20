/* js/ui.js: Meters, buttons and the timing mini-battle. */
function render(){
  $("stg").textContent=NAMES[key()]+(s.stage>=4?" (retired)":"");
  if(s.stage>=4)say(endText());
  $("again").hidden=s.stage<4;$("retire").hidden=s.stage!==3;
  $("age").textContent="age "+s.age+"m";
  $("b-full").style.width=s.full+"%";$("b-mood").style.width=s.mood+"%";
  $("b-pow").style.width=s.pow+"%";$("b-bond").style.width=s.bond+"%";
  $("lights").textContent=s.sleep?"Lights on":"Lights off";
  const off=s.stage===0||s.stage>=4||busy;
  ["feed","jack","clean","lights"].forEach(i=>$(i).disabled=off);
}
const guard=()=>{if(s.sleep){say("Pulse is asleep. Turn the lights on first.");return true}return false};
$("feed").onclick=()=>{
  if(guard())return;
  if(s.full>=95){say("Pulse is full. No more chips right now.");return}
  s.full=cl(s.full+25);s.mood=cl(s.mood+3);s.bond=cl(s.bond+1);say("Data chip installed. Pulse hums happily.");save();render();
};
$("clean").onclick=()=>{
  if(guard())return;
  if(!s.bugs){say("No bugs found. The system is clean.");return}
  s.bugs=0;s.mood=cl(s.mood+5);s.bond=cl(s.bond+2);say("Bugs deleted. Scan complete.");save();render();
};
$("lights").onclick=()=>{
  s.sleep=!s.sleep;
  say(s.sleep?"Lights off. Pulse is recharging.":"Lights on. Good morning, Pulse.");save();render();
};
$("jack").onclick=()=>{
  if(guard())return;
  if(s.pow<15){say("Power too low to jack in. Let Pulse rest.");return}
  busy=true;mg={shots:3,hits:0,zc:50,zw:26,p:50};newZone();
  $("msg").hidden=true;$("arena").hidden=false;$("fire").textContent="Fire buster (3)";
  render();requestAnimationFrame(loop);
};
function newZone(){mg.zc=25+Math.random()*50;$("zone").style.left=(mg.zc-mg.zw/2)+"%";$("zone").style.width=mg.zw+"%"}
function loop(t){
  if(!busy)return;
  mg.p=50+50*Math.sin(t/(260-mg.hits*30-(3-mg.shots)*20));
  $("mk").style.left="calc("+mg.p+"% - 3px)";
  requestAnimationFrame(loop);
}
$("fire").onclick=()=>{
  if(!busy)return;
  const hit=Math.abs(mg.p-mg.zc)<=mg.zw/2;
  if(hit)mg.hits++;
  shot={t:Date.now(),hit};
  mg.shots--;
  if(mg.shots>0){$("fire").textContent="Fire buster ("+mg.shots+")";newZone();return}
  const win=mg.hits>=2;
  busy=false;$("arena").hidden=true;$("msg").hidden=false;
  s.mood=cl(s.mood+(win?15:5));s.pow=cl(s.pow-12);s.full=cl(s.full-8);s.bond=cl(s.bond+(win?4:1));
  if(win)s.wins++;
  say(win?"Virus deleted! "+mg.hits+" of 3 shots hit.":"The virus got away. "+mg.hits+" of 3 shots hit.");
  save();render();
};
$("ff").onclick=()=>{for(let i=0;i<30;i++)step();s.last=Date.now();save();render()};
let rt,rt2;
function restart(){s=fresh();busy=false;$("arena").hidden=true;$("msg").hidden=false;$("rst").textContent="Reset";say("A new data egg appears.");save();render()}
$("again").onclick=restart;
$("rst").onclick=()=>{
  const b=$("rst");
  if(b.textContent==="Reset"){b.textContent="Tap to confirm";clearTimeout(rt);rt=setTimeout(()=>b.textContent="Reset",3000);return}
  restart();
};
$("retire").onclick=()=>{
  if(busy)return;
  const b=$("retire");
  if(b.textContent==="Retire"){b.textContent="Tap to confirm";clearTimeout(rt2);rt2=setTimeout(()=>b.textContent="Retire",3000);return}
  b.textContent="Retire";retire();save();render();
};
