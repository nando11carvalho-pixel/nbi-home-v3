/* NBI, draft home, version 3. The symbol runs the page.
   1. The page opens on the symbol alone, breathing. A click or a scroll flies the camera into the symbol's long piece; a short introduction to NBI is inside it.
   2. Each later section calls one piece out of the small symbol in the header. The piece flies down with the page
      and turns into what the section shows: a path, a window, a portrait, a dark room, a call button.
   3. At the foot the five pieces come back together. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=v=>v*v*(3-2*v),mix=(a,b,t)=>a+(b-a)*t;
document.documentElement.classList.add(calm?'calm':'fly');
{
const N=200,U=[322.7,310.8],page=$('.page'),svg=$('.pieces'),map=$('.map'),slots=$$('.map path'),out=$$('.pieces path');
const hero=$('.hero'),stage=$('.stage'),sym=$('.sym'),comp=$('.comp'),portal=$('.portal path'),inside=$('.inside');
const secs=['.care','.ranch','.people','.film','.start'].map(s=>$(s)),names=['Care','NBI Ranch','People','Film','Contact'];
const stops=$$('.stop'),win=$('.window'),face=$('.people figure img'),room=$('.room'),dial=$('.dial'),foot=$('.fmark');

/* shapes are lists of N points, so any one can turn into any other */
const base=slots.map(p=>{const L=p.getTotalLength();return Array.from({length:N},(_,i)=>{const q=p.getPointAtLength(L*i/N);return[q.x,q.y]})});
const area=p=>p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1]},0);
base.forEach((p,i)=>{if(area(p)<0)base[i]=p.reverse()});
const box=base.map(p=>{const x=p.map(q=>q[0]),y=p.map(q=>q[1]),a=Math.min(...x),b=Math.max(...x),c=Math.min(...y),d=Math.max(...y);return{x:(a+b)/2,y:(c+d)/2,w:b-a,h:d-c}});
const at=(i,cx,cy,h)=>{const b=box[i],k=h/b.h;return base[i].map(p=>[cx+(p[0]-b.x)*k,cy+(p[1]-b.y)*k])};
const inMark=(i,r)=>base[i].map(p=>[r.x+p[0]*r.w/U[0],r.y+p[1]*r.h/U[1]]);
const even=v=>{const n=v.length,l=[0];for(let i=0;i<n;i++){const a=v[i],b=v[(i+1)%n];l.push(l[i]+Math.hypot(b[0]-a[0],b[1]-a[1]))}const o=[];let j=0;for(let i=0;i<N;i++){const d=l[n]*i/N;while(l[j+1]<d)j++;const a=v[j],b=v[(j+1)%n],t=(d-l[j])/((l[j+1]-l[j])||1);o.push([mix(a[0],b[0],t),mix(a[1],b[1],t)])}return area(o)<0?o.reverse():o};
const rect=(x,y,w,h,r=[0,0,0,0])=>{const v=[],c=[[x+r[0],y+r[0],r[0],180],[x+w-r[1],y+r[1],r[1],270],[x+w-r[2],y+h-r[2],r[2],0],[x+r[3],y+h-r[3],r[3],90]];for(const[a,b,q,s]of c)for(let i=0;i<=24;i++){const t=(s+i*90/24)*Math.PI/180;v.push([a+q*Math.cos(t),b+q*Math.sin(t)])}return even(v)};
const circle=(x,y,r)=>Array.from({length:N},(_,i)=>[x+r*Math.cos(i/N*2*Math.PI),y+r*Math.sin(i/N*2*Math.PI)]);
/* start each target where the piece starts, so the outline does not twist on the way */
const align=(from,to)=>{const c=p=>[p.reduce((s,q)=>s+q[0],0)/N,p.reduce((s,q)=>s+q[1],0)/N],s=p=>{const m=c(p),k=Math.max(...p.map(q=>Math.hypot(q[0]-m[0],q[1]-m[1])));return p.map(q=>[(q[0]-m[0])/k,(q[1]-m[1])/k])};const a=s(from),b=s(to);let best=1e9,o=0;for(let k=0;k<N;k+=2){let d=0;for(let i=0;i<N;i+=5){const q=b[(i+k)%N];d+=(a[i][0]-q[0])**2+(a[i][1]-q[1])**2}if(d<best){best=d;o=k}}return o};
const turn=(p,o)=>o?p.slice(o).concat(p.slice(0,o)):p;
const blend=(a,b,t)=>a.map((p,i)=>[mix(p[0],b[i][0],t),mix(p[1],b[i][1],t)]);
const arc=(a,b,c,t)=>{const u=(1-t)**2,v=2*t*(1-t),w=t*t;return a.map((p,i)=>[u*p[0]+v*b[i][0]+w*c[i][0],u*p[1]+v*b[i][1]+w*c[i][1]])};
const dstr=p=>'M'+p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')+'Z';
const poly=(p,x,y)=>`polygon(${p.map(q=>(q[0]-x).toFixed(1)+'px '+(q[1]-y).toFixed(1)+'px').join(',')})`;

let vw,vh,small,G,curve,off={},ink=['#a792e4','#a792e4','#b3a3e6','#231a38','#ffffff'];
const doc=e=>{const r=e.getBoundingClientRect(),p=page.getBoundingClientRect();return{x:r.left-p.left,y:r.top-p.top,w:r.width,h:r.height}};
const ribbon=g=>{const M=90,T=small?17:30,l=[],r=[],end=clamp(g,.02,1)*(curve.length-1);const pt=t=>{const i=Math.min(curve.length-2,Math.floor(t)),f=t-i;return[mix(curve[i][0],curve[i+1][0],f),mix(curve[i][1],curve[i+1][1],f)]};
  let a0,a1,P0,P1;for(let i=0;i<=M;i++){const t=end*i/M,p=pt(t),q=pt(Math.min(curve.length-1,t+.6)),o=pt(Math.max(0,t-.6)),a=Math.atan2(q[1]-o[1],q[0]-o[0]);if(!i){a0=a;P0=p}a1=a;P1=p;l.push([p[0]+T*Math.sin(a),p[1]-T*Math.cos(a)]);r.push([p[0]-T*Math.sin(a),p[1]+T*Math.cos(a)])}
  const cap=(p,a)=>Array.from({length:15},(_,i)=>{const t=a-Math.PI/2+Math.PI*(i+1)/16;return[p[0]+T*Math.cos(t),p[1]+T*Math.sin(t)]});
  return even([...l,...cap(P1,a1),...r.reverse(),...cap(P0,a0+Math.PI)])};
const target=[g=>ribbon(g),()=>{const b=doc($('.ranch'));return at(1,b.w*(small?.5:.6),b.y+vh*.5,vh*(small?.5:.66))},()=>{const b=doc(face),r=Math.min(b.w,b.h)*.42;return rect(b.x,b.y,b.w,b.h,[10,r,10,r])},()=>{const b=doc($('.film'));return circle(b.w/2,b.y+vh/2,Math.min(vw,vh)*.2)},()=>{const b=doc(dial);return circle(b.x+b.w/2,b.y+b.h/2,b.w/2)}];
const mid=()=>[.5,.42,.34,.3,.3].map(k=>vh*k*(small?.62:1));

let raf=0,tp=0,z=0,ps=[0,0,0,0,0],g=0,qr=0,qf=0,ft=0,lastOn=-1;
const build=()=>{
  if(!innerHeight||!page.clientWidth)return;vw=page.clientWidth;vh=$('.ranch .hold').offsetHeight;small=vw<=900;
  svg.setAttribute('width',vw);svg.setAttribute('height',page.scrollHeight);
  if(!calm){stage.style.minHeight='';const need=inside.firstElementChild.offsetHeight+(small?120:170);stage.style.minHeight=need>vh?need+'px':'';stage.classList.toggle('tall',need>vh);hero.style.height=stage.offsetHeight+vh+'px'}
  const s=stops.map(e=>{const r=doc(e);return[r.x,r.y]});curve=[];
  for(let i=0;i<s.length-1;i++){const A=s[Math.max(0,i-1)],B=s[i],C=s[i+1],D=s[Math.min(s.length-1,i+2)];for(let k=0;k<20;k++){const t=k/20,h=(j)=>.5*(2*B[j]+(C[j]-A[j])*t+(2*A[j]-5*B[j]+4*C[j]-D[j])*t*t+(-A[j]+3*B[j]-3*C[j]+D[j])*t**3);curve.push([h(0),h(1)])}}curve.push(s.at(-1));
  const probe=i=>align(at(i,0,0,300),i===0?ribbon(.1):target[i]());off=[0,1,2,3,4].map(probe);
  off.win=align(at(1,0,0,300),rect(0,0,vw,vh));
  // where the camera goes in: the middle of the long piece
  if(!calm){sym.style.transform='';const r=sym.getBoundingClientRect(),t=stage.getBoundingClientRect();G={x:r.left-t.left,y:r.top-t.top,w:r.width,k:r.width/U[0]};G.S=Math.hypot(vw/2,stage.offsetHeight-vh/2)/(36*G.k)}
  kick();
};
const CX=161,CY=156,root=document.documentElement;
/* the page changes colour as it goes down, and two wide fields of tone sweep behind it, slower than the page */
const tint=[['.care',[226,217,250]],['.find',[203,191,241]],['.ranch',[221,211,246]],['.people',[236,230,251]],['.events',[208,197,243]],['.film',[221,211,246]]].map(([s,c])=>[$(s),c]),[deep,light]=$$('.bgw path');
const bank=(y,k,s)=>vw*(.5+(small?.42:.34)*Math.sin(y/(vh*k)+s)+.09*Math.sin(y/(vh*k*.47)+s*2));
const sweep=()=>{const H=innerHeight,Y=scrollY,a=[],b=[];for(let i=0;i<=36;i++){const y=H*i/36;a.push(bank(y+Y*(calm?1:.7),.62,3.6).toFixed(1)+' '+y.toFixed(1));b.push(bank(y+Y*(calm?1:.45),.8,.9).toFixed(1)+' '+y.toFixed(1))}
  deep.setAttribute('d',`M${vw} 0L${a.join('L')}L${vw} ${H}Z`);light.setAttribute('d',`M0 0L${b.join('L')}L0 ${H}Z`)};
const colour=()=>{let c=[247,245,252];for(const[e,k]of tint){const w=ease(clamp((.95-e.getBoundingClientRect().top/vh)/.7));if(!w)break;c=c.map((v,i)=>mix(v,k[i],w))}root.style.setProperty('--bg',`rgb(${c.map(Math.round)})`);sweep()};
const camera=()=>{
  const e=ease(clamp(z/.82)),S=Math.exp(Math.log(G.S)*e),k=G.k*S,x0=G.x+CX*G.k,y0=G.y+CY*G.k,m=ease(clamp(z/.5)),x=mix(x0,vw/2,m),y=mix(y0,vh/2,m);
  sym.style.transform=`translate(${x-x0}px,${y-y0}px) scale(${Math.min(S,9)})`;sym.style.transformOrigin=`${CX*G.k}px ${CY*G.k}px`;
  comp.style.opacity=1-clamp((z-.3)/.22);comp.style.visibility=z>.54?'hidden':'';
  portal.setAttribute('transform',`translate(${x-CX*k} ${y-CY*k}) scale(${k})`);portal.style.opacity=clamp((z-.12)/.28);
  stage.classList.toggle('lit',z>.84);root.classList.toggle('open',z>.985);comp.style.setProperty('--amp',1-clamp(z/.12));stage.classList.toggle('moving',z>.02);stage.classList.toggle('still',z>.12);
  inside.classList.toggle('on',z>.6);map.classList.toggle('empty',z<.6);
};
const show=(i,p,fill,a=1)=>{out[i].setAttribute('d',p?dstr(p):'');out[i].setAttribute('fill',fill);out[i].style.opacity=a};
const frame=t=>{
  raf=0;if(!innerHeight||!page.clientWidth||!vh)return;const dt=Math.min(100,t-tp||16);tp=t;const sy=scrollY,L=x=>calm?1:1-Math.exp(-dt/x);
  const top=secs.map(s=>s.offsetTop+page.offsetTop-sy),max=document.documentElement.scrollHeight-innerHeight;
  const T={z:clamp(sy/vh),p:[[.74,.26],[.84,.04],[1,.3],[.82,.04],[.95,.4]].map(([a,b],i)=>calm?1:clamp((a-top[i]/vh)/(a-b))),g:calm?1:clamp((.42-top[0]/vh)/(small?.7:.42)),qr:calm?1:clamp((-top[1]/vh-.04)/.62),qf:calm?1:clamp((-top[3]/vh-.02)/.55),ft:calm?+(max-sy<vh*.6):clamp(1-(max-sy)/(vh*.6))};
  colour();
  let busy=0;const go=(v,to,s)=>{const n=v+(to-v)*L(s);if(Math.abs(to-n)<.0008)return to;busy=1;return n};
  z=go(z,T.z,70);ps=ps.map((v,i)=>go(v,T.p[i],110));g=go(g,T.g,130);qr=go(qr,T.qr,90);qf=go(qf,T.qf,90);ft=go(ft,T.ft,120);
  if(!calm)camera();
  const m=map.getBoundingClientRect(),pr=page.getBoundingClientRect(),slot={x:m.left-pr.left,y:m.top-pr.top,w:m.width,h:m.height},hs=mid();
  let active=top.reduce((a,y,i)=>y<vh*.5?i:a,-1);if(active===0&&$('.find').getBoundingClientRect().top<vh*.5)active=-1;const inEv=active===2&&$('.events').getBoundingClientRect().top<vh*.5;if(inEv)active=-1;const inMd=inEv&&$('.media').getBoundingClientRect().top<vh*.5;$('.n-ev').toggleAttribute('data-now',inEv&&!inMd);$('.n-md').toggleAttribute('data-now',inMd);
  ps.forEach((p,i)=>{
    const gone=top[i]+secs[i].offsetHeight<-40;
    if(p<=0||gone&&ft<=0){show(i);return}
    if(ft>0&&!(i===4&&ft<.02)){ // the pieces come home
      const f=ease(clamp(ft*1.45-[.2,.1,.3,0,.4][i])),F=doc(foot),e=inMark(i,F),s=inMark(i,slot);
      if(f>0||i!==4){show(i,f<=0?null:arc(s,at(i,mix(slot.x,F.x+F.w/2,.6),mix(slot.y+80,F.y+F.h/2,.5),hs[i]*.8),e,f),['#b3a3e6','#cbbff1','#ddd3f6','#ffffff','#ffffff'][i]);return}
    }
    let c=turn(target[i](g),off[i]);
    if(p<1){const s=inMark(i,slot),C=c.reduce((a,q)=>[a[0]+q[0]/N,a[1]+q[1]/N],[0,0]);c=arc(s,at(i,mix(slot.x,C[0],.75),mix(slot.y+vh*.35,C[1],.5),hs[i]),c,ease(p))}
    const real=clamp((p-.72)/.28);
    if(i===1){const b=doc($('.ranch .hold'));const full=turn(rect(0,b.y,vw,b.h),off.win),w=p<1?c:blend(turn(target[1](),off[1]).map(q=>[q[0],q[1]-doc($('.ranch')).y+b.y]),full,ease(qr));win.style.clipPath=qr===1?'none':poly(w,0,b.y);win.style.opacity=clamp((p-.35)/.4);show(i,p<1?c:null,ink[1])}
    else if(i===2){face.style.opacity=real;show(i,p<1?c:null,ink[2])}
    else if(i===3){const r=mix(Math.min(vw,vh)*.2,Math.hypot(vw,vh)/2+4,ease(qf));room.style.clipPath=`circle(${p<1?0:r}px at 50% ${vh/2}px)`;show(i,p<1?c:null,ink[3])}
    else if(i===4){dial.style.opacity=p<1?0:1;show(i,p<1?c:null,ink[4])}
    else show(i,c,ink[0]);
  });
  const home=doc(foot);
  $('.ranch').classList.toggle('open',qr>.55);$('.film').classList.toggle('open',qf>.5);
  stops.forEach((e,i)=>e.classList.toggle('on',g>=i/(stops.length-1)-.01&&ps[0]>.9));
  if(active!==lastOn){lastOn=active;slots.forEach((s,i)=>s.classList.toggle('now',i===active));$$('nav a[data-i]').forEach(a=>a.toggleAttribute('data-now',+a.dataset.i===active))}
  slots.forEach((s,i)=>s.classList.toggle('away',ft>.02&&ps[i]>0));
  if(busy)kick();
};
const kick=()=>{raf||=requestAnimationFrame(frame)};
addEventListener('scroll',kick,{passive:true});
let last='';new ResizeObserver(()=>{const k=page.scrollHeight+'x'+page.clientWidth+'x'+innerHeight;if(k!==last){last=k;build();last=page.scrollHeight+'x'+page.clientWidth+'x'+innerHeight}}).observe(page);
document.fonts?.ready.then(build);build();

/* the small symbol is a map, and links land where a section has finished opening */
const to=i=>{const s=secs[i];scrollTo({top:s.offsetTop+page.offsetTop+(calm?0:[.03,.72,.02,.64,0][i]*vh),behavior:calm?'auto':'smooth'})};
$$('[data-i]:is(nav a,.map a)').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();history.replaceState(null,'',a.getAttribute('href'));to(+a.dataset.i)}));
$('.enter').addEventListener('click',e=>{root.classList.add('signed'); // from here on the cursor is the symbol
  if(calm)inside.scrollIntoView();else scrollTo({top:vh,behavior:'smooth'});if(!e.detail)setTimeout(()=>$('h2',inside).focus({preventScroll:true}),calm?0:900)});
[['.n-ev','events'],['.n-md','media']].forEach(([a,s])=>$(a).addEventListener('click',e=>{e.preventDefault();history.replaceState(null,'','#'+s);$('.'+s).scrollIntoView({behavior:calm?'auto':'smooth'})}));
/* a link inside a picture that has not opened yet takes the page to where it opens */
[[1,'.ranch'],[3,'.film']].forEach(([i,s])=>$(s+' .in').addEventListener('focusin',()=>{if(!calm&&!$(s).classList.contains('open'))to(i)}));
/* small screens: the menu */
{const mm=$('.mm');$$('nav a').forEach(a=>{const li=document.createElement('li'),b=document.createElement('a');b.href=a.getAttribute('href');b.textContent=a.textContent;b.onclick=e=>{e.preventDefault();mm.close();a.click()};li.append(b);$('ul',mm).append(li)});
$('.mb').onclick=()=>mm.showModal();$('.cx',mm).onclick=()=>mm.close();matchMedia('(min-width:901px)').addEventListener('change',e=>e.matches&&mm.close())}
$('.ask-link').addEventListener('click',e=>{e.preventDefault();to(0)});
/* the film only plays while it is on screen, silent, and can be paused */
{const v=$('.meet video'),b=$('.vp');let held=calm;const set=()=>{b.classList.toggle('off',v.paused);b.setAttribute('aria-label',v.paused?'Play video':'Pause video')};
v.onplay=v.onpause=set;b.onclick=()=>{held=!v.paused;held?v.pause():v.play()};new IntersectionObserver(([x])=>{x.isIntersecting&&!held?v.play().catch(set):v.pause()},{threshold:.2}).observe(v);set();
/* the loop is a silent cut; the button opens the whole film, with its sound. It only downloads on that click */
const cine=$('.cine'),film=$('.cine video');let was=false;
$('.vs').onclick=()=>{was=!v.paused;v.pause();if(!film.src)film.src='https://nbiweston.com/wp-content/uploads/2026/06/NBI.mp4';cine.showModal();film.play().catch(()=>{})};
$('.cx',cine).onclick=()=>cine.close();cine.onclick=e=>{if(e.target===cine)cine.close()};film.onended=()=>cine.close();
cine.onclose=()=>{film.pause();if(was)v.play().catch(set)}}
$('.top .logo').addEventListener('click',e=>{if(e.target.closest('.map a'))return;e.preventDefault();scrollTo({top:0,behavior:calm?'auto':'smooth'})});
}

/* events: a dated event with its day still to come moves up and gets its registration link; after the day it goes back to "Recent" */
{const up=$('.ev'),arrow=$('.ev i').innerHTML,now=new Date();now.setHours(0,0,0,0);
$$('.past li').filter(l=>new Date(l.dataset.date+'T00:00')>=now).sort((a,b)=>a.dataset.date<b.dataset.date?1:-1).forEach(l=>{const li=document.createElement('li'),a=document.createElement('a'),w=l.firstChild,n=l.lastChild,s=document.createElement('small'),r=document.createElement('span');a.href=l.dataset.u;n.className='what';s.textContent=l.dataset.t;n.append(s);r.className='reg';r.innerHTML='Register for free<i>'+arrow+'</i>';a.append(w,n,r);li.append(a);up.prepend(li);l.remove()});
if(!$('.past li'))$('.past').hidden=true}

/* what's going on? a list that opens in place */
{const b=$('.pick-b'),box=$('.pick'),l=$('.pick-l');const set=o=>{box.classList.toggle('on',o);b.setAttribute('aria-expanded',o);l.inert=!o};set(false);
b.onclick=()=>set(!box.classList.contains('on'));box.addEventListener('keydown',e=>{if(e.key==='Escape'){set(false);b.focus()}})}

/* people */
{const im=$('.people figure img'),[n,r,f]=['b','span','em'].map(s=>$('.people figcaption '+s)),B=$$('.who button');let w;
const show=b=>{if(b.getAttribute('aria-pressed')==='true')return;B.forEach(x=>x.setAttribute('aria-pressed',x===b));im.src=`img/${b.dataset.i}.webp`;n.textContent=b.textContent;r.textContent=b.dataset.r;const s=document.createElement('span');s.dataset.d='';s.textContent=b.dataset.f;f.replaceChildren(s)};
for(const b of B){b.addEventListener('click',()=>show(b));b.addEventListener('focus',()=>b.matches(':focus-visible')&&show(b));b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(w);w=setTimeout(show,90,b)}});b.addEventListener('pointerleave',()=>clearTimeout(w))}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();B.forEach(b=>new Image().src=`img/${b.dataset.i}.webp`)}},{rootMargin:'600px'}).observe($('.people'))}

/* draft tools */
$('.write').addEventListener('submit',e=>{e.preventDefault();const bad=['n','c'].filter(k=>{const i=e.target.elements[k],x=!i.value.trim();i.setAttribute('aria-invalid',x);$('#e'+k).hidden=!x;return x});
if(bad[0]){$('.msg').textContent='';e.target.elements[bad[0]].focus();return}$('.msg').textContent='Draft page: this form does not send yet. Please call 954-217-1757.'});
$('.draft').addEventListener('click',e=>{const on=document.body.classList.toggle('show-draft');e.target.setAttribute('aria-pressed',on)});
