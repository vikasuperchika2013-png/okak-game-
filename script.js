const TIMER_SECONDS = 15;
const CIRCLE_LENGTH = 113.1;
const LETTERS = ['A', 'B', 'C', 'D'];

const MODES = {
  easy:   { label: 'ЛЕГКО',  count: 10, pool: ['easy'] },
  normal: { label: 'НОРМ',   count: 15, pool: ['easy', 'normal'] },
  hard:   { label: 'НЕРЕАЛ', count: 20, pool: ['easy', 'normal', 'hard'] }
};

const ROASTS = [
  { min: 0,  max: 5,  text: 'ну ты и тупой',    title: 'Эх...',        msg: 'Может, Google поможет? Или второй заход.' },
  { min: 6,  max: 10, text: 'лошара',           title: 'Так себе',     msg: 'Не самый худший результат, но и не flex.' },
  { min: 11, max: 15, text: 'да нууу нафиг',    title: 'Неплохо!',     msg: 'Уже можно хвастаться в чате.' },
  { min: 16, max: 20, text: 'кто ты воин',      title: 'АБСОЛЮТ',      msg: 'Ты реально разнёс этот квиз. Респект.' }
];

const QUESTION_BANK = [
  // ── EASY ──
  { diff: 'easy', text: 'Какая планета самая большая в Солнечной системе?', answers: ['Марс', 'Ю\u043f\u0438\u0442\u0435\u0440', 'Сатурн', 'Нептун'], correct: 1, hint: 'Газовый гигант — король планет.' },
  { diff: 'easy', text: 'Сколько бит в одном байте?', answers: ['4', '8', '16', '32'], correct: 1, hint: 'Байт = 8 бит. База информатики.' },
  { diff: 'easy', text: 'Какой элемент обозначается «O»?', answers: ['Олово', 'Осмий', 'Кислород', 'Озон'], correct: 2, hint: 'O — Oxygen. Без него не дышишь.' },
  { diff: 'easy', text: 'Кто написал «Гарри Поттер»?', answers: ['Толкин', 'Роулинг', 'Кинг', 'Льюис'], correct: 1, hint: 'J.K. Rowling — легенда.' },
  { diff: 'easy', text: 'Какая формула воды?', answers: ['CO₂', 'H₂O', 'NaCl', 'O₂'], correct: 1, hint: 'Два водорода + один кислород.' },
  { diff: 'easy', text: 'Сколько дней в обычном году?', answers: ['360', '364', '365', '366'], correct: 2, hint: '366 — только в високосный.' },
  { diff: 'easy', text: 'Столица России?', answers: ['Питер', 'Москва', 'Казань', 'Новосиб'], correct: 1, hint: 'Кремль, метро, пробки.' },
  { diff: 'easy', text: 'Какой цвет получится при смешении синего и жёлтого?', answers: ['Красный', 'Зелёный', 'Фиолетовый', 'Оранжевый'], correct: 1, hint: 'Синий + жёлтый = зелёный. Школьная физика.' },
  { diff: 'easy', text: 'Сколько минут в одном часе?', answers: ['30', '45', '60', '100'], correct: 2, hint: '60 секунд × 60 = ... нет, 60 минут.' },
  { diff: 'easy', text: 'Как называется наш галактический дом?', answers: ['Андромеда', 'Млечный Путь', 'Сомbrero', 'Whirlpool'], correct: 1, hint: 'Milky Way — буквально «Млечный путь».' },
  { diff: 'easy', text: 'Какой язык программирования учат первым чаще всего?', answers: ['Assembly', 'Python', 'Fortran', 'COBOL'], correct: 1, hint: 'Python — простой и мощный.' },
  { diff: 'easy', text: 'Сколько игроков в футбольной команде на поле?', answers: ['9', '10', '11', '12'], correct: 2, hint: '11 на поле, включая вратаря.' },

  // ── NORMAL ──
  { diff: 'normal', text: 'Сколько континентов (классическая модель)?', answers: ['5', '6', '7', '8'], correct: 2, hint: '7 континентов — школьная классика.' },
  { diff: 'normal', text: 'Что такое VPN?', answers: ['Виртуальная частная сеть', 'Быстрый процессор', 'Формат видео', 'Файловая система'], correct: 0, hint: 'Virtual Private Network.' },
  { diff: 'normal', text: 'Когда запустили TikTok (международно)?', answers: ['2014', '2016', '2018', '2020'], correct: 1, hint: 'ByteDance, 2016 год.' },
  { diff: 'normal', text: 'Как называется процесс фотосинтеза у растений?', answers: ['Дыхание', 'Фотосинтез', 'Брожение', 'Эвапорация'], correct: 1, hint: 'Photo + synthesis = еда из света.' },
  { diff: 'normal', text: 'Какой орган самый большой в теле человека?', answers: ['Печень', 'Кожа', 'Мозг', 'Кишечник'], correct: 1, hint: 'Кожа — орган, и самый большой.' },
  { diff: 'normal', text: 'Скорость света примерно?', answers: ['300 000 км/с', '300 км/с', '30 000 км/с', '3 000 000 км/с'], correct: 0, hint: '~299 792 км/с — запомни 300 тысяч.' },
  { diff: 'normal', text: 'Кто нарисовал «Звёздную ночь»?', answers: ['Пикассо', 'Ван Гог', 'Дали', 'Моне'], correct: 1, hint: 'Vincent van Gogh, 1889.' },
  { diff: 'normal', text: 'Что означает HTTP?', answers: ['HyperText Transfer Protocol', 'High Tech Transfer Program', 'Home Tool Transfer Pack', 'Hyper Transfer Text Page'], correct: 0, hint: 'Протокол передачи гипертекста.' },
  { diff: 'normal', text: 'Какой газ нужен для горения?', answers: ['Азот', 'Кислород', 'Углекислый газ', 'Гелий'], correct: 1, hint: 'O₂ — окислитель для огня.' },
  { diff: 'normal', text: 'Сколько струн у стандартной гитары?', answers: ['4', '5', '6', '7'], correct: 2, hint: 'E-A-D-G-B-E — шесть струн.' },
  { diff: 'normal', text: 'Какой год первого iPhone?', answers: ['2005', '2007', '2009', '2010'], correct: 1, hint: 'Steve Jobs, 9 января 2007.' },
  { diff: 'normal', text: 'Что такое RAM?', answers: ['Постоянная память', 'Оперативная память', 'Видеокарта', 'Процессор'], correct: 1, hint: 'Random Access Memory — быстрая память.' },

  // ── HARD ──
  { diff: 'hard', text: 'Какой химический элемент имеет атомный номер 79?', answers: ['Серебро', 'Золото', 'Платина', 'Медь'], correct: 1, hint: 'Au — золото, 79-й в таблице.' },
  { diff: 'hard', text: 'Кто открыл закон всемирного тяготения?', answers: ['Эйнштейн', 'Ньютон', 'Галилей', 'Кеплер'], correct: 1, hint: 'Яблоко + Isaac Newton = физика.' },
  { diff: 'hard', text: 'Сколько бит в IPv4-адресе?', answers: ['16', '32', '64', '128'], correct: 1, hint: 'IPv4 = 32 бита. IPv6 = 128.' },
  { diff: 'hard', text: 'Какой язык программирования создал Guido van Rossum?', answers: ['Java', 'Python', 'Ruby', 'Go'], correct: 1, hint: 'Named after Monty Python.' },
  { diff: 'hard', text: 'Формула площади круга?', answers: ['2πr', 'πr²', 'πd', 'r²'], correct: 1, hint: 'S = π × r × r.' },
  { diff: 'hard', text: 'Какой океан самый большой?', answers: ['Атлантический', 'Индийский', 'Тихий', 'Северный Ледовитый'], correct: 2, hint: 'Pacific — больше всех суш вместе.' },
  { diff: 'hard', text: 'Что такое DNS?', answers: ['Domain Name System', 'Digital Network Service', 'Data Node Server', 'Direct Net Sync'], correct: 0, hint: 'Переводит домены в IP-адреса.' },
  { diff: 'hard', text: 'Какой год падения Берлинской стены?', answers: ['1987', '1989', '1991', '1993'], correct: 1, hint: '9 ноября 1989 — символ конца холодной войны.' },
  { diff: 'hard', text: 'Сколько хромосом у человека?', answers: ['23', '46', '48', '92'], correct: 1, hint: '23 пары = 46 хромосом.' },
  { diff: 'hard', text: 'Какой алгоритм сортировки в среднем O(n log n)?', answers: ['Bubble Sort', 'Quick Sort', 'Selection Sort', 'Insertion Sort'], correct: 1, hint: 'Quick Sort — divide and conquer.' },
  { diff: 'hard', text: 'Какой металл жидкий при комнатной температуре?', answers: ['Натрий', 'Ртуть', 'Галлий', 'Олово'], correct: 1, hint: 'Hg — ртуть, жидкая при комнатной температуре.' },
  { diff: 'hard', text: 'Как называется самая длинная река в мире?', answers: ['Амазонка', 'Нил', 'Янцзы', 'Миссисипи'], correct: 1, hint: 'Спор с Амazonкой, но Нил — классический ответ.' }
];

const screens = {
  start: document.getElementById('screen-start'),
  quiz: document.getElementById('screen-quiz'),
  result: document.getElementById('screen-result')
};

const els = {
  questionNum: document.getElementById('question-num'),
  scoreDisplay: document.getElementById('score-display'),
  progressBar: document.getElementById('progress-bar'),
  questionTag: document.getElementById('question-tag'),
  questionText: document.getElementById('question-text'),
  answers: document.getElementById('answers'),
  feedback: document.getElementById('feedback'),
  feedbackIcon: document.getElementById('feedback-icon'),
  feedbackText: document.getElementById('feedback-text'),
  btnNext: document.getElementById('btn-next'),
  resultTitle: document.getElementById('result-title'),
  resultScore: document.getElementById('result-score'),
  resultTotal: document.getElementById('result-total'),
  resultMessage: document.getElementById('result-message'),
  roastText: document.getElementById('roast-text'),
  roastBubble: document.getElementById('roast-bubble'),
  statCorrect: document.getElementById('stat-correct'),
  statPercent: document.getElementById('stat-percent'),
  statWrong: document.getElementById('stat-wrong'),
  statTimeout: document.getElementById('stat-timeout'),
  timerNum: document.getElementById('timer-num'),
  timerCircle: document.getElementById('timer-circle'),
  timerWrap: document.getElementById('timer-wrap'),
  modeBadgeHud: document.getElementById('mode-badge-hud')
};

let selectedMode = 'normal';
let activeQuestions = [];
let currentIndex = 0;
let score = 0;
let timeouts = 0;
let wrong = 0;
let answered = false;
let timerInterval = null;
let timeLeft = TIMER_SECONDS;
let autoAdvanceTimeout = null;

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildQuestionSet(mode) {
  const cfg = MODES[mode];
  const pool = QUESTION_BANK.filter(q => cfg.pool.includes(q.diff));
  const shuffled = shuffle(pool);
  return shuffled.slice(0, cfg.count);
}

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
}

function clearTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  if (autoAdvanceTimeout) {
    clearTimeout(autoAdvanceTimeout);
    autoAdvanceTimeout = null;
  }
}

function updateTimerUI() {
  els.timerNum.textContent = timeLeft;
  const offset = CIRCLE_LENGTH * (1 - timeLeft / TIMER_SECONDS);
  els.timerCircle.style.strokeDashoffset = offset;
  els.timerWrap.classList.toggle('urgent', timeLeft <= 5);
}

function startTimer() {
  clearTimer();
  timeLeft = TIMER_SECONDS;
  updateTimerUI();

  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerUI();
    if (timeLeft <= 0) {
      clearTimer();
      handleTimeout();
    }
  }, 1000);
}

function disableAnswers() {
  els.answers.querySelectorAll('.answer-btn').forEach(b => {
    b.disabled = true;
    b.classList.add('disabled');
  });
}

function showFeedback(type, icon, text, autoNext = false) {
  els.feedback.classList.remove('hidden', 'correct-fb', 'wrong-fb', 'timeout-fb');
  els.feedback.classList.add(type + '-fb');
  els.feedbackIcon.textContent = icon;
  els.feedbackText.textContent = text;

  if (autoNext) {
    els.btnNext.classList.add('hidden');
    autoAdvanceTimeout = setTimeout(() => nextQuestion(), 1800);
  } else {
    els.btnNext.classList.remove('hidden');
  }
}

function handleTimeout() {
  if (answered) return;
  answered = true;
  timeouts++;

  const q = activeQuestions[currentIndex];
  disableAnswers();

  els.answers.querySelectorAll('.answer-btn').forEach((b, i) => {
    if (i === q.correct) b.classList.add('correct');
  });

  showFeedback('timeout', '⏱', 'Время вышло! Баллы не засчитаны. ' + q.hint, true);
}

function startQuiz() {
  activeQuestions = buildQuestionSet(selectedMode);
  currentIndex = 0;
  score = 0;
  wrong = 0;
  timeouts = 0;
  answered = false;

  els.modeBadgeHud.textContent = MODES[selectedMode].label;
  document.body.classList.toggle('mode-hard-active', selectedMode === 'hard');

  showScreen('quiz');
  renderQuestion();
}

function renderQuestion() {
  answered = false;
  clearTimer();

  els.feedback.classList.add('hidden');
  els.feedback.classList.remove('correct-fb', 'wrong-fb', 'timeout-fb');
  els.btnNext.classList.remove('hidden');

  const q = activeQuestions[currentIndex];
  const total = activeQuestions.length;

  els.questionNum.textContent = `${currentIndex + 1} / ${total}`;
  els.scoreDisplay.textContent = score;
  els.progressBar.style.width = `${(currentIndex / total) * 100}%`;
  els.questionTag.textContent = `#${currentIndex + 1}`;
  els.questionText.textContent = q.text;

  els.answers.innerHTML = '';
  q.answers.forEach((answer, i) => {
    const btn = document.createElement('button');
    btn.className = 'answer-btn';
    btn.dataset.letter = LETTERS[i];
    btn.textContent = answer;
    btn.addEventListener('click', () => selectAnswer(i));
    els.answers.appendChild(btn);
  });

  startTimer();
}

function selectAnswer(index) {
  if (answered) return;
  answered = true;
  clearTimer();

  const q = activeQuestions[currentIndex];
  const isCorrect = index === q.correct;

  disableAnswers();
  els.answers.querySelectorAll('.answer-btn').forEach((b, i) => {
    if (i === q.correct) b.classList.add('correct');
    if (i === index && !isCorrect) b.classList.add('wrong');
  });

  if (isCorrect) {
    score++;
    els.scoreDisplay.textContent = score;
    showFeedback('correct', '✓', 'Верно! ' + q.hint);
  } else {
    wrong++;
    showFeedback('wrong', '✗', 'Мимо. ' + q.hint);
  }
}

function nextQuestion() {
  clearTimer();
  currentIndex++;
  if (currentIndex >= activeQuestions.length) {
    showResults();
  } else {
    renderQuestion();
  }
}

function getRoast(s) {
  return ROASTS.find(r => s >= r.min && s <= r.max) || ROASTS[0];
}

function showResults() {
  showScreen('result');

  const total = activeQuestions.length;
  const percent = Math.round((score / total) * 100);
  const roast = getRoast(score);

  els.roastText.textContent = roast.text;
  els.roastBubble.classList.toggle('roast-legend', score >= 16);

  els.resultTitle.textContent = roast.title;
  els.resultScore.textContent = score;
  els.resultTotal.textContent = `/ ${total}`;
  els.resultMessage.textContent = roast.msg;
  els.statCorrect.textContent = score;
  els.statPercent.textContent = percent + '%';
  els.statWrong.textContent = wrong;
  els.statTimeout.textContent = timeouts;

  if (score >= 11) {
    launchConfetti();
  }
}

function restartQuiz() {
  clearTimer();
  showScreen('start');
}

/* ─── MODE PICKER ─── */
document.querySelectorAll('.mode-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    selectedMode = card.dataset.mode;
  });
});

document.getElementById('btn-start').addEventListener('click', startQuiz);
els.btnNext.addEventListener('click', nextQuestion);
document.getElementById('btn-restart').addEventListener('click', restartQuiz);

/* ─── CUSTOM CURSOR ─── */
const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');
let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  dot.style.left = mouseX + 'px';
  dot.style.top = mouseY + 'px';
});

function animateRing() {
  ringX += (mouseX - ringX) * 0.15;
  ringY += (mouseY - ringY) * 0.15;
  ring.style.left = ringX + 'px';
  ring.style.top = ringY + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

document.addEventListener('mouseover', e => {
  if (e.target.closest('.btn, .answer-btn, .mode-card')) {
    document.body.classList.add('cursor-hover');
  }
});

document.addEventListener('mouseout', e => {
  if (e.target.closest('.btn, .answer-btn, .mode-card')) {
    document.body.classList.remove('cursor-hover');
  }
});

/* ─── CONFETTI ─── */
function launchConfetti() {
  const canvas = document.getElementById('confetti');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#c8ff00', '#ff2d95', '#00f5ff', '#b026ff', '#ffe600'];
  const particles = [];

  const count = score >= 16 ? 200 : 120;
  for (let i = 0; i < count; i++) {
    particles.push({
      x: canvas.width / 2 + (Math.random() - 0.5) * 300,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 14,
      vy: Math.random() * -16 - 4,
      size: Math.random() * 10 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 12,
      gravity: 0.28,
      life: 1
    });
  }

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    particles.forEach(p => {
      if (p.life <= 0) return;
      alive = true;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.rotation += p.rotSpeed;
      p.life -= 0.007;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      if (Math.random() > 0.5) {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    frame++;
    if (alive && frame < 350) {
      requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  draw();
}

window.addEventListener('resize', () => {
  const canvas = document.getElementById('confetti');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
