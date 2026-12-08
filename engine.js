const W=720,H=1280,cv=document.getElementById('c'),ctx=cv.getContext('2d');
const O='#2b1d14';
let NOW=0;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const lerp=(a,b,k)=>a+(b-a)*k;
const sm=k=>{k=clamp(k);return k*k*(3-2*k)};
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const hex=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));
const mix=(a,b,k)=>{const A=hex(a),B=hex(b);k=clamp(k);return 'rgb('+A.map((v,i)=>Math.round(lerp(v,B[i],k))).join(',')+')'};
const backE=x=>{x=clamp(x);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
function kf(arr,t){ if(t<=arr[0][0])return arr[0][1]; for(let i=1;i<arr.length;i++){ if(t<=arr[i][0]){ const [a,va]=arr[i-1],[b,vb]=arr[i]; return lerp(va,vb,sm((t-a)/(b-a))); } } return arr[arr.length-1][1]; }
const HEAT=t=>kf(STORY.heat,t);
const temp=t=>kf(STORY.temp,t);
const pulse=(t,a,b)=>t>a&&t<b?Math.sin(Math.PI*(t-a)/(b-a)):0;

function ln(w=5){ctx.lineWidth=w;ctx.strokeStyle=O;ctx.lineJoin='round';ctx.lineCap='round'}
function fillStroke(f,w=5){ctx.fillStyle=f;ctx.fill();ln(w);ctx.stroke()}
function rr(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function circ(x,y,r,f,w=5){ctx.beginPath();ctx.arc(x,y,r,0,7);fillStroke(f,w)}

const ME={skin:'#e9b88f',hat:'#b5412f',hatL:'#d9664f',hair:'#4a2f1f',coat:'#55687c',pants:'#34404d',scarf:'#d8d0b8',mitt:'#b5412f',dots:true};
const FR={skin:'#d9a173',hat:'#d9a441',hatL:'#f0c566',hair:'#1f1a17',coat:'#4d7a5c',pants:'#3a3a40',scarf:'#8a3b3b',mitt:'#d9a441',dots:false};

// ---------- head ----------
function head(o){
  const pal=o.pal, hh=o.heat||0;
  for(const sd of[-1,1]){circ(sd*58,10,12,pal.skin,4)}
  ctx.beginPath();ctx.ellipse(0,6,58,68,0,0,7);fillStroke(pal.skin);
  if(hh>0){ctx.fillStyle='rgba(225,60,45,'+(hh*0.5)+')';for(const sd of[-1,1]){ctx.beginPath();ctx.ellipse(sd*36,50,17,10,0,0,7);ctx.fill()}
    ctx.fillStyle='rgba(225,60,45,'+(hh*0.18)+')';ctx.beginPath();ctx.ellipse(0,6,58,68,0,0,7);ctx.fill();}
  ctx.save();ctx.beginPath();ctx.ellipse(0,6,58,68,0,0,7);ctx.clip();ctx.fillStyle='rgba(120,55,25,.17)';ctx.beginPath();ctx.rect(-80,-80,160,170);ctx.ellipse(-13,2,56,66,0,0,7);ctx.fill('evenodd');ctx.restore();
  const lk=o.look||[0,0], bl=o.blink||0, mood=o.mood||'neutral';
  const er=mood==='shock'?23:19;
  for(const sd of[-1,1]){
    ctx.save();ctx.translate(sd*24,26);ctx.scale(1,1-bl*0.9);
    circ(0,0,er,'#fff',4);
    const pr=mood==='shock'?3.6:6;
    ctx.beginPath();ctx.arc(lk[0]*(er-pr-2),lk[1]*(er-pr-2),pr,0,7);ctx.fillStyle=O;ctx.fill();
    if(mood!=='shock'){ctx.beginPath();ctx.arc(lk[0]*(er-pr-2)+2,lk[1]*(er-pr-2)-2,1.8,0,7);ctx.fillStyle='#fff';ctx.fill()}
    ctx.restore();
  }
  // nose
  ctx.beginPath();ctx.moveTo(-3,48);ctx.quadraticCurveTo(7,55,0,56);ln(3.5);ctx.stroke();
  // mouth
  ctx.beginPath();
  if((o.talk||0)>0.06){const m=Math.min(1,o.talk);ctx.ellipse(0,68,8+7*m,3+13*m,0,0,7);ctx.fillStyle='#5a1f1a';ctx.fill();ln(4);ctx.stroke()}
  else if(mood==='worry'){ctx.moveTo(-14,70);ctx.quadraticCurveTo(0,60,14,70);ln(4);ctx.stroke()}
  else if(mood==='smile'){ctx.moveTo(-16,63);ctx.quadraticCurveTo(0,77,16,63);ln(4);ctx.stroke()}
  else if(mood==='shock'){ctx.ellipse(0,69,11,14,0,0,7);ctx.fillStyle='#5a1f1a';ctx.fill();ln(4);ctx.stroke()}
  else {ctx.moveTo(-11,67);ctx.lineTo(11,67);ln(4);ctx.stroke()}
  // hat / hair
  if(o.hat!==false){
    ctx.beginPath();ctx.moveTo(-64,2);ctx.bezierCurveTo(-78,-100,78,-100,64,2);ctx.quadraticCurveTo(0,-16,-64,2);ctx.closePath();fillStroke(pal.hat);
    if(pal.dots){ctx.fillStyle='#f3e3c3';for(let i=0;i<6;i++){const a=Math.PI*(1.12+i*0.15);ctx.beginPath();ctx.arc(Math.cos(a)*50,-14+Math.sin(a)*62+8,3.6,0,7);ctx.fill()}}
    ctx.beginPath();ctx.moveTo(-64,2);ctx.quadraticCurveTo(0,-16,64,2);ctx.lineTo(61,-20);ctx.quadraticCurveTo(0,-38,-61,-20);ctx.closePath();fillStroke(pal.hatL);
    circ(0,-92,14,pal.hatL,4.5);
  } else {
    ctx.beginPath();ctx.moveTo(-60,-6);ctx.bezierCurveTo(-76,-92,76,-92,60,-6);ctx.quadraticCurveTo(30,-30,0,-18);ctx.quadraticCurveTo(-30,-30,-60,-6);ctx.closePath();fillStroke(pal.hair);
    ctx.beginPath();ctx.moveTo(-8,-74);ctx.quadraticCurveTo(0,-104,18,-96);ctx.quadraticCurveTo(6,-90,8,-72);ctx.closePath();fillStroke(pal.hair,4);
  }
  {const mw=mood==='worry',sk=mood==='shock',sl=mood==='smile';
    for(const sd of[-1,1]){const oy=sk?-2:(sl?2:3), iy=mw?-3:(sk?-3:(sl?1:2));ctx.beginPath();ctx.moveTo(sd*38,oy);ctx.lineTo(sd*10,iy);ln(4.5);ctx.stroke()}}
  // sweat
  const n=Math.round((o.sweat||0)*5);
  for(let i=0;i<n;i++){
    const sd=i%2?-1:1, x=sd*(54+(i>>1)*4), y=-4+((NOW*55+i*29)%80);
    ctx.beginPath();ctx.moveTo(x,y-9);ctx.quadraticCurveTo(x+8,y+3,x,y+8);ctx.quadraticCurveTo(x-8,y+3,x,y-9);fillStroke('#7fd0ff',2.5);
  }
}

// ---------- full person ----------
function person(p){
  const pal=p.pal; ctx.save();ctx.translate(p.x,p.y);ctx.scale(p.s||1,p.s||1);
  if(p.alpha!==undefined)ctx.globalAlpha=p.alpha;
  if(!p.noShadow){ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(8,6,64,13,0,0,7);ctx.fill();}
  const bob=p.walk?-Math.abs(Math.sin(p.phase))*7:0;
  for(const sd of[-1,1]){
    const sw=p.walk?Math.sin(p.phase+(sd>0?0:Math.PI))*0.55:0;
    ctx.save();ctx.translate(sd*20,-72+bob);ctx.rotate(sw);
    rr(-13,0,26,66,8);fillStroke(pal.pants);
    rr(-16,56,40,22,10);fillStroke('#3a2b24');
    ctx.restore();
  }
  ctx.save();ctx.translate(0,bob);{const br=1+Math.sin(NOW*2.2+(p.bo||0)*3)*0.009;ctx.scale(1,br)}
  const op=p.open||0;
  rr(-52,-178,104,118,[32,32,14,14]);fillStroke(pal.coat);
  ctx.save();rr(-52,-178,104,118,[32,32,14,14]);ctx.clip();ctx.fillStyle='rgba(0,0,0,.17)';ctx.fillRect(16,-190,60,140);ctx.fillStyle='rgba(255,255,255,.11)';ctx.fillRect(-50,-190,13,140);ctx.restore();rr(-52,-178,104,118,[32,32,14,14]);ln(5);ctx.stroke();
  if(op>0){ctx.beginPath();ctx.moveTo(-20*op,-178);ctx.lineTo(20*op,-178);ctx.lineTo(26*op,-60);ctx.lineTo(-26*op,-60);ctx.closePath();fillStroke('#ece6d6',4);}
  else{for(let i=0;i<3;i++){circ(0,-150+i*30,4.5,O,2)}}
  if(op<0.6){rr(-42,-198,84,28,13);fillStroke(pal.scarf)}
  for(const sd of[-1,1]){
    const swing=p.walk?Math.sin(p.phase+(sd>0?Math.PI:0))*0.5:0;
    const up=sd>0?(p.armR||0):(p.armL||0);
    const ang=-sd*(0.1+up*2.1)+swing;
    ctx.save();ctx.translate(sd*52,-162);ctx.rotate(ang);
    rr(-12,-6,24,80,12);fillStroke(pal.coat);
    circ(0,80,13,op>0.5?pal.skin:pal.mitt,4);
    ctx.restore();
  }
  ctx.save();ctx.translate(0,-238);ctx.scale(0.9,0.9);ctx.rotate(p.tilt||0);
  head({pal,heat:p.heat,sweat:p.sweat,look:p.look,mood:p.mood,blink:p.closed?1:blinkAt(NOW+(p.bo||0)),hat:p.hat,talk:p.talk});
  ctx.restore();
  ctx.restore();ctx.restore();
}
function blinkAt(t){const k=(t%3.4);return k<0.12?Math.sin(Math.PI*k/0.12):0}

function bust(x,y,s,o){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  const pal=o.pal;
  rr(-135+ (o.shr||0)*0,92-(o.shrug||0),270,420,[80,80,0,0]);fillStroke(pal.coat);
  rr(-64,80-(o.shrug||0),128,36,17);fillStroke(pal.scarf);
  ctx.save();ctx.translate(0,-(o.shrug||0)*0.3);ctx.rotate(o.tilt||0);head(o);ctx.restore();
  ctx.restore();
}

// ---------- street ----------
function house(x,w,hgt,wall,roof,melt,win){
  const by=700;
  ctx.beginPath();ctx.rect(x,by-hgt,w,hgt);fillStroke(wall);ctx.fillStyle='rgba(0,0,0,.13)';ctx.fillRect(x+w*0.7,by-hgt+2,w*0.3-2,hgt-4);
  const ax=x+w/2, ay=by-hgt-95;
  ctx.beginPath();ctx.moveTo(x-16,by-hgt+4);ctx.lineTo(ax,ay);ctx.lineTo(x+w+16,by-hgt+4);ctx.closePath();fillStroke(roof);
  if(melt<1){const f=0.55,lx=lerp(ax,x-16,f),ly=lerp(ay,by-hgt+4,f),rx=lerp(ax,x+w+16,f);
    ctx.globalAlpha=1-melt;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(lx,ly);ctx.quadraticCurveTo(lerp(lx,rx,.3),ly+18,ax,ly+8);ctx.quadraticCurveTo(lerp(lx,rx,.7),ly+18,rx,ly);ctx.closePath();fillStroke('#f6f9fc',4);ctx.globalAlpha=1;}
  for(const sd of[0.2,0.62]){rr(x+w*sd,by-hgt+40,w*0.2,w*0.2,4);fillStroke(win,4)}
  rr(x+w*0.72,by-hgt-78,26,56,3);fillStroke('#7a5a48',4);
  for(let i=0;i<3;i++){const k=((NOW*0.45+i/3)%1);ctx.fillStyle='rgba(255,255,255,'+0.75*(1-k)*(1-melt*0.6)+')';ctx.beginPath();ctx.arc(x+w*0.72+13+k*34,by-hgt-84-k*95,9+k*20,0,7);ctx.fill()}
  if(melt<0.95){for(let i=0;i<8;i++){const xx=x+14+i*(w-28)/7,len=(9+rnd(i*3+w)*16)*(1-melt);ctx.beginPath();ctx.moveTo(xx-5,by-hgt+2);ctx.lineTo(xx+5,by-hgt+2);ctx.lineTo(xx,by-hgt+2+len);ctx.closePath();ctx.fillStyle='rgba(235,247,255,.95)';ctx.fill();ln(2.5);ctx.stroke();
      if(melt>0.1){const dy=((NOW*140+i*41)%90);ctx.fillStyle='rgba(120,200,255,'+(0.8*(1-dy/90))+')';ctx.beginPath();ctx.ellipse(xx,by-hgt+len+4+dy,2.6,4,0,0,7);ctx.fill()}}}
}
function street(scroll,h){
  const melt=clamp(h*1.5);
  const g=ctx.createLinearGradient(0,0,0,760);g.addColorStop(0,mix('#8fa9c4','#f09a45',h));g.addColorStop(1,mix('#dbe7f0','#ffe7a8',h));
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  // sun
  const sr=50+h*50;
  if(h>0.2){ctx.save();ctx.translate(560,300);ctx.rotate(NOW*0.3);ctx.strokeStyle='rgba(255,210,60,'+clamp(h)+')';ctx.lineWidth=10;ctx.lineCap='round';for(let i=0;i<12;i++){ctx.rotate(Math.PI/6);ctx.beginPath();ctx.moveTo(sr+14,0);ctx.lineTo(sr+14+30+h*20,0);ctx.stroke()}ctx.restore()}
  ctx.beginPath();ctx.arc(560,300,sr,0,7);fillStroke(mix('#f6f3e8','#ffd23a',h*1.3),5);
  {const mo=(scroll*0.15)%1400;for(let k=-1;k<2;k++){const bx=k*1400-mo;ctx.beginPath();ctx.moveTo(bx,720);ctx.lineTo(bx+200,520);ctx.lineTo(bx+330,600);ctx.lineTo(bx+560,470);ctx.lineTo(bx+800,610);ctx.lineTo(bx+980,540);ctx.lineTo(bx+1200,640);ctx.lineTo(bx+1400,720);ctx.closePath();ctx.fillStyle=mix('#a4b9d0','#c98f5a',h);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,'+(0.92*(1-melt))+')';for(const [x,y] of[[200,520],[560,470],[980,540]]){ctx.beginPath();ctx.moveTo(bx+x,y);ctx.lineTo(bx+x-48,y+52);ctx.lineTo(bx+x-16,y+44);ctx.lineTo(bx+x,y+58);ctx.lineTo(bx+x+18,y+44);ctx.lineTo(bx+x+50,y+52);ctx.closePath();ctx.fill()}}}
  // far houses
  const off=(scroll*0.5)%1100;
  const cols=[['#a9715a','#6a4f58'],['#6e8aa6','#4d5662'],['#c9b48a','#7a5a48']];
  for(let k=-1;k<3;k++){const bx=k*1100-off;
    house(bx+20,300,150,cols[0][0],cols[0][1],melt,mix('#f2c75c','#9bd0ea',h));
    house(bx+400,280,190,cols[1][0],cols[1][1],melt,mix('#f2c75c','#9bd0ea',h));
    house(bx+770,300,160,cols[2][0],cols[2][1],melt,mix('#f2c75c','#9bd0ea',h));}
  {const hz=ctx.createLinearGradient(0,600,0,720);hz.addColorStop(0,'rgba(255,255,255,0)');hz.addColorStop(1,'rgba(255,245,230,0.3)');ctx.fillStyle=hz;ctx.fillRect(0,600,W,120)}
  // ground
  const gg=ctx.createLinearGradient(0,700,0,930);gg.addColorStop(0,mix('#f3f7fb','#8fb15f',melt));gg.addColorStop(1,mix('#dfe8f1','#6f9448',melt));
  ctx.fillStyle=gg;ctx.fillRect(0,700,W,240);
  ctx.fillStyle=mix('#cdd8e3','#50535b',melt);ctx.fillRect(0,930,W,H-930);
  ctx.fillStyle=mix('#b6c4d2','#6a6e76',melt);ctx.fillRect(0,930,W,8);
  ln(5);ctx.beginPath();ctx.moveTo(0,700);ctx.lineTo(W,700);ctx.stroke();
  ln(5);ctx.beginPath();ctx.moveTo(0,934);ctx.lineTo(W,934);ctx.stroke();
  // trees
  const to=(scroll*0.8)%600;
  for(let k=-1;k<3;k++){const bx=k*600-to+300;
    ctx.save();ctx.translate(bx,800);
    ctx.beginPath();ctx.moveTo(-14,0);ctx.lineTo(-9,-200);ctx.lineTo(9,-200);ctx.lineTo(14,0);ctx.closePath();fillStroke('#5b3d2a',5);
    const br=[[-9,-170,-90,-260],[9,-150,95,-240],[-6,-210,-40,-300],[6,-215,50,-310]];
    for(const b of br){ctx.beginPath();ctx.moveTo(b[0],b[1]);ctx.lineTo(b[2],b[3]);ctx.strokeStyle=O;ctx.lineWidth=16;ctx.stroke();ctx.strokeStyle='#5b3d2a';ctx.lineWidth=8;ctx.stroke()}
    const lf=clamp((h-0.5)/0.3);
    if(lf>0){for(const c of [[-70,-260,50],[80,-250,52],[0,-310,62],[-30,-210,46],[40,-215,44]]){ctx.beginPath();ctx.arc(c[0],c[1],c[2]*lf,0,7);fillStroke('#5f9f45',5)}}
    ctx.restore();}
  // fence
  const fo=(scroll*0.9)%44;
  ctx.fillStyle='#8a6240';
  for(let x=-fo-44;x<W+44;x+=44){ctx.beginPath();ctx.moveTo(x,690);ctx.lineTo(x+13,672);ctx.lineTo(x+26,690);ctx.lineTo(x+26,780);ctx.lineTo(x,780);ctx.closePath();fillStroke('#9a7048',4);
    if(melt<1){ctx.globalAlpha=1-melt;ctx.beginPath();ctx.moveTo(x-2,692);ctx.lineTo(x+13,668);ctx.lineTo(x+28,692);ctx.quadraticCurveTo(x+13,700,x-2,692);fillStroke('#f6f9fc',3);ctx.globalAlpha=1}}
  rr(-10,710,W+20,14,4);fillStroke('#8a6240',4);rr(-10,750,W+20,14,4);fillStroke('#8a6240',4);
  // puddles
  const pa=clamp((h-0.25)*2);
  if(pa>0){for(let i=0;i<5;i++){const px=(((i*300-scroll)%1500)+1500)%1500-150;ctx.globalAlpha=pa*0.8;ctx.beginPath();ctx.ellipse(px,1010+(i%2)*110,80,14,0,0,7);ctx.fillStyle='#8cc3e8';ctx.fill();ln(3);ctx.stroke();ctx.globalAlpha=1}}
  // road dashes
  ctx.fillStyle='rgba(255,255,255,.5)';const dd=(scroll)%180;for(let x=-dd;x<W;x+=180){ctx.fillRect(x,1160,90,10)}
  // snow
  const sa=1-clamp(h*2.4);
  if(sa>0){ctx.fillStyle='rgba(255,255,255,'+sa*0.95+')';for(let i=0;i<80;i++){const x=(rnd(i)*W+Math.sin(NOW*1.3+i)*22+W*2)%W,y=(rnd(i+100)*H+NOW*(90+rnd(i+50)*90))%H;ctx.beginPath();ctx.arc(x,y,2+rnd(i+7)*3,0,7);ctx.fill()}}
  if(sa>0){for(let i=0;i<22;i++){const x=rnd(i+40)*W,y=950+rnd(i+90)*320,tw=Math.max(0,Math.sin(NOW*4+i*2.1)),r=3+tw*7;ctx.strokeStyle='rgba(255,255,255,'+sa*tw+')';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x-r,y);ctx.lineTo(x+r,y);ctx.moveTo(x,y-r);ctx.lineTo(x,y+r);ctx.stroke()}}
  ctx.fillStyle='rgba(255,120,30,'+h*0.16+')';ctx.fillRect(0,0,W,H);
}
function shimmer(a){ctx.strokeStyle='rgba(255,255,255,'+a+')';ctx.lineWidth=5;for(let i=0;i<7;i++){ctx.beginPath();for(let x=0;x<=W;x+=20){const y=150+i*170+Math.sin(x*0.025+NOW*3+i)*12;x?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}}

// ---------- scenes ----------
function walkers(t,o){
  const h=o.h;
  const base={s:1,y:880,walk:true,look:[1,0],mood:o.mood||'neutral',heat:h,sweat:clamp((h-0.2)/0.6),open:clamp((h-0.3)/0.4)};
  person({...base,pal:ME,x:230,phase:t*8});
  person({...base,pal:FR,x:450,phase:t*8+0.8,bo:1.3});
}
function sceneWalk(t){ street(t*160,HEAT(t)); walkers(t,{h:HEAT(t),mood:HEAT(t)>0.5?'worry':'neutral'}); }
function sceneSiren(t){
  ctx.save();ctx.translate(Math.sin(t*40)*1.5,Math.cos(t*37)*1.5);
  street(0,0);
  rr(350,330,20,570,4);fillStroke('#6b7076');
  rr(220,326,280,16,5);fillStroke('#6b7076');
  for(const sd of[-1,1]){ctx.beginPath();ctx.moveTo(360+sd*50,306);ctx.lineTo(360+sd*140,278);ctx.lineTo(360+sd*140,382);ctx.lineTo(360+sd*50,350);ctx.closePath();fillStroke('#a3a9b1');}
  for(const sd of[-1,1])for(let i=0;i<4;i++){const r=((t*170+i*65)%260)+20,al=1-r/280;ctx.strokeStyle='rgba(255,80,60,'+al+')';ctx.lineWidth=7;ctx.beginPath();ctx.arc(360+sd*140,330,r,sd>0?-0.9:Math.PI-0.9,sd>0?0.9:Math.PI+0.9);ctx.stroke()}
  {const fl=Math.floor(t*5)%2,gl=ctx.createRadialGradient(360,320,5,360,320,260);gl.addColorStop(0,fl?'rgba(255,70,50,.75)':'rgba(70,120,255,.75)');gl.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=gl;ctx.fillRect(60,60,600,520)}
  for(let i=0;i<9;i++){const k=Math.max(0,t-5.6),x=90+i*38+k*(250+rnd(i)*90),y=560-i*14-k*(140+rnd(i+3)*110),fl=Math.sin(t*20+i*1.7);ctx.beginPath();ctx.moveTo(x-15,y-9*fl);ctx.quadraticCurveTo(x-6,y-14*fl-3,x,y);ctx.quadraticCurveTo(x+6,y-14*fl-3,x+15,y-9*fl);ln(4);ctx.stroke()}
  const flip=Math.floor(t*5)%2;ctx.fillStyle=flip?'rgba(255,40,40,0.22)':'rgba(40,90,255,0.22)';ctx.fillRect(0,0,W,H);
  const mk={s:0.85,y:880,look:[0,-1],mood:'worry',tilt:-0.12,heat:0,sweat:0};
  person({...mk,pal:ME,x:140});person({...mk,pal:FR,x:580,tilt:0.12,bo:1});
  ctx.restore();
}
function sceneFaces(t){
  const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#33445a');g.addColorStop(1,'#1f2a38');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  for(let i=0;i<6;i++){ctx.fillStyle='rgba(255,255,255,0.04)';ctx.fillRect(i*130,0,60,H)}
  for(let i=0;i<16;i++){const x=(rnd(i)*W+t*10*(1+rnd(i+9)))%W,y=rnd(i+30)*700+80,r=30+rnd(i+60)*60,c=i%2?'255,90,70':'90,140,255',gb=ctx.createRadialGradient(x,y,0,x,y,r);gb.addColorStop(0,'rgba('+c+','+(0.18+0.12*Math.sin(t*5+i))+')');gb.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=gb;ctx.fillRect(x-r,y-r,2*r,2*r)}
  const flip=Math.floor(t*5)%2;ctx.fillStyle=flip?'rgba(255,40,40,0.1)':'rgba(40,90,255,0.1)';ctx.fillRect(0,0,W,H);
  const u=t-9;
  const up=u<0.9;
  const toward=sm((u-0.9)/0.3);
  const shr=pulse(t,10.9,11.9)*26;
  const mood=u<0.9?'worry':(t>10.9?'neutral':'worry');
  bust(185,560,2.0,{pal:ME,hat:true,look:up?[0.2,-1]:[lerp(0,1,toward),0],mood,shrug:shr,tilt:Math.sin(t*3)*0.02+(t>10.9?-0.08*pulse(t,10.9,12.2):0),heat:0});
  bust(535,560,2.0,{pal:FR,hat:true,look:up?[-0.2,-1]:[lerp(0,-1,toward),0],mood,shrug:shr,tilt:(t>10.9?0.08*pulse(t,10.9,12.2):0),heat:0});
}
function phone(cx,cy,s,tv,hot,rot){
  ctx.save();ctx.translate(cx,cy);ctx.rotate(rot||0);ctx.scale(s,s);
  rr(-190,-320,380,640,52);fillStroke('#1d1d22',9);
  rr(-172,-300,344,600,40);
  const g=ctx.createLinearGradient(0,-300,0,300);
  if(hot){g.addColorStop(0,'#ff7a2e');g.addColorStop(1,'#c42418')}else{g.addColorStop(0,'#ffb347');g.addColorStop(1,'#ff8a3d')}
  ctx.fillStyle=g;ctx.fill();
  ctx.save();rr(-172,-300,344,600,40);ctx.clip();ctx.fillStyle='rgba(255,255,255,.13)';ctx.beginPath();ctx.moveTo(-172,-300);ctx.lineTo(60,-300);ctx.lineTo(-172,170);ctx.closePath();ctx.fill();ctx.restore();
  rr(-45,-292,90,22,11);fillStroke('#111',3);
  ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font='700 26px "Fira Sans"';ctx.fillText('ПОГОДА',0,-235);
  ctx.save();ctx.translate(0,-150);ctx.rotate(NOW*0.4);ctx.strokeStyle='#ffe066';ctx.lineWidth=9;for(let i=0;i<8;i++){ctx.rotate(Math.PI/4);ctx.beginPath();ctx.moveTo(52,0);ctx.lineTo(72,0);ctx.stroke()}ctx.restore();
  ctx.beginPath();ctx.arc(0,-150,40,0,7);ctx.fillStyle='#ffe066';ctx.fill();
  ctx.font='900 160px "Fira Sans"';ctx.fillStyle='#fff';ctx.fillText((tv<0?'−':'')+Math.abs(Math.round(tv))+'°',0,20);
  ctx.font='600 30px "Fira Sans"';ctx.fillStyle='rgba(255,255,255,.9)';ctx.fillText('сейчас',0,125);
  rr(-140,175,280,70,20);ctx.fillStyle='rgba(0,0,0,.22)';ctx.fill();
  ctx.font='600 28px "Fira Sans"';ctx.fillStyle='#fff';ctx.fillText('вчера  −12°',0,210);
  ctx.restore();
}
function scenePhone(t){
  const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#f0a04b');g.addColorStop(1,'#ffe0a0');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.save();ctx.translate(360,560);ctx.rotate(NOW*0.2);ctx.fillStyle='rgba(255,255,255,0.12)';for(let i=0;i<10;i++){ctx.rotate(Math.PI/5);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(1000,-70);ctx.lineTo(1000,70);ctx.closePath();ctx.fill()}ctx.restore();
  const u=t-17.5, k=sm(u/0.35), shock=t>21.6;
  const sh=shock?Math.sin(t*50)*5:0;
  const mood=shock?'shock':'worry';
  ctx.save();ctx.translate(0,0);
  for(const [x,pal,sd] of[[135,ME,1],[585,FR,-1]]){ctx.save();ctx.translate(x,255);ctx.rotate(sd*0.22);ctx.scale(1.15,1.15);head({pal,hat:true,look:[-sd*0.7,0.5],mood,sweat:0.8,heat:0.9});ctx.restore()}
  ctx.restore();
  for(let i=0;i<3;i++){const r=((t*190+i*130)%400)+150;ctx.strokeStyle='rgba(255,255,255,'+0.35*(1-(r-150)/400)+')';ctx.lineWidth=6;ctx.beginPath();ctx.arc(360,590,r,0,7);ctx.stroke()}
  phone(360+sh,590,(0.55+0.45*backE(u/0.45))*0.95,temp(t),false,shock?Math.sin(t*30)*0.03:0);
}
function phoneHot(t){
  const u=t-45.2,sh=Math.sin(t*45)*6;
  const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#ff6a2e');g.addColorStop(1,'#8f1212');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.save();ctx.translate(360,560);ctx.rotate(NOW*0.3);ctx.fillStyle='rgba(255,220,120,0.12)';for(let i=0;i<10;i++){ctx.rotate(Math.PI/5);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(1000,-70);ctx.lineTo(1000,70);ctx.closePath();ctx.fill()}ctx.restore();
  for(const [x,pal,sd] of[[135,ME,1],[585,FR,-1]]){ctx.save();ctx.translate(x,255);ctx.rotate(sd*0.22);ctx.scale(1.15,1.15);head({pal,hat:false,look:[-sd*0.7,0.5],mood:'shock',sweat:1,heat:1});ctx.restore()}
  phone(360+sh,590+Math.sin(t*37)*3,0.5+0.45*sm(u/0.3),temp(t),true,Math.sin(t*30)*0.03);
  shimmer(0.12);
}
function houseBig(x){
  ctx.beginPath();ctx.rect(x-220,430,440,290);fillStroke('#a35a47');
  ctx.strokeStyle='rgba(60,25,15,.35)';ctx.lineWidth=3;for(let y=460;y<720;y+=30){ctx.beginPath();ctx.moveTo(x-220,y);ctx.lineTo(x+220,y);ctx.stroke()}
  ctx.beginPath();ctx.moveTo(x-250,436);ctx.lineTo(x,300);ctx.lineTo(x+250,436);ctx.closePath();fillStroke('#4a4f5a');
  rr(x-48,560,96,160,[48,48,0,0]);fillStroke('#6b4a32');circ(x+28,650,6,'#e8c26a',3);
  for(const sd of[-1,1]){rr(x+sd*130-45,490,90,90,6);fillStroke('#bfe3f4');ctx.beginPath();ctx.moveTo(x+sd*130,490);ctx.lineTo(x+sd*130,580);ctx.moveTo(x+sd*130-45,535);ctx.lineTo(x+sd*130+45,535);ln(4);ctx.stroke()}
  rr(x-70,716,140,18,4);fillStroke('#8e8e94');
}
function garage(x,open){
  rr(x-170,500,340,220,6);fillStroke('#8c9097');
  rr(x-186,478,372,32,6);fillStroke('#5a5f68');
  const dh=lerp(0,1,open);
  rr(x-130,540,260,180,4);fillStroke('#1b1510');
  const dy=540+ (1-open)*180 - 0;
  // door panel
  ctx.save();ctx.beginPath();ctx.rect(x-130,540,260,180);ctx.clip();
  const ph=(1-open)*180;
  ctx.fillStyle='#cfd4da';ctx.fillRect(x-130,540,260,ph);
  ctx.strokeStyle=O;ctx.lineWidth=4;for(let y=540+30;y<540+ph;y+=30){ctx.beginPath();ctx.moveTo(x-130,y);ctx.lineTo(x+130,y);ctx.stroke()}
  ctx.beginPath();ctx.moveTo(x-130,540+ph);ctx.lineTo(x+130,540+ph);ctx.lineWidth=6;ctx.stroke();
  ctx.restore();
  rr(x-130,540,260,180,4);ln(5);ctx.stroke();
}
function sceneToHouse(t){
  const u=clamp((t-24.5)/4.7);
  street(u*1400,1);
  const xh=lerp(1000,330,sm(u/0.78));
  garage(xh+470,0);
  houseBig(xh);
  const enter=sm((u-0.78)/0.22);
  const base={s:0.95,y:880,walk:u<0.97,heat:1,sweat:1,open:1,mood:u<0.3?'shock':'worry',look:[1,0]};
  const mx=lerp(200,xh-14,enter), fx=lerp(400,xh+6,enter);
  const wk=u<0.78?t*8:t*8;
  person({...base,pal:ME,x:mx,phase:wk,alpha:1-clamp((enter-0.6)/0.4)});
  person({...base,pal:FR,x:fx,phase:wk+0.8,bo:1.3,alpha:1-clamp((enter-0.6)/0.4)});
  shimmer(0.1);
}
// ---------- room ----------
function fan(x,on,t0){
  rr(x-6,770,12,110,3);fillStroke('#7b7f86',4);
  ctx.beginPath();ctx.ellipse(x,880,46,12,0,0,7);fillStroke('#4b4f56',4);
  ctx.beginPath();ctx.arc(x,720,58,0,7);ctx.fillStyle='rgba(235,242,250,.55)';ctx.fill();ln(5);ctx.stroke();
  const ramp=on?clamp((NOW-t0)/0.6):0, ang=on?(NOW-t0)*22*(0.4+0.6*ramp):0.4;
  ctx.save();ctx.translate(x,720);ctx.rotate(ang);
  for(let i=0;i<3;i++){ctx.rotate(Math.PI*2/3);ctx.beginPath();ctx.ellipse(0,-27,14,29,0,0,7);fillStroke('#9ed0ee',3.5)}
  ctx.restore();
  circ(x,720,10,'#5a6068',3);
  ctx.beginPath();ctx.arc(x,720,34,0,7);ln(2.5);ctx.stroke();
}
function fanWind(x,dir,on,t0,a){
  if(!on||a<=0)return;
  ctx.strokeStyle='rgba(210,240,255,'+0.7*a+')';ctx.lineWidth=5;ctx.lineCap='round';
  for(let i=0;i<4;i++){const y=690+i*28, ph=((NOW-t0)*260+i*50)%300;ctx.beginPath();for(let d=0;d<90;d+=10){const xx=x+dir*(70+ph+d),yy=y+Math.sin((ph+d)*0.05+i)*6;d?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.stroke()}
}
function room(t,hr,Tv,acOn,f1,f2){
  ctx.fillStyle=mix('#d9c4a2','#e8a070',hr*0.6);ctx.fillRect(0,0,W,880);
  ctx.fillStyle='rgba(0,0,0,.05)';for(let x=0;x<W;x+=72)ctx.fillRect(x,0,36,860);
  {const wl=ctx.createLinearGradient(0,0,0,880);wl.addColorStop(0,'rgba(0,0,0,.24)');wl.addColorStop(.28,'rgba(0,0,0,0)');ctx.fillStyle=wl;ctx.fillRect(0,0,W,880);const gl=ctx.createRadialGradient(570,450,20,570,450,380);gl.addColorStop(0,'rgba(255,200,100,'+(0.3+0.2*hr)+')');gl.addColorStop(1,'rgba(255,200,100,0)');ctx.fillStyle=gl;ctx.fillRect(0,0,W,880)}
  ctx.fillStyle='#f1ebdc';ctx.fillRect(0,850,W,34);ln(4);ctx.beginPath();ctx.moveTo(0,850);ctx.lineTo(W,850);ctx.stroke();
  ctx.fillStyle=mix('#9a6a45','#b2663a',hr*0.5);ctx.fillRect(0,884,W,H-884);
  ln(3);ctx.beginPath();ctx.moveTo(0,884);ctx.lineTo(W,884);ctx.stroke();
  ctx.strokeStyle='rgba(40,20,10,.35)';ctx.lineWidth=3;for(let y=940;y<H;y+=70){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
  ctx.fillStyle='rgba(255,215,120,'+(0.16+0.12*hr)+')';ctx.beginPath();ctx.moveTo(490,884);ctx.lineTo(670,884);ctx.lineTo(560,1180);ctx.lineTo(250,1180);ctx.closePath();ctx.fill();
  // window
  rr(470,300,200,300,8);fillStroke('#f6f2ea',6);
  rr(482,312,176,276,4);const wg=ctx.createLinearGradient(0,312,0,588);wg.addColorStop(0,'#ff9a3c');wg.addColorStop(1,'#ffe39a');ctx.fillStyle=wg;ctx.fill();ln(4);ctx.stroke();
  circ(570,400,40,'#ffd23a',4);
  ctx.beginPath();ctx.moveTo(570,312);ctx.lineTo(570,588);ctx.moveTo(482,450);ctx.lineTo(658,450);ln(5);ctx.stroke();
  {const sw=(f2>0?Math.sin(NOW*4)*7:Math.sin(NOW*1.1)*1.5);rr(440,276,260,10,5);fillStroke('#6b4a32',4);
    for(const [xl,xr] of[[456,490],[650,684]]){ctx.beginPath();ctx.moveTo(xl,286);ctx.lineTo(xr,286);ctx.quadraticCurveTo(xr+sw,470,xr+sw*1.7,640);ctx.lineTo(xl+sw*1.7,640);ctx.quadraticCurveTo(xl+sw,470,xl,286);fillStroke('#c9566b',5);
      ctx.beginPath();ctx.moveTo((xl+xr)/2,290);ctx.quadraticCurveTo((xl+xr)/2+sw,470,(xl+xr)/2+sw*1.7,636);ctx.strokeStyle='rgba(60,10,25,.35)';ctx.lineWidth=3;ctx.stroke()}}
  // AC
  rr(170,250,290,115,20);fillStroke('#f2f4f6',6);
  for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(195,300+i*12);ctx.lineTo(435,300+i*12);ln(3);ctx.stroke()}
  rr(195,344,240,10,4);fillStroke('#c9ced4',3);
  circ(436,274,7,acOn?'#5be37a':'#777',3);
  ctx.font='700 20px "Fira Sans"';ctx.fillStyle='#6b7076';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText('COOL',195,274);
  if(acOn){const a=clamp((NOW-34.9)/0.5)*(1-clamp((hr-0.1)/0.8)*0.7);
    ctx.lineCap='round';ctx.lineWidth=6;
    for(let i=0;i<6;i++){const x0=205+i*44,ph=((NOW-34.9)*180+i*45)%320;ctx.strokeStyle=hr>0.5?'rgba(255,170,90,'+(0.7*a)+')':'rgba(185,228,255,'+(0.85*a)+')';ctx.beginPath();for(let d=0;d<110;d+=10){const y=370+ph+d-40;if(y<370||y>700)continue;const xx=x0+Math.sin((ph+d)*0.06+i)*10;ctx.lineTo(xx,y)}ctx.stroke()}}
  // thermometer
  rr(40,250,110,420,22);fillStroke('#f1ebdc',5);
  ctx.font='900 36px "Fira Sans"';ctx.fillStyle=O;ctx.textAlign='center';ctx.fillText(Math.round(Tv)+'°',95,285);
  rr(80,312,30,260,15);fillStroke('#fff',4);
  circ(95,598,26,'#fff',4);
  const f=clamp((Tv+5)/50), top=578-f*250;
  circ(95,598,18,'#e03a2e',0.1);
  rr(88,top,14,590-top,7);ctx.fillStyle='#e03a2e';ctx.fill();
  ctx.strokeStyle=O;ctx.lineWidth=3;for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(118,330+i*32);ctx.lineTo(132,330+i*32);ctx.stroke()}
  fan(70,f1>0,f1);fan(650,f2>0,f2);
  fanWind(130,1,f1>0,f1,1);fanWind(590,-1,f2>0,f2,1);
}
function roomScene(t){
  const hr=kf([[29,.25],[34.4,.25],[40,.1],[41,.1],[47.5,1]],t);
  const Tv=temp(t);
  const f2=t>=37.2?37.2:0,f1=t>=37.6?37.6:0;
  ctx.save();
  const wob=t>41?Math.sin(t*25)*hr*3:0;ctx.translate(wob,0);
  room(t,hr,Tv,t>=34.9,f1,f2);
  const pm=clamp((t-29)/1.6),pf=clamp((t-29.2)/1.9);
  const mood=t<34?'shock':(t<38.5?'worry':(t<41?'smile':'shock'));
  const base={s:1,y:880,heat:hr+0.3,sweat:clamp(hr*2),open:1,mood,look:t<34?[0,0]:[0,-0.3],hat:t<31.5};
  const mw=pm<1, fw=pf<1;
  person({...base,pal:ME,x:lerp(-140,250,sm(pm)),phase:t*8,walk:mw,armR:pulse(t,34.3,35.7),armL:pulse(t,37.0,38.2)});
  person({...base,pal:FR,x:lerp(-360,470,sm(pf)),phase:t*8+.8,walk:fw,bo:1.3,armR:pulse(t,36.5,37.8)});
  ctx.restore();
  ctx.fillStyle='rgba(255,70,20,'+hr*0.3+')';ctx.fillRect(0,0,W,H);
  const vg=ctx.createRadialGradient(360,640,300,360,640,900);vg.addColorStop(0,'rgba(120,0,0,0)');vg.addColorStop(1,'rgba(120,0,0,'+hr*0.55+')');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
  shimmer(hr*0.18);
}
function garageScene(t){
  street(0,1);
  garage(360,sm(((t*0.7)%2)/0.6)>0.99?1:sm(((t*0.7)%2)/0.6));
  const k=(t*0.8)%1;
  const base={s:0.95,y:880,walk:true,heat:1,sweat:1,open:1,mood:'shock',look:[1,0]};
  person({...base,pal:ME,x:lerp(-20,300,k),phase:t*14});
  person({...base,pal:FR,x:lerp(-190,150,k),phase:t*14+.8,bo:1.3});
  shimmer(0.1);
}
function endCard(t){
  const u=t-STORY.endStart;
  const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3a2418');g.addColorStop(1,'#1c120d');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.textAlign='center';ctx.textBaseline='middle';
  const kt=sm(u/0.4);ctx.save();ctx.globalAlpha=kt;ctx.translate(360,285);ctx.scale(0.85+0.15*kt,0.85+0.15*kt);
  ctx.font='900 74px "Fira Sans"';ctx.lineWidth=14;ctx.lineJoin='round';ctx.strokeStyle='#000';ctx.strokeText(STORY.end.title,0,0);ctx.fillStyle='#fff';ctx.fillText(STORY.end.title,0,0);ctx.restore();
  const cards=[{x:40,c:'#2f8cff',n:'1',l:STORY.end.options[0][0],s:STORY.end.options[0][1]},{x:380,c:'#ff9a1f',n:'2',l:STORY.end.options[1][0],s:STORY.end.options[1][1]}];
  cards.forEach((c,i)=>{
    const k=sm((u-0.3-i*0.25)/0.5);
    ctx.save();ctx.globalAlpha=k;ctx.translate(0,(1-k)*90);
    const pl=1+0.012*Math.sin(t*4+i*3);
    ctx.translate(c.x+150,620);ctx.scale(pl,pl);ctx.translate(-(c.x+150),-620);
    ctx.save();rr(c.x,380,300,480,26);ctx.clip();
    ctx.translate(c.x+150,620);ctx.scale(0.55,0.55);ctx.translate(-360,-560);
    ctx.beginPath();ctx.rect(-400,-400,1600,2200);ctx.clip();
    if(i===0)roomScene(46.6);else garageScene(t);
    ctx.restore();
    rr(c.x,380,300,480,26);ln(7);ctx.strokeStyle=c.c;ctx.stroke();
    circ(c.x+34,414,30,c.c,5);
    ctx.fillStyle='#fff';ctx.font='900 38px "Fira Sans"';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(c.n,c.x+34,416);
    ctx.font='900 34px "Fira Sans"';ctx.lineWidth=9;ctx.strokeStyle='#000';ctx.strokeText(c.l,c.x+150,908);ctx.fillStyle='#fff';ctx.fillText(c.l,c.x+150,908);
    ctx.font='500 28px "Fira Sans"';ctx.fillStyle='#d9c3ad';ctx.fillText(c.s,c.x+150,950);
    ctx.restore();
  });
  const kb=sm((u-1.2)/0.5);ctx.save();ctx.globalAlpha=kb;
  ctx.font='900 44px "Fira Sans"';ctx.lineWidth=11;ctx.strokeStyle='#000';ctx.strokeText(STORY.end.call,360,1080);ctx.fillStyle='#ffd23a';ctx.fillText(STORY.end.call,360,1080);
  ctx.font='700 40px "Fira Sans"';ctx.fillStyle='#fff';ctx.fillText(STORY.end.hint,360,1150+Math.sin(t*5)*4);ctx.restore();
}

// ---------- subtitles / HUD ----------
const SUBS=STORY.subs;
function subs(t){
  for(const [a,b,parts] of SUBS){ if(t>=a&&t<b){
    const kk=clamp((t-a)/0.22),k=clamp(kk*4);let size=54;const full=parts.map(p=>p[0]).join('');
    ctx.font='900 '+size+'px "Fira Sans"';let w=ctx.measureText(full).width;
    if(w>650){size=Math.floor(size*650/w);ctx.font='900 '+size+'px "Fira Sans"';w=ctx.measureText(full).width}
    ctx.save();ctx.translate(W/2,968);const sc=0.78+0.22*backE(kk);ctx.scale(sc,sc);ctx.globalAlpha=k;ctx.textBaseline='middle';ctx.textAlign='left';ctx.lineJoin='round';
    ctx.lineWidth=size*0.22;ctx.strokeStyle='#000';let x=-w/2;
    const xs=[];for(const p of parts){xs.push(x);x+=ctx.measureText(p[0]).width}
    ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=14;ctx.shadowOffsetY=6;parts.forEach((p,i)=>ctx.strokeText(p[0],xs[i],0));ctx.shadowColor='transparent';ctx.shadowBlur=0;ctx.shadowOffsetY=0;
    parts.forEach((p,i)=>{ctx.fillStyle=p[1]?'#ff4636':'#fff';ctx.fillText(p[0],xs[i],0)});
    ctx.restore();}}
}
const CLOCK=STORY.clock;
function pill(x,y,w,h,txt,font,col){
  rr(x-w/2,y-h/2,w,h,h/2);ctx.fillStyle='rgba(18,18,20,.85)';ctx.fill();
  ctx.font=font;ctx.fillStyle=col||'#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,x,y+1);
}
function hud(t){
  if(t>=STORY.endStart){const n=Math.max(0,9-Math.floor(t-STORY.endStart));pill(360,132,150,40,'00:00:0'+n,'600 24px "Fira Sans"');return}
  let c=CLOCK[0][1];for(const [a,s] of CLOCK)if(t>=a)c=s;
  pill(360,132,112,40,c,'600 24px "Fira Sans"');
  const tv=Math.round(temp(t));const col=mix('#5aa7ff','#ff4a3a',(tv+12)/50);
  rr(268,170,184,44,22);ctx.fillStyle='rgba(18,18,20,.85)';ctx.fill();
  // thermometer icon
  ctx.fillStyle='#fff';rr(293,181,8,20,4);ctx.fill();ctx.beginPath();ctx.arc(297,205,8,0,7);ctx.fill();
  ctx.fillStyle=col;rr(295,190,4,14,2);ctx.fill();ctx.beginPath();ctx.arc(297,205,5,0,7);ctx.fill();
  ctx.font='700 26px "Fira Sans"';ctx.fillStyle=col;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText((tv<0?'−':'')+Math.abs(tv)+'°C',316,193);
}
const SCENE_FN={walk:sceneWalk,siren:sceneSiren,faces:sceneFaces,phone:scenePhone,toHouse:sceneToHouse,room:roomScene,phoneHot:phoneHot,endCard:endCard};
function post(t,sc,u){
  const vg=ctx.createRadialGradient(W/2,H/2,H*0.34,W/2,H/2,H*0.78);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(20,8,0,0.34)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
  const fr=Math.floor(t*30);
  ctx.fillStyle='rgba(255,255,255,0.05)';for(let i=0;i<180;i++){ctx.fillRect(rnd(i+fr*7.3)*W,rnd(i*3+fr*1.7)*H,2,2)}
  ctx.fillStyle='rgba(0,0,0,0.05)';for(let i=0;i<180;i++){ctx.fillRect(rnd(i+500+fr*5.1)*W,rnd(i*5+fr*2.3)*H,2,2)}
  if(sc.t0>0&&u<0.16){ctx.fillStyle='rgba(255,250,235,'+(0.6*(1-u/0.16))+')';ctx.fillRect(0,0,W,H)}
}
function render(t){
  NOW=t;ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.clearRect(0,0,W,H);
  let sc=STORY.scenes[STORY.scenes.length-1];
  for(const s of STORY.scenes){if(t>=s.t0&&t<s.t1){sc=s;break}}
  const u=t-sc.t0,dur=sc.t1-sc.t0,p=u/dur;
  let z=1+0.05*sm(p)+0.04*(1-sm(u/0.4));if(sc.type==='endCard')z=1;
  let amp=0;if(sc.type==='siren'||sc.type==='phoneHot')amp=3;else if(sc.type==='room'&&t>41)amp=1.5+3*clamp((t-41)/6);else if(sc.type==='faces')amp=0.7;
  const sx=(Math.sin(t*47)+0.5*Math.sin(t*13))*amp,sy=Math.cos(t*41)*amp;
  ctx.save();ctx.translate(W/2,H/2);ctx.scale(z,z);ctx.translate(-W/2+sx,-H/2+sy);
  SCENE_FN[sc.type](t);
  ctx.restore();
  post(t,sc,u);
  hud(t);
  if(t<STORY.endStart)subs(t);
  return cv.toDataURL('image/jpeg',0.93);
}
window.render=render;

