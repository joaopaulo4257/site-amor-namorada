const name = 'Yasmin';
const nameLetters = document.getElementById('nameLetters');
const phraseBox = document.getElementById('phraseBox');
const openLetter = document.getElementById('openLetter');
const modalOverlay = document.getElementById('modalOverlay');
const closeModal = document.getElementById('closeModal');
const dayCount = document.getElementById('dayCount');
const counterText = document.getElementById('counterText');

const phrases = [
  'Seu sorriso transforma a noite em dia.',
  'A sua voz é a melodia que eu quero ouvir sempre.',
  'Cada detalhe seu deixa o meu coração mais tranquilo.',
  'Seu jeito tímido é parte do que te torna inesquecível.',
  'Você é a estrela mais brilhante do meu céu.',
  'Quero caminhar devagar e descobrir cada pedacinho seu.',
  'Sua presença faz qualquer momento parecer mágico.',
  'É nos seus olhos que encontro paz e coragem.',
];

const relationshipStartDate = null; // Insira a data de início no formato 'YYYY-MM-DD' quando quiser ativar o contador.

function startNameAnimation() {
  nameLetters.innerHTML = '';
  name.split('').forEach((letter, index) => {
    const span = document.createElement('span');
    span.textContent = letter;
    span.style.animationDelay = `${index * 0.12}s`;
    nameLetters.appendChild(span);
  });
}

function updatePhrase() {
  const phrase = phrases[Math.floor(Math.random() * phrases.length)];
  phraseBox.textContent = phrase;
}

function openLetterModal() {
  modalOverlay.classList.remove('hidden');
}

function closeLetterModal() {
  modalOverlay.classList.add('hidden');
}

function updateCounter() {
  if (!relationshipStartDate) {
    dayCount.textContent = '—';
    counterText.textContent = 'Conte os dias juntos depois que você me disser a data.';
    return;
  }

  const start = new Date(relationshipStartDate);
  const now = new Date();
  const diff = Math.floor((now - start) / (1000 * 60 * 60 * 24));
  dayCount.textContent = diff.toLocaleString('pt-BR');
  counterText.textContent = `Já fazem ${diff.toLocaleString('pt-BR')} dias desde o começo dessa jornada.`;
}

function createMouseParticles() {
  const trail = document.querySelector('.particle-trail');
  document.addEventListener('mousemove', (event) => {
    const particle = document.createElement('span');
    particle.className = 'mouse-particle';
    particle.style.left = `${event.clientX}px`;
    particle.style.top = `${event.clientY}px`;
    trail.appendChild(particle);
    setTimeout(() => particle.remove(), 1200);
  });
}

function createStarsOnScroll() {
  const meteorLayer = document.querySelector('.meteors');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    meteorLayer.style.opacity = `${0.05 + Math.min(scrollY / 1200, 0.18)}`;
  });
}

function createMeteorShower() {
  const background = document.querySelector('.background-layer');
  setInterval(() => {
    const meteor = document.createElement('div');
    meteor.className = 'meteor-run';
    meteor.style.left = `${Math.random() * 100}%`;
    meteor.style.top = `${Math.random() * 30}%`;
    background.appendChild(meteor);
    setTimeout(() => meteor.remove(), 1700);
  }, 3000);
}

function addScrollAnimations() {
  const animatedCards = document.querySelectorAll('.card-appear, .card-float');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.18 });
  animatedCards.forEach((card) => observer.observe(card));
}

function init() {
  startNameAnimation();
  updatePhrase();
  updateCounter();
  createMouseParticles();
  createStarsOnScroll();
  createMeteorShower();
  addScrollAnimations();
  setInterval(updatePhrase, 7000);
}

openLetter.addEventListener('click', openLetterModal);
closeModal.addEventListener('click', closeLetterModal);
modalOverlay.addEventListener('click', (event) => {
  if (event.target === modalOverlay) closeLetterModal();
});

init();
