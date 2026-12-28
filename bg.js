(()=>{
const c=document.createElement('canvas');c.id='city';c.setAttribute('aria-hidden','true');document.body.prepend(c);
const x=c.getContext('2d'),R=(a,b)=>a+Math.random()*(b-a),hues=['#ff3d9a','#25e6ff','#ffb13d','#9b6bff'],still=matchMedia('(prefers-reduced-motion: reduce)');
let W,H,G,back,drops,people,last=0;
function city(){
 const d=Math.min(devicePixelRatio,1.5);W=innerWidth;H=innerHeight;G=H*.78;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);
 back=document.createElement('canvas');back.width=c.width;back.height=c.height;const b=back.getContext('2d');b.scale(d,d);
 let g=b.createLinearGradient(0,0,0,G);g.addColorStop(0,'#04050d');g.addColorStop(1,'#2a1540');b.fillStyle=g;b.fillRect(0,0,W,H);
 for(const [col,lo,hi] of [['#121230',.25,.55],['#080916',.12,.42]])
  for(let i=-20;i<W;){const w=R(60,130),h=R(H*lo,H*hi);b.fillStyle=col;b.fillRect(i,G-h,w,h);
   for(let y=G-h+12;y<G-30;y+=18)for(let k=i+8;k<i+w-10;k+=15)if(Math.random()<.18){b.fillStyle=Math.random()<.8?'#ffcf7a88':'#7ae8ff88';b.fillRect(k,y,5,8)}
   if(Math.random()<.5){const n=hues[i&3];b.shadowColor=b.fillStyle=n;b.shadowBlur=22;b.fillRect(i+w*.7,G-h*.7,8,R(40,90));b.shadowBlur=0}
   i+=w+R(2,14)}
 g=b.createLinearGradient(0,G,0,H);g.addColorStop(0,'#17122b');g.addColorStop(1,'#030308');b.fillStyle=g;b.fillRect(0,G,W,H-G);
 for(let i=0;i<W/45;i++){const k=R(0,W),n=hues[i%4];g=b.createLinearGradient(0,G,0,H);g.addColorStop(0,n+'77');g.addColorStop(1,n+'00');b.fillStyle=g;for(let y=G+4;y<H;y+=7)b.fillRect(k+R(-5,5),y,R(6,22),2)}
 for(let k=90;k<W;k+=330){b.fillStyle='#05050a';b.fillRect(k,G-170,4,180);b.shadowColor=b.fillStyle='#ffd28a';b.shadowBlur=45;b.beginPath();b.arc(k+2,G-172,7,0,7);b.fill();b.shadowBlur=0}
 drops=Array.from({length:Math.min(450,W/3)},()=>({x:R(0,W+100),y:R(0,H),l:R(9,24),v:R(600,1100)}));
 people=Array.from({length:Math.max(4,W/190|0)},(_,i)=>({x:R(0,W),s:R(.7,1.25),v:R(22,50)*(i%2?1:-1),p:R(0,7),u:hues[i%4]})).sort((a,b)=>a.s-b.s);
}
function person(p){
 x.save();x.translate(p.x,G+p.s*38);x.scale(p.s,p.s);x.strokeStyle=x.fillStyle='#020206';x.lineCap='round';x.lineWidth=7;
 const a=Math.sin(p.p)*11;x.beginPath();x.moveTo(a,0);x.lineTo(0,-28);x.lineTo(-a,0);x.stroke();
 x.lineWidth=17;x.beginPath();x.moveTo(0,-30);x.lineTo(0,-54);x.stroke();
 x.beginPath();x.arc(0,-70,8,0,7);x.fill();
 x.lineWidth=2;x.beginPath();x.moveTo(6,-48);x.lineTo(6,-90);x.stroke();
 x.shadowColor=x.strokeStyle=p.u;x.shadowBlur=14;x.beginPath();x.arc(6,-78,30,Math.PI,0);x.closePath();x.fill();x.stroke();x.restore();
}
function frame(t){
 const s=still.matches?0:Math.min((t-last)/1000,.05);last=t;
 x.drawImage(back,0,0,W,H);
 for(const p of people){p.x+=p.v*s;p.p+=Math.abs(p.v)*s*.18;if(p.x>W+50)p.x=-50;if(p.x<-50)p.x=W+50;person(p)}
 x.strokeStyle='#bcd4ff66';x.lineWidth=1;x.beginPath();
 for(const d of drops){d.y+=d.v*s;d.x-=d.v*s*.15;if(d.y>H){d.y=-30;d.x=R(0,W+100)}x.moveTo(d.x,d.y);x.lineTo(d.x-d.l*.15,d.y+d.l)}
 x.stroke();requestAnimationFrame(frame);
}
let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w||Math.abs(innerHeight-H)>150){w=innerWidth;city()}});
city();requestAnimationFrame(frame);
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('seen'),io.unobserve(e.target))));
document.querySelectorAll('main section:not(.hero)').forEach(e=>{e.classList.add('rise');io.observe(e)});
})();
