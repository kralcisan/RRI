// Poskus izključno prek vhodov. Zanka uporablja nadzorovan dt.
import {world as w} from "../js/world.js";
import {update} from "../js/game.js";
import {draw} from "../js/render.js";

const paths=[
  [[796,272],[796,70,"e"],[872,70],[872,272,"wait"],
   [76,272],[76,448,"e"],[76,272],[872,272,"wait"],
   [76,272],[76,70,"e"],[76,272],[872,272,"wait"]],
  [[88,266],[88,398,"e"],[88,266],[468,266],[468,70,"e"],
   [468,266],[750,266],[750,192,"e"],[750,266]],
  [[116,266],[116,128,"on"],[116,266],[471,266],[471,423,"on"],
   [471,266],[779,266],[779,126,"on"],[779,266]],
  [[88,266],[88,87,"on"],[88,266],[794,266],[794,433,"on"],
   [794,266],[86,266],[86,437,"on"],[86,266],[783,266],[783,78,"on"],[783,266]],
  [[56,42],[868,42],[868,454],[56,454]]
];
const key=(key,down=true)=>window.dispatchEvent(new KeyboardEvent(down?"keydown":"keyup",{key}));
const rect=w.canvas.getBoundingClientRect();
const p=w.player;
// Neobvezna parametra na tests/campaign.html omogočata ponovljiv preizkus.
const query=parent.location?.search || "";
const strategy=query.match(/[?&]strategy=([a-z]+)/)?.[1] || "balanced";
const seedText=query.match(/[?&]seed=(\d+)/)?.[1];
const originalRandom=Math.random;
if(seedText!==undefined){
  let seed=Number(seedText)>>>0;
  Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
}
const strategies={
  balanced:["power","armor","health","rapid","pierce","regen","speed"],
  defense:["health","armor","regen","speed","power","rapid","pierce"],
  mobility:["speed","rapid","pierce","regen","health","armor","power"],
  recovery:["regen","speed","pierce","rapid","health","armor","power"],
};

function steer(x,y){
  const sprint=w.level===4 && !w.unlocked && Math.hypot(x-p.x,y-p.y)>145;
  key("Shift",sprint);
  key("d",p.x<x-3);key("a",p.x>x+3);key("w",p.y>y+3);key("s",p.y<y-3);
}
function aim(){
  if(!w.enemies.length)return;
  const distance=e=>Math.hypot(e.x+e.w/2-p.x-16,e.y+e.h/2-p.y-16);
  const target=w.enemies.reduce((a,b)=>distance(a)<distance(b)?a:b);
  w.canvas.dispatchEvent(new MouseEvent(w.mouse.down?"mousemove":"mousedown",{
    buttons:1, clientX:rect.left+(target.x+target.w/2)*rect.width/w.W,
    clientY:rect.top+(target.y+target.h/2)*rect.height/w.H
  }));
}
function choose(){
  const order=strategies[strategy] || strategies.balanced;
  const id=order.find(id=>w.choices.some(c=>c.id===id));
  key(String(w.choices.findIndex(c=>c.id===id)+1));
}
function run(){
  key("m");key("Enter");
  let next=0;
  for(let i=0;i<42000;i++){
    if(w.state==="UPGRADE"){
      parent.report(w.sector.name+" / "+w.elapsed.toFixed(1)+" s / "+p.hp+" HP");
      choose();next=0;
    }
    if(w.state==="PLAYING"){
      aim();
      const path=paths[w.level];
      if(w.unlocked || next>=path.length){
        // Na ploščadi prečkamo sredino šele v desnem prehodu.
        steer(928,w.level===4 && p.x<800 && p.y>350 ? 454 : 254);
      }else{
        const [x,y,action]=path[next];
        steer(x,y);
        if(Math.abs(x-p.x)<=3 && Math.abs(y-p.y)<=3){
          if(action==="e")key("e");
          if(action==="on" && !w.active)key("e");
          if(action!=="wait" || !w.carrying)next++;
          if(w.level===4)next%=path.length;
        }
        if(w.active)steer(p.x,p.y);
      }
    }
    update(1/60);
    if(i%120===0)draw();
    if(["WON","GAME_OVER"].includes(w.state))break;
  }
  draw();
  parent.report([w.state,w.sector.name,w.reason,w.elapsed.toFixed(1),p.hp,w.score,next,
    Math.round(p.x),Math.round(p.y),w.perks.map(c=>c.id).join(" ")].join(" / "));
  parent.report(w.state==="WON"?"DONE":"FAIL");
}
try{run();}catch(e){parent.report("FAIL "+e.stack);}finally{Math.random=originalRandom;}
