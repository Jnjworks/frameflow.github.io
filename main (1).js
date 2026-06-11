// === Showcase reel ===
// These are REAL, publicly available YouTube videos widely cited as great editing.
// They belong to their respective creators and are shown as INSPIRATION only.
// TODO: Replace with YOUR OWN edits when ready (keep the same shape).
const VIDEOS = [
  { type: 'youtube', id: 'LXb3EKWsInQ', title: 'COSTA RICA 8K', by: 'Jacob + Katie Schwarz' },
  { type: 'youtube', id: '7NV_TS5xTKw', title: 'Cinematic Travel', by: 'Sam Kolder style' },
  { type: 'youtube', id: 'aqz-KE-bpKQ', title: 'Big Buck Bunny', by: 'Blender Foundation' },
  { type: 'youtube', id: 'ScMzIvxBSi4', title: 'Costa Rica Nature', by: 'Open footage' },
  { type: 'youtube', id: '1La4QzGeaaQ', title: 'Sintel (Short Film)', by: 'Blender Foundation' },
  { type: 'youtube', id: 'eRsGyueVLvQ', title: 'Tears of Steel', by: 'Blender Foundation' }
];

function thumb(v){
  return v.type === 'youtube'
    ? `https://img.youtube.com/vi/${v.id}/maxresdefault.jpg`
    : `https://vumbnail.com/${v.id}.jpg`;
}
function embed(v){
  return v.type === 'youtube'
    ? `https://www.youtube.com/embed/${v.id}?autoplay=1&rel=0`
    : `https://player.vimeo.com/video/${v.id}?autoplay=1`;
}

const grid = document.getElementById('portfolio');
VIDEOS.forEach(v => {
  const card = document.createElement('div');
  card.className = 'video-card tilt';
  const fallback = `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`;
  card.innerHTML = `<img src="${thumb(v)}" onerror="this.src='${fallback}'" alt="${v.title}" loading="lazy"/>`+
                   `<div class="play"><span>▶</span></div>`+
                   `<div class="meta"><b>${v.title}</b><small>${v.by||''}</small></div>`;
  card.addEventListener('click', () => openLightbox(embed(v)));
  grid.appendChild(card);
});

// === 3D tilt on cards (mouse parallax) ===
function enableTilt(){
  document.querySelectorAll('.tilt').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5;
      const py = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `rotateY(${px*14}deg) rotateX(${-py*14}deg) translateZ(10px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}
enableTilt();

// === Hero parallax depth ===
const stage = document.getElementById('heroStage');
if(stage){
  stage.addEventListener('mousemove', e => {
    const px = (e.clientX / window.innerWidth - .5);
    const py = (e.clientY / window.innerHeight - .5);
    stage.querySelectorAll('[data-depth]').forEach(el => {
      const d = parseFloat(el.dataset.depth) || 0;
      el.style.transform = `translate3d(${px*d}px, ${py*d}px, 0) rotateY(${px*6}deg) rotateX(${-py*6}deg)`;
    });
  });
}

// background orb parallax on scroll
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  document.querySelectorAll('.orb').forEach((o,i) => {
    o.style.transform = `translateY(${y*(0.04+i*0.02)}px)`;
  });
});

// === Lightbox ===
const lb = document.getElementById('lightbox');
const lbFrame = lb.querySelector('.lightbox-frame');
function openLightbox(src){
  lbFrame.innerHTML = `<iframe src="${src}" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
  lb.classList.add('open');
  lb.setAttribute('aria-hidden','false');
}
function closeLightbox(){
  lb.classList.remove('open');
  lb.setAttribute('aria-hidden','true');
  lbFrame.innerHTML = '';
}
lb.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lb.addEventListener('click', e => { if(e.target === lb) closeLightbox(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeLightbox(); });

// === Scroll reveal + skill bars ===
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if(en.isIntersecting){ en.target.classList.add('show'); io.unobserve(en.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

const skillsBlock = document.querySelector('.skills');
if(skillsBlock){
  const sIo = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ skillsBlock.querySelectorAll('.bar').forEach(b => b.classList.add('show')); sIo.disconnect(); } }), { threshold: 0.3 });
  sIo.observe(skillsBlock);
}

document.getElementById('year').textContent = new Date().getFullYear();
