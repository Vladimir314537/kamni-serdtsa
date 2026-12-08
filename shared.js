// shared.js - общий стиль «Пространства Эха»: используется и в видео серии 4, и в игре. Нужны engine.js и engine2.js.
const TAL_A={skin:'#4fd6c8',hair:'#24385a',coat:'#5a6ad0',pants:'#2e3a72',scarf:'#7fffe8',mitt:'#4fd6c8',hat:'#000',hatL:'#000',dots:false};
const TAL_H={skin:'#e8c6a4',hair:'#1d2a4a',coat:'#3a5aa8',pants:'#2a3a60',scarf:'#5fe0d0',mitt:'#e8c6a4',hat:'#000',hatL:'#000',dots:false};
const ORENA={skin:'#c9a0f0',hair:'#ff6fa8',coat:'#7a4fd8',pants:'#3a2a7a',scarf:'#ffd23a',mitt:'#c9a0f0',hat:'#000',hatL:'#000',dots:false};
const ZR3={skin:'#7fb8ff',hair:'#1e3a7a',coat:'#3a8ad0',pants:'#24407a',scarf:'#9affff',mitt:'#7fb8ff',hat:'#000',hatL:'#000',dots:false};
const ZR4={skin:'#8fe8a0',hair:'#1a5a3a',coat:'#2fa070',pants:'#1e4a3a',scarf:'#d8ff9a',mitt:'#8fe8a0',hat:'#000',hatL:'#000',dots:false};
const TIHIE={skin:'#5a4a78',hair:'#14101e',coat:'#1c1830',pants:'#100c1c',scarf:'#3a3258',mitt:'#5a4a78',hat:'#000',hatL:'#000',dots:false};
const BOSSP={skin:'#4a2a5a',hair:'#0c0812',coat:'#2a1030',pants:'#14081c',scarf:'#8a1a3a',mitt:'#4a2a5a',hat:'#000',hatL:'#000',dots:false};
function glow(x,y,r,a,col){ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,'rgba('+(col||'120,255,235')+','+a+')');g.addColorStop(1,'rgba('+(col||'120,255,235')+',0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore()}
function blob(x,y,r,col){ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
function fadeBlack(t,a,b){const k=clamp((t-a)/(b-a));if(k>0){ctx.fillStyle='rgba(0,0,0,'+k+')';ctx.fillRect(0,0,W,H)}}
function bigText(txt,y,size,col,a){ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.font='900 '+size+'px "Fira Sans"';ctx.lineWidth=size*0.2;ctx.strokeStyle='#000';ctx.strokeText(txt,360,y);ctx.fillStyle=col;ctx.fillText(txt,360,y);ctx.restore()}
// ---- инопланетяне: Тал, Орена, Зрячие (kind 'alien'), Тихие ('tihie') и их главарь ('boss')
function alienFeatures(o,kind,t){
  const bob=o.walk?-Math.abs(Math.sin(o.phase||0))*7:0;
  ctx.save();ctx.translate(o.x,o.y);ctx.scale(o.s||1,o.s||1);if(o.alpha!==undefined)ctx.globalAlpha=o.alpha;
  ctx.translate(0,bob-238);ctx.scale(0.9,0.9);ctx.rotate(o.tilt||0);
  if(kind==='tihie'||kind==='boss'){
    const bs=kind==='boss',hh=bs?78:50;
    for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*20-9,-76+Math.abs(i)*7);ctx.lineTo(i*27,-76-hh+Math.abs(i)*12);ctx.lineTo(i*20+9,-76+Math.abs(i)*7);ctx.closePath();fillStroke(bs?'#3a1848':'#2a2440',4)}
    for(const sd of[-1,1]){ctx.beginPath();ctx.moveTo(sd*54,-30);ctx.quadraticCurveTo(sd*96,-40,sd*(bs?110:90),-86);ctx.quadraticCurveTo(sd*80,-52,sd*50,-8);ctx.closePath();fillStroke(bs?'#3a1848':'#2a2440',4)}
    for(const sd of[-1,1]){
      ctx.beginPath();ctx.ellipse(sd*24,26,21,13,sd*0.18,0,7);ctx.fillStyle='#08060e';ctx.fill();ln(3);ctx.stroke();
      ctx.beginPath();ctx.ellipse(sd*24,26,13,3.6,sd*0.18,0,7);ctx.fillStyle=bs?'#ff4a6a':'#e8f4ff';ctx.fill();
      glow(sd*24,26,34,bs?0.7:0.45,bs?'255,60,100':'200,230,255');
    }
    rr(-27,52,54,36,12);fillStroke('#241c38',4);
    ctx.strokeStyle='rgba(255,255,255,.28)';ctx.lineWidth=3;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(i*13,60);ctx.lineTo(i*13,80);ctx.stroke()}
  }else{
    const ac=(o.pal&&o.pal.scarf)||'#7fffe8',fin=(o.pal&&o.pal.coat)||'#2fb8c8';
    for(const sd of[-1,1]){
      ctx.beginPath();ctx.moveTo(sd*22,-84);ctx.quadraticCurveTo(sd*60,-140,sd*40,-196);ln(6);ctx.stroke();
      circ(sd*40,-198,11+2*Math.sin((t||0)*6),ac,4);glow(sd*40,-198,40,0.45,'180,255,240');
      ctx.beginPath();ctx.moveTo(sd*58,0);ctx.lineTo(sd*98,-24);ctx.lineTo(sd*62,34);ctx.closePath();fillStroke(fin,4);
    }
    circ(0,-44,8,ac,3);
  }
  ctx.restore();
}
function alienPerson(o,kind,t){
  ctx.save();
  if(kind==='tihie'||kind==='boss'){ctx.translate(o.x,o.y);ctx.scale(1,1.1);ctx.translate(-o.x,-o.y)}
  person(o);alienFeatures(o,kind||'alien',t||NOW);
  ctx.restore();
}
function cubeBox(x,y,w,h,d,top,front,side){
  const dx=d*0.6,dy=d*0.5;
  ctx.beginPath();ctx.moveTo(x+w,y-h);ctx.lineTo(x+w+dx,y-h-dy);ctx.lineTo(x+w+dx,y-dy);ctx.lineTo(x+w,y);ctx.closePath();fillStroke(side||'#8a5a30',4);
  ctx.beginPath();ctx.moveTo(x,y-h);ctx.lineTo(x+dx,y-h-dy);ctx.lineTo(x+w+dx,y-h-dy);ctx.lineTo(x+w,y-h);ctx.closePath();fillStroke(top,4);
  ctx.beginPath();ctx.rect(x,y-h,w,h);fillStroke(front,4);
}
function crystal(x,y,s,t){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  glow(0,0,90+10*Math.sin(t*3),0.35);
  ctx.beginPath();ctx.moveTo(0,-62);ctx.lineTo(34,-14);ctx.lineTo(22,50);ctx.lineTo(-22,50);ctx.lineTo(-34,-14);ctx.closePath();fillStroke('#6ff3ff',5);
  ctx.beginPath();ctx.moveTo(0,-62);ctx.lineTo(-10,50);ctx.moveTo(0,-62);ctx.lineTo(12,50);ctx.moveTo(-34,-14);ctx.lineTo(34,-14);ln(3);ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.moveTo(-20,-14);ctx.lineTo(-8,-40);ctx.lineTo(-2,-14);ctx.closePath();ctx.fill();
  ctx.restore();
}
function cubeCloud(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);for(const c of[[-50,0,50,34],[0,-18,60,44],[52,2,48,32]]){cubeBox(c[0],c[1]+30,c[2],c[3],14,'#ffffff','#e8f6ff','#cfe4f5')}ctx.restore()}
function cubeTree(x,y,s){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  cubeBox(-16,0,32,120,14,'#c98a4a','#a8703a','#8a5a30');
  cubeBox(-70,-100,140,90,40,'#4ae07a','#2fc060','#26a850');
  cubeBox(-46,-180,92,80,30,'#6af090','#38cc68','#2fb858');
  ctx.restore();
}
function flowers(y0,seed){const cols=['#ff4f7a','#ffd23a','#ffffff','#ff9a2e','#b86bff'];for(let i=0;i<26;i++){const x=rnd(i+seed)*W,y=y0+rnd(i+seed+5)*(H-y0-20);blob(x,y,6,'#ffffff66');blob(x,y,4,cols[i%5]);blob(x,y,1.6,'#ffd23a')}}
function echoSky(t){
  const g=ctx.createLinearGradient(0,0,0,900);g.addColorStop(0,'#4a2fd8');g.addColorStop(0.5,'#2fb4f0');g.addColorStop(1,'#b8f4ff');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  for(let i=0;i<40;i++){ctx.fillStyle='rgba(255,255,255,'+(0.3+0.6*Math.abs(Math.sin(t*2+i)))+')';ctx.fillRect(rnd(i)*W,rnd(i+30)*420,2.5,2.5)}
  crystal(560,300,2.4,t);
  for(let i=0;i<7;i++){
    const w=34+rnd(i+3)*30,x=((rnd(i)*W+t*(8+i*2)*(i%2?1:-1))%(W+120)+W+120)%(W+120)-60,y=140+rnd(i+9)*520+Math.sin(t*1.3+i)*16;
    cubeBox(x,y,w,w,16,'#a6ffbe','#4fe0ff','#2fa8d8');
  }
  cubeCloud(((t*10)%900)-100,170,0.9);cubeCloud(((t*6+450)%900)-100,90,0.7);
}
function blockHills(t,baseY){
  for(let L=0;L<2;L++){
    const colT=L?'#6af0b0':'#9a7af0',colF=L?'#3ac890':'#7a5ae0',step=L?70:100,hmax=L?150:260;
    for(let x=-step;x<W+step;x+=step){const k=Math.round(x/step)+L*7,h=60+rnd(k*1.7+L)*hmax;cubeBox(x,baseY,step,h,12,colT,colF,'#5a3ac0')}
  }
}
function echoGroundSide(t){
  const y0=900;
  ctx.fillStyle='#b97a45';ctx.fillRect(0,y0,W,H-y0);
  for(let r=0;r*60+y0+60<H+60;r++)for(let c=0;c<13;c++){ctx.fillStyle=(r+c)%2?'#a86a38':'#b97a45';ctx.fillRect(c*60,y0+60+r*60,60,60);ctx.strokeStyle='rgba(60,30,10,.45)';ctx.lineWidth=3;ctx.strokeRect(c*60,y0+60+r*60,60,60)}
  ctx.fillStyle='#58d65a';ctx.fillRect(0,y0,W,60);
  for(let c=0;c<13;c++){ctx.fillStyle=c%2?'#4cc84f':'#62e064';ctx.fillRect(c*60,y0,60,60);ctx.strokeStyle='rgba(0,70,10,.4)';ctx.lineWidth=3;ctx.strokeRect(c*60,y0,60,60)}
  ln(5);ctx.beginPath();ctx.moveTo(0,y0);ctx.lineTo(W,y0);ctx.stroke();
}
function echoGroundTop(x0,y0,w,h,t){
  const T=80;
  for(let r=0;r*T<h;r++)for(let c=0;c*T<w;c++){ctx.fillStyle=(r+c)%2?'#52d455':'#62e064';ctx.fillRect(x0+c*T,y0+r*T,T,T)}
  ctx.strokeStyle='rgba(0,70,10,.28)';ctx.lineWidth=3;
  for(let r=0;r<=h/T;r++){ctx.beginPath();ctx.moveTo(x0,y0+r*T);ctx.lineTo(x0+w,y0+r*T);ctx.stroke()}
  for(let c=0;c<=w/T;c++){ctx.beginPath();ctx.moveTo(x0+c*T,y0);ctx.lineTo(x0+c*T,y0+h);ctx.stroke()}
  const cols=['#ff4f7a','#ffd23a','#ffffff','#ff9a2e','#b86bff'];
  for(let i=0;i<22;i++){const x=x0+30+rnd(i+40)*(w-60),y=y0+30+rnd(i+70)*(h-60);blob(x,y,5,'#ffffff77');blob(x,y,3.4,cols[i%5])}
}
function portal(x,y,k,t){
  if(k<=0)return;
  const r=170*sm(k);
  glow(x,y,r*2,0.5*sm(k),'190,120,255');
  ctx.save();ctx.translate(x,y);
  ctx.beginPath();ctx.ellipse(0,0,r*0.62,r,0,0,7);ctx.fillStyle='#1a0a4a';ctx.fill();
  for(let i=0;i<5;i++){ctx.save();ctx.rotate(t*3+i*1.26);ctx.strokeStyle='rgba('+(i%2?'127,255,232':'210,130,255')+','+(0.95-i*0.12)+')';ctx.lineWidth=7-i;ctx.beginPath();ctx.ellipse(0,0,(r*0.62)*(1-i*0.17),r*(1-i*0.17),0,0,4.4);ctx.stroke();ctx.restore()}
  ctx.beginPath();ctx.ellipse(0,0,r*0.62,r,0,0,7);ln(6);ctx.stroke();
  ctx.restore();
}
