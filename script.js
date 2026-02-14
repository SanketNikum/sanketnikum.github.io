// ==================== PRELOAD IMAGES ====================
const imageUrls = [
  'images/TopMainPhoto.jpg',
  'images/main.jpg',
  'images/happy.JPG',
  'images/usFairytaleImag.JPG',
  'images/usClose.JPG',
  'images/usTogether.JPG',
  'images/usOnFestival.JPG',
  'images/usDramatic.JPG',
  'images/usPosingTogether.jpg',
  'images/lightOfLove.jpg',
  'images/modelUs.jpg',
  'images/meGivingRose.jpg',
  'images/usPosingInMall.jpg',
  'images/fun.jpg',
  'images/happy1.jpg'
];
imageUrls.forEach(src => {
  const img = new Image();
  img.src = src;
});

// ==================== FLOATING HEARTS ANIMATION ====================
function createFloatingHearts() {
  const heartsContainer = document.getElementById('heartsContainer');
  setInterval(() => {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerHTML = ['❤️', '💕', '💖', '💗', '💝'][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 10000);
  }, 800);
}
createFloatingHearts();

// ==================== STARRY CANVAS BACKGROUND ====================
const canvas = document.getElementById('sparkleCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

let stars = [];
for (let j = 0; j < 200; j++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 2,
    alpha: Math.random(),
    speed: Math.random() * 0.05
  });
}

function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach(star => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
    ctx.fill();
    star.alpha += (Math.random() - 0.5) * 0.03;
    if (star.alpha < 0.3) star.alpha = 0.3;
    if (star.alpha > 1) star.alpha = 1;
  });
  requestAnimationFrame(animateStars);
}
animateStars();

// ==================== SCROLL REVEAL ANIMATION ====================
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach(element => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    if (elementTop < windowHeight - 150) {
      element.classList.add('active');
    }
  });
}

const revealStyle = document.createElement('style');
revealStyle.innerHTML = `
  .reveal { opacity: 0; transform: translateY(50px); transition: all 0.8s ease-out; }
  .reveal.active { opacity: 1; transform: translateY(0); }
`;
document.head.appendChild(revealStyle);
window.addEventListener('scroll', revealOnScroll);

// ==================== PARTICLE BURST ON START ====================
const particleStyle = document.createElement('style');
particleStyle.innerHTML = `
  @keyframes particleBurst {
    0%   { opacity: 1; transform: translate(0,0) scale(1) rotate(0deg); }
    100% { opacity: 0; transform: translate(var(--tx), var(--ty)) scale(0) rotate(360deg); }
  }
`;
document.head.appendChild(particleStyle);

// ==================== MUSIC PLAYER ====================
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicIcon = document.getElementById('musicIcon');
let musicPlaying = false;

function setMusicIcon(playing) {
  musicIcon.textContent = playing ? '❚❚' : '▶';
}

musicToggle.addEventListener('click', function () {
  if (musicPlaying) {
    bgMusic.pause();
    musicPlaying = false;
  } else {
    bgMusic.play().catch(() => {});
    musicPlaying = true;
  }
  setMusicIcon(musicPlaying);
});

// ==================== START BUTTON ====================
document.getElementById('startBtn').addEventListener('click', function (e) {
  // Particle burst
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.innerHTML = ['✨', '💫', '⭐', '🌟'][Math.floor(Math.random() * 4)];
    particle.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;font-size:20px;pointer-events:none;z-index:9999;animation:particleBurst 1s ease-out forwards;`;
    const angle = (Math.PI * 2 * i) / 30;
    const velocity = 100 + Math.random() * 100;
    particle.style.setProperty('--tx', Math.cos(angle) * velocity + 'px');
    particle.style.setProperty('--ty', Math.sin(angle) * velocity + 'px');
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 1000);
  }

  document.getElementById('intro').style.animation = 'fadeOut 1s ease-out forwards';

  setTimeout(() => {
    document.getElementById('intro').classList.add('hidden');
    document.getElementById('mainContent').classList.remove('hidden');

    bgMusic.play().then(() => {
      musicPlaying = true;
      setMusicIcon(true);
    }).catch(() => {
      console.log('Autoplay blocked — user can press play button.');
    });

    setTimeout(revealOnScroll, 100);
  }, 1000);
});

// ==================== NO BUTTON (runs away) ====================
const noBtn = document.getElementById('noBtn');

noBtn.addEventListener('mouseover', function () {
  const container = document.getElementById('buttonContainer');
  const maxX = container.clientWidth - noBtn.offsetWidth;
  const maxY = container.clientHeight - noBtn.offsetHeight;
  noBtn.style.left = Math.floor(Math.random() * Math.max(maxX, 10)) + 'px';
  noBtn.style.top  = Math.floor(Math.random() * Math.max(maxY, 10)) + 'px';
});

noBtn.addEventListener('mouseout', function () {
  setTimeout(() => {
    noBtn.style.left = '';
    noBtn.style.top = '';
  }, 300);
});

// ==================== FOREVER SCENE ====================
function showForeverScene() {
  document.getElementById('mainContent').classList.add('hidden');
  const scene = document.getElementById('foreverScene');
  scene.classList.remove('hidden');
  window.scrollTo(0, 0);
  createRoses();
  startCountdown();
}

// ==================== FALLING ROSES ====================
const fallStyle = document.createElement('style');
fallStyle.innerHTML = `
  @keyframes fall {
    0%   { transform: translateY(0) rotate(0deg); opacity: 1; }
    100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
  }
`;
document.head.appendChild(fallStyle);

function createRoses() {
  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      const rose = document.createElement('div');
      rose.innerHTML = '🌹';
      rose.style.cssText = `position:fixed;left:${Math.random() * 100}vw;top:-50px;font-size:30px;z-index:999;animation:fall 5s linear forwards;pointer-events:none;`;
      document.body.appendChild(rose);
      setTimeout(() => rose.remove(), 5000);
    }, i * 100);
  }
}

// ==================== CONFETTI ====================
function triggerConfetti() {
  for (let i = 0; i < 100; i++) {
    const c = document.createElement('div');
    c.innerHTML = ['🌸','✨','💖','🎉','🌹'][Math.floor(Math.random() * 5)];
    c.style.cssText = `position:fixed;left:${Math.random()*100}vw;top:-20px;font-size:${Math.random()*20+15}px;z-index:1000;pointer-events:none;animation:fall ${Math.random()*3+2}s linear forwards;`;
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 5000);
  }
}

// ==================== COUNTDOWN ====================
function startCountdown() {
  const startDate = new Date('July 10, 2024').getTime();
  setInterval(function () {
    const days = Math.floor((Date.now() - startDate) / (1000 * 60 * 60 * 24));
    const el = document.getElementById('countdown');
    if (el) el.innerHTML = `We have been writing our story for ${days} beautiful days ❤️`;
  }, 1000);
}

// ==================== YES BUTTON ====================
document.getElementById('yesBtn').addEventListener('click', function () {
  triggerConfetti();
  document.getElementById('foreverTitle').innerText = "I Love You So Much Mauuuuu Babyyyyyyy! ❤️";
  bgMusic.currentTime = 0;
  bgMusic.play().then(() => {
    musicPlaying = true;
    setMusicIcon(true);
  }).catch(() => {});
  showForeverScene();
});

// ==================== CONTINUE BUTTON ====================
document.getElementById('continueBtn').addEventListener('click', function () {
  const scene = document.getElementById('foreverScene');
  scene.style.animation = 'fadeOut 1s ease-out forwards';
  setTimeout(() => {
    scene.classList.add('hidden');
    scene.style.animation = '';
    document.getElementById('mainContent').classList.remove('hidden');
    const messageSection = document.querySelector('.message-section');
    if (messageSection) {
      messageSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, 1000);
});

// ==================== HEART CURSOR TRAIL ====================
const trailStyle = document.createElement('style');
trailStyle.innerHTML = `
  @keyframes trailFade { 0% { opacity:1; transform:scale(1); } 100% { opacity:0; transform:scale(2) translateY(-20px); } }
`;
document.head.appendChild(trailStyle);

document.addEventListener('mousemove', (e) => {
  const trail = document.createElement('div');
  trail.innerHTML = ['💖', '❤️', '✨', '🌸'][Math.floor(Math.random() * 4)];
  trail.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;font-size:12px;pointer-events:none;z-index:9999;animation:trailFade 0.8s ease-out forwards;`;
  document.body.appendChild(trail);
  setTimeout(() => trail.remove(), 800);
});

// ==================== REASON GENERATOR ====================
const reasons = [
  "Your 'cute-angry' face is my favorite view in the world! 😠❤️",
  "The way you're way smarter than me (and we both know it) 💡",
  "How you look in that blue top—it's burned into my heart! ✨",
  "The way you say my name makes everything better! 🎵",
  "Because you are my destiny, Mansi Deshmukh. Forever and always! ❤️"
];

function generateReason() {
  const textEl = document.getElementById('reasonText');
  const random = reasons[Math.floor(Math.random() * reasons.length)];
  textEl.style.opacity = 0;
  setTimeout(() => {
    textEl.innerText = random;
    textEl.style.opacity = 1;
  }, 300);
}