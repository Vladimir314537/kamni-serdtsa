// engine2.js - сцены серии «Камень». Использует функции из engine.js
const YAR={skin:'#eebb92',hair:'#6b3f22',coat:'#3f8fd0',pants:'#2f3b52',scarf:'#f4d35e',mitt:'#eebb92',hat:'#000',hatL:'#000',dots:false};
const FED={skin:'#d9a173',hair:'#1f1a17',coat:'#c0392b',pants:'#2c2c34',scarf:'#222',mitt:'#d9a173',hat:'#000',hatL:'#000',dots:false};
const LYO={skin:'#f0c8a0',hair:'#c58b2e',coat:'#2e8b57',pants:'#3d4a63',scarf:'#222',mitt:'#f0c8a0',hat:'#000',hatL:'#000',dots:false};
const SAS={skin:'#c68a64',hair:'#2a1a12',coat:'#7a4fb5',pants:'#34343c',scarf:'#222',mitt:'#c68a64',hat:'#000',hatL:'#000',dots:false};
const YH=0.8;

function TK(name,t){
  if(typeof MOUTH!=='undefined'&&MOUTH[name]&&MOUTH[name].length){const a=MOUTH[name];return a[Math.min(a.length-1,Math.floor(t*30))]||0}
  for(const s of STORY.subs){if(s[3]===name&&t>=s[0]&&t<s[1])return 0.35+0.65*Math.abs(Math.sin(t*21))}
  return 0;
}
function ybar(x1,y1,x2,y2,col,w=9){ctx.lineCap='round';ctx.strokeStyle=O;ctx.lineWidth=w+6;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke()}
function ywheel(cx,cy,ph){
  ctx.beginPath();ctx.arc(cx,cy,60,0,7);ctx.strokeStyle=O;ctx.lineWidth=16;ctx.stroke();ctx.strokeStyle='#8a8f98';ctx.lineWidth=8;ctx.stroke();
  ctx.strokeStyle='#e3e6ea';ctx.lineWidth=2.5;for(let i=0;i<8;i++){const a=ph+i*Math.PI/4;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a)*56,cy+Math.sin(a)*56);ctx.stroke()}
  circ(cx,cy,7,'#555',3);
}
function yBike(x,y,s,pal,col,ph,flip,o){
  o=o||{};ctx.save();ctx.translate(x,y);ctx.scale(flip?-s:s,s);if(o.alpha!==undefined)ctx.globalAlpha=o.alpha;
  ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(0,2,150,12,0,0,7);ctx.fill();
  ywheel(-95,-62,ph);ywheel(95,-62,ph);
  const pa0=ph*0.8, hip=[-46,-182];
  const legs=[];
  for(const k of[1,0]){
    const pa=pa0+k*Math.PI, fx=5+Math.cos(pa)*26, fy=-62+Math.sin(pa)*26;
    const dx=fx-hip[0], dy=fy-hip[1], L=Math.hypot(dx,dy), h=Math.sqrt(Math.max(4,70*70-L*L/4));
    const kx=hip[0]+dx/2+(dy/L)*h, ky=hip[1]+dy/2+(-dx/L)*h;
    legs.push([kx,ky,fx,fy]);
  }
  const drawLeg=(l,shade)=>{const c=shade?mix(pal.pants,'#000000',0.25):pal.pants;ybar(hip[0],hip[1],l[0],l[1],c,24);ybar(l[0],l[1],l[2],l[3],c,21);ctx.beginPath();ctx.ellipse(l[2]+8,l[3]+2,20,11,0,0,7);fillStroke('#2a2a2a',3)};
  drawLeg(legs[0],true);
  ybar(-95,-62,-40,-150,col);ybar(-40,-150,70,-155,col);ybar(70,-155,95,-62,col);ybar(-95,-62,5,-62,col);ybar(5,-62,-40,-150,col);
  ybar(-40,-150,-48,-178,'#333',7);rr(-76,-190,56,14,6);fillStroke('#222',4);
  circ(5,-62,9,'#444',3);
  drawLeg(legs[1],false);
  ctx.save();ctx.translate(-46,-182);ctx.rotate(0.3);rr(-32,-120,64,128,24);fillStroke(pal.coat,5);ctx.restore();
  ybar(70,-155,62,-192,'#555',7);ybar(62,-192,88,-198,'#555',7);
  ybar(-15,-282,76,-196,pal.coat,22);circ(76,-196,12,pal.skin,4);
  ctx.save();ctx.translate(-4,-352);ctx.scale(0.72,0.72);ctx.rotate(0.1);
  head({pal,hat:false,look:[1,0.1],mood:o.mood||'smile',talk:o.talk,blink:blinkAt(NOW+(o.bo||0)),heat:0,sweat:o.sweat||0});
  ctx.restore();ctx.restore();
}

function yForest(scroll,dark){
  dark=dark||0;
  const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,mix('#2f6b50','#0b1a24',dark));g.addColorStop(1,mix('#b9e29c','#16303a',dark));
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const layers=[{sp:0.2,gap:230,w:44,c:'#3f7a5a',o:0},{sp:0.45,gap:200,w:62,c:'#2f6648',o:70},{sp:0.8,gap:260,w:96,c:'#4a3a2a',o:130}];
  for(const L of layers){
    const off=(scroll*L.sp)%L.gap;
    for(let x=-L.gap-off;x<W+L.gap;x+=L.gap){
      const k=Math.round((x+off)/L.gap), jx=(rnd(k*3+L.o)-0.5)*60;
      const cx=x+jx+L.o%50, col=mix(L.c,'#0b1a24',dark*0.8);
      ctx.beginPath();ctx.moveTo(cx-L.w/2,900);ctx.lineTo(cx-L.w/2+4,-20);ctx.lineTo(cx+L.w/2-4,-20);ctx.lineTo(cx+L.w/2,900);ctx.closePath();
      ctx.fillStyle=col;ctx.fill();if(L.sp>0.4){ln(L.sp>0.7?5:3);ctx.stroke()}
      if(L.sp>0.7){ctx.strokeStyle='rgba(0,0,0,.18)';ctx.lineWidth=4;for(let y=100;y<800;y+=130){ctx.beginPath();ctx.moveTo(cx-L.w/4,y);ctx.lineTo(cx-L.w/4+8,y+60);ctx.stroke()}}
    }
  }
  const cof=(scroll*0.6)%260;
  for(let x=-260-cof;x<W+260;x+=130){const k=Math.round((x+cof)/130);ctx.beginPath();ctx.arc(x,40+rnd(k)*40,120+rnd(k+4)*40,0,7);ctx.fillStyle=mix('#2e7d4a','#0a1c20',dark*0.8);ctx.fill();ln(5);ctx.stroke()}
  ctx.save();ctx.globalAlpha=0.16*(1-dark);ctx.fillStyle='#fff6b0';
  for(let i=0;i<4;i++){const bx=100+i*190+Math.sin(NOW*0.4+i)*20;ctx.beginPath();ctx.moveTo(bx,0);ctx.lineTo(bx+70,0);ctx.lineTo(bx+260,900);ctx.lineTo(bx+120,900);ctx.closePath();ctx.fill()}
  ctx.restore();
  const gg=ctx.createLinearGradient(0,820,0,H);gg.addColorStop(0,mix('#6aa84f','#1d3a2a',dark*0.8));gg.addColorStop(1,mix('#3f7a3a','#10261c',dark*0.8));
  ctx.fillStyle=gg;ctx.fillRect(0,820,W,H-820);ln(5);ctx.beginPath();ctx.moveTo(0,820);ctx.lineTo(W,820);ctx.stroke();
  const go=(scroll)%90;ctx.strokeStyle=mix('#9bd36e','#2a5a3a',dark*0.8);ctx.lineWidth=4;ctx.lineCap='round';
  for(let x=-go-90;x<W+90;x+=90){const k=Math.round((x+go)/90);for(let j=0;j<3;j++){const gx=x+j*30+rnd(k*3+j)*20,gy=900+rnd(k+j*7)*300;ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx-6,gy-26);ctx.moveTo(gx,gy);ctx.lineTo(gx+7,gy-22);ctx.stroke()}}
  const bo=(scroll*1.0)%420;
  for(let x=-420-bo;x<W+420;x+=420){const k=Math.round((x+bo)/420);const bx=x+rnd(k)*160;ctx.beginPath();ctx.arc(bx,860,56,0,7);fillStroke(mix('#4c9a3f','#173626',dark*0.8),5);ctx.beginPath();ctx.arc(bx+52,872,40,0,7);fillStroke(mix('#58aa48','#1b4030',dark*0.8),5)}
  for(let i=0;i<26;i++){const x=(rnd(i)*W+Math.sin(NOW*0.7+i)*30+W)%W,y=200+rnd(i+9)*700+Math.sin(NOW*0.9+i*2)*20,tw=0.4+0.6*Math.abs(Math.sin(NOW*1.5+i));
    ctx.fillStyle='rgba(255,250,170,'+(0.55*tw*(0.4+dark))+')';ctx.beginPath();ctx.arc(x,y,2.5+rnd(i+3)*2,0,7);ctx.fill()}
}
function yStone(x,y,r,glow,t){
  const pl=1+0.07*Math.sin(t*5);
  ctx.save();ctx.globalCompositeOperation='lighter';
  const gl=ctx.createRadialGradient(x,y,r*0.3,x,y,r*4.2);gl.addColorStop(0,'rgba(120,255,235,'+(0.7*glow)+')');gl.addColorStop(0.45,'rgba(130,120,255,'+(0.28*glow)+')');gl.addColorStop(1,'rgba(120,120,255,0)');
  ctx.fillStyle=gl;ctx.fillRect(x-r*5,y-r*5,r*10,r*10);ctx.restore();
  ctx.save();ctx.translate(x,y);ctx.scale(pl,pl);ctx.rotate(Math.sin(t*1.7)*0.2);
  const pts=[];for(let i=0;i<7;i++){const a=i*2*Math.PI/7,rr_=r*(0.86+0.24*Math.sin(i*2.7+1));pts.push([Math.cos(a)*rr_,Math.sin(a)*rr_*1.1])}
  ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
  const g=ctx.createLinearGradient(-r,-r,r,r);g.addColorStop(0,'#9ffff0');g.addColorStop(0.55,'#5fc8e8');g.addColorStop(1,'#7a5cff');
  fillStroke(g,5);
  ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=2.5;[0,2,4].forEach(i=>{ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(pts[i][0],pts[i][1]);ctx.stroke()});
  ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();ctx.ellipse(-r*0.3,-r*0.35,r*0.16,r*0.09,-0.6,0,7);ctx.fill();
  ctx.restore();
  for(let i=0;i<7;i++){const a=t*2+i*0.9,rad=r*(1.5+0.5*Math.sin(t*1.3+i)),sx=x+Math.cos(a)*rad,sy=y+Math.sin(a)*rad*0.7,tw=0.4+0.6*Math.abs(Math.sin(t*6+i*2));
    ctx.fillStyle='rgba(220,255,250,'+(glow*tw)+')';ctx.beginPath();ctx.arc(sx,sy,2.5+tw*3,0,7);ctx.fill()}
}
function yItem(kind,x,y,rot,s){
  ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s||1,s||1);
  if(kind===0){ctx.beginPath();ctx.ellipse(0,0,34,24,0,0,7);fillStroke('#8d8f94',5);ctx.fillStyle='rgba(255,255,255,.3)';ctx.beginPath();ctx.ellipse(-8,-8,10,6,0,0,7);ctx.fill()}
  else if(kind===1){ybar(-46,0,46,-6,'#7a5230',10);ybar(10,-3,30,-26,'#7a5230',6)}
  else if(kind===2){rr(-20,-30,40,60,8);fillStroke('#c8ccd2',5);ctx.fillStyle='#d94a3a';ctx.fillRect(-20,-10,40,18);rr(-20,-30,40,60,8);ln(5);ctx.stroke()}
  else if(kind===3){circ(0,0,28,'#e34b3b',5);ctx.strokeStyle='#fff';ctx.lineWidth=7;ctx.beginPath();ctx.arc(0,0,28,-0.5,0.9);ctx.stroke();circ(0,0,28,'rgba(0,0,0,0)',5)}
  else if(kind===4){rr(-22,-14,44,62,8);fillStroke('#bfe3f4',4);rr(-9,-34,18,24,4);fillStroke('#e8c26a',4)}
  else {for(const [lx,ly] of[[-14,0],[12,-6],[0,12]]){ctx.beginPath();ctx.ellipse(lx,ly,20,11,0.5,0,7);fillStroke('#7fb04a',4)}}
  ctx.restore();
}

function ySceneStreet(t){
  street(t*150,YH);
  person({s:0.85,x:300,y:910,walk:true,phase:t*7,look:[1,0],mood:'smile',open:0,pal:YAR,hat:false,talk:TK('Ярик',t)});
}
function ySceneGang(t){
  const u=t-6;street(0,YH);
  const fx=lerp(-380,150,sm(u/0.9)),lx=lerp(1150,600,sm((u-0.3)/0.9)),sx=lerp(1350,380,sm((u-0.1)/1.1));
  const rolling=u<1.4,bob=Math.sin(t*2.3)*6;
  const spd=rolling?t*9:t*0.9;
  yBike(sx,835,0.78,SAS,'#e0a020',spd,false,{talk:TK('Саша',t),mood:'smile'});
  yBike(fx+Math.sin(t*1.6)*14,905+bob,0.95,FED,'#d9381e',spd,false,{talk:TK('Федя',t),mood:'smile',bo:0.5});
  yBike(lx+Math.cos(t*1.6)*14,905-bob,0.95,LYO,'#1f8a5a',spd+1,true,{talk:TK('Лёша',t),mood:'smile',bo:1.1});
  const sc=sm((u-0.8)/0.6);
  person({s:0.9,x:360,y:940,look:[Math.sin(t*2.5)*0.8,0.2],mood:t<9.2?'worry':'shock',sweat:0.4+0.4*sc,pal:YAR,hat:false,tilt:Math.sin(t*3)*0.04,talk:TK('Ярик',t),bo:2});
}
function ySceneChase(t){
  const u=t-14;street(t*430,YH);
  const gap=lerp(260,-40,sm((u-2.5)/3));
  const bx=[gap-0,gap-210,gap-100], bob=Math.sin(t*14)*4;
  yBike(bx[1],880+bob,0.8,LYO,'#1f8a5a',t*22,false,{mood:'shock'});
  yBike(bx[2],850,0.78,SAS,'#e0a020',t*22+1,false,{mood:'shock',talk:TK('Саша',t)});
  yBike(bx[0],915-bob,0.95,FED,'#d9381e',t*22+2,false,{mood:'shock'});
  person({s:0.85,x:520,y:900,walk:true,phase:t*15,look:[1,0],mood:'shock',sweat:1,open:0,pal:YAR,hat:false,tilt:0.12,talk:TK('Ярик',t),bo:2});
  ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=5;ctx.lineCap='round';
  for(let i=0;i<6;i++){const y=700+rnd(i)*300,x=((rnd(i+5)*W*2-t*900)%(W*2)+W*2)%(W*2)-200;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+110,y);ctx.stroke()}
}
function ySceneForest(t){
  const u=t-20;
  const sc=t<21?(t-20)*300:300;
  yForest(sc*1.0,0.15);
  const ent=sm(u/1.0);
  const x=lerp(-120,230,ent),run=u<1.0;
  person({s:0.9,x,y:900,walk:run,phase:t*14,look:[0.8,0.1],mood:'worry',sweat:0.9,open:0,pal:YAR,hat:false,tilt:run?0.08:0.2+Math.sin(t*9)*0.03,talk:TK('Ярик',t),bo:2});
}
function ySceneStone(t){
  const u=t-27;yForest(300,0.25);
  const stx=520,sty=720-sm((u-0.5)/2)*170+Math.sin(t*2)*10,glow=sm(u/1.2);
  const r=lerp(14,52,sm(u/2));
  const px=lerp(160,270,sm((u-0.3)/2.2));
  yStone(stx,sty,r,glow,t);
  const moving=u<2.5;
  person({s:0.95,x:px,y:905,walk:moving,phase:t*8,look:[1,-0.2],mood:u<3?'shock':'smile',sweat:0.2,open:0,pal:YAR,hat:false,tilt:0.05,talk:TK('Ярик',t),bo:2});
}
function ySceneBite(t){
  yForest(300,0.55);
  const ex=360+58*2.6, ey=720+10*2.6;
  const a=clamp((t-34.2)/2.0),sx=lerp(760,ex+8,a*a*(3-2*a)),sy=lerp(200,ey,a)+Math.sin(a*9)*60*(1-a);
  const fall=sm((t-38.3)/1.0);
  const shake=t>36.2&&t<38.3?Math.sin(t*50)*6:0;
  ctx.save();ctx.translate(shake,fall*420);ctx.translate(360,720);ctx.rotate(fall*0.8);ctx.translate(-360,-720);
  bust(360,720,2.6,{pal:YAR,hat:false,look:t<36.2?[1,-0.4]:[0,0],mood:t<38.3?'shock':'neutral',talk:TK('Ярик',t),tilt:t>36.2?Math.sin(t*9)*0.07:-0.05,shrug:t>36.2&&t<38?18:0});
  ctx.restore();
  if(t<36.25){const r=lerp(30,14,a);yStone(sx,sy,r,1,t)}
  if(t>=36.2){const k=clamp((t-36.2)/1.2);ctx.save();ctx.globalCompositeOperation='lighter';
    const gl=ctx.createRadialGradient(ex+shake,ey+fall*420,5,ex+shake,ey+fall*420,300);gl.addColorStop(0,'rgba(140,255,240,'+(0.8*(1-k))+')');gl.addColorStop(1,'rgba(120,120,255,0)');ctx.fillStyle=gl;ctx.fillRect(0,0,W,H);ctx.restore();
    ctx.fillStyle='rgba(255,255,255,'+(0.9*Math.max(0,1-(t-36.2)/0.35))+')';ctx.fillRect(0,0,W,H)}
  const fo=clamp((t-39.0)/0.9);ctx.fillStyle='rgba(0,0,0,'+fo+')';ctx.fillRect(0,0,W,H);
}
function ySceneBlack(t){
  const u=t-40;ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
  for(let i=0;i<40;i++){const x=rnd(i)*W,y=rnd(i+50)*H,tw=Math.abs(Math.sin(t*1.5+i));ctx.fillStyle='rgba(180,220,255,'+(0.35*tw)+')';ctx.beginPath();ctx.arc(x,y,1.5+rnd(i+9)*2,0,7);ctx.fill()}
  for(let i=0;i<3;i++){const b=((u*1.25+i*0.33)%1);ctx.strokeStyle='rgba(120,255,235,'+(0.35*(1-b))+')';ctx.lineWidth=5;ctx.beginPath();ctx.arc(360,640,60+b*320,0,7);ctx.stroke()}
  const k=sm((u-0.7)/0.8),fo=1-sm((u-2.4)/0.6);
  ctx.save();ctx.globalAlpha=k*fo;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='900 78px "Fira Sans"';ctx.lineWidth=14;ctx.lineJoin='round';ctx.strokeStyle='#000';ctx.strokeText('ЧЕРЕЗ ЧАС…',360,620);ctx.fillStyle='#fff';ctx.fillText('ЧЕРЕЗ ЧАС…',360,620);ctx.restore();
}
const Y_ITEMS=[[0,0,0],[1,1,0],[2,2,0],[3,3,1],[0,4,1],[4,5,1],[5,6,0],[1,7,1]];
function ySceneHome(t){
  const stopT=46.9;
  const sc=150*Math.min(t,stopT)+60*(1-Math.exp(-Math.max(0,t-stopT)*4));
  street(sc,YH);
  const walking=t<stopT;
  const px=330, py=905;
  const worried=t>44.2;
  person({s:0.85,x:px,y:py,walk:walking,phase:t*7,look:worried&&walking?[-0.8,-0.2]:[0.3,0],mood:t<43.8?'neutral':(t<46.8?'worry':'shock'),sweat:t>46?0.8:0,open:0,pal:YAR,hat:false,talk:TK('Ярик',t),bo:2});
  Y_ITEMS.forEach(([kind,i,row],j)=>{
    const lift=sm((t-43.7-j*0.14)/1.1);
    const gx=((260+j*130-sc*0.9)%1500+1500)%1500-250;
    const tx=px-70-(j%4)*66-(j>>2)*34, hv=610+((j*53)%200)+Math.sin(t*3+j)*16;
    let x=lerp(gx,tx+Math.sin(t*2+j)*12,lift), y=lerp(912,hv,lift);
    const fall=clamp((t-48.0-j*0.04)/0.45);
    if(fall>0){y=lerp(y,918,fall*fall);x=lerp(x,tx-fall*20,1)}
    const bounce=fall>=1?Math.abs(Math.sin((t-48.5)*7))*Math.max(0,1-(t-48.5)*0.9)*26:0;
    yItem(kind,x,y-bounce,Math.sin(t*2.2+j)*0.5*(1-fall),1);
  });
  if(t>43.6&&t<48){ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(px,780,10,px,780,200);g.addColorStop(0,'rgba(120,255,235,'+(0.16+0.1*Math.sin(t*6))+')');g.addColorStop(1,'rgba(120,255,235,0)');ctx.fillStyle=g;ctx.fillRect(0,500,W,500);ctx.restore()}
}
function ySceneRun(t){
  const u=(t-50)/3,sc=8000+t*430;
  street(sc,YH);
  const xh=lerp(1150,500,sm(u/0.72));
  houseBig(xh);
  const enter=sm((u-0.72)/0.28);
  const x=lerp(180,xh-6,sm(u/0.95));
  person({s:0.85,x,y:905,walk:u<0.97,phase:t*15,look:[1,0],mood:'shock',sweat:1,open:0,pal:YAR,hat:false,tilt:0.1,alpha:1-clamp((enter-0.5)/0.5),bo:2});
  if(t>=52.55){ctx.fillStyle='rgba(0,0,0,'+0.45*clamp((t-52.55)/0.3)+')';ctx.fillRect(0,0,W,H)}
}
function yBedroom(t,m){
  const w=ctx.createLinearGradient(0,0,0,884);w.addColorStop(0,mix('#262449','#f6d7a8',m));w.addColorStop(1,mix('#3a3562','#f0b98a',m));ctx.fillStyle=w;ctx.fillRect(0,0,W,884);
  ctx.fillStyle='rgba(255,255,255,.05)';for(let x=0;x<W;x+=72)ctx.fillRect(x,0,36,860);
  ctx.fillStyle=mix('#4a3a55','#c58a5e',m);ctx.fillRect(0,884,W,H-884);ln(4);ctx.beginPath();ctx.moveTo(0,884);ctx.lineTo(W,884);ctx.stroke();
  ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=3;for(let y=940;y<H;y+=70){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
  rr(450,170,220,300,10);fillStroke('#f6f2ea',6);rr(464,184,192,272,6);
  const sk=ctx.createLinearGradient(0,184,0,456);sk.addColorStop(0,mix('#101a3a','#7ec8ff',m));sk.addColorStop(1,mix('#2a3a6a','#ffe7a8',m));ctx.fillStyle=sk;ctx.fill();ln(4);ctx.stroke();
  if(m<0.7){ctx.fillStyle='rgba(255,255,255,'+(0.8*(1-m))+')';for(let i=0;i<12;i++){ctx.beginPath();ctx.arc(480+rnd(i)*160,200+rnd(i+9)*120,1.8,0,7);ctx.fill()}circ(600,250+m*160,22,'#f4efc8',3)}
  if(m>0.2){circ(560,420-m*120,36*m+8,'#ffd23a',4)}
  ctx.beginPath();ctx.moveTo(560,184);ctx.lineTo(560,456);ctx.moveTo(464,320);ctx.lineTo(656,320);ln(5);ctx.stroke();
  rr(14,590,46,290,12);fillStroke('#7a4f2e',5);
  rr(30,730,520,120,16);fillStroke('#9a6a3e',5);
  ctx.beginPath();ctx.rect(46,872,26,22);fillStroke('#7a4f2e',4);ctx.beginPath();ctx.rect(510,872,26,22);fillStroke('#7a4f2e',4);
  rr(44,688,500,62,24);fillStroke('#dfe9f5',5);
  rr(62,650,130,54,26);fillStroke('#f5f0ff',4);
}
function ySceneBed(t){
  const m=sm((t-54.5)/2.5)*0.9+0.05;
  yBedroom(t,m);
  const lift=sm((t-55.4)/1.3), bobl=Math.sin(t*2.2)*12*lift;
  const Y0=645-lift*220+bobl, X0=410;
  const awake=t>=55.4;
  ctx.save();ctx.translate(X0,Y0);ctx.rotate(-Math.PI/2+(awake?Math.sin(t*1.1)*0.1*lift:0));
  person({s:0.8,x:0,y:0,noShadow:true,closed:!awake,mood:!awake?'neutral':(t<57.2?'shock':'smile'),open:0,pal:YAR,hat:false,talk:TK('Ярик',t),bo:2,armR:awake?0.5:0,armL:awake?0.5:0});
  ctx.restore();
  ctx.save();ctx.translate(0,-lift*120+bobl*0.6);ctx.rotate(-lift*0.12);
  rr(230,Y0-60+lift*210,250,108,26);fillStroke('#e0785a',5);ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=6;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(260+i*55,Y0-50+lift*210);ctx.lineTo(260+i*55,Y0+40+lift*210);ctx.stroke()}
  ctx.restore();
  if(!awake){for(let i=0;i<3;i++){const k=((t*0.5+i/3)%1);ctx.save();ctx.globalAlpha=Math.sin(Math.PI*k);ctx.fillStyle='#fff';ctx.font='900 '+(36+i*10)+'px "Fira Sans"';ctx.textAlign='center';ctx.fillText('Z',150+k*70+i*20,560-k*120);ctx.restore()}}
  const objs=[[3,120,420,0.0],[1,560,560,1.2],[4,70,500,2.1],[0,610,330,3.0],[2,300,300,4.0]];
  objs.forEach(([kind,ox,oy,ph],i)=>{const l=sm((t-55.7-i*0.15)/1.0);const gy=[860,870,870,870,870][i];
    const x=lerp(ox+(i%2?60:-30),ox,l)+Math.sin(t*1.7+ph)*14*l, y=lerp(gy,oy,l)+Math.sin(t*2.1+ph)*18*l;
    yItem(kind,x,y,Math.sin(t*1.3+ph)*0.6*l,1.1)});
  if(awake){ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(300,560,20,300,560,360);g.addColorStop(0,'rgba(120,255,235,'+(0.22*lift)+')');g.addColorStop(1,'rgba(120,255,235,0)');ctx.fillStyle=g;ctx.fillRect(0,200,W,700);ctx.restore()}
  const k=sm((t-58.3)/0.6);
  if(k>0){ctx.fillStyle='rgba(10,8,20,'+0.55*k+')';ctx.fillRect(0,0,W,H);
    ctx.save();ctx.globalAlpha=k;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
    ctx.font='900 62px "Fira Sans"';ctx.lineWidth=13;ctx.strokeStyle='#000';ctx.strokeText('КОНЕЦ ПЕРВОЙ СЕРИИ',360,500);ctx.fillStyle='#fff';ctx.fillText('КОНЕЦ ПЕРВОЙ СЕРИИ',360,500);
    ctx.font='900 40px "Fira Sans"';ctx.lineWidth=10;ctx.strokeText('Продолжение следует…',360,590);ctx.fillStyle='#ffd23a';ctx.fillText('Продолжение следует…',360,590);ctx.restore()}
}
const YSCENES={yStreet:ySceneStreet,yGang:ySceneGang,yChase:ySceneChase,yForest:ySceneForest,yStone:ySceneStone,yBite:ySceneBite,yBlack:ySceneBlack,yHome:ySceneHome,yRun:ySceneRun,yBed:ySceneBed};
function render2(t){
  NOW=t;ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.clearRect(0,0,W,H);
  let sc=STORY.scenes[STORY.scenes.length-1];
  for(const s of STORY.scenes){if(t>=s.t0&&t<s.t1){sc=s;break}}
  const u=t-sc.t0,dur=sc.t1-sc.t0,p=u/dur;
  let z=1+0.05*sm(p)+0.03*(1-sm(u/0.4));
  if(sc.type==='yBlack'||sc.type==='yBite')z=1;
  let amp=0;if(sc.type==='yChase')amp=2;else if(sc.type==='yBite'&&t>36.2&&t<38.3)amp=5;else if(sc.type==='yRun')amp=2;
  const sx=(Math.sin(t*47)+0.5*Math.sin(t*13))*amp,sy=Math.cos(t*41)*amp;
  ctx.save();ctx.translate(W/2,H/2);ctx.scale(z,z);ctx.translate(-W/2+sx,-H/2+sy);
  YSCENES[sc.type](t);
  ctx.restore();
  post(t,sc,u);
  if(sc.type!=='yBlack')subs(t);
  return cv.toDataURL('image/jpeg',0.93);
}
window.render=render2;
