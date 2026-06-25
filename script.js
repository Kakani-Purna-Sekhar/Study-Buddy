const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatWindow = document.getElementById('chatWindow');
const backToTop = document.getElementById('backToTop');
const revealItems = document.querySelectorAll('.reveal');
const progressFill = document.getElementById('progressFill');
const progressLabel = document.getElementById('progressLabel');
const xpCount = document.getElementById('xpCount');
const streakCount = document.getElementById('streakCount');
const dailyQuote = document.getElementById('dailyQuote');
const funFact = document.getElementById('funFact');

const quoteList = [
  'Small steps every day create big results.',
  'Curiosity is the first step to genius.',
  'Mistakes are proof that you are learning.',
  'A brave learner asks one more question.',
  'Practice turns hard things into easy things.'
];

const factList = [
  'The human brain keeps learning new things throughout life.',
  'Some plants can move their leaves to catch sunlight.',
  'The Earth spins once every day.',
  'Reading aloud can improve memory and confidence.',
  'Computers follow instructions just like a very fast helper.'
];

const aiReplies = {
  'photosynthesis': [
    '<strong>Hint</strong><br>Plants make their own food using sunlight, water, and carbon dioxide.',
    '<strong>Explanation</strong><br>Inside the leaves, chlorophyll captures sunlight and helps the plant change water and air into sugar.',
    '<strong>Example</strong><br>A sunflower uses sunlight during the day to prepare food for growth.',
    '<strong>Final Answer</strong><br>Photosynthesis is the process by which green plants make food using sunlight, water, and carbon dioxide.'
  ],
  'gravity': [
    '<strong>Hint</strong><br>Gravity is the force that pulls objects toward each other.',
    '<strong>Explanation</strong><br>Earth’s gravity keeps us on the ground and makes things fall when we drop them.',
    '<strong>Example</strong><br>A ball thrown into the air comes back down because of gravity.',
    '<strong>Final Answer</strong><br>Gravity is the force of attraction between objects, especially the pull that Earth has on things around it.'
  ],
  'default': [
    '<strong>Hint</strong><br>Think about the main idea first, then look for important details.',
    '<strong>Explanation</strong><br>Break the topic into small parts and understand one part at a time.',
    '<strong>Example</strong><br>If you are studying a chapter, read a small section and summarize it in your own words.',
    '<strong>Final Answer</strong><br>Study Buddy is ready to help. Ask about any school topic and I will explain it step by step.'
  ]
};

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function animateCounter(element, target) {
  const duration = 1400;
  const start = 0;
  const startTime = performance.now();

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = Math.floor(start + (target - start) * progress);
    element.textContent = value;
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

function animateProgress(target) {
  const duration = 1600;
  const startTime = performance.now();

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(target * eased);
    progressFill.style.width = `${value}%`;
    progressLabel.textContent = `${value}%`;
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

function scrollToBottom() {
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function addMessage(text, type) {
  const message = document.createElement('div');
  message.className = `message ${type}`;
  message.innerHTML = text;
  chatWindow.appendChild(message);
  scrollToBottom();
  return message;
}

function typeMessage(targetElement, fullText, done) {
  const plainText = fullText;
  let index = 0;
  targetElement.innerHTML = '';

  function typeNext() {
    if (index < plainText.length) {
      targetElement.innerHTML = plainText.slice(0, index + 1);
      index += 1;
      scrollToBottom();
      setTimeout(typeNext, 18);
    } else if (done) {
      done();
    }
  }

  typeNext();
}

function getResponseSet(question) {
  const normalized = question.toLowerCase();
  if (normalized.includes('photosynthesis')) {
    return aiReplies.photosynthesis;
  }
  if (normalized.includes('gravity')) {
    return aiReplies.gravity;
  }
  return aiReplies.default;
}

function respondWithTyping(question) {
  const responseSet = getResponseSet(question);
  let step = 0;

  function showNext() {
    if (step >= responseSet.length) {
      return;
    }

    const bubble = addMessage('', 'ai');
    typeMessage(bubble, responseSet[step], () => {
      step += 1;
      setTimeout(showNext, 650);
    });
  }

  showNext();
}

navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const question = chatInput.value.trim();
  if (!question) {
    return;
  }

  addMessage(question, 'student');
  chatInput.value = '';

  setTimeout(() => respondWithTyping(question), 500);
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

revealItems.forEach((item) => observer.observe(item));

window.addEventListener('load', () => {
  dailyQuote.textContent = pickRandom(quoteList);
  funFact.textContent = pickRandom(factList);
  addMessage('Hi! I am Study Buddy. Ask me a study question and I will help step by step.', 'ai');
  animateCounter(xpCount, 1200);
  animateCounter(streakCount, 8);
  animateProgress(72);
});
