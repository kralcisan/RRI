import {world as w} from "../starter/js/world.js";
const output=parent.document.querySelector("pre");
const start=performance.now();
let frames=0, restarts=0, best=0;
function press(key){window.dispatchEvent(new KeyboardEvent("keydown",{key}));}
press("Enter");
function play(now){
  if(w.state==="GAME_OVER"){restarts++;press("r");}
  const target=w.enemies[0];
  Object.assign(w.mouse,{x:target.x+target.w/2,y:target.y+target.h/2,down:true});
  w.keys.d=(now-start)%4000<2000;
  w.keys.a=!w.keys.d;
  best=Math.max(best,w.score);
  frames++;
  const sec=Math.floor((now-start)/1000);
  output.textContent=sec+" s / "+frames+" frames / "+restarts+" R / best "+best;
  if(sec<180) requestAnimationFrame(play);
  else {
    press("p");
    output.textContent+=(frames>1000 && best>0?" PASS":" FAIL");
    console.warn(output.textContent);
  }
}
requestAnimationFrame(play);
