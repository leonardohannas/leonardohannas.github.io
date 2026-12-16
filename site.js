
const root=document.documentElement;

const theme=document.getElementById('theme');
function syncTheme(){theme.textContent=root.dataset.theme==='dark'?'☀':'☾';
theme.setAttribute('aria-label',root.dataset.theme==='dark'?'Switch to light mode':'Switch to dark mode')};
syncTheme();
theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
try{localStorage.setItem('lh-theme',root.dataset.theme)}catch(e){}syncTheme()});

const map = document.getElementById('map');
const world = () => map.setAttribute('viewBox', '0 0 900 430');

trips.forEach((trip, index) => {
  const key = 'trip' + index;
  places[key] = trip;
  const button = document.createElement('button');
  button.className = 'place';
  button.dataset.place = key;
  button.textContent = trip.title;
  button.setAttribute('aria-pressed', 'false');
  document.querySelector('.places').append(button);

  const pin = document.createElementNS(map.namespaceURI, 'g');
  pin.setAttribute('transform', 'translate(' + (trip.lon+180)*2.5 + ' ' + (85-trip.lat)*2.5 + ')');
  pin.setAttribute('class', 'marker');
  pin.setAttribute('role', 'button');
  pin.setAttribute('tabindex', '0');
  pin.setAttribute('aria-label', trip.title);
  pin.setAttribute('aria-pressed', 'false');
  pin.dataset.place = key;
  pin.innerHTML = '<circle class="outer" r="8"/><circle class="inner" r="4"/>';
  map.append(pin);
});
if (trips.length) world();

function selectPlace(key){const p=places[key];
if(!p)return;
if(key.startsWith('trip')) world();
document.getElementById('place-title').textContent=p.title;
document.getElementById('place-period').textContent=p.period;
document.getElementById('place-description').textContent=p.description;
document.querySelectorAll('[data-place]').forEach(e=>{const selected=e.dataset.place===key;
e.setAttribute('aria-pressed',String(selected));
e.classList.toggle('selected',selected)})};
document.querySelectorAll('[data-place]').forEach(el=>{el.addEventListener('click',()=>selectPlace(el.dataset.place));
if(el.tagName.toLowerCase()!=='button')el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();
selectPlace(el.dataset.place)}})});


document.getElementById('world').addEventListener('click',()=>map.setAttribute('viewBox','0 0 900 430'));
document.getElementById('atlantic').addEventListener('click',()=>map.setAttribute('viewBox','150 47 480 240'));

const links=[...document.querySelectorAll('.navlinks a')];
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){links.forEach(a=>{const active=a.hash==='#'+e.target.id;
a.classList.toggle('active',active);
if(active)a.setAttribute('aria-current','location');
else a.removeAttribute('aria-current')})}}},{rootMargin:'-15% 0px -65% 0px'});
document.querySelectorAll('main section').forEach(s=>observer.observe(s))}document.getElementById('year').textContent=new Date().getFullYear();

