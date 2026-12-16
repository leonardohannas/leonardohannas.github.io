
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


document.querySelectorAll('.mark img').forEach(img => {
  img.addEventListener('error', () => img.remove());
  if (img.complete && !img.naturalWidth) img.remove();
});

const map = document.getElementById('map');
const views = {atlantic:'166 40 365 260', world:'0 0 900 430', brazil:'305 250 58 34'};
const pins = new Map();
const paths = [];
const buttons = [];
const project = ([, lon, lat]) => [(lon + 180)*2.5, (85-lat)*2.5];

function svg(tag, attrs, parent = map) {
  const el = document.createElementNS(map.namespaceURI, tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  parent.append(el);
  return el;
}

trips.forEach(([name, lon, lat, note], i) => {
  cities['trip'+i] = [name, lon, lat, 10, -10];
  journey.push(['trip'+i, 'Travel', note, 'travel']);
});

journey.forEach(([key, period, note, type], i) => {
  const [x,y] = project(cities[key]);
  if (i && type !== 'travel') {
    const [a,b] = project(cities[journey[i-1][0]]);
    const bend = type === 'remote' ? -50 : i === 3 ? -45 : i === 5 ? 40 : 1;
    paths[i] = svg('path', {
      class: type === 'remote' ? 'route remote' : 'route',
      d: 'M'+a+' '+b+' Q'+((a+x)/2+bend)+' '+((b+y)/2)+' '+x+' '+y
    });
  }
  const button = document.createElement('button');
  button.className = 'place';
  button.textContent = (type === 'remote' ? '↗ ' : (i+1)+' · ') + cities[key][0];
  button.addEventListener('click', () => select(i));
  document.querySelector('.places').append(button);
  buttons.push(button);
});

for (const [key, city] of Object.entries(cities)) {
  const [x,y] = project(city);
  const [, , ,dx,dy] = city;
  const group = svg('g', {class:'marker', role:'button', tabindex:0,'aria-label':city[0]});
  const dot = svg('g', {transform:'translate('+x+' '+y+')'}, group);
  svg('circle',{class:'outer',r:3.2},dot);
  svg('circle',{class:'inner',r:1.9},dot);
  const label = svg('g',{},group);
  svg('line',{x1:x,y1:y,x2:x+dx,y2:y+dy},label);
  svg('text',{x:x+dx+Math.sign(dx)*2,y:y+dy+2,'text-anchor':dx<0?'end':'start'},label).textContent = city[0];
  const visit = () => select(journey.findLastIndex(row => row[0] === key), false);
  group.addEventListener('click', visit);
  group.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); visit(); }
  });
  pins.set(key, {group,dot,label,x,y});
}

function view(mode) {
  map.setAttribute('viewBox', views[mode]);
  map.dataset.mode = mode;
  const local = mode === 'brazil';
  for (const [key,{group,dot,label,x,y}] of pins) {
    const inBrazil = ['usp','home','school'].includes(key);
    group.style.display = local && !inBrazil ? 'none' : '';
    dot.setAttribute('transform','translate('+x+' '+y+') scale('+(local ? .22 : 1)+')');
    label.style.display = mode === 'world' ? 'none' : '';
    // Scale leader lines and labels about their geographic anchor.
    label.setAttribute('transform',local ? 'translate('+x+' '+y+') scale(.17) translate('+(-x)+' '+(-y)+')' : '');
  }
  for (const id of Object.keys(views)) {
    document.getElementById(id).setAttribute('aria-pressed',String(mode === id));
  }
}

function select(i, focusMap = true) {
  const [key, period, note, type] = journey[i];
  if (focusMap) view(type === 'travel' ? 'world' : [0,1,2,6].includes(i) ? 'brazil' : 'atlantic');
  document.getElementById('place-title').textContent = cities[key][0];
  document.getElementById('place-period').textContent = period;
  document.getElementById('place-description').textContent = note;
  buttons.forEach((el,n) => el.setAttribute('aria-pressed',String(i===n)));
  paths.forEach((el,n) => el.classList.toggle('current',n===i));
  pins.forEach(({group},id) => {
    group.classList.toggle('selected',id===key);
    group.setAttribute('aria-pressed',String(id===key));
  });
}

for (const id of Object.keys(views)) document.getElementById(id).onclick = () => view(id);
select(7);
