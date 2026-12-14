{
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- language switch ---------- */
const NATT={'onwards':['থেকে শুরু','से आरंभ'],'until 8:30 pm':['রাত ৮:৩০ পর্যন্ত','रात 8:30 बजे तक'],'until 11:00 am':['বেলা ১১:০০ পর্যন্ত','11:00 बजे तक'],'until 1:00 pm':['দুপুর ১:০০ পর্যন্ত','दोपहर 1:00 बजे तक']};
const WRAP_OK=new Set(['SPAN','BR','B','STRONG','EM','I']);
const wrapEn=root=>{[root,...root.querySelectorAll('*')].forEach(el=>{if(el.closest('svg,script,style'))return;
  if(![...el.children].some(c=>c.classList.contains('nt')))return;
  let run=[];const flush=()=>{if(!run.length)return;if(run.every(n=>n.nodeType===3&&!n.textContent.trim())){run=[];return;}
   const sp=document.createElement('span');sp.className='en';el.insertBefore(sp,run[0]);run.forEach(n=>sp.appendChild(n));run=[];};
  [...el.childNodes].forEach(n=>{const isNat=n.nodeType===1&&(n.classList.contains('nt')||n.classList.contains('bn')||n.classList.contains('hi')||n.classList.contains('sep')||n.classList.contains('en')||n.classList.contains('vt')||n.classList.contains('to'));
   const ok=n.nodeType===3||(n.nodeType===1&&WRAP_OK.has(n.tagName)&&!isNat);
   if(ok)run.push(n);else flush();});flush();});};
let lang='nat';try{lang=localStorage.getItem('ss-lang')||'nat';}catch(e){}
const setLang=l=>{lang=l;const r=document.documentElement;r.classList.toggle('lang-en',l==='en');r.classList.toggle('lang-nat',l!=='en');
 document.querySelectorAll('.lsw button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));try{localStorage.setItem('ss-lang',l);}catch(e){}
 if(window.__scratchRepaint)window.__scratchRepaint();};
document.querySelectorAll('.lsw button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.l)));

let side=document.documentElement.dataset.side==='groom'?'groom':'bride';
let redrawM=()=>{};
/* [time, English, Bengali, Hindi, note, highlight] */
const prog={
 bride:{title:['Bengali wedding rituals','কন্যা পক্ষ','कन्या पक्ष'],days:[
  {day:'Sunday',ev:[['12:00 noon','Aiburobhat','আইবুড়োভাত','आइबुड़ो भात','onwards'],['5:30 pm','Mehendi & Sangeet','মেহেন্দি ও সঙ্গীত','मेहंदी एवं संगीत','until 8:30 pm']]},
  {day:'Monday',ev:[['8:00 am','Nandimukh','নান্দীমুখ','नांदीमुख','until 11:00 am'],['12:00 noon','Gatra Haridra / Haldi','গাত্রহরিদ্রা','गात्र हरिद्रा / हल्दी','until 1:00 pm'],['4:30 pm','Barat Agaman','বরযাত্রী আগমন','बारात आगमन',''],['5:00 pm','Ashirbad','আশীর্বাদ','आशीर्वाद',''],['5:30 pm','Marriage Ceremony','শুভ বিবাহ','शुभ विवाह','until 8:30 pm',1],['7:30 pm','Reception','প্রীতিভোজ','प्रीतिभोज','onwards']]},
  {day:'Tuesday',ev:[['9:30 am','Bor–Bou Prosthan','বর-বধূ প্রস্থান','वर-वधू प्रस्थान','']]}],
  rsvp:['Mehendi & Sangeet (Sun 21 Feb)','Gatra Haridra / Haldi (Mon 22 Feb)','Marriage Ceremony (Mon 22 Feb)','Reception (Mon 22 Feb)']}
};
const dates={Sunday:['21 February 2027','রবিবার, ২১ ফেব্রুয়ারি ২০২৭','रविवार, 21 फ़रवरी 2027'],Monday:['22 February 2027','সোমবার, ২২ ফেব্রুয়ারি ২০২৭','सोमवार, 22 फ़रवरी 2027'],Tuesday:['23 February 2027','মঙ্গলবার, ২৩ ফেব্রুয়ারি ২০২৭','मंगलवार, 23 फ़रवरी 2027']};
const nt=(c,t)=>`<span class="nt ${c}">${esc(t)}</span>`;
const tri=(b,h)=>side==='groom'?nt('hi',h)+nt('bn',b):nt('bn',b)+nt('hi',h);
const daysEl=document.getElementById('days');
const VEN={n:['at Narayana Weds, Mugma','নারায়ণা ওয়েডস, মুগমা','नारायणा वेड्स, मुगमा']};
const PT={bride:['All at Narayana Weds, Mugma','সমস্ত অনুষ্ঠান নারায়ণা ওয়েডস, মুগমায়','सभी कार्यक्रम नारायणा वेड्स, मुगमा में']};
const renderProg=k=>{const p=prog[k];
 daysEl.innerHTML=p.days.map(d=>`<article class="day"><h3>${esc(d.day)}</h3><p class="d">${esc(dates[d.day][0])}${tri(dates[d.day][1],dates[d.day][2])}</p>${d.ev.map(e=>`<div class="ev${e[5]?' main':''}">${e[0]?`<time>${esc(e[0])}</time>`:`<span class="tba">Time to be announced${tri('সময় পরে জানানো হবে','समय बाद में सूचित होगा')}</span>`}<div class="nm">${esc(e[1])}${tri(e[2],e[3])}${e[4]?`<span class="to">${esc(e[4])}${NATT[e[4]]?tri(NATT[e[4]][0],NATT[e[4]][1]):''}</span>`:''}${e[6]?`<span class="vt">${esc(VEN[e[6]][0])}${tri(VEN[e[6]][1],VEN[e[6]][2])}</span>`:''}</div></div>`).join('')}</article>`).join('');
 {const pt=document.getElementById('ptitle');pt.innerHTML=esc(PT[k][0])+tri(PT[k][1],PT[k][2]);wrapEn(pt);}wrapEn(daysEl);
 document.querySelectorAll('.ptabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.p===k));
 daysEl.setAttribute('aria-labelledby','t-'+k);};
document.querySelectorAll('.ptabs button').forEach(b=>{b.addEventListener('click',()=>renderProg(b.dataset.p));
 b.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const o=document.querySelector(`.ptabs button:not([data-p="${b.dataset.p}"])`);o.focus();renderProg(o.dataset.p);}});});
renderProg(side);
const renderChips=()=>{document.getElementById('evchips').innerHTML=prog[side].rsvp.map((v,i)=>`<label><input type="checkbox" value="${esc(v)}"${i!==1?' checked':''}> ${esc(v.replace(/ \(.*\)$/,''))}</label>`).join('');};renderChips();

const pal=s=>s==='groom'?['#f2a51b','#b3123a','#ffd23f']:['#f28c1b','#ffffff','#ffd23f'];
let C=pal(side);

/* garland */
const g=document.getElementById('garland');
const drawG=()=>{const W=g.clientWidth,H=g.clientHeight;if(!W)return;
 const n=Math.max(3,Math.round(W/220)),sw=W/n,sag=H*0.42;let out='';
 const flower=(x,y,r,i)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${C[i%3]}"/><circle cx="${(x-r*0.3).toFixed(1)}" cy="${(y-r*0.3).toFixed(1)}" r="${(r*0.45).toFixed(1)}" fill="#fff3c4" opacity=".5"/>`;
 let k=0;
 for(let s=0;s<n;s++){const x0=s*sw,steps=Math.round(sw/11);
  for(let i=0;i<=steps;i++){const t=i/steps,x=x0+t*sw,y=6+sag*4*t*(1-t);out+=flower(x,y,7,k++);}
  if(s>0){const x=x0,len=H*0.62;let st=`<g class="strand" style="animation-delay:${(s*-0.7).toFixed(1)}s">`;
   for(let y=14;y<len;y+=12)st+=flower(x,y,5.5,k++);
   st+=`<path d="M${x-7} ${len+2}h14l-3 12h-8z" fill="#e0b45a"/><circle cx="${x}" cy="${len+17}" r="2.5" fill="#e0b45a"/></g>`;out+=st;}
 }
 g.innerHTML=out+`<rect x="0" y="0" width="${W}" height="6" fill="#e0b45a"/>`;};
const roG=new ResizeObserver(drawG);roG.observe(g);


/* falling petals */
const drawPetals=()=>{const pet=document.getElementById('petals');let ph='',seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
for(let i=0;i<16;i++)ph+=`<span class="petal" style="left:${(rnd()*100).toFixed(1)}%;background:${C[i%3]};animation-duration:${(9+rnd()*8).toFixed(1)}s;animation-delay:${(-rnd()*16).toFixed(1)}s;transform:scale(${(0.7+rnd()*0.6).toFixed(2)})"></span>`;
pet.innerHTML=ph;};
drawPetals();

/* mandala behind the invitation */
let md='<g fill="none" stroke="currentColor" stroke-width=".8">';
[[24,12,20],[16,20,44],[32,14,70]].forEach(([n,l,r])=>{for(let i=0;i<n;i++){const a=i*360/n;md+=`<ellipse cx="0" cy="${-r}" rx="${(l/3).toFixed(1)}" ry="${l}" transform="rotate(${a})"/>`;}});
md+='<circle r="10"/><circle r="30"/><circle r="56"/><circle r="86"/><circle r="94" stroke-dasharray="2 4"/></g>';
document.getElementById('mandala').innerHTML='<use href="#mdArt" x="-100" y="-100" width="200" height="200"/>';

/* half mandalas peeking in at the sides of each section */
document.querySelectorAll('section.band').forEach((sec,i)=>{sec.insertAdjacentHTML('afterbegin',`<svg class="mdl ${i%2?'r':'l'}" viewBox="-100 -100 200 200" aria-hidden="true"><use href="#mdArt" x="-100" y="-100" width="200" height="200"/></svg><svg class="mdl ${i%2?'l2':'r2'}" viewBox="-100 -100 200 200" aria-hidden="true"><use href="#mdArt" x="-100" y="-100" width="200" height="200"/></svg>`);});

/* diyas in the footer */
let dy='';for(let i=0;i<9;i++){const x=30+i*62.5;dy+=`<ellipse cx="${x}" cy="46" rx="20" ry="7" fill="#c99632"/><path d="M${x-20} 44q20 14 40 0z" fill="#a8772a"/><path d="M${x} 16q9 13 0 24q-9-11 0-24z" fill="#ffd23f"/><path d="M${x} 26q4 6 0 12q-4-6 0-12z" fill="#fff3c4"/>`;}
document.getElementById('diyas').innerHTML=dy;

/* venue scene */
const drawScene=()=>{const deep=side==='groom'?'#3e0712':'#5e0f12',canopy=side==='groom'?'#7d1530':'#b3261e';
let sv='<circle cx="460" cy="90" r="40" fill="#ffe7a8" opacity=".85"/>';
sv+=`<path d="M0 230 Q150 200 300 222 T600 214 V300 H0z" fill="${deep}" opacity=".45"/><rect x="0" y="250" width="600" height="50" fill="${deep}"/>`;
sv+='<rect x="190" y="236" width="220" height="16" fill="#e0b45a"/><rect x="200" y="226" width="200" height="12" fill="#c99632"/>';
[210,380].forEach(x=>{sv+=`<rect x="${x}" y="110" width="12" height="118" fill="#e0b45a"/><rect x="${x+8}" y="110" width="4" height="118" fill="#a8772a"/>`});
sv+=`<path d="M196 116 Q300 40 404 116 Z" fill="${canopy}"/><path d="M196 116 Q300 56 404 116" fill="none" stroke="#f3d27a" stroke-width="4"/><path d="M290 62 l10 -18 10 18z" fill="#f3d27a"/>`;
for(let i=0;i<9;i++){const x=214+i*21.5;sv+=`<line x1="${x}" y1="${104-Math.sin(i/8*Math.PI)*18}" x2="${x}" y2="${150-Math.sin(i/8*Math.PI)*6}" stroke="${C[i%2?1:0]}" stroke-width="5" stroke-dasharray="5 2"/>`;}
sv+='<path d="M270 226 l30 -26 30 26z" fill="#f28c1b"/><path d="M286 210 q14 -26 28 0" fill="#ffd23f"/>';
for(let i=0;i<7;i++){const x=40+i*86;sv+=`<ellipse cx="${x}" cy="272" rx="14" ry="6" fill="#c99632"/><path d="M${x} 252 q7 10 0 16 q-7 -6 0 -16z" fill="#ffd23f"/>`;}
document.getElementById('scene').innerHTML=sv;};
drawScene();

/* mandap scene drawn at real size */
{const m=document.getElementById('mandap');if(m){
 const gold='#e0b45a',gold2='#f3d27a',dk='#a8772a';
 const drawM=()=>{const W=m.clientWidth,H=m.clientHeight;if(!W)return;m.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const mob=W<700,px=mob?10:Math.max(16,W*.07),top=W<600?150:190;let s='';
  s+=`<path d="M${px-10} ${top} Q${W/2} ${top-(W<600?120:230)} ${W-px+10} ${top} Z" fill="${gold}"/><path d="M${px-10} ${top} Q${W/2} ${top-(W<600?100:200)} ${W-px+10} ${top}" fill="none" stroke="${gold2}" stroke-width="5"/>`;
  s+=`<rect x="${px-10}" y="${top}" width="${W-2*px+20}" height="20" fill="${dk}"/>`;
  const n=Math.round((W-2*px)/46);for(let i=0;i<n;i++){const w=(W-2*px)/n,x=px+i*w;s+=`<path d="M${x.toFixed(1)} ${top+20} q${(w/2).toFixed(1)} 22 ${w.toFixed(1)} 0" fill="none" stroke="${gold2}" stroke-width="3"/>`;}
  {const pw=mob?22:Math.min(66,W*.05);
   [px,W-px-pw].forEach(x=>{s+=`<rect x="${x}" y="${top+20}" width="${pw}" height="${H-top-110}" fill="${gold}"/><rect x="${x+pw*.66}" y="${top+20}" width="${pw*.34}" height="${H-top-110}" fill="${dk}"/><rect x="${x-(mob?4:12)}" y="${H-96}" width="${pw+(mob?8:24)}" height="22" fill="${dk}"/>`;
    for(let y=top+60;y<H-110;y+=60)s+=`<rect x="${x+(mob?4:6)}" y="${y}" width="${pw-(mob?8:12)}" height="5" fill="${dk}" opacity=".6"/>`;});
   const ns=mob?2:5,gp=mob?10:13,rr=mob?4.3:5.5;for(let k=0;k<ns;k++){const len=Math.max(80,(H-top-160)*((mob?0.42:0.62)-k*.1));[px+pw+(mob?8:12)+k*gp,W-px-pw-(mob?8:12)-k*gp].forEach(x=>{for(let y=top+30;y<top+30+len;y+=(mob?10:12))s+=`<circle cx="${x}" cy="${y}" r="${rr}" fill="${C[(k+Math.round(y/12))%3]}"/>`;});}}
  s+=`<rect x="0" y="${H-74}" width="${W}" height="74" fill="#000" opacity=".22"/><rect x="${px-20}" y="${H-78}" width="${W-2*px+40}" height="8" fill="${gold2}"/>`;
  const nd=Math.max(4,Math.round(W/110));for(let i=0;i<nd;i++){const x=(i+.5)*W/nd;s+=`<ellipse cx="${x}" cy="${H-30}" rx="18" ry="6" fill="#c99632"/><path d="M${x-18} ${H-32}q18 13 36 0z" fill="#a8772a"/><path d="M${x} ${H-58}q8 12 0 22q-8-10 0-22z" fill="#ffd23f"/>`;}
  m.innerHTML=s;};
 redrawM=drawM;const roM=new ResizeObserver(drawM);roM.observe(m);}}

/* countdown */
const target=new Date('2027-02-22T17:30:00+05:30').getTime();
const tick=()=>{let ms=Math.max(0,target-Date.now());const d=Math.floor(ms/864e5);ms-=d*864e5;const h=Math.floor(ms/36e5);ms-=h*36e5;const m=Math.floor(ms/6e4);ms-=m*6e4;const sec=Math.floor(ms/1e3);
 document.getElementById('cd').textContent=d;document.getElementById('ch').textContent=h;document.getElementById('cm').textContent=m;document.getElementById('cs').textContent=sec;};
tick();setInterval(tick,1000);

/* copy buttons */
document.querySelectorAll('.cp').forEach(b=>b.addEventListener('click',async()=>{const box=(b.closest('.details')||b.closest('.pay')||document).querySelector('.cpmsg')||{};
 try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copied';b.classList.add('done');box.textContent='';setTimeout(()=>{b.textContent='Copy';b.classList.remove('done')},1800);}
 catch(e){box.textContent='Copy was blocked. Press and hold the text to copy it.';}}));

/* RSVP */
const f=document.getElementById('form'),out=document.getElementById('out'),msg=document.getElementById('msg'),err=document.getElementById('err'),evs=document.getElementById('evs');
const rn=document.getElementById('rn'),rg=document.getElementById('rg'),rmsg=document.getElementById('rmsg');
const KEY='ss-rsvp';
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s){rn.value=s.n||'';rg.value=s.g||2;rmsg.value=s.m||'';}}catch(e){}
const sync=()=>{const yes=f.querySelector('input[name=att]:checked').value==='yes';evs.disabled=!yes;evs.style.display=yes?'':'none';f.classList.toggle('away',!yes);};
f.addEventListener('change',sync);sync();
f.addEventListener('input',()=>{try{localStorage.setItem(KEY,JSON.stringify({n:rn.value,g:rg.value,m:rmsg.value}))}catch(e){}});
f.addEventListener('submit',e=>{e.preventDefault();err.textContent='';
 const name=rn.value.trim();if(!name){err.textContent='Please add your name.';rn.focus();return;}
 const yes=f.querySelector('input[name=att]:checked').value==='yes';
 const n=Math.min(20,Math.max(1,parseInt(rg.value,10)||1));
 const picked=[...evs.querySelectorAll('input:checked')].map(i=>i.value);
 const couple=side==='groom'?'Satyam & Sristi':'Sristi & Satyam';
 let t=`${side==='groom'?'Pranam!':'Nomoskar!'} This is ${name}.\n`;
 if(yes){t+=`We are delighted to attend ${couple}'s wedding: ${n} ${n===1?'guest':'guests'}.\n`;if(picked.length)t+=`Events: ${picked.join(', ')}.\n`;}
 else t+=`We are sorry we cannot attend ${couple}'s wedding, and send our love and blessings from afar through shagun.\n`;
 if(rmsg.value.trim())t+=`\nMessage for the couple: ${rmsg.value.trim()}\n`;
 msg.textContent=t;out.classList.add('on');{const w=document.getElementById('waSend');w.href='https://wa.me/919002023634?text='+encodeURIComponent(t);w.textContent='Send on WhatsApp to the Chakrabortty family';}document.getElementById('copied').textContent='';});
document.getElementById('copy').addEventListener('click',async()=>{const c=document.getElementById('copied');
 try{await navigator.clipboard.writeText(msg.textContent);c.textContent='Copied. Paste it into WhatsApp to send to the family.';}
 catch(e){c.textContent='Copy was blocked. Select the text above and copy it.';}});
/* masked bank details: eye button shows / hides */
document.querySelectorAll('.eye').forEach(b=>b.addEventListener('click',()=>{const v=b.previousElementSibling,on=b.getAttribute('aria-pressed')!=='true';
 v.textContent=on?v.dataset.real:v.dataset.mask;v.classList.toggle('masked',!on);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',(on?'Hide ':'Show ')+b.getAttribute('aria-label').replace(/^(Show|Hide) /,''));b.title=on?'Hide':'Show';}));
/* shagun switch */
const showPay=k=>{document.querySelectorAll('.pays .pay').forEach(p=>{p.hidden=!p.classList.contains(k==='groom'?'og':'ob');});
 document.querySelectorAll('.stabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.g===k));};
document.querySelectorAll('.stabs button').forEach(b=>b.addEventListener('click',()=>showPay(b.dataset.g)));
showPay(side);
/* envelope */
const env=document.getElementById('env');
if(env){document.documentElement.classList.add('locked');
 const openEnv=()=>{if(env.classList.contains('open'))return;env.classList.add('open');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(()=>{env.classList.add('gone');document.documentElement.classList.remove('locked');},reduce?50:1700);
  setTimeout(()=>{env.remove();},reduce?600:2500);};
 document.getElementById('envBtn').addEventListener('click',openEnv);
 env.addEventListener('keydown',e=>{if(e.key==='Escape')openEnv();});
}

/* ---------- scratch to reveal the date ---------- */
{const sc=document.querySelector('.scratch');if(sc){const cv=sc.querySelector('canvas'),cx=cv.getContext('2d');let done=false,drawing=false,last=null,cnt=0;
 const paint=()=>{if(done)return;const r=sc.getBoundingClientRect(),dpr=window.devicePixelRatio||1;if(!r.width)return;cv.width=r.width*dpr;cv.height=r.height*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
  cx.globalCompositeOperation='source-over';const g=cx.createLinearGradient(0,0,r.width,r.height);g.addColorStop(0,'#f6dc8e');g.addColorStop(.5,'#d9a53a');g.addColorStop(1,'#f3d27a');
  cx.fillStyle=g;cx.fillRect(0,0,r.width,r.height);let s=11;const rnd=()=>(s=s*16807%2147483647)/2147483647;
  for(let i=0;i<70;i++){cx.fillStyle=`rgba(255,255,255,${(0.2+rnd()*0.5).toFixed(2)})`;cx.beginPath();cx.arc(rnd()*r.width,rnd()*r.height,0.6+rnd()*1.6,0,7);cx.fill();}
  cx.fillStyle='#5a2a0a';cx.textAlign='center';cx.textBaseline='middle';
  const side=document.documentElement.dataset.side,nat=document.documentElement.classList.contains('lang-nat');
  const t1=nat?(side==='groom'?'तारीख़ जानने के लिए खुरचें':'তারিখ জানতে ঘষুন'):'Scratch to reveal the date';
  cx.font=`600 ${Math.max(12,Math.min(20,r.width/17))}px ${nat?(side==='groom'?'"Noto Serif Devanagari"':'"Noto Serif Bengali"'):'Lora'}, Georgia, serif`;cx.fillText('✦ '+t1+' ✦',r.width/2,r.height/2);sc.classList.add('ready');};
 window.__scratchRepaint=paint;
 const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top];};
 const check=()=>{const w=cv.width,h=cv.height;if(!w)return;const d=cx.getImageData(0,0,w,h).data;let clear=0,tot=0;for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8){tot++;if(d[(y*w+x)*4+3]<40)clear++;}
  if(clear/tot>0.45)reveal();};
 const reveal=()=>{if(done)return;done=true;sc.classList.add('revealed');setTimeout(()=>cv.remove(),700);};
 const scr=(a,b)=>{cx.globalCompositeOperation='destination-out';cx.lineCap='round';cx.lineWidth=40;cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.stroke();};
 cv.addEventListener('pointerdown',e=>{drawing=true;last=pos(e);scr(last,last);try{cv.setPointerCapture(e.pointerId)}catch(_){} });
 cv.addEventListener('pointermove',e=>{if(!drawing)return;const p=pos(e);scr(last,p);last=p;if(++cnt%6===0)check();});
 ['pointerup','pointercancel','pointerleave'].forEach(t=>cv.addEventListener(t,()=>{if(drawing){drawing=false;check();}}));
 cv.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();reveal();}});
 const roS=new ResizeObserver(paint);roS.observe(sc);paint();
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(paint);}}

/* scroll reveal + gentle motion */
(function(){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){window.__reveal=function(){};return;}
  document.documentElement.classList.add('anim');
  const count=b=>{const n=parseInt(b.textContent,10);if(!n)return;const t0=performance.now();const step=t=>{const k=Math.min(1,(t-t0)/1300);b.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)};b.textContent='0';requestAnimationFrame(step)};
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;el.classList.add('in');io.unobserve(el);if(el.classList.contains('yrs'))count(el.querySelector('b'))}),{rootMargin:'0px 0px -8% 0px',threshold:.1});
  const SEL='.pol,.band .orn,.band h2,.band .tag,.band .sub,.invites > p,.person,.portrait,.pf,.sphoto,.yrs,.ap,.aend,.sdframe,.sdcap,.ev,.fcard,.vcard,.contacts > *,#shagun .wrap > *:not(.orn):not(h2):not(.tag):not(.sub),.scratch';
  window.__reveal=function(){let i=0,prev=null;document.querySelectorAll(SEL).forEach(el=>{if(el.dataset.rv)return;el.dataset.rv='1';el.classList.add('rv');const p=el.parentElement;i=(p===prev)?i+1:0;prev=p;el.style.setProperty('--d',Math.min(i,6)*110+'ms');io.observe(el)})};
  window.__reveal();
})();

/* extra delight: progress bar, countdown flip, twinkles, rising hearts, tap sparkles */
(function(){
  if(!document.documentElement.classList.contains('anim'))return;
  const bar=document.createElement('div');bar.className='sprog';document.body.appendChild(bar);
  const upd=()=>{const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')'};
  addEventListener('scroll',upd,{passive:true});upd();
  ['cd','ch','cm','cs'].forEach(id=>{const b=document.getElementById(id);if(!b)return;let last=b.textContent;
    new MutationObserver(()=>{if(b.textContent===last)return;last=b.textContent;b.classList.remove('tk');void b.offsetWidth;b.classList.add('tk')}).observe(b,{childList:true,characterData:true,subtree:true})});
  const R=(a,b)=>a+Math.random()*(b-a);
  document.querySelectorAll('.sphoto,.sdframe,.duo').forEach(box=>{for(let i=0;i<7;i++){const t=document.createElement('span');t.className='tw';t.textContent='✦';t.setAttribute('aria-hidden','true');
    const side=i%2;t.style.left=(side?R(88,96):R(2,9))+'%';t.style.top=R(4,90)+'%';t.style.setProperty('--s',R(10,20)+'px');t.style.setProperty('--t',R(2.4,4.2)+'s');t.style.setProperty('--dl',R(0,4)+'s');box.appendChild(t)}});
  const ab=document.querySelector('.about');
  if(ab){const ch=['❤','✿','❀','♥'];for(let i=0;i<10;i++){const f=document.createElement('span');f.className='flo';f.setAttribute('aria-hidden','true');f.textContent=ch[i%ch.length];
    f.style.left=R(2,96)+'%';f.style.setProperty('--s',R(12,24)+'px');f.style.setProperty('--t',R(12,22)+'s');f.style.setProperty('--dl',(-R(0,20))+'s');f.style.setProperty('--x',R(-40,40)+'px');ab.appendChild(f)}}
  let live=0;const cols=['#e8b64a','#f6d77c','#c8102e','#ff8fa3','#fff2c6'],glyph=['✦','✧','•','♥','✿'];
  addEventListener('pointerdown',e=>{if(live>15)return;for(let i=0;i<5;i++){const p=document.createElement('span');p.className='spk';p.textContent=glyph[i%glyph.length];
    const a=Math.PI*2*i/5+R(-.3,.3),d=R(14,30);p.style.left=e.clientX+'px';p.style.top=e.clientY+'px';
    p.style.setProperty('--dx',Math.cos(a)*d+'px');p.style.setProperty('--dy',Math.sin(a)*d+'px');p.style.setProperty('--r',R(-60,60)+'deg');
    p.style.setProperty('--c',cols[i%cols.length]);p.style.setProperty('--s',R(7,11)+'px');document.body.appendChild(p);live++;
    p.addEventListener('animationend',()=>{p.remove();live--})}},{passive:true});
})();

/* gallery lightbox with prev/next + swipe */
(function(){const d=document.querySelector('.mbox');if(!d||!d.showModal)return;const im=d.querySelector('img'),cap=d.querySelector('.mcap');
  const cards=[...document.querySelectorAll('.pol')];let i=0;
  const show=k=>{i=(k+cards.length)%cards.length;const c=cards[i],src=c.querySelector('img');im.src=src.src;im.alt=src.alt;cap.innerHTML=c.querySelector('figcaption').innerHTML;im.style.animation='none';void im.offsetWidth;im.style.animation=''};
  cards.forEach((c,k)=>c.querySelector('.polb').addEventListener('click',()=>{show(k);d.showModal()}));
  d.querySelector('.mx').onclick=()=>d.close();d.querySelector('.mprev').onclick=e=>{e.stopPropagation();show(i-1)};d.querySelector('.mnext').onclick=e=>{e.stopPropagation();show(i+1)};
  d.addEventListener('click',e=>{if(e.target===d)d.close()});
  d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
  let x0=null;d.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});d.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)show(i+(dx<0?1:-1));x0=null});
})();

/* interactive: 3D tilt, double-tap love, countdown confetti, blessing shower */
(function(){
  const anim=document.documentElement.classList.contains('anim');
  const R=(a,b)=>a+Math.random()*(b-a);
  if(anim&&matchMedia('(hover:hover)').matches){
    const tilt=(el,t,max)=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.setProperty('--ty',(x*max).toFixed(2)+'deg');t.style.setProperty('--tx',(-y*max).toFixed(2)+'deg');t.classList.add('tlt')});
      el.addEventListener('pointerleave',()=>{t.style.setProperty('--tx','0deg');t.style.setProperty('--ty','0deg');t.classList.remove('tlt')})};
    document.querySelectorAll('.sphoto,.sdframe').forEach(el=>tilt(el,el,10));
    document.querySelectorAll('.pol').forEach(el=>tilt(el,el,12));
    document.querySelectorAll('.fcard,.vcard').forEach(el=>tilt(el,el,5));
    document.querySelectorAll('.portrait').forEach(el=>{const im=el.querySelector('img');if(im)tilt(el,im,14)});
  }
  const love=(box,x,y)=>{if(!anim)return;const h=document.createElement('span');h.className='hpop';h.textContent='❤';h.setAttribute('aria-hidden','true');
    h.style.setProperty('--x',x+'px');h.style.setProperty('--y',y+'px');box.appendChild(h);h.addEventListener('animationend',()=>h.remove());
    for(let i=0;i<6;i++){const s=document.createElement('span');s.className='hpop';s.textContent='♥';s.style.setProperty('--s',R(18,30)+'px');s.style.setProperty('--x',(x+R(-70,70))+'px');s.style.setProperty('--y',(y+R(-50,50))+'px');s.style.animationDelay=R(.05,.35)+'s';box.appendChild(s);s.addEventListener('animationend',()=>s.remove())}};
  document.querySelectorAll('.sphoto,.sdframe,.portrait,.pf').forEach(box=>{let last=0,lx=0,ly=0;
    if(getComputedStyle(box).position==='static')box.style.position='relative';
    box.addEventListener('pointerup',e=>{const now=Date.now(),r=box.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
      if(now-last<320&&Math.hypot(x-lx,y-ly)<40){love(box,x,y);last=0}else{last=now;lx=x;ly=y}});
    box.addEventListener('dblclick',e=>e.preventDefault())});
  const cols=['#e8b64a','#c8102e','#ff8fa3','#2e9d5b','#f39c12','#fff2c6','#8e44ad'];
  const confetti=(cx,cy,n)=>{if(!anim)return;for(let i=0;i<n;i++){const c=document.createElement('span');c.className='cf';const a=R(Math.PI*1.05,Math.PI*1.95),d=R(60,200);
    c.style.left=cx+'px';c.style.top=cy+'px';c.style.setProperty('--dx',Math.cos(a)*d+'px');c.style.setProperty('--dy',Math.sin(a)*d+'px');c.style.setProperty('--r',R(-540,540)+'deg');c.style.setProperty('--c',cols[i%cols.length]);c.style.animationDuration=R(1.2,2)+'s';
    document.body.appendChild(c);c.addEventListener('animationend',()=>c.remove())}};
  document.querySelectorAll('.count div').forEach(d=>d.addEventListener('click',e=>{const r=d.getBoundingClientRect();confetti(r.left+r.width/2,r.top+r.height/2,28)}));
  const btn=document.querySelector('.blessbtn'),toast=document.querySelector('.btoast');let busy=false,tt;
  if(btn)btn.addEventListener('click',()=>{const r=btn.getBoundingClientRect();confetti(r.left+r.width/2,r.top,22);
    if(toast){toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),2600)}
    if(!anim||busy)return;busy=true;setTimeout(()=>busy=false,1500);
    const g=['🌸','🌼','✿','❀','🌺','✿'],pc=['#ff8fa3','#f39c12','#e8b64a','#c8102e','#ffb3c1','#f6d77c'];
    for(let i=0;i<38;i++){const p=document.createElement('span');p.className='pet2';p.setAttribute('aria-hidden','true');p.textContent=g[i%g.length];
      p.style.setProperty('--x',R(0,100)+'vw');p.style.setProperty('--s',R(16,30)+'px');p.style.setProperty('--c',pc[i%pc.length]);p.style.setProperty('--t',R(3.2,5.5)+'s');p.style.setProperty('--dl',R(0,1.4)+'s');p.style.setProperty('--sw',R(-60,60)+'px');
      document.body.appendChild(p);p.addEventListener('animationend',()=>p.remove())}});
})();

wrapEn(document.body);setLang(lang);
/* curtain valance garland */
{const cg=document.getElementById('cGarland');if(cg){const W=cg.clientWidth||innerWidth,H=110;cg.setAttribute('viewBox',`0 0 ${W} ${H}`);let o='';const n=Math.max(3,Math.round(W/200)),sw=W/n;
 for(let s=0;s<n;s++)for(let i=0;i<=Math.round(sw/12);i++){const t=i/Math.round(sw/12),x=s*sw+t*sw,y=20+44*4*t*(1-t);o+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6.5" fill="${C[i%3]}"/>`;}
 cg.innerHTML=o;}}

/* whole-site side switch */
const swapLang=()=>{const want=side==='groom'?'hi':'bn',other=want==='hi'?'bn':'hi';
 document.querySelectorAll('body .'+other).forEach(a=>{if(a.classList.contains(want)||!a.parentNode)return;let n=a.nextSibling,mid=null;
  if(n&&n.nodeType===3&&n.textContent.trim()==='·'){mid=n;n=n.nextSibling}else if(n&&n.nodeType===1&&n.classList.contains('sep')){mid=n;n=n.nextSibling}
  if(n&&n.nodeType===1&&n.classList.contains(want)&&!n.classList.contains(other)){a.parentNode.insertBefore(n,a);if(mid)a.parentNode.insertBefore(mid,a);}});};
const flip={set textContent(v){},addEventListener(){}};
const setSide=(s,first)=>{side=s;document.documentElement.dataset.side=s;C=pal(s);swapLang();renderProg(s);renderChips();if(window.__scratchRepaint)window.__scratchRepaint();if(window.__reveal)window.__reveal();showPay(s);drawG();drawPetals();drawScene();redrawM();sync();
 document.querySelectorAll('.sideswitch button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===s));
 flip.textContent=s==='groom'?"⇄ See Bride's side":"⇄ See Groom's side";
 };
document.querySelectorAll('.sideswitch button').forEach(b=>b.addEventListener('click',()=>setSide(b.dataset.s)));
flip.addEventListener('click',()=>setSide(side==='groom'?'bride':'groom'));
setSide(side,true);
}

/* ---------- background music ---------- */
(()=>{const a=document.getElementById('bgm'),b=document.getElementById('musicBtn');if(!a||!b)return;
 const VOL=.55;let want=true,fadeT;try{want=localStorage.getItem('ss-music')!=='off';}catch(e){}
 const ui=on=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Pause music':'Play music');};
 const fade=(to,ms,done)=>{clearInterval(fadeT);const from=a.volume,st=performance.now();fadeT=setInterval(()=>{const k=Math.min(1,(performance.now()-st)/ms);a.volume=from+(to-from)*k;if(k>=1){clearInterval(fadeT);done&&done();}},40);};
 const play=()=>{a.volume=0;const p=a.play();if(p)p.then(()=>{ui(true);fade(VOL,1800);}).catch(()=>ui(false));else{ui(true);fade(VOL,1800);}};
 const stop=()=>{ui(false);fade(0,500,()=>a.pause());};
 b.addEventListener('click',()=>{if(a.paused||!b.classList.contains('on')){want=true;play();}else{want=false;stop();}try{localStorage.setItem('ss-music',want?'on':'off');}catch(e){}});
 /* start with the curtain (a tap is needed before browsers allow sound) */
 const env=document.getElementById('env'),eb=document.getElementById('envBtn');
 const start=()=>{if(want&&a.paused)play();};
 if(eb)eb.addEventListener('click',start);
 if(env)env.addEventListener('keydown',e=>{if(e.key==='Escape')start();});
 if(!env){const once=()=>{start();removeEventListener('pointerdown',once);};addEventListener('pointerdown',once);}
 /* pause while the tab is hidden, resume on return */
 let wasOn=false;document.addEventListener('visibilitychange',()=>{if(document.hidden){wasOn=!a.paused;if(wasOn)a.pause();}else if(wasOn&&want){a.play().catch(()=>{});}});
 a.addEventListener('pause',()=>{if(!document.hidden)ui(false);});a.addEventListener('play',()=>ui(true));
})();

/* ---------- shagun: one-tap UPI app links ---------- */
(()=>{const ua=navigator.userAgent,isAnd=/Android/i.test(ua),isIOS=/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),mobile=isAnd||isIOS;
 const PKG={phonepe:'com.phonepe.app',gpay:'com.google.android.apps.nbu.paisa.user',paytm:'net.one97.paytm',amazon:'in.amazon.mShop.android.shopping',bhim:'in.org.npci.upiapp'};
 const IOS={phonepe:'phonepe://pay',gpay:'gpay://upi/pay',paytm:'paytmmp://pay',bhim:'bhim://pay'};
 const nat=()=>document.documentElement.classList.contains('lang-nat'),bn=()=>document.documentElement.dataset.side!=='groom';
 const T=(en,b,h)=>!nat()?en:(bn()?b:h);
 document.querySelectorAll('.qpay').forEach(q=>{
  const upi=q.dataset.upi,pn=q.dataset.pn,msg=q.querySelector('.qp-msg'),inp=q.querySelector('.qp-other input');let amt='';
  const chips=q.querySelectorAll('.qp-amt');
  chips.forEach(c=>c.addEventListener('click',()=>{const on=c.getAttribute('aria-pressed')!=='true';chips.forEach(x=>x.setAttribute('aria-pressed','false'));
   c.setAttribute('aria-pressed',on);amt=on?c.dataset.a:'';inp.value='';refresh();}));
  inp.addEventListener('input',()=>{chips.forEach(x=>x.setAttribute('aria-pressed','false'));const v=Math.floor(+inp.value);amt=v>0&&v<=100000?String(v):'';refresh();});
  const qs=()=>{const p=new URLSearchParams({pa:upi,pn:pn,cu:'INR',tn:'Shagun for Sristi & Satyam'});if(amt)p.set('am',amt+'.00');return p.toString().replace(/\+/g,'%20').replace(/%40/g,'@');};
  const refresh=()=>q.querySelectorAll('.qp-app').forEach(a=>{a.href=link(a.dataset.app)});
  const link=k=>{const s=qs();
   if(isAnd&&PKG[k])return 'intent://pay?'+s+'#Intent;scheme=upi;package='+PKG[k]+';end';
   if(isIOS&&IOS[k])return IOS[k]+'?'+s;
   return 'upi://pay?'+s;};
  q.querySelectorAll('.qp-app').forEach(a=>{
   const upd=()=>{a.href=link(a.dataset.app)};upd();
   a.addEventListener('pointerdown',upd);a.addEventListener('focus',upd);
   a.addEventListener('click',e=>{upd();const L=a.dataset.label;
    if(!mobile){e.preventDefault();msg.textContent=T('Please open this invitation on your phone to pay with '+L+', or scan the QR code below.',
      L+' দিয়ে পাঠাতে আমন্ত্রণটি ফোনে খুলুন, অথবা নিচের QR কোডটি স্ক্যান করুন।',L+' से भेजने के लिए यह निमंत्रण फ़ोन पर खोलें, या नीचे दिया QR कोड स्कैन करें।');return;}
    msg.textContent=T('Opening '+L+'… thank you for your blessings 🙏',L+' খোলা হচ্ছে… আপনার আশীর্বাদের জন্য ধন্যবাদ 🙏',L+' खुल रहा है… आपके आशीर्वाद के लिए धन्यवाद 🙏');
    clearTimeout(a._t);a._t=setTimeout(()=>{if(!document.hidden)msg.textContent=T('If '+L+' did not open, it may not be installed — try another app or scan the QR code.',
      L+' না খুললে হয়তো অ্যাপটি ফোনে নেই — অন্য অ্যাপ ব্যবহার করুন বা QR কোড স্ক্যান করুন।',L+' न खुले तो शायद ऐप फ़ोन में नहीं है — कोई और ऐप आज़माएँ या QR कोड स्कैन करें।');},2500);});
  });
 });
})();

/* ---------- video invitation ---------- */
(()=>{const v=document.getElementById('invVideo');if(!v)return;const fr=v.closest('.vframe'),pb=document.getElementById('vPlay'),bgm=document.getElementById('bgm');
 let musicWas=false;
 pb.addEventListener('click',()=>{v.play().catch(()=>{});});
 v.addEventListener('play',()=>{fr.classList.add('playing');if(bgm&&!bgm.paused){musicWas=true;bgm.pause();}});
 const back=()=>{fr.classList.remove('playing');if(musicWas&&bgm){musicWas=false;bgm.play().catch(()=>{});}};
 v.addEventListener('pause',()=>{if(!v.seeking)back();});v.addEventListener('ended',back);
 /* share: the video file itself where the phone allows it, otherwise a WhatsApp message with the link */
 const sh=document.getElementById('vShare');
 if(sh){const page=location.protocol.startsWith('http')?location.href.split('#')[0]+'#video':'';
  const text='Sristi weds Satyam · Monday, 22 February 2027 · Narayana Weds, Mugma. Please watch our wedding video invitation'+(page?': '+page:'.');
  sh.href='https://wa.me/?text='+encodeURIComponent(text);
  sh.addEventListener('click',async e=>{
   if(!navigator.canShare||!location.protocol.startsWith('http'))return;  /* fall back to the wa.me link */
   e.preventDefault();sh.setAttribute('aria-busy','true');
   try{const r=await fetch('video/bride-wedding-invitation.mp4');const b=await r.blob();
    const f=new File([b],'Sristi-weds-Satyam_Video-Invitation.mp4',{type:'video/mp4'});
    if(navigator.canShare({files:[f]}))await navigator.share({files:[f],text});
    else location.href=sh.href;}
   catch(err){if(err&&err.name!=='AbortError')location.href=sh.href;}
   finally{sh.removeAttribute('aria-busy');}});}
})();