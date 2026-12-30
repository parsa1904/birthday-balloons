// ====================================
//  اسکریپت بادکنک‌های تولد خاله منیره
// ====================================

const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
const toPersian = (n) => String(n).replace(/\d/g, d => persianDigits[d]);

// ---- داده‌ی ۷ بادکنک ----
const balloonsData = [
  {
    emoji: '💪',
    title: 'مهارت ۱: آدم قوی',
    text: 'تو همیشه یه تکیه‌گاه محکم بودی؛ توی سخت‌ترین لحظه‌ها هم قوی موندی و بهمون انرژی دادی.',
    color: '#ff6b6b'
  },
  {
    emoji: '💖',
    title: 'مهارت ۲: مهربون',
    text: 'مهربونی‌ت از اون چیزهاییه که هیچ‌وقت فراموش نمی‌کنم. همیشه با یه لبخند و یه دل گرم هوامون رو داشتی.',
    color: '#ff85a1'
  },
  {
    emoji: '🤲',
    title: 'مهارت ۳: دست و دل باز',
    text: 'دست و دل باز بودنت زبانزد همه‌ست؛ هیچ‌وقت از هیچ‌کس دریغ نکردی.',
    color: '#ffb703'
  },
  {
    emoji: '👩‍🍳',
    title: 'مهارت ۴: آشپز ماهر',
    text: 'غذاهای خوشمزه‌ات یه دنیای دیگه‌ست! هر بار که دست به آشپزی می‌زنی، خونه پر از عطر و خنده می‌شه.',
    color: '#4ecdc4'
  },
  {
    emoji: '🛍️',
    title: 'مهارت ۵: بلند کردن وسایل مامانم!',
    text: 'لباس‌ها و وسایل قشنگ مامانم رو همیشه سریع برای خودت برمی‌داری! 😄 این عادت بامزه‌ات همیشه باعث خنده‌مون می‌شه.',
    color: '#45b7d1'
  },
  {
    emoji: '🥖',
    title: 'خاطره ۱: شب نون باگت فرانسوی متری',
    text: 'اون شبی که با هم نون باگت فرانسوی متری خریدیم، یکی از خنده‌دارترین و بهترین شب‌های عمرم بود! هنوزم که یادش می‌فتم می‌خندم.',
    color: '#9b5de5'
  },
  {
    emoji: '🏔️',
    title: 'خاطره ۲: شب ایستگاه اول توچال',
    text: 'شب توی ایستگاه اول توچال، با اون هوای خنک و کلی حرف و خنده، یه خاطره‌ی ماندگار برامون ساختیم.',
    color: '#f15bb5'
  }
];

// ---- متغیرهای وضعیت ----
let remaining = balloonsData.length;
let poppedCount = 0;
let modalOpen = false;
let confettiStarted = false;
let audioUnlocked = false;

// ---- عناصر صفحه ----
const introScreen = document.getElementById('intro-screen');
const balloonScreen = document.getElementById('balloon-screen');
const finalScreen = document.getElementById('final-screen');
const startBtn = document.getElementById('start-btn');
const balloonContainer = document.getElementById('balloon-container');
const remainingCountEl = document.getElementById('remaining-count');
const messageModal = document.getElementById('message-modal');
const modalEmoji = document.getElementById('modal-emoji');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const modalCloseBtn = document.getElementById('modal-close-btn');
const replayBtn = document.getElementById('replay-btn');
const photoFrame = document.getElementById('photo-frame');
const birthdayMessage = document.getElementById('birthday-message');
const bgMusic = document.getElementById('bg-music');

// ---- قفل صدا رو باز کن (با اولین کلیک کاربر) ----
function unlockAudio() {
  if (audioUnlocked || !bgMusic) return;
  audioUnlocked = true;
  bgMusic.volume = 0.5;
  bgMusic.play().then(() => {
    bgMusic.pause();
    bgMusic.currentTime = 0;
  }).catch(() => {});
}

// ---- نمایش یک صفحه و مخفی کردن بقیه ----
function showScreen(screenEl) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  screenEl.classList.add('active');
}

// ---- ساخت بادکنک‌ها ----
function renderBalloons() {
  balloonContainer.innerHTML = '';
  remaining = balloonsData.length;
  poppedCount = 0;
  remainingCountEl.textContent = toPersian(remaining);

  balloonsData.forEach((item, index) => {
    const balloon = document.createElement('div');
    balloon.className = 'balloon';
    balloon.style.setProperty('--b-color', item.color);
    balloon.style.animationDelay = `${(index * 0.35).toFixed(2)}s`;

    const label = document.createElement('div');
    label.className = 'balloon-label';
    label.textContent = item.emoji;
    balloon.appendChild(label);

    balloon.addEventListener('click', () => popBalloon(balloon, item));

    balloonContainer.appendChild(balloon);
  });
}

// ---- ترکاندن بادکنک ----
function popBalloon(balloonEl, item) {
  if (modalOpen || balloonEl.classList.contains('popped')) return;

  balloonEl.classList.add('popped');

  remaining--;
  poppedCount++;
  remainingCountEl.textContent = toPersian(remaining);

  setTimeout(() => {
    openModal(item);
  }, 220);
}

// ---- باز کردن پنجره پیام ----
function openModal(item) {
  modalOpen = true;
  modalEmoji.textContent = item.emoji;
  modalTitle.textContent = item.title;
  modalText.textContent = item.text;
  messageModal.classList.add('active');
}

// ---- بستن پنجره پیام ----
modalCloseBtn.addEventListener('click', () => {
  messageModal.classList.remove('active');
  modalOpen = false;

  if (poppedCount >= balloonsData.length) {
    setTimeout(() => {
      goToFinalScreen();
    }, 350);
  }
});

// ---- رفتن به صفحه نهایی جشن ----
function goToFinalScreen() {
  showScreen(finalScreen);

  birthdayMessage.innerHTML = `
    خاله منیره عزیز،<br><br>
    تولدت مبارک! 🎂<br><br>
    امیدوارم سال جدید زندگیت پر از شادی، سلامتی و لحظه‌های قشنگ باشه.<br><br>
    ممنونم که همیشه مثل یه خواهر کنارم بودی و هوامو داشتی. ❤️
  `;

  const img = new Image();
  img.onload = () => {
    photoFrame.innerHTML = '';
    photoFrame.appendChild(img);
    photoFrame.classList.add('has-photo');
  };
  img.src = 'assets/photo.jpg';

  if (!confettiStarted) {
    startConfetti();
    confettiStarted = true;
  }

  if (bgMusic) {
    bgMusic.pause();
    bgMusic.currentTime = 0;
    bgMusic.volume = 0.5;
    bgMusic.play().catch(() => {});
  }
}

// ---- کانفتی ----
function startConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#ffd700', '#ff6b6b', '#4ecdc4', '#45b7d1', '#f7b731', '#ff85a1'];
  const pieces = [];

  for (let i = 0; i < 150; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: 8 + Math.random() * 6,
      h: 10 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      vy: 2 + Math.random() * 3,
      vx: -1 + Math.random() * 2,
      rot: Math.random() * Math.PI,
      vrot: -0.1 + Math.random() * 0.2,
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach(p => {
      p.y += p.vy;
      p.x += p.vx;
      p.rot += p.vrot;

      if (p.y > canvas.height) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }

      ctx.save();
      ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    requestAnimationFrame(animate);
  }
  animate();

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// ---- کلیک روی دکمه شروع ----
startBtn.addEventListener('click', () => {
  unlockAudio();
  renderBalloons();
  showScreen(balloonScreen);
});

// ---- کلیک روی دکمه «از اول ببین» ----
replayBtn.addEventListener('click', () => {
  if (bgMusic) {
    bgMusic.pause();
    bgMusic.currentTime = 0;
  }
  messageModal.classList.remove('active');
  modalOpen = false;
  renderBalloons();
  showScreen(balloonScreen);
});

// ---- اگه کاربر وسط راه روی صفحه کلیک کرد و صدا قفل بود ----
document.addEventListener('click', () => {
  if (finalScreen.classList.contains('active') && bgMusic && bgMusic.paused) {
    bgMusic.play().catch(() => {});
  }
});

// ---- شروع اولیه: نمایش صفحه اول ----
window.addEventListener('load', () => {
  showScreen(introScreen);
});