
const root=document.documentElement;

const theme=document.getElementById('theme');
function syncTheme(){theme.textContent=root.dataset.theme==='dark'?'☀':'☾';
theme.setAttribute('aria-label',root.dataset.theme==='dark'?'Switch to light mode':'Switch to dark mode')};
syncTheme();
theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
try{localStorage.setItem('lh-theme',root.dataset.theme)}catch(e){}syncTheme()});
const links=[...document.querySelectorAll('.navlinks a')];
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){links.forEach(a=>{const active=a.hash==='#'+e.target.id;
a.classList.toggle('active',active);
if(active)a.setAttribute('aria-current','location');
else a.removeAttribute('aria-current')})}}},{rootMargin:'-15% 0px -65% 0px'});
document.querySelectorAll('main section').forEach(s=>observer.observe(s))}document.getElementById('year').textContent=new Date().getFullYear();


document.querySelectorAll('.brand-logo img').forEach(img => {
  img.addEventListener('error', () => img.remove());
  if (img.complete && !img.naturalWidth) img.remove();
});


const byId = id => document.getElementById(id);
const map = byId('map');
const land = map.querySelector('.land');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (n,a,b) => Math.max(a,Math.min(b,n));
const cards = [], pins = new Map(), paths = [];
let selected = -1, timer, frame, width, height, camera, overview;

function svg(tag,attrs,parent=map) {
  const el = document.createElementNS(map.namespaceURI,tag);
  for (const [attr,value] of Object.entries(attrs)) el.setAttribute(attr,value);
  parent.append(el);
  return el;
}
trips.forEach(([name,lon,lat,note],i) => {
  cities['trip'+i] = [name,lon,lat,10,-10];
  journey.push(['trip'+i,'Travel',note,'travel']);
  milestones.push(['Travel','Visited']);
});

function point(key) {
  const [,lon,lat] = cities[key];
  return [(180+lon)*2.5,(85-lat)*2.5];
}
function screen(key) {
  const [x,y] = point(key);
  return [(x-camera.x)*camera.k+width/2,(y-camera.y)*camera.k+height/2];
}
function draw() {
  const {x,y,k} = camera;
  const transform = 'translate('+(width/2-x*k)+' '+(height/2-y*k)+') scale('+k+')';
  land.setAttribute('transform',transform);
  byId('dots').setAttribute('patternTransform','scale('+(1/k)+')');
  paths.forEach((path,i) => {
    const [a,b] = screen(journey[i-1][0]);
    const [c,d] = screen(journey[i][0]);
    const bend = [0,.36,.38,.35,-.18,.34,-.18,.32,-.23][i] ?? .2;
    const midX = (a+c)/2+(b-d)*bend;
    const midY = (b+d)/2+(c-a)*bend;
    path.setAttribute('d','M'+a+' '+b+' Q'+midX+' '+midY+' '+c+' '+d);
  });
  pins.forEach(({group,text},key) => {
    const [px,py] = screen(key);
    group.setAttribute('transform','translate('+px+' '+py+')');
    group.style.display = px<0 || px>width || py<0 || py>height ? 'none' : '';
    const [, , ,dx,dy] = cities[key];
    let left = dx<0;
    const size = text.getComputedTextLength()+10;
    if (px<size) left=false;
    else if (width-px<size) left=true;
    text.setAttribute('text-anchor',left?'end':'start');
    text.setAttribute('x',left?-10:10);
    const offset = key==='usp' ? -13 : key==='home' ? -12 : key==='bordeaux' ? 19 : dy;
    text.setAttribute('y',clamp(offset,14-py,height-py-5));
    text.style.visibility = k<overview.k*.85 && journey[selected]?.[0]!==key ? 'hidden':'visible';
  });
}
function move(target,instant=false) {
  cancelAnimationFrame(frame);
  const start = camera;
  const time = performance.now();
  function animate(now) {
    const t = instant || reduced.matches ? 1 : clamp((now-time)/650,0,1);
    const f = t*t*(3-2*t);
    camera = {};
    for (const key of ['x','y','k']) camera[key] = start[key]+(target[key]-start[key])*f;
    draw();
    if (t<1) frame=requestAnimationFrame(animate);
  }
  animate(time);
}
function resize() {
  width=map.clientWidth;
  height=map.clientHeight;
  overview={x:356,y:179,k:Math.min((width-96)/190,(height-80)/183)};
  camera={...overview};
  move(overview,true);
}
function stop() {
  clearInterval(timer);
  timer=null;
  byId('play').textContent='▶ Play journey';
}
function select(i,auto=false) {
  if (!auto) stop();
  selected=(i+journey.length)%journey.length;
  const [key,period,,kind] = journey[selected];
  byId('caption').textContent=(selected+1)+' / '+journey.length+' · '+cities[key][0]+' — '+period;
  cards.forEach((card,n)=>card.setAttribute('aria-pressed',String(n===selected)));
  paths.forEach((path,n)=>{
    path.classList.toggle('current',n===selected);
    path.style.opacity=n>selected ? '.2':'';
  });
  pins.forEach(({group},id)=>group.classList.toggle('active',id===key));
  const [x,y]=point(key);
  const regional = kind==='remote' || [4,6].includes(selected);
  move(regional ? overview : {x,y,k:Math.min(width/38,height/26)});
}
journey.forEach(([key,period,note,type],i)=>{
  if(i && type!=='travel') paths[i]=svg('path',{class:type==='remote'?'route remote':'route'});
  const card=document.createElement('button');
  card.className='stop';
  const [date,org]=milestones[i];
  for(const [tag,value] of [['small',date],['strong',cities[key][0]],['b',org],['span',note]]) {
    const child=document.createElement(tag);
    child.textContent=value;
    card.append(child);
  }
  card.onclick=()=>{
    select(i);
    if(map.getBoundingClientRect().top<0) map.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});
  };
  card.onmouseenter=()=>pins.get(key).group.classList.add('preview');
  card.onmouseleave=()=>pins.get(key).group.classList.remove('preview');
  document.querySelector('.stops').append(card);
  cards.push(card);
});
for (const [key,[name]] of Object.entries(cities)) {
  const group=svg('g',{class:'pin',role:'button',tabindex:0,'aria-label':name});
  svg('circle',{r:11,class:'halo'},group);
  svg('circle',{r:4.8,stroke:'var(--surface)','stroke-width':1.5},group);
  const text=svg('text',{},group);
  text.textContent=name;
  const visit=()=>{
    const matches=journey.flatMap(([id],i)=>id===key?[i]:[]);
    select(matches.find(i=>i>selected)??matches[0]);
  };
  group.onclick=visit;
  group.onkeydown=e=>{
    if(e.key==='Enter'||e.key===' '){e.preventDefault();visit();}
  };
  pins.set(key,{group,text});
}
resize();
new ResizeObserver(resize).observe(map);
byId('caption').textContent='Select a city or play the journey.';
byId('prev').onclick=()=>select(selected<0?journey.length-1:selected-1);
byId('next').onclick=()=>select(selected+1);
byId('play').onclick=()=>{
  if(timer) return stop();
  select(0,true);
  byId('play').textContent='Ⅱ Pause';
  timer=setInterval(()=>{
    select(selected+1,true);
    if(selected===journey.length-1) stop();
  },3000);
};
function reset(world) {
  stop();
  selected=-1;
  byId('caption').textContent='Select a city or play the journey.';
  cards.forEach(card=>card.setAttribute('aria-pressed','false'));
  paths.forEach(path=>{path.style.opacity='';path.classList.remove('current');});
  pins.forEach(({group})=>group.classList.remove('active'));
  move(world?{x:450,y:215,k:Math.min(width/900,height/430)}:overview);
}
byId('reset').onclick=()=>reset(false);
byId('world').onclick=()=>reset(true);
function zoom(factor,x=width/2,y=height/2,instant=false) {
  stop();
  const k=clamp(camera.k*factor,Math.min(width/900,height/430),42);
  const diff=1/camera.k-1/k;
  move({x:camera.x+(x-width/2)*diff,y:camera.y+(y-height/2)*diff,k},instant);
}
byId('plus').onclick=()=>zoom(1.65);
byId('minus').onclick=()=>zoom(1/1.65);
map.onwheel=e=>{
  e.preventDefault();
  const box=map.getBoundingClientRect();
  zoom(Math.exp(-e.deltaY*.002),e.clientX-box.left,e.clientY-box.top,true);
};
map.onkeydown=e=>{
  if(e.key==='+'||e.key==='=') zoom(1.65);
  else if(e.key==='-') zoom(1/1.65);
  else if(e.key==='ArrowRight') byId('next').click();
  else if(e.key==='ArrowLeft') byId('prev').click();
  else return;
  e.preventDefault();
};
let drag;
map.onpointerdown=e=>{
  if(e.target.closest('.pin') || !e.isPrimary) return;
  stop();
  cancelAnimationFrame(frame);
  map.setPointerCapture(e.pointerId);
  drag={x:e.clientX,y:e.clientY,start:camera};
};
map.onpointermove=e=>{
  if(!drag||!e.isPrimary) return;
  const {x,y,start}=drag;
  camera={x:clamp(start.x+(x-e.clientX)/start.k,0,900),y:clamp(start.y+(y-e.clientY)/start.k,0,430),k:start.k};
  draw();
};
map.onlostpointercapture=()=>{drag=null;};
