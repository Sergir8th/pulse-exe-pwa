/* js/game.js: Rules: evolution, retirement, the per-minute step and real-time catch-up. */
function evolve(){
  if(s.stage===0&&s.age>=1){s.stage=1;say("The egg cracks. A tiny program blinks awake.")}
  else if(s.stage===1&&s.age>=15){s.stage=2;say("Pulse grew into a full Navi!")}
  else if(s.stage===2&&s.age>=45){
    s.stage=3;s.form=s.neg>12?"glitch":s.wins>=3?"volt":"aegis";
    say(s.form==="glitch"?"Too many bugs got in. Pulse evolved into a glitchy form.":s.form==="volt"?"All those battles paid off. Volt form unlocked!":"Steady care paid off. Aegis form unlocked!");
  }
}
function endText(){const r=s.neg<5?"Excellent":s.neg<12?"Good":"Rough";return "Pulse logged off into the open net after "+s.age+" min. Battles won: "+s.wins+". Care: "+r+"."}
function retire(){s.stage=4;s.sleep=false;s.bugs=0}
function step(){
  if(s.stage>=4)return;
  s.age++;
  if(s.stage>0){
    s.full=cl(s.full-1);
    s.mood=cl(s.mood-(s.bugs?1.2:.6)-(s.full<20?.6:0));
    if(s.sleep){s.pow=cl(s.pow+4);if(s.pow>=100){s.sleep=false;say("Pulse is fully charged and woke up.")}}
    else{s.pow=cl(s.pow-.5);if(Math.random()<.1&&s.bugs<4)s.bugs++}
    if(s.full===0)s.neg+=.3;
    if(s.bugs>=3)s.neg+=.2;
    if(s.pow===0)s.neg+=.1;
  }
  evolve();
  if(s.stage===3&&s.age>=105)retire();
}
function tick(){
  let n=0;
  while(Date.now()-s.last>=60000&&n<720){s.last+=60000;step();n++}
  if(Date.now()-s.last>=60000)s.last=Date.now();
  if(n){save();render()}
}
