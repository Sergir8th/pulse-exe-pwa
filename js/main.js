/* js/main.js: Responsive layout (portrait 160x144, landscape 256x128), timers and start-up. */
function layout(){
  const cs=getComputedStyle(document.documentElement),pd=n=>parseFloat(cs[n])||0;
  const land=innerWidth>innerHeight;
  const aw=innerWidth-pd("paddingLeft")-pd("paddingRight")-16,ah=innerHeight-pd("paddingTop")-pd("paddingBottom")-16;
  const w=land?256:160,h=land?128:144;
  const fits=k=>land?(w*k+180<=aw&&h*k+76<=ah):(w*k+22<=aw&&h*k+370<=ah);
  let k=1;while(k<4&&fits(k+1))k++;
  if(W!==w||H!==h){W=w;H=h;cv.width=w;cv.height=h}
  cv.style.width=w*k+"px";cv.style.height=h*k+"px";
  document.querySelector(".dev").classList.toggle("land",land);
}
layout();addEventListener("resize",layout);addEventListener("orientationchange",()=>setTimeout(layout,150));
setInterval(draw,60);
setInterval(tick,1000);
tick();
if(!$("msg").textContent)say(s.stage===0?"A data egg is booting. Give it a minute.":"Pulse is online. Say hello!");
render();draw();
