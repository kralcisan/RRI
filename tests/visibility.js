import {world as w} from "../starter/js/world.js";
window.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter"}));
window.dispatchEvent(new KeyboardEvent("keydown",{key:"d"}));
let start,x;
document.addEventListener("visibilitychange",()=>{
  if(document.hidden){
    start=performance.now();
    x=w.player.x;
  } else if(start){
    const seconds=(performance.now()-start)/1000;
    const ok=w.state==="PAUSED" && w.player.x===x && !w.keys.d && seconds>=9;
    const result=(ok?"DONE":"FAIL")+" "+seconds+" s, "+w.state+", x="+x+" → "+w.player.x;
    parent.document.querySelector("p").textContent=result;
    console.warn(result);
  }
});
