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

    setTimeout(() => {
      heart.remove();
    }, 10000);
  }, 800);
}

// Start floating hearts on page load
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

    // Twinkling effect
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
    const elementVisible = 150;
    
    if (elementTop < windowHeight - elementVisible) {
      element.classList.add('active');
    }
  });
}

// Add CSS for reveal animation
const revealStyle = document.createElement('style');
revealStyle.innerHTML = `
.reveal {
  opacity: 0;
  transform: translateY(50px);
  transition: all 0.8s ease-out;
}

.reveal.active {
  opacity: 1;
  transform: translateY(0);
}
`;
document.head.appendChild(revealStyle);

// Listen for scroll
window.addEventListener('scroll', revealOnScroll);

// ==================== PARTICLE EFFECT ON BUTTON CLICK ====================
document.getElementById('startBtn').addEventListener('click', function (e) {
  // Create particle burst effect
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.innerHTML = ['✨', '💫', '⭐', '🌟'][Math.floor(Math.random() * 4)];
    particle.style.position = 'fixed';
    particle.style.left = e.clientX + 'px';
    particle.style.top = e.clientY + 'px';
    particle.style.fontSize = '20px';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '9999';

    const angle = (Math.PI * 2 * i) / 30;
    const velocity = 100 + Math.random() * 100;

    particle.style.animation = 'particleBurst 1s ease-out forwards';
    particle.style.setProperty('--tx', Math.cos(angle) * velocity + 'px');
    particle.style.setProperty('--ty', Math.sin(angle) * velocity + 'px');

    document.body.appendChild(particle);

    setTimeout(() => particle.remove(), 1000);
  }

  // Proceed with normal flow
  document.getElementById('intro').style.animation = 'fadeOut 1s ease-out forwards';

  setTimeout(() => {
    document.getElementById('intro').classList.add('hidden');
    document.getElementById('mainContent').classList.remove('hidden');

    const music = document.getElementById('bgMusic');
    music.play().catch(e => {
      console.log('Autoplay blocked. Music will play after user interaction.');
    });

    // Trigger initial reveal
    setTimeout(() => {
      revealOnScroll();
    }, 100);
  }, 1000);
});

// Add particle burst animation
const particleStyle = document.createElement('style');
particleStyle.innerHTML = `
@keyframes particleBurst {
  0% {
    opacity: 1;
    transform: translate(0, 0) scale(1) rotate(0deg);
  }
  100% {
    opacity: 0;
    transform: translate(var(--tx), var(--ty)) scale(0) rotate(360deg);
  }
}
`;
document.head.appendChild(particleStyle);

// ==================== YES/NO BUTTONS ====================
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

// YES Button
yesBtn.addEventListener('click', function () {
  showForeverScene();
});

// NO Button - Moves away on hover
noBtn.addEventListener('mouseover', function () {
  const container = document.getElementById('buttonContainer');
  const maxX = container.clientWidth - noBtn.offsetWidth;
  const maxY = container.clientHeight - noBtn.offsetHeight;
  
  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);
  
  noBtn.style.left = randomX + 'px';
  noBtn.style.top = randomY + 'px';
});

// Reset after leaving
noBtn.addEventListener('mouseout', function () {
  setTimeout(() => {
    noBtn.style.left = '';
    noBtn.style.top = '';
  }, 300);
});

// ==================== FOREVER SCENE ====================
function showForeverScene() {
  document.getElementById('mainContent').classList.add('hidden');
  document.getElementById('foreverScene').classList.remove('hidden');

  // Scroll to top
  window.scrollTo(0, 0);

  // Rose animation
  createRoses();

  // Start countdown
  startCountdown();
}

// ==================== ROSES FALLING ====================
function createRoses() {
  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      const rose = document.createElement('div');
      rose.innerHTML = '🌹';
      rose.style.position = 'fixed';
      rose.style.left = Math.random() * 100 + 'vw';
      rose.style.top = '-50px';
      rose.style.fontSize = '30px';
      rose.style.zIndex = '999';
      rose.style.animation = 'fall 5s linear forwards';
      rose.style.pointerEvents = 'none';

      document.body.appendChild(rose);

      setTimeout(() => rose.remove(), 5000);
    }, i * 100);
  }
}

// Add falling animation
const fallStyle = document.createElement('style');
fallStyle.innerHTML = `
@keyframes fall {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) rotate(360deg);
    opacity: 0;
  }
}
`;
document.head.appendChild(fallStyle);

// ==================== COUNTDOWN TIMER ====================
function startCountdown() {
  const futureDate = new Date('February 14, 2026 00:00:00').getTime();

  const countdownInterval = setInterval(function () {
    const now = new Date().getTime();
    const distance = futureDate - now;

    if (distance < 0) {
      clearInterval(countdownInterval);
      document.getElementById('countdown').innerHTML = '🎉 Happy Valentines Day Mauuuuu Babyyyyyyy ❤️';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById('countdown').innerHTML =
      `Our first anniversary in: ${days} days, ${hours} hours, ${minutes} minutes ❤️`;
  }, 1000);
}

// ==================== CONTINUE BUTTON ====================
document.getElementById('continueBtn').addEventListener('click', function () {
  const foreverScene = document.getElementById('foreverScene');

  // Fade out effect
  foreverScene.style.animation = 'fadeOut 1s ease-out forwards';

  setTimeout(() => {
    foreverScene.classList.add('hidden');
    foreverScene.style.animation = '';
    document.getElementById('mainContent').classList.remove('hidden');

    // Scroll to message section
    const messageSection = document.querySelector('.message-section');
    if (messageSection) {
      messageSection.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  }, 1000);
});