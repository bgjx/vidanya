function rand(min, max){ return Math.floor(Math.random()*(max-min+1))+min }

const balloonContainer = document.getElementById('balloonContainer');
const heartField = document.getElementById('heartField');
const yesBtn = document.getElementById('yesBtn');
const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');
const flowers = document.getElementById('flowers');
const bgAudio = document.getElementById('bgAudio');

function hexToRgb(hex){
  const values = hex.replace('#','');
  const r = parseInt(values.substring(0,2),16);
  const g = parseInt(values.substring(2,4),16);
  const b = parseInt(values.substring(4,6),16);
  return `${r},${g},${b}`;
}

// Create several balloons with continuous drifting motion
const COLORS = ['#F7C6D0','#E85D75','#B23A54','#F7C6D0','#E85D75','#B23A54','#F7C6D0'];
let floatData = []; // per-balloon drift params
function createBalloons(n=9){
  balloonContainer.innerHTML='';
  floatData = [];
  const w = balloonContainer.clientWidth;
  const h = balloonContainer.clientHeight;
  for(let i=0;i<n;i++){
    const el = document.createElement('button');
    el.className = 'balloon';
    const color = COLORS[i % COLORS.length];
    const rgb = hexToRgb(color);
    el.style.setProperty('--balloon-fill', `rgba(${rgb}, 0.28)`);
    el.textContent = 'NO';
    // initial position
    const left = rand(0, Math.max(10, w-80));
    const top = rand(0, Math.max(10, h-100));
    el.style.left = left+'px';
    el.style.top = top+'px';
    el.style.borderColor = 'rgba(255,255,255,.75)';
    el.style.color = 'rgba(255,255,255,.96)';
    el.style.opacity = '0.98';

    // hover: jump to a new random spot
    el.addEventListener('mouseenter', ()=>{
      const nl = rand(0, Math.max(10, w-80));
      const nt = rand(0, Math.max(10, h-100));
      el.style.left = nl+'px';
      el.style.top = nt+'px';
    });

    // click: float up and disappear (animate top + opacity)
    el.addEventListener('click', (e)=>{
      e.stopPropagation();
      el.style.transition = 'top 2.2s ease, opacity 2.2s ease';
      const currentTop = parseFloat(el.style.top) || 0;
      el.style.top = (currentTop - (window.innerHeight + 200)) + 'px';
      el.style.opacity = '0';
      setTimeout(()=>el.remove(),2400);
    });

    balloonContainer.appendChild(el);

    // store drift params
    floatData.push({
      el,
      ampX: 6 + Math.random()*18,
      ampY: 8 + Math.random()*22,
      freq: 0.4 + Math.random()*1.2,
      phase: Math.random()*Math.PI*2
    });
  }
}

function tryStartAudio(){
  if(!bgAudio) return;
  bgAudio.play().catch(()=>{});
}

// Recreate balloons on resize
window.addEventListener('load', ()=>{
  createBalloons(9);
  tryStartAudio();
  for(let i=0;i<6;i++){ createHeart(); }
  setInterval(createHeart, 700);
  document.addEventListener('click', tryStartAudio, {once:true});
  document.addEventListener('touchstart', tryStartAudio, {once:true});
});
window.addEventListener('resize', ()=>createBalloons(9));

function createHeart(){
  if(!heartField) return;
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.textContent = '❤';
  heart.style.left = `${Math.random()*85 + 5}%`;
  heart.style.fontSize = `${16 + Math.random()*10}px`;
  heart.style.animationDuration = `${4 + Math.random()*3}s`;
  heart.style.opacity = `${0.3 + Math.random()*0.35}`;
  heartField.appendChild(heart);
  setTimeout(()=>heart.remove(), 8500);
}

// animation loop for drifting
let rafId;
function animateDrift(){
  const t = performance.now() / 1000;
  for(const d of floatData){
    const dx = Math.sin(t * d.freq + d.phase) * d.ampX;
    const dy = Math.cos(t * d.freq + d.phase) * d.ampY;
    d.el.style.transform = `translate(${dx}px, ${dy}px)`;
  }
  rafId = requestAnimationFrame(animateDrift);
}
animateDrift();

// YES action: show modal with image and flowers
yesBtn.addEventListener('click', ()=>{
  modal.removeAttribute('hidden');
  startFlowers();
  if(bgAudio){
    bgAudio.play().catch(()=>{});
  }
});
closeModal.addEventListener('click', ()=>{
  modal.setAttribute('hidden','');
  flowers.innerHTML='';
});

function startFlowers(){
  flowers.innerHTML='';
  const count = 32;
  for(let i=0;i<count;i++){
    const f = document.createElement('div');
    f.className='flower';
    f.textContent = '🌸';
    f.style.left = Math.random()*100 + '%';
    f.style.animationDuration = (4 + Math.random()*3) + 's';
    f.style.fontSize = (14 + Math.random()*28) + 'px';
    f.style.opacity = 1;
    flowers.appendChild(f);
  }
}
