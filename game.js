// game.js - «Камни сердца»: обучение Хранителя. Графика общая с серией 4 (shared.js, engine.js, engine2.js).
(function(){
'use strict';
const FY=130,FH=830,FB=FY+FH,FW=720;
const BTN={jump:{x:455,y:1225,r:44,l:'ПРЫЖОК',k:'Пробел'},shoot:{x:590,y:1175,r:62,l:'ВЫСТРЕЛ',k:'J / клик'},echo:{x:470,y:1095,r:44,l:'ЭХО',k:'E'},dash:{x:655,y:1075,r:36,l:'РЫВОК',k:'Shift'}};
const STICK={x:150,y:1135,r:90};
const G=window.GAME={state:'menu',stage:0,t:0,msg:'',msgT:0,clear:0,fail:0,echoAge:99,shake:0};
const inp={mx:0,my:0,shoot:false,jumpP:false,echoP:false,dashP:false,aimX:null,aimY:null,stick:[0,0],keys:{},held:{}};
G.inp=inp;
const hyp=Math.hypot,rand=Math.random;
let AC=null;
function beep(f,d,type,vol,slide){try{if(!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.value=f;if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),AC.currentTime+d);g.gain.value=vol||0.08;g.gain.exponentialRampToValueAtTime(0.0001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
function newPlayer(){return {x:360,y:FB-90,z:0,vz:0,hp:5,inv:0,dash:0,dx:0,dy:-1,dashCd:0,echoCd:0,shootCd:0,face:[0,-1],moving:false,flash:0,shootAnim:0}}
function wall(wy){return {x:30,y:wy-22,w:660,h:44,hgt:46}}
const STAGES=[
{name:'Бег и прыжок',hint:'Привет, Ярик! Собери все кристаллы. Стены нужно перепрыгивать!',
 setup(){G.items=[[200,830],[520,770],[360,540],[150,490],[360,260]].map(a=>({x:a[0],y:a[1],got:false}));G.walls=[wall(650),wall(400)]},
 update(dt){for(const c of G.items){if(!c.got&&hyp(c.x-G.p.x,c.y-G.p.y)<44){c.got=true;beep(900,0.15,'sine',0.1,500);burst(c.x,c.y,'#7fffe8',10)}}},
 prog(){const n=G.items.filter(c=>c.got).length;return [n,G.items.length,'Кристаллы']},
 done(){return G.items.every(c=>c.got)}},
{name:'Выстрел',hint:'Камень умеет стрелять. Разбей все мишени!',
 setup(){G.targets=[[180,330,0],[540,330,0],[360,480,1],[150,640,1],[570,640,1]].map((a,i)=>({x:a[0],y:a[1],w:70,h:70,hp:1,mv:a[2],ph:i*1.3,bx:a[0]}))},
 update(dt){for(const q of G.targets){if(q.mv)q.x=q.bx+Math.sin(G.t*1.6+q.ph)*130}},
 prog(){const n=G.targets.filter(q=>q.hp<=0).length;return [n,G.targets.length,'Мишени']},
 done(){return G.targets.every(q=>q.hp<=0)}},
{name:'Эхо',hint:'Тихих не видно и не слышно. Нажми «Эхо»: волна покажет их. Успей выстрелить!',
 setup(){G.enemies=[[150,300],[570,300],[360,420]].map((a,i)=>({x:a[0],y:a[1],hp:2,rev:0,hit:0,ph:i,dead:false}))},
 update(dt){for(const e of G.enemies){if(e.dead)continue;e.rev=Math.max(0,e.rev-dt);e.hit=Math.max(0,e.hit-dt);const d=hyp(G.p.x-e.x,G.p.y-e.y)||1;const sp=e.rev>0?35:62;e.x+=(G.p.x-e.x)/d*sp*dt;e.y+=(G.p.y-e.y)/d*sp*dt;if(d<50&&e.hit<=0){hurt();e.hit=1.2}}},
 prog(){const n=G.enemies.filter(e=>e.dead).length;return [n,G.enemies.length,'Тихие']},
 done(){return G.enemies.every(e=>e.dead)}},
{name:'Рывок',hint:'Турели стреляют! Рывок делает тебя неуязвимым на миг. Продержись 20 секунд!',
 setup(){G.turrets=[[60,330],[660,470],[60,640]].map((a,i)=>({x:a[0],y:a[1],cd:1+i*0.5,tele:0}));G.surv=0},
 update(dt){G.surv+=dt;if(G.surv>10&&G.turrets.length<4)G.turrets.push({x:660,y:760,cd:0.8,tele:0});for(const q of G.turrets){q.cd-=dt;q.tele=Math.max(0,q.tele-dt);if(q.cd<0.4&&q.tele<=0&&q.cd>0)q.tele=0.4;if(q.cd<=0){q.cd=1.5;const a=Math.atan2(G.p.y-q.y,G.p.x-q.x);G.eb.push({x:q.x,y:q.y,vx:Math.cos(a)*350,vy:Math.sin(a)*350,life:3});beep(220,0.12,'square',0.05)}}},
 prog(){return [Math.min(20,Math.floor(G.surv)),20,'Секунды']},
 done(){return G.surv>=20}},
{name:'Главарь Тихих',hint:'Это главарь Тихих! Покажи его Эхом, береги себя рывком и бей, когда он устал.',
 setup(){G.boss={x:360,y:330,hp:14,max:14,rev:0,st:'idle',t:0,tx:0,ty:0,vx:0,vy:0,dead:false,hitF:0}},
 update(dt){const b=G.boss;if(b.dead)return;b.rev=Math.max(0,b.rev-dt);b.hitF=Math.max(0,b.hitF-dt);b.t+=dt;const p=G.p;
  if(b.st==='idle'){if(b.t>1.3){b.st='wind';b.t=0;b.tx=p.x;b.ty=p.y}}
  else if(b.st==='wind'){if(b.t>0.9){b.st='charge';b.t=0;const a=Math.atan2(b.ty-b.y,b.tx-b.x);b.vx=Math.cos(a)*760;b.vy=Math.sin(a)*760}}
  else if(b.st==='charge'){b.x=Math.max(50,Math.min(670,b.x+b.vx*dt));b.y=Math.max(FY+60,Math.min(FB-40,b.y+b.vy*dt));if(hyp(b.x-p.x,b.y-p.y)<56)hurt();if(b.t>0.55){b.st='rest';b.t=0;b.rev=1.3}}
  else if(b.st==='rest'){if(b.t>1.1){const a0=Math.atan2(p.y-b.y,p.x-b.x);for(let i=-1;i<=1;i++){G.eb.push({x:b.x,y:b.y,vx:Math.cos(a0+i*0.35)*320,vy:Math.sin(a0+i*0.35)*320,life:3})}b.x=90+rand()*540;b.y=FY+150+rand()*400;b.st='idle';b.t=0;burst(b.x,b.y,'#444466',12)}}},
 prog(){return [G.boss.max-G.boss.hp,G.boss.max,'Урон']},
 done(){return G.boss.dead}}
];
G.stages=STAGES;
function burst(x,y,col,n){for(let i=0;i<n;i++){const a=rand()*6.28,s=80+rand()*220;G.parts.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:0.5+rand()*0.4,col:col,r:3+rand()*4})}}
function hurt(){const p=G.p;if(p.inv>0||p.dash>0||G.fail>0||G.clear>0)return;p.hp--;p.inv=1.0;p.flash=0.35;G.shake=0.25;beep(120,0.25,'sawtooth',0.1,-60);if(p.hp<=0){G.fail=1.6}}
function setupStage(i){
  G.stage=i;G.p=newPlayer();G.bolts=[];G.eb=[];G.parts=[];G.items=[];G.walls=[];G.targets=[];G.enemies=[];G.turrets=[];G.boss=null;G.echoAge=99;G.echoT=0;G.fail=0;G.clear=0;
  STAGES[i].setup();G.msg='Этап '+(i+1)+': '+STAGES[i].name;G.msgT=2.2;
}
G.start=function(){setupStage(0);G.state='play'};
G.skip=function(){if(G.state==='play')completeStage()};
function completeStage(){G.clear=1.8;G.msg='Этап пройден!';G.msgT=1.8;beep(660,0.3,'sine',0.1,600)}
function nearestTarget(){const p=G.p;let best=null,bd=900;
  const cand=[];for(const q of G.targets)if(q.hp>0)cand.push(q);for(const e of G.enemies)if(!e.dead&&e.rev>0)cand.push(e);if(G.boss&&!G.boss.dead&&(G.boss.rev>0))cand.push(G.boss);
  for(const c of cand){const d=hyp(c.x-p.x,c.y-p.y);if(d<bd){bd=d;best=c}}return best}
function step(dt){
  G.t+=dt;if(G.state!=='play')return;
  const p=G.p;G.shake=Math.max(0,G.shake-dt);
  if(G.msgT>0)G.msgT-=dt;
  if(G.fail>0){G.fail-=dt;if(G.fail<=0)setupStage(G.stage);inp.jumpP=inp.echoP=inp.dashP=false;return}
  if(G.clear>0){G.clear-=dt;if(G.clear<=0){if(G.stage>=STAGES.length-1){G.state='win';G.t=0}else setupStage(G.stage+1)}inp.jumpP=inp.echoP=inp.dashP=false;return}
  let mx=inp.mx,my=inp.my;const l=hyp(mx,my);if(l>1){mx/=l;my/=l}
  p.moving=l>0.12;if(p.moving){p.face=[mx/(l>1?1:l),my/(l>1?1:l)];const fl=hyp(p.face[0],p.face[1])||1;p.face=[p.face[0]/fl,p.face[1]/fl]}
  p.inv=Math.max(0,p.inv-dt);p.flash=Math.max(0,p.flash-dt);p.shootCd-=dt;p.dashCd-=dt;p.echoCd-=dt;p.shootAnim=Math.max(0,p.shootAnim-dt);
  if(inp.jumpP&&p.z<=0){p.vz=560;beep(420,0.12,'sine',0.06,300)}
  if(inp.dashP&&p.dashCd<=0){const d=p.moving?[mx,my]:p.face;const dl=hyp(d[0],d[1])||1;p.dx=d[0]/dl;p.dy=d[1]/dl;p.dash=0.18;p.dashCd=1.1;p.inv=Math.max(p.inv,0.3);burst(p.x,p.y,'#7fffe8',8);beep(300,0.15,'sawtooth',0.06,400)}
  if(inp.echoP&&p.echoCd<=0){G.echoAge=0;G.echoT=2.4;p.echoCd=3;beep(500,0.5,'sine',0.1,-300);for(const e of G.enemies)if(!e.dead&&hyp(e.x-p.x,e.y-p.y)<430)e.rev=2.4;if(G.boss&&hyp(G.boss.x-p.x,G.boss.y-p.y)<430)G.boss.rev=2.4}
  inp.jumpP=inp.echoP=inp.dashP=false;
  let vx=mx*330,vy=my*330;if(p.dash>0){p.dash-=dt;vx=p.dx*820;vy=p.dy*820}
  const nx=p.x+vx*dt,ny=p.y+vy*dt;
  const blockedX=G.walls.some(w=>p.z<w.hgt&&nx>w.x-16&&nx<w.x+w.w+16&&p.y>w.y-14&&p.y<w.y+w.h+14);
  if(!blockedX)p.x=nx;
  const blockedY=G.walls.some(w=>p.z<w.hgt&&p.x>w.x-16&&p.x<w.x+w.w+16&&ny>w.y-14&&ny<w.y+w.h+14);
  if(!blockedY)p.y=ny;
  p.x=Math.max(40,Math.min(680,p.x));p.y=Math.max(FY+70,Math.min(FB-30,p.y));
  p.vz-=1600*dt;p.z+=p.vz*dt;if(p.z<0){p.z=0;p.vz=0}
  if(inp.shoot&&p.shootCd<=0){
    let dx=p.face[0],dy=p.face[1];
    if(inp.aimX!=null){dx=inp.aimX-p.x;dy=inp.aimY-p.y}else{const t=nearestTarget();if(t){dx=t.x-p.x;dy=t.y-p.y}}
    const dl=hyp(dx,dy)||1;G.bolts.push({x:p.x,y:p.y-60-p.z*0.5,vx:dx/dl*900,vy:dy/dl*900,life:1.3});p.shootCd=0.28;p.shootAnim=0.2;p.face=[dx/dl,dy/dl];beep(700,0.1,'square',0.05,-300)}
  for(const b of G.bolts){b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;
    for(const q of G.targets){if(q.hp>0&&Math.abs(b.x-q.x)<q.w/2+10&&Math.abs(b.y-q.y)<q.h/2+10){q.hp=0;b.life=0;burst(q.x,q.y-30,'#ffd23a',16);beep(520,0.2,'triangle',0.1,300)}}
    for(const e of G.enemies){if(!e.dead&&e.rev>0&&hyp(b.x-e.x,b.y-(e.y-60))<60){e.hp--;e.hit=0.4;b.life=0;burst(e.x,e.y-60,'#aa88ff',10);beep(260,0.15,'sawtooth',0.07,-100);if(e.hp<=0){e.dead=true;burst(e.x,e.y-60,'#ffffff',20)}}}
    const bs=G.boss;if(bs&&!bs.dead&&bs.rev>0&&hyp(b.x-bs.x,b.y-(bs.y-60))<70){bs.hp--;bs.hitF=0.25;b.life=0;burst(bs.x,bs.y-60,'#ff88aa',10);beep(200,0.15,'sawtooth',0.07,-80);if(bs.hp<=0){bs.dead=true;burst(bs.x,bs.y-60,'#ffffff',40)}}
  }
  G.bolts=G.bolts.filter(b=>b.life>0&&b.x>-40&&b.x<760&&b.y>FY-60&&b.y<FB+40);
  for(const b of G.eb){b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;if(hyp(b.x-p.x,b.y-(p.y-50))<34)hurt()}
  G.eb=G.eb.filter(b=>b.life>0&&b.x>-40&&b.x<760&&b.y>FY-60&&b.y<FB+60);
  for(const q of G.parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.life-=dt}
  G.parts=G.parts.filter(q=>q.life>0);
  if(G.echoT>0)G.echoT-=dt;G.echoAge+=dt;
  STAGES[G.stage].update(dt);
  if(G.state==='play'&&G.clear<=0&&G.fail<=0&&STAGES[G.stage].done())completeStage();
}
G.step=step;
function txt(s,x,y,size,col,align,stroke){ctx.save();ctx.font='900 '+size+'px "Fira Sans",Arial,sans-serif';ctx.textAlign=align||'center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=size*0.2;ctx.strokeStyle=stroke||'#000';ctx.strokeText(s,x,y);ctx.fillStyle=col||'#fff';ctx.fillText(s,x,y);ctx.restore()}
function drawYarik(){
  const p=G.p;
  ctx.save();ctx.fillStyle='rgba(0,0,0,'+(0.28-Math.min(0.2,p.z/400))+')';ctx.beginPath();ctx.ellipse(p.x,p.y+4,30-p.z*0.08,9,0,0,7);ctx.fill();ctx.restore();
  ctx.save();if(p.inv>0&&Math.floor(G.t*20)%2===0)ctx.globalAlpha=0.45;
  if(p.dash>0)glow(p.x,p.y-60,110,0.5);
  person({s:0.5,x:p.x,y:p.y-p.z,noShadow:true,pal:YAR,hat:false,walk:p.moving&&p.z<=0,phase:G.t*14,look:[p.face[0]*0.7,Math.max(-0.4,Math.min(0.4,p.face[1]))*0.5],mood:p.flash>0?'shock':(G.fail>0?'worry':'smile'),armR:p.shootAnim>0?0.8:0.1,armL:0.05,bo:2,sweat:p.flash>0?1:0});
  ctx.restore();
}
function drawScene(){
  NOW=G.t;
  echoSky(G.t);
  echoGroundTop(0,FY,FW,FH,G.t);
  ctx.strokeStyle=O;ctx.lineWidth=8;ctx.strokeRect(4,FY,FW-8,FH);
  for(let x=60;x<720;x+=150)cubeTree(x,FY+34,0.34);
  const L=[];
  for(const c of G.items)if(!c.got)L.push([c.y,()=>crystal(c.x,c.y-30+Math.sin(G.t*3+c.x)*6,0.5,G.t)]);
  for(const w of G.walls)L.push([w.y+w.h,()=>{for(let x=w.x;x<w.x+w.w;x+=66)cubeBox(x,w.y+w.h,66,w.hgt,18,'#d8c8ff','#a898e8','#7a68c8')}]);
  for(const q of G.targets)if(q.hp>0)L.push([q.y,()=>{cubeBox(q.x-35,q.y+30,70,70,20,'#ff9a8a','#e84a5f','#b0303f');circ(q.x,q.y-5,22,'#fff',4);circ(q.x,q.y-5,12,'#e84a5f',3);circ(q.x,q.y-5,4,'#fff',2)}]);
  for(const q of G.turrets)L.push([q.y,()=>{cubeBox(q.x-30,q.y+20,60,70,18,'#9a8aff','#6a4ad8','#4a30a8');circ(q.x,q.y-12,16,q.tele>0?'#ff4a4a':'#2a2a4a',4);if(q.tele>0)glow(q.x,q.y-12,70,0.6,'255,60,60')}]);
  for(const e of G.enemies)if(!e.dead)L.push([e.y,()=>{ctx.save();const a=e.rev>0?1:0.07;
    if(e.rev<=0){ctx.strokeStyle='rgba(255,255,255,0.12)';ctx.lineWidth=3;const k=(G.t*0.8+e.ph)%1;ctx.beginPath();ctx.ellipse(e.x,e.y+4,24+k*40,8+k*10,0,0,7);ctx.stroke()}
    ctx.globalAlpha=a;if(e.rev>0)glow(e.x,e.y-60,90,0.35,'170,120,255');
    alienPerson({s:0.5,x:e.x,y:e.y,pal:TIHIE,hat:false,walk:true,phase:G.t*8+e.ph,look:[(G.p.x-e.x)/300,0.2],mood:e.hit>0?'shock':'neutral',bo:e.ph,alpha:a},'tihie',G.t);ctx.restore()}]);
  if(G.boss&&!G.boss.dead){const b=G.boss;L.push([b.y,()=>{ctx.save();const vis=b.rev>0||b.st==='wind'?1:0.07;
    if(b.st==='wind'){ctx.strokeStyle='rgba(255,60,80,0.8)';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.tx,b.ty);ctx.stroke();const k=Math.min(1,b.t/0.9);ctx.beginPath();ctx.arc(b.tx,b.ty,60*(1-k)+14,0,7);ctx.stroke()}
    if(b.rev<=0&&b.st!=='wind'){ctx.strokeStyle='rgba(255,255,255,0.14)';ctx.lineWidth=3;const k=(G.t*0.8)%1;ctx.beginPath();ctx.ellipse(b.x,b.y+4,30+k*50,10+k*12,0,0,7);ctx.stroke()}
    ctx.globalAlpha=vis;if(b.rev>0)glow(b.x,b.y-70,130,0.4,'255,100,150');
    ctx.save();ctx.translate(b.x,b.y);ctx.scale(1.25,1.25);ctx.translate(-b.x,-b.y);
    alienPerson({s:0.5,x:b.x,y:b.y,pal:BOSSP,hat:false,walk:b.st==='charge',phase:G.t*14,look:[(G.p.x-b.x)/300,0.2],mood:b.hitF>0?'shock':'worry',armR:b.st==='wind'?0.9:0.2,armL:b.st==='wind'?0.9:0.2,bo:9,alpha:vis},'boss',G.t);ctx.restore();ctx.restore()}])}
  L.push([G.p.y,drawYarik]);
  L.sort((a,b)=>a[0]-b[0]);for(const o of L)o[1]();
  if(G.echoAge<0.7){const r=Math.min(430,G.echoAge*700),a=1-G.echoAge/0.7;ctx.strokeStyle='rgba(127,255,232,'+a+')';ctx.lineWidth=10;ctx.beginPath();ctx.arc(G.p.x,G.p.y-30,r,0,7);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,'+a*0.7+')';ctx.lineWidth=4;ctx.beginPath();ctx.arc(G.p.x,G.p.y-30,r*0.85,0,7);ctx.stroke()}
  for(const b of G.bolts){glow(b.x,b.y,38,0.8);blob(b.x,b.y,11,'#e8ffff');ctx.strokeStyle=O;ctx.lineWidth=3;ctx.beginPath();ctx.arc(b.x,b.y,11,0,7);ctx.stroke()}
  for(const b of G.eb){glow(b.x,b.y,34,0.7,'255,80,200');blob(b.x,b.y,11,'#ff4fc0');ctx.strokeStyle=O;ctx.lineWidth=3;ctx.beginPath();ctx.arc(b.x,b.y,11,0,7);ctx.stroke()}
  for(const q of G.parts){ctx.globalAlpha=Math.max(0,Math.min(1,q.life*2));blob(q.x,q.y,q.r,q.col);ctx.globalAlpha=1}
  if(G.p.flash>0){ctx.fillStyle='rgba(255,40,60,'+G.p.flash*0.5+')';ctx.fillRect(0,FY,FW,FH)}
}
function drawHUD(){
  const S=STAGES[G.stage],pr=S.prog();
  ctx.fillStyle='rgba(10,8,50,.55)';ctx.fillRect(0,0,FW,FY);
  txt('КАМНИ СЕРДЦА',24,34,32,'#ffd23a','left');
  txt('Этап '+(G.stage+1)+'/5: '+S.name,24,78,28,'#fff','left');
  txt(pr[2]+': '+pr[0]+'/'+pr[1],24,112,24,'#7fffe8','left');
  for(let i=0;i<5;i++){ctx.globalAlpha=i<G.p.hp?1:0.25;crystal(520+i*40,52,0.28,G.t+i);ctx.globalAlpha=1}
  if(G.boss&&!G.boss.dead){rr(300,92,400,18,9);ctx.fillStyle='rgba(0,0,0,.5)';ctx.fill();rr(300,92,400*Math.max(0,G.boss.hp/G.boss.max),18,9);ctx.fillStyle='#ff4f7a';ctx.fill();rr(300,92,400,18,9);ln(3);ctx.stroke()}
  ctx.fillStyle='#1a1450';ctx.fillRect(0,FB,FW,H-FB);
  rr(14,FB+6,692,66,16);ctx.fillStyle='rgba(255,255,255,.12)';ctx.fill();ln(3);ctx.stroke();
  ctx.save();ctx.translate(48,FB+40);ctx.scale(0.5,0.5);head({pal:TAL_H,mood:'smile',hat:false,look:[0.3,0.2],talk:G.msgT>0?Math.abs(Math.sin(G.t*9)):0});ctx.restore();
  wrapTxt(S.hint,92,FB+26,590,22);
  drawControls();
  if(G.msgT>0&&G.msg){const a=Math.min(1,G.msgT*2);ctx.save();ctx.globalAlpha=a;txt(G.msg,360,FY+110,46,'#ffd23a');ctx.restore()}
  if(G.fail>0){ctx.fillStyle='rgba(10,0,30,.6)';ctx.fillRect(0,FY,FW,FH);txt('Попробуй снова!',360,600,56,'#ff6a7a')}
}
function wrapTxt(s,x,y,w,size){ctx.save();ctx.font='700 '+size+'px "Fira Sans",Arial,sans-serif';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.textBaseline='middle';const words=s.split(' ');let line='',yy=y;for(const wd of words){const t=line?line+' '+wd:wd;if(ctx.measureText(t).width>w&&line){ctx.fillText(line,x,yy);line=wd;yy+=size+4}else line=t}ctx.fillText(line,x,yy);ctx.restore()}
function drawControls(){
  const k=inp.stick;
  circ(STICK.x,STICK.y,STICK.r,'rgba(255,255,255,.14)',4);circ(STICK.x+k[0]*50,STICK.y+k[1]*50,40,'rgba(127,255,232,.55)',4);
  txt('WASD / стрелки',STICK.x,STICK.y+STICK.r+22,18,'#cfe');
  for(const key in BTN){const b=BTN[key],on=inp.held[key];const cd=key==='dash'?G.p.dashCd:(key==='echo'?G.p.echoCd:0);
    circ(b.x,b.y,b.r,on?'rgba(127,255,232,.7)':(cd>0?'rgba(120,120,160,.35)':'rgba(255,210,58,.45)'),5);
    txt(b.l,b.x,b.y-6,b.r>50?22:15,'#fff');txt(b.k,b.x,b.y+(b.r>50?20:14),13,'#dde');
    if(cd>0)txt(cd.toFixed(1),b.x,b.y+b.r-12,14,'#fff')}
}
function drawMenu(){
  NOW=G.t;echoSky(G.t);blockHills(G.t,900);echoGroundSide(G.t);cubeTree(60,905,1);cubeTree(670,905,1.15);
  person({s:0.9,x:230,y:940,pal:YAR,hat:false,mood:'smile',look:[0.5,0],armR:0.2,bo:2});
  person({s:0.9,x:490,y:940,pal:TAL_H,hat:false,mood:'smile',look:[-0.5,0],armR:0.3,bo:3});
  txt('КАМНИ',360,300,120,'#fff');txt('СЕРДЦА',360,420,120,'#ffd23a');
  txt('Обучение Хранителя',360,520,40,'#7fffe8');
  const a=0.6+0.4*Math.sin(G.t*4);ctx.save();ctx.globalAlpha=a;txt('НАЖМИ, ЧТОБЫ НАЧАТЬ',360,1100,44,'#fff');ctx.restore();
  txt('Помоги Ярику научиться управлять способностями',360,1180,24,'#ffd23a');
}
function drawWin(){
  NOW=G.t;echoSky(G.t);blockHills(G.t,900);echoGroundSide(G.t);cubeTree(60,905,1);cubeTree(670,905,1.15);
  person({s:0.9,x:230,y:940,pal:YAR,hat:false,mood:'smile',look:[0.5,0],armR:0.8,armL:0.8,bo:2});
  person({s:0.9,x:490,y:940,pal:TAL_H,hat:false,mood:'smile',look:[-0.5,0],armR:0.3,bo:3});
  glow(230,780,220,0.4+0.2*Math.sin(G.t*5));
  txt('ОБУЧЕНИЕ ПРОЙДЕНО!',360,260,56,'#ffd23a');
  wrapTxt('Тал: Ты готов к настоящей битве, Хранитель. Тихие уже ищут нас…',90,420,540,34);
  txt('Продолжение следует…',360,640,44,'#7fffe8');
  const a=0.6+0.4*Math.sin(G.t*4);ctx.save();ctx.globalAlpha=a;txt('Нажми, чтобы играть снова',360,1150,36,'#fff');ctx.restore();
}
function draw(){
  ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.clearRect(0,0,W,H);
  if(G.state==='menu'){drawMenu();return}
  if(G.state==='win'){drawWin();return}
  ctx.save();if(G.shake>0)ctx.translate((rand()-0.5)*10,(rand()-0.5)*10);
  drawScene();ctx.restore();drawHUD();
}
G.draw=draw;
function frame(ts){
  if(!G.last)G.last=ts;let dt=(ts-G.last)/1000;G.last=ts;if(dt>0.05)dt=0.05;
  const k=inp.keys;let mx=0,my=0;
  if(k.ArrowLeft||k.KeyA)mx-=1;if(k.ArrowRight||k.KeyD)mx+=1;if(k.ArrowUp||k.KeyW)my-=1;if(k.ArrowDown||k.KeyS)my+=1;
  if(mx||my){inp.mx=mx;inp.my=my}else{inp.mx=inp.stick[0];inp.my=inp.stick[1]}
  inp.shoot=!!(k.KeyJ||k.KeyK||inp.held.shoot||inp.mouseDown);
  step(dt);draw();requestAnimationFrame(frame);
}
function toLogical(e){const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*FW,(e.clientY-r.top)/r.height*H]}
const ptr={};
function onDown(e){
  if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(x){}}
  const p=toLogical(e);
  if(G.state==='menu'){G.start();return}
  if(G.state==='win'){G.state='menu';return}
  for(const key in BTN){const b=BTN[key];if(hyp(p[0]-b.x,p[1]-b.y)<b.r+14){ptr[e.pointerId]={role:key};inp.held[key]=true;if(key==='jump')inp.jumpP=true;if(key==='echo')inp.echoP=true;if(key==='dash')inp.dashP=true;e.preventDefault();return}}
  if(p[0]<380&&p[1]>FB){ptr[e.pointerId]={role:'stick'};moveStick(p);e.preventDefault();return}
  if(e.pointerType==='mouse'&&p[1]<FB){inp.mouseDown=true;inp.aimX=p[0];inp.aimY=p[1];ptr[e.pointerId]={role:'aim'}}
}
function moveStick(p){let dx=(p[0]-STICK.x)/STICK.r,dy=(p[1]-STICK.y)/STICK.r;const l=hyp(dx,dy);if(l>1){dx/=l;dy/=l}inp.stick=[dx,dy]}
function onMove(e){const r=ptr[e.pointerId];if(!r)return;const p=toLogical(e);if(r.role==='stick')moveStick(p);else if(r.role==='aim'){inp.aimX=p[0];inp.aimY=p[1]}}
function onUp(e){const r=ptr[e.pointerId];if(!r)return;if(r.role==='stick')inp.stick=[0,0];else if(r.role==='aim'){inp.mouseDown=false;inp.aimX=null;inp.aimY=null}else inp.held[r.role]=false;delete ptr[e.pointerId]}
function bind(){
  window.addEventListener('keydown',e=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(x){}}
    if(G.state==='menu'&&(e.code==='Enter'||e.code==='Space')){G.start();e.preventDefault();return}
    if(G.state==='win'&&(e.code==='Enter'||e.code==='Space')){G.state='menu';return}
    if(!inp.keys[e.code]){if(e.code==='Space')inp.jumpP=true;if(e.code==='KeyE')inp.echoP=true;if(e.code==='ShiftLeft'||e.code==='ShiftRight'||e.code==='KeyL')inp.dashP=true}
    inp.keys[e.code]=true;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault()});
  window.addEventListener('keyup',e=>{inp.keys[e.code]=false});
  cv.addEventListener('pointerdown',onDown);window.addEventListener('pointermove',onMove);window.addEventListener('pointerup',onUp);window.addEventListener('pointercancel',onUp);
  cv.addEventListener('contextmenu',e=>e.preventDefault());
  function fit(){const s=Math.min(window.innerWidth/FW,window.innerHeight/H);cv.style.width=(FW*s)+'px';cv.style.height=(H*s)+'px'}
  window.addEventListener('resize',fit);fit();
  requestAnimationFrame(frame);
}
G.bind=bind;
if(typeof requestAnimationFrame==='function'&&typeof window.addEventListener==='function'&&!window.__NOGAME)bind();
})();
