const LETTER_CONTENT = `Bu, mungkin aku sering lupa mengucapkannya secara langsung...

Maafkan aku karena selama ini sering nakal, keras kepala, dan belum bisa menjadi anak yang selalu membuat Ibu tenang. Aku sadar, sering kali saat Ibu menyuruhku melakukan sesuatu, aku malah menunda, mengeluh, atau bersikap yang tanpa sadar membuat hati Ibu sakit.

Padahal, semua perintah dan nasihat Ibu selalu lahir dari rasa sayang yang paling tulus untuk masa depanku. Ibu tidak pernah berhenti mendoakanku, merawatku, dan memaafkanku bahkan sebelum aku sempat meminta maaf.

Terima kasih untuk hati Ibu yang seluas langit biru. Mulai hari ini, aku ingin belajar menjadi anak yang lebih patuh, lebih peka, dan tidak lagi menyakiti hati Ibu.

Sehat dan bahagia selalu ya, Bu. Aku sayang Ibu.`;

const openEnvelopeBtn = document.getElementById('openEnvelopeBtn');
const envelopeOverlay = document.getElementById('envelopeOverlay');
const mainPage = document.getElementById('mainPage');
const letterText = document.getElementById('letterText');
const letterFooter = document.getElementById('letterFooter');
const promisesSection = document.getElementById('promisesSection');
const forgiveBtn = document.getElementById('forgiveBtn');
const hugBtn = document.getElementById('hugBtn');
const replayBtn = document.getElementById('replayBtn');
const feedbackMessage = document.getElementById('feedbackMessage');
const floatingLayer = document.getElementById('floating-layer');

let typingTimer = null;

function spawnParticle(symbol, minDuration = 5, maxDuration = 9, size = 20) {
  const el = document.createElement('span');
  el.className = 'floating-particle';
  el.textContent = symbol;
  el.style.left = `${Math.random() * 100}vw`;
  el.style.fontSize = `${size}px`;
  const duration = (Math.random() * (maxDuration - minDuration) + minDuration).toFixed(2);
  el.style.animationDuration = `${duration}s`;

  floatingLayer.appendChild(el);
  setTimeout(() => el.remove(), Number(duration) * 1000 + 200);
}

function startAmbientParticles() {
  const symbols = ['💙', '🤍', '✨', '🫧'];
  setInterval(() => {
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    const size = Math.floor(Math.random() * 10) + 16;
    spawnParticle(symbol, 6, 10, size);
  }, 850);
}

function burstCelebration(count = 24) {
  const symbols = ['💙', '🤍', '✨', '🫧'];
  for (let i = 0; i < count; i += 1) {
    setTimeout(() => {
      const symbol = symbols[i % symbols.length];
      spawnParticle(symbol, 2.5, 4.5, 22);
    }, i * 55);
  }
}

function typeLetter(text, index = 0) {
  clearTimeout(typingTimer);
  if (index === 0) {
    letterText.textContent = '';
    letterFooter.classList.add('is-hidden');
    promisesSection.classList.add('is-hidden');
  }

  if (index < text.length) {
    letterText.textContent += text.charAt(index);
    typingTimer = setTimeout(() => typeLetter(text, index + 1), 28);
  } else {
    letterFooter.classList.remove('is-hidden');
    setTimeout(() => {
      promisesSection.classList.remove('is-hidden');
    }, 350);
  }
}

openEnvelopeBtn.addEventListener('click', () => {
  envelopeOverlay.classList.add('is-closing');
  setTimeout(() => {
    envelopeOverlay.classList.add('is-hidden');
    mainPage.classList.remove('is-hidden');
    typeLetter(LETTER_CONTENT);
  }, 550);
});

forgiveBtn.addEventListener('click', () => {
  feedbackMessage.textContent = 'Alhamdulillah, terima kasih banyak Bu 💙 Aku janji akan terus belajar menjadi anak yang lebih baik.';
  burstCelebration(26);
});

hugBtn.addEventListener('click', () => {
  feedbackMessage.textContent = '🤗 Pelukan hangat untuk Ibu! Yuk peluk Ibu langsung sekarang juga.';
  burstCelebration(20);
});

replayBtn.addEventListener('click', () => {
  feedbackMessage.textContent = '';
  typeLetter(LETTER_CONTENT);
});

startAmbientParticles();