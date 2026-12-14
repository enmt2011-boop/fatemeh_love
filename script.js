
// Navigation
function showPage(id, btn) {
  document.querySelectorAll('section').forEach(section => {
    section.classList.remove('active');
  });

  const page = document.getElementById(id);
  if (page) page.classList.add('active');

  document.querySelectorAll('nav button').forEach(button => {
    button.classList.remove('active');
  });

  if (btn) {
    btn.classList.add('active');
  } else {
    document.querySelectorAll('nav button').forEach(button => {
      if (button.getAttribute('onclick')?.includes("'" + id + "'")) {
        button.classList.add('active');
      }
    });
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Surprise gifts
function reveal(id) {
  const item = document.getElementById(id);
  if (item) item.classList.toggle('hidden');
}

// Secret letter
function openLetter() {
  const letter = document.getElementById('letterText');
  if (letter) letter.classList.toggle('hidden');
}

// Random messages
const messages = [
  "لبخندت می‌تونه یه روز معمولی رو قشنگ‌تر کنه 🌸",
  "امیدوارم امروزت پر از خبرهای خوب باشه 💗",
  "هیچ روز قشنگی بدون یه لبخند کامل نیست ✨",
  "تو ارزشمندتری از چیزی که فکر می‌کنی 💎",
  "به آرزوهات ایمان داشته باش 🦋",
  "یه دنیا اتفاق خوب منتظرته 🌈",
  "این پیام فقط برای اینه که بدونی به یادت بودم ❤️"
];

function newMessage() {
  const output = document.getElementById('randomMessage');
  if (!output) return;

  const message = messages[Math.floor(Math.random() * messages.length)];
  output.textContent = message;
}

// Heart game
let score = 0;

function addScore() {
  score++;

  const scoreElement = document.getElementById('score');
  const heart = document.getElementById('heartGame');

  if (scoreElement) scoreElement.textContent = score;

  if (heart) {
    const hearts = ['💗', '💖', '💕', '💘', '❤️'];
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
  }
}

function resetGame() {
  score = 0;

  const scoreElement = document.getElementById('score');
  const heart = document.getElementById('heartGame');

  if (scoreElement) scoreElement.textContent = '0';
  if (heart) heart.textContent = '💗';
}

// Floating hearts
function createFloatingHeart() {
  const heart = document.createElement('div');

  heart.className = 'floating';
  heart.textContent = ['💗', '💕', '💜', '✨', '🌸'][
    Math.floor(Math.random() * 5)
  ];

  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = (14 + Math.random() * 22) + 'px';
  heart.style.animationDuration = (5 + Math.random() * 6) + 's';

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 11000);
}

setInterval(createFloatingHeart, 650);

// Welcome effect
window.addEventListener('load', () => {
  console.log('Welcome to Fatemeh Love World ❤️');
});
