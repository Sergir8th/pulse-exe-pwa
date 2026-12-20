/* js/draw.js: Canvas drawing: scene, creatures, bugs, virus and the frame renderer. */
const R=(x,y,w,h,c)=>{cx.fillStyle=c;cx.fillRect(Math.round(x),Math.round(y),w,h)};
const O=(x,y,w,h,c)=>{R(x-1,y-1,w+2,h+2,INK);R(x,y,w,h,c)};
const E=(cy,rx,ry,c)=>{for(let d=-ry;d<=ry;d++){const w=Math.round(rx*Math.sqrt(1-d*d/(ry*ry)));R(-w,cy+d,2*w,1,c)}};
const ZP=["###","..#",".#.","#..","###"];
function scene(t){
  const FL=H-32;
  R(0,0,W,H,BG);
  for(let x=4;x<W;x+=8)for(let y=(x/8%2)*4;y<FL-4;y+=8)R(x,y,1,1,HI);
  (W>200?[[14,40],[52,58],[92,34],[168,52],[206,38],[236,60]]:[[6,52],[40,74],[92,46],[128,66]]).forEach(([x,h],i)=>{
    R(x,FL-h,22,h,HI);R(x,FL-h,22,2,MID);
    for(let k=0;k*10<h-10;k++)if((i+k+Math.floor(t/700))%3){R(x+4,FL+4-h+k*10,3,3,MID);R(x+14,FL+4-h+k*10,3,3,MID)}
  });
  R(0,FL,W,32,HI);R(0,FL,W,1,MID);
  [6,14,24].forEach(d=>R(0,FL+d,W,1,MID));
  for(let y=FL+1;y<H;y++){const sp=6+(y-FL)*.9;for(let i=-14;i<=14;i++)R(W/2+i*sp,y,1,1,MID)}
}
function bug(x,y){R(x,y,7,4,INK);R(x+1,y+1,2,1,HI);[0,3,6].forEach(l=>R(x+l,y+4,1,2,INK));R(x+1,y-2,1,2,INK);R(x+5,y-2,1,2,INK)}
function virus(x,y){
  cx.save();cx.translate(x,0);
  E(y,15,13,INK);E(y,13,11,MID);
  R(-7,y-5,5,4,INK);R(3,y-5,5,4,INK);R(-8,y-8,6,2,INK);R(3,y-8,6,2,INK);R(-5,y+3,10,2,INK);
  R(-20,y-2,6,3,INK);R(14,y-2,6,3,INK);R(-2,y-20,4,6,INK);
  cx.restore();
}
function hum(g,b,k,f){
  const y=g-b,av=k==="aegis",vo=k==="volt",gl=k==="glitch";
  O(-11,y-14,8,14,MID);O(3,y-14,8,14,MID);R(-13,y-3,11,3,INK);R(2,y-3,11,3,INK);
  O(-13,y-32,26,18,MID);R(-4,y-27,8,8,HI);R(-2,y-25,4,4,INK);
  O(-20,y-31,7,16,MID);O(13,y-31,7,16,MID);R(-20,y-16,7,3,INK);R(13,y-16,7,3,INK);
  O(-14,y-52,28,20,MID);R(-11,y-46,22,8,INK);R(-8,y-44,5,4,HI);R(3,y-44,5,4,gl?INK:HI);
  R(-2,y-58,4,6,INK);
  if(av){O(-25,y-36,12,10,HI);O(13,y-36,12,10,HI);R(-6,y-58,12,3,INK);R(-4,y-61,8,3,INK);O(-33,y-30,10,20,HI);R(-30,y-24,4,8,INK)}
  if(vo){R(2,y-66,4,4,INK);R(-1,y-62,4,4,INK);R(-4,y-58,4,4,INK);O(13,y-30,18,9,HI);R(29,y-28,4,5,INK);
    if(f){R(24,y-46,6,1,INK);R(27,y-49,1,7,INK);R(-28,y-36,5,1,INK)}}
  if(gl){R(-12,y-62,3,10,INK);R(8,y-57,7,3,INK);R(-24,y-20,5,2,INK)}
}
function draw(){
  const t=Date.now(),f=Math.floor(t/550)%2,b=s.sleep?0:f,g=H-12,k=key();
  scene(t);
  const sp=Math.round(W*.24);
  for(let i=0;i<s.bugs;i++)bug(14+i*sp+(Math.floor(t/350+i)%2)*2,H-28+(i%2)*10);
  let px=W/2,dir=1;
  if(busy){px=Math.round(W*.25);virus(W-52,g-14-b)}
  else if(!s.sleep&&s.stage>0&&s.stage<4){px=W/2+Math.sin(t/2200)*W*.26;dir=Math.cos(t/2200)>=0?1:-1}
  cx.save();cx.translate(Math.round(px),0);cx.scale(dir,1);
  if(k==="egg"){const w=s.age<1?(f?1:-1):0;cx.translate(w,0);E(g-21,16,21,INK);E(g-21,14,19,MID);R(-7,g-28,5,5,HI);R(4,g-18,6,6,HI);R(-2,g-12,3,3,HI)}
  else if(k==="sprite"){
    E(g-17-b,18,15,INK);E(g-17-b,16,13,MID);
    R(-9,g-22-b,5,6,INK);R(4,g-22-b,5,6,INK);R(-8,g-22-b,1,2,HI);R(5,g-22-b,1,2,HI);R(-3,g-12-b,6,1,INK);
    R(-1,g-40-b,2,9,INK);R(-3,g-44-b,6,5,INK);R(-11,g-3,8,3,INK);R(3,g-3,8,3,INK);
  }else hum(g,b,k,f);
  cx.restore();
  if(s.sleep){
    R(0,0,W,H,"rgba(10,30,40,.45)");
    for(let i=0;i<3;i++)ZP.forEach((r,ry)=>[...r].forEach((c,rx)=>{if(c==="#")R(px+14+i*11+rx*(2+i),g-66-i*12-ry*(2+i)-f,2+i,2+i,HI)}));
  }
  if(shot&&t-shot.t<260){const p=(t-shot.t)/260,x0=px+28,x1=shot.hit?W-62:W;R(x0,g-34,(x1-x0)*p,4,INK);R(x0,g-33,(x1-x0)*p,1,HI)}
  if(k==="glitch"&&s.stage>=3){
    const q=Math.floor(t/180);
    for(let i=0;i<3;i++){const y=g-62+((q*29+i*23)%56),h=3+(q+i)%5,sh=((q*7+i*5)%9)-4;cx.drawImage(cv,0,y,W,h,sh,y,W,h)}
  }
}
