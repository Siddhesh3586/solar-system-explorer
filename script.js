'use strict';
const $=id=>document.getElementById(id);
const PLANETS=[
 {name:'Mercury',hindi:'Budh · बुध',color:'#C9B8A3',r:4,orbit:.16,speed:4.15,dist:'57.9M km',year:'88 din',day:'59 Earth din',moons:'0',temp:'430°C / −180°C',desc:'Suraj ke sabse paas wala chhota planet. Din mein bhayankar garmi, raat mein barfeeli thand — kyunki iska atmosphere lagbhag hai hi nahi.',wow:'Mercury pe ek din (59 Earth din) uske saal (88 din) ke lagbhag barabar lamba hota hai!'},
 {name:'Venus',hindi:'Shukra · शुक्र',color:'#E8C47C',r:7,orbit:.24,speed:1.62,dist:'108.2M km',year:'225 din',day:'243 Earth din (ulta!)',moons:'0',temp:'465°C',desc:'Sabse garam planet — ghane badal garmi ko fasa lete hain. Ye ulta ghoomta hai, isliye yahan suraj paschim se nikalta hai.',wow:'Venus pe ek din uske pure saal se bhi lamba hai — 243 din ka din, 225 din ka saal!'},
 {name:'Earth',hindi:'Prithvi · पृथ्वी',color:'#4FA3E3',r:7.5,orbit:.33,speed:1,dist:'149.6M km',year:'365.25 din',day:'24 ghante',moons:'1 (Chaand)',temp:'15°C average',desc:'Hamara ghar — ab tak ka ekmatra planet jahan zindagi mili hai. 71% surface paani se dhaka hai, isliye "Blue Planet".',wow:'Earth har second 29.8 km ki speed se suraj ke chaaron or bhaag rahi hai — aur humko pata bhi nahi chalta!'},
 {name:'Mars',hindi:'Mangal · मंगल',color:'#E0704A',r:5.5,orbit:.42,speed:.53,dist:'227.9M km',year:'687 din',day:'24.6 ghante',moons:'2',temp:'−65°C average',desc:'Laal planet — mitti mein lohe ki jang (iron oxide) hai. Yahan solar system ka sabse bada jwalamukhi Olympus Mons hai, Everest se lagbhag 3 guna uncha.',wow:'Mars pe suraj neela (blue) doobta hai — dhool ki wajah se sunset blue dikhta hai!'},
 {name:'Jupiter',hindi:'Brihaspati · बृहस्पति',color:'#D9A066',r:15,orbit:.56,speed:.084,dist:'778.5M km',year:'11.9 saal',day:'9.9 ghante',moons:'95',temp:'−110°C',desc:'Sabse bada planet — ismein 1,300 Earth sama sakti hain. Iska Great Red Spot ek toofan hai jo 300+ saalon se chal raha hai.',wow:'Jupiter itna bada hai ki baaki saare planets milke bhi usse halke hain!'},
 {name:'Saturn',hindi:'Shani · शनि',color:'#E3CF9E',r:13,orbit:.70,speed:.034,dist:'1.43B km',year:'29.4 saal',day:'10.7 ghante',moons:'146',temp:'−140°C',desc:'Apne khoobsurat rings ke liye mashhoor — rings barf aur pathar ke karodon tukdon se bane hain, lekin sirf ~10 meter mote hain.',wow:'Saturn itna halka hai ki agar bada sa samundar mile to ye paani pe tair jayega!'},
 {name:'Uranus',hindi:'Arun · अरुण',color:'#8FD8D4',r:10,orbit:.83,speed:.012,dist:'2.87B km',year:'84 saal',day:'17.2 ghante',moons:'28',temp:'−195°C',desc:'Ye planet leta hua ghoomta hai — iska axis 98° jhuka hai, jaise kisi ne isko dhakka deke gira diya ho.',wow:'Uranus ke ek pole pe 21 saal tak lagatar din aur dusre pe 21 saal raat rehti hai!'},
 {name:'Neptune',hindi:'Varun · वरुण',color:'#5B7FE8',r:9.5,orbit:.95,speed:.006,dist:'4.50B km',year:'164.8 saal',day:'16.1 ghante',moons:'16',temp:'−200°C',desc:'Sabse door wala neela planet. Yahan hawa 2,100 km/h ki speed se chalti hai — solar system ki sabse tez hawa.',wow:'Neptune ko telescope se pehle maths se dhoondha gaya tha — hisaab lagaya, fir wahi mila!'}
];
const FACTS=[
 ['Suraj itna bada hai','ki usmein lagbhag 13 lakh Earth sama sakti hain.'],
 ['Chaand har saal','Earth se 3.8 cm door ja raha hai.'],
 ['Space mein awaaz nahi hoti','kyunki wahan hawa hi nahi hai jo awaaz le jaye.'],
 ['Ek din Venus pe','uske ek saal se lamba hota hai.'],
 ['Neutron star itna ghana hai','ki uska ek chammach 1 arab ton ka hoga.'],
 ['Milky Way mein','200–400 arab taare hain, aur humara suraj unmein se ek hai.'],
 ['International Space Station','har 90 minute mein Earth ka ek chakkar lagata hai.'],
 ['Saturn ke rings','barf ke tukde hain — kuch ret jitne, kuch ghar jitne bade.']
];
const canvas=$('space'),ctx=canvas.getContext('2d');
let W=0,H=0,stars=[],angle=PLANETS.map((_,i)=>i*1.37),running=true,speedMul=1,showLabels=true,showOrbits=true,selected=2,positions=[];
function resize(){
  const r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
  W=r.width;H=r.height;canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  stars=Array.from({length:220},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.4+.3,tw:Math.random()*6.28}));
}
addEventListener('resize',resize);
function draw(t){
  ctx.clearRect(0,0,W,H);
  const bg=ctx.createRadialGradient(W/2,H/2,10,W/2,H/2,Math.max(W,H)/1.4);
  bg.addColorStop(0,'#0D1B3A');bg.addColorStop(1,'#04060F');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  stars.forEach(s=>{ctx.globalAlpha=.45+.55*Math.abs(Math.sin(t/900+s.tw));ctx.fillStyle='#DCE9FF';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,6.29);ctx.fill();});
  ctx.globalAlpha=1;
  const cx=W/2,cy=H/2,maxR=Math.min(W,H)/2-26;
  const sunGlow=ctx.createRadialGradient(cx,cy,4,cx,cy,64);
  sunGlow.addColorStop(0,'rgba(255,214,110,.95)');sunGlow.addColorStop(.4,'rgba(246,166,35,.45)');sunGlow.addColorStop(1,'rgba(246,166,35,0)');
  ctx.fillStyle=sunGlow;ctx.beginPath();ctx.arc(cx,cy,64,0,6.29);ctx.fill();
  ctx.fillStyle='#FFD66E';ctx.beginPath();ctx.arc(cx,cy,19,0,6.29);ctx.fill();
  ctx.fillStyle='#FFF3C4';ctx.beginPath();ctx.arc(cx-5,cy-5,12,0,6.29);ctx.fill();
  if(showLabels){ctx.fillStyle='#FFE9B8';ctx.font='700 12px system-ui';ctx.textAlign='center';ctx.fillText('Suraj',cx,cy+36);}
  positions=[];
  PLANETS.forEach((p,i)=>{
    const orbitR=34+p.orbit*(maxR-34);
    if(showOrbits){ctx.strokeStyle=i===selected?'rgba(246,196,83,.55)':'rgba(125,163,255,.16)';ctx.lineWidth=i===selected?1.6:1;ctx.beginPath();ctx.arc(cx,cy,orbitR,0,6.29);ctx.stroke();}
    if(running)angle[i]+=0.0035*p.speed*speedMul;
    const x=cx+Math.cos(angle[i])*orbitR,y=cy+Math.sin(angle[i])*orbitR*.94;
    positions.push({x,y,r:Math.max(p.r,10)});
    const g=ctx.createRadialGradient(x-p.r*.4,y-p.r*.4,1,x,y,p.r*1.25);
    g.addColorStop(0,'#FFFFFF');g.addColorStop(.25,p.color);g.addColorStop(1,'#0A0F1F');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,p.r,0,6.29);ctx.fill();
    if(p.name==='Saturn'){ctx.strokeStyle='rgba(227,207,158,.85)';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(x,y,p.r*1.9,p.r*.55,-.35,0,6.29);ctx.stroke();}
    if(i===selected){ctx.strokeStyle='#F6C453';ctx.lineWidth=2;ctx.setLineDash([4,4]);ctx.beginPath();ctx.arc(x,y,p.r+8+Math.sin(t/280)*2,0,6.29);ctx.stroke();ctx.setLineDash([]);}
    if(showLabels){ctx.fillStyle=i===selected?'#F6C453':'#C7D6F5';ctx.font=(i===selected?'800 ':'600 ')+'12px system-ui';ctx.textAlign='center';ctx.fillText(p.name,x,y-p.r-9);}
  });
  requestAnimationFrame(draw);
}
function select(i){
  selected=i;const p=PLANETS[i];
  document.querySelectorAll('.planet-bar button').forEach((b,j)=>b.classList.toggle('active',j===i));
  $('info').innerHTML=
   '<div class="big-dot" style="background:radial-gradient(circle at 32% 30%,#fff 0,'+p.color+' 42%,#0A0F1F 105%)"></div>'+
   '<h2>'+p.name+'</h2><p class="hindi">'+p.hindi+'</p><p>'+p.desc+'</p>'+
   '<div class="stat-grid">'+
   '<div><b>'+p.dist+'</b><span>Suraj se doori</span></div>'+
   '<div><b>'+p.year+'</b><span>Ek saal (orbit)</span></div>'+
   '<div><b>'+p.day+'</b><span>Ek din (rotation)</span></div>'+
   '<div><b>'+p.moons+'</b><span>Chaand (moons)</span></div>'+
   '<div><b>'+p.temp+'</b><span>Temperature</span></div>'+
   '<div><b>#'+(i+1)+'</b><span>Suraj se number</span></div></div>'+
   '<div class="wow">✨ <b>Wow baat:</b> '+p.wow+'</div>';
}
PLANETS.forEach((p,i)=>{
  const b=document.createElement('button');b.type='button';b.textContent=p.name;
  b.addEventListener('click',()=>select(i));$('planetBar').append(b);
});
canvas.addEventListener('click',e=>{
  const r=canvas.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;
  let best=-1,bd=1e9;
  positions.forEach((pos,i)=>{const d=Math.hypot(mx-pos.x,my-pos.y);if(d<bd){bd=d;best=i;}});
  if(best>=0&&bd<44)select(best);
});
$('pauseBtn').addEventListener('click',e=>{running=!running;e.target.textContent=running?'⏸ Ruko':'▶ Chalao';});
$('speed').addEventListener('input',e=>{speedMul=e.target.value/30;});
$('labelsBtn').addEventListener('click',e=>{showLabels=!showLabels;e.target.classList.toggle('on',showLabels);});
$('orbitBtn').addEventListener('click',e=>{showOrbits=!showOrbits;e.target.classList.toggle('on',showOrbits);});
let factIdx=0;
function showFacts(){
  $('factGrid').innerHTML=[0,1,2].map(k=>{const f=FACTS[(factIdx+k)%FACTS.length];return '<div><b>'+f[0]+'</b> '+f[1]+'</div>';}).join('');
  factIdx=(factIdx+3)%FACTS.length;
}
$('factBtn').addEventListener('click',showFacts);
resize();select(2);showFacts();requestAnimationFrame(draw);
