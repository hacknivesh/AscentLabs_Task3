// =========================================
// QUESTION BANKS (12 PER ARENA -> 10 SHUFFLED EACH MATCH)
// =========================================
const QUIZ_BANKS = {
  cricket: {
    label: 'CRICKET & IPL BLITZ',
    questions: [
      {
        q: 'Who holds the record for the highest individual score in an IPL match (175*)?',
        options: ['Chris Gayle', 'Brendon McCullum', 'AB de Villiers', 'KL Rahul'],
        answer: 'Chris Gayle'
      },
      {
        q: 'Which franchise won the inaugural Indian Premier League season in 2008?',
        options: ['Rajasthan Royals', 'Chennai Super Kings', 'Mumbai Indians', 'Deccan Chargers'],
        answer: 'Rajasthan Royals'
      },
      {
        q: 'Which stadium serves as the home ground for Royal Challengers Bengaluru?',
        options: ['M. Chinnaswamy Stadium', 'Wankhede Stadium', 'Eden Gardens', 'Chepauk Stadium'],
        answer: 'M. Chinnaswamy Stadium'
      },
      {
        q: 'Who scored a record 973 runs to win the Orange Cap in IPL 2016?',
        options: ['Virat Kohli', 'David Warner', 'Shubman Gill', 'Jos Buttler'],
        answer: 'Virat Kohli'
      },
      {
        q: 'Who took the very first hat-trick in IPL history back in 2008?',
        options: ['Lakshmipathy Balaji', 'Amit Mishra', 'Yuvraj Singh', 'Lasith Malinga'],
        answer: 'Lakshmipathy Balaji'
      },
      {
        q: 'Which bowler holds the best bowling figures in a single IPL match (6/12)?',
        options: ['Alzarri Joseph', 'Sohail Tanvir', 'Adam Zampa', 'Anil Kumble'],
        answer: 'Alzarri Joseph'
      },
      {
        q: 'Which mode of dismissal is NOT credited to the bowler’s wicket tally?',
        options: ['Run out', 'Stumped', 'Hit wicket', 'Caught behind'],
        answer: 'Run out'
      },
      {
        q: 'Which country won the first-ever ICC Men’s T20 World Cup in 2007?',
        options: ['India', 'Pakistan', 'Australia', 'Sri Lanka'],
        answer: 'India'
      },
      {
        q: 'Who hit the fastest century in IPL history off just 30 deliveries?',
        options: ['Chris Gayle', 'Yusuf Pathan', 'David Miller', 'Travis Head'],
        answer: 'Chris Gayle'
      },
      {
        q: 'Which legendary Indian batter is famously nicknamed "The Wall"?',
        options: ['Rahul Dravid', 'Sachin Tendulkar', 'VVS Laxman', 'Sunil Gavaskar'],
        answer: 'Rahul Dravid'
      },
      {
        q: 'How many legal deliveries make up one standard over in international cricket?',
        options: ['6 balls', '5 balls', '8 balls', '4 balls'],
        answer: '6 balls'
      },
      {
        q: 'How many runs are awarded when a batter clears the boundary rope on the full?',
        options: ['6 runs', '4 runs', '5 runs', '8 runs'],
        answer: '6 runs'
      }
    ]
  },

  coding: {
    label: 'CODING & CS TRIVIA',
    questions: [
      {
        q: 'What is the average-case time complexity of searching an element in a Hash Table?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        answer: 'O(1)'
      },
      {
        q: 'Which data structure strictly follows the LIFO (Last-In, First-Out) principle?',
        options: ['Stack', 'Queue', 'Linked List', 'Binary Heap'],
        answer: 'Stack'
      },
      {
        q: 'In JavaScript, what does evaluating `typeof null` return?',
        options: ['"object"', '"null"', '"undefined"', '"boolean"'],
        answer: '"object"'
      },
      {
        q: 'Which database normal form specifically removes transitive functional dependencies?',
        options: ['3NF (Third Normal Form)', '1NF (First Normal Form)', '2NF (Second Normal Form)', '0NF'],
        answer: '3NF (Third Normal Form)'
      },
      {
        q: 'What is the worst-case time complexity of Binary Search on a sorted array of size n?',
        options: ['O(log n)', 'O(n)', 'O(1)', 'O(n²)'],
        answer: 'O(log n)'
      },
      {
        q: 'Which HTTP status code indicates that the requested resource was Not Found?',
        options: ['404', '401', '500', '301'],
        answer: '404'
      },
      {
        q: 'Which CSS module is built specifically for two-dimensional (rows & columns) layouts?',
        options: ['CSS Grid', 'CSS Flexbox', 'CSS Float', 'CSS Box Model'],
        answer: 'CSS Grid'
      },
      {
        q: 'Which JavaScript array method returns a brand-new array by transforming each element?',
        options: ['map()', 'forEach()', 'push()', 'splice()'],
        answer: 'map()'
      },
      {
        q: 'Which SQL command removes all rows from a table rapidly while keeping its schema intact?',
        options: ['TRUNCATE', 'DROP', 'ALTER', 'UPDATE'],
        answer: 'TRUNCATE'
      },
      {
        q: 'In Git, which command downloads remote commits without automatically merging them?',
        options: ['git fetch', 'git pull', 'git push', 'git commit'],
        answer: 'git fetch'
      },
      {
        q: 'Which HTML element defines an unordered bulleted list?',
        options: ['<ul>', '<ol>', '<dl>', '<list>'],
        answer: '<ul>'
      },
      {
        q: 'Which stateless application-layer protocol powers communication across the Web?',
        options: ['HTTP', 'FTP', 'SMTP', 'SSH'],
        answer: 'HTTP'
      }
    ]
  },

  gk: {
    label: 'GLOBAL RAPID FIRE',
    questions: [
      {
        q: 'Which planet in our solar system has the most prominent ring system?',
        options: ['Saturn', 'Mars', 'Mercury', 'Venus'],
        answer: 'Saturn'
      },
      {
        q: 'What is the chemical symbol for Gold on the Periodic Table?',
        options: ['Au', 'Ag', 'Gd', 'Go'],
        answer: 'Au'
      },
      {
        q: 'Which is the smallest independent country in the world by land area?',
        options: ['Vatican City', 'Monaco', 'San Marino', 'Liechtenstein'],
        answer: 'Vatican City'
      },
      {
        q: 'Who painted the iconic masterpiece "The Starry Night"?',
        options: ['Vincent van Gogh', 'Pablo Picasso', 'Claude Monet', 'Leonardo da Vinci'],
        answer: 'Vincent van Gogh'
      },
      {
        q: 'What is the hardest naturally occurring mineral on the Mohs scale?',
        options: ['Diamond', 'Quartz', 'Topaz', 'Corundum'],
        answer: 'Diamond'
      },
      {
        q: 'Which ocean is both the largest and deepest on Earth?',
        options: ['Pacific Ocean', 'Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean'],
        answer: 'Pacific Ocean'
      },
      {
        q: 'In which year did Apollo 11 first land humans on the Moon?',
        options: ['1969', '1965', '1972', '1959'],
        answer: '1969'
      },
      {
        q: 'Which organ in the human body is responsible for producing insulin?',
        options: ['Pancreas', 'Liver', 'Kidney', 'Spleen'],
        answer: 'Pancreas'
      },
      {
        q: 'Which gas makes up roughly 78% of Earth’s atmosphere?',
        options: ['Nitrogen', 'Oxygen', 'Carbon Dioxide', 'Argon'],
        answer: 'Nitrogen'
      },
      {
        q: 'How many elements are officially confirmed on the modern Periodic Table?',
        options: ['118', '108', '112', '124'],
        answer: '118'
      },
      {
        q: 'What is the approximate speed of light in a vacuum?',
        options: ['300,000 km/s', '150,000 km/s', '30,000 km/s', '1,000,000 km/s'],
        answer: '300,000 km/s'
      },
      {
        q: 'What is the capital city of Japan?',
        options: ['Tokyo', 'Kyoto', 'Osaka', 'Hiroshima'],
        answer: 'Tokyo'
      }
    ]
  }
};

const QUESTIONS_PER_MATCH = 10;
const TIME_PER_QUESTION = 15;
const RING_CIRCUMFERENCE = 2 * Math.PI * 32; // r = 32
const ACC_CIRCUMFERENCE = 2 * Math.PI * 58; // r = 58

// =========================================
// STATE & STORAGE
// =========================================
let selectedCategory = 'cricket';
let activeQuestions = [];
let currentIndex = 0;
let score = 0;
let correctCount = 0;
let streak = 0;
let maxStreak = 0;
let timeLeft = TIME_PER_QUESTION;
let timerInterval = null;
let answeredCurrent = false;
let matchHistory = [];
let soundEnabled = true;
let audioCtx = null;

let highScores = JSON.parse(localStorage.getItem('rapidFireHighScores')) || {
  cricket: 0,
  coding: 0,
  gk: 0
};

// =========================================
// DOM REFERENCES
// =========================================
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');

const homeLogo = document.getElementById('homeLogo');
const soundToggle = document.getElementById('soundToggle');
const globalBestDisplay = document.getElementById('globalBestDisplay');
const deckCards = document.querySelectorAll('.deck-card');
const startQuizBtn = document.getElementById('startQuizBtn');

const laserFill = document.getElementById('laserFill');
const qProgress = document.getElementById('qProgress');
const timerBox = document.getElementById('timerBox');
const timerCircle = document.getElementById('timerCircle');
const timerNum = document.getElementById('timerNum');
const streakBadge = document.getElementById('streakBadge');
const streakNum = document.getElementById('streakNum');
const liveScore = document.getElementById('liveScore');

const questionStage = document.getElementById('questionStage');
const activeArenaTag = document.getElementById('activeArenaTag');
const pointsPopup = document.getElementById('pointsPopup');
const questionText = document.getElementById('questionText');
const optionsGrid = document.getElementById('optionsGrid');
const feedbackBar = document.getElementById('feedbackBar');
const feedbackMsg = document.getElementById('feedbackMsg');
const nextBtn = document.getElementById('nextBtn');

const newRecordBanner = document.getElementById('newRecordBanner');
const accCircle = document.getElementById('accCircle');
const finalAccuracy = document.getElementById('finalAccuracy');
const rankBadge = document.getElementById('rankBadge');
const resultHeadline = document.getElementById('resultHeadline');
const resultSubtext = document.getElementById('resultSubtext');
const finalPoints = document.getElementById('finalPoints');
const finalCorrect = document.getElementById('finalCorrect');
const finalStreak = document.getElementById('finalStreak');
const arenaBestResult = document.getElementById('arenaBestResult');
const restartBtn = document.getElementById('restartBtn');
const switchArenaBtn = document.getElementById('switchArenaBtn');
const reviewList = document.getElementById('reviewList');

// =========================================
// WEB AUDIO SYNTH SOUND ENGINE (ZERO EXTERNAL FILES)
// =========================================
function playTone(freq, duration = 0.12, type = 'sine', vol = 0.12) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (_) {}
}

function sfxCorrect() {
  playTone(587.33, 0.1, 'triangle', 0.14);
  setTimeout(() => playTone(880, 0.18, 'triangle', 0.14), 70);
}

function sfxWrong() {
  playTone(190, 0.22, 'sawtooth', 0.1);
  setTimeout(() => playTone(145, 0.26, 'sawtooth', 0.1), 100);
}

function sfxTick() {
  playTone(720, 0.05, 'square', 0.05);
}

function sfxVictory() {
  [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
    setTimeout(() => playTone(n, 0.2, 'triangle', 0.14), i * 95);
  });
}

// =========================================
// FISHER-YATES SHUFFLE HELPER (LEVEL UP)
// =========================================
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// =========================================
// SCREEN & LOBBY MANAGEMENT
// =========================================
function showScreen(target) {
  [startScreen, quizScreen, resultScreen].forEach(s => s.classList.remove('active'));
  target.classList.add('active');
}

function refreshHighScoreUI() {
  document.getElementById('best-cricket').textContent = `BEST: ${highScores.cricket}`;
  document.getElementById('best-coding').textContent = `BEST: ${highScores.coding}`;
  document.getElementById('best-gk').textContent = `BEST: ${highScores.gk}`;
  const overallMax = Math.max(highScores.cricket, highScores.coding, highScores.gk);
  globalBestDisplay.textContent = `${overallMax} PTS`;
}

// =========================================
// MATCH FLOW
// =========================================
function startMatch() {
  clearInterval(timerInterval);
  const bank = QUIZ_BANKS[selectedCategory];

  // Shuffle questions and pick 10, shuffling each question's options too
  activeQuestions = shuffleArray(bank.questions)
    .slice(0, QUESTIONS_PER_MATCH)
    .map(item => ({
      q: item.q,
      options: shuffleArray(item.options),
      answer: item.answer
    }));

  currentIndex = 0;
  score = 0;
  correctCount = 0;
  streak = 0;
  maxStreak = 0;
  matchHistory = [];

  liveScore.textContent = '0';
  streakBadge.classList.add('hidden');
  activeArenaTag.textContent = bank.label;

  showScreen(quizScreen);
  renderQuestion();
}

function renderQuestion() {
  clearInterval(timerInterval);
  answeredCurrent = false;
  timeLeft = TIME_PER_QUESTION;

  const item = activeQuestions[currentIndex];
  qProgress.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${QUESTIONS_PER_MATCH}`;
  questionText.textContent = item.q;
  feedbackBar.classList.add('hidden');
  pointsPopup.classList.remove('show');
  questionStage.classList.remove('shake');

  // Render 4 options with number shortcut tags
  optionsGrid.innerHTML = item.options.map((opt, idx) => `
    <button type="button" class="option-btn" data-index="${idx}">
      <span class="opt-key">${idx + 1}</span>
      <span>${opt}</span>
    </button>
  `).join('');

  optionsGrid.querySelectorAll('.option-btn').forEach((btn, idx) => {
    btn.addEventListener('click', () => handleAnswer(item.options[idx], btn));
  });

  updateTimerUI();
  timerInterval = setInterval(() => {
    timeLeft--;
    if (timeLeft <= 3 && timeLeft > 0) sfxTick();
    updateTimerUI();

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleTimeout();
    }
  }, 1000);
}

function updateTimerUI() {
  const ratio = Math.max(0, timeLeft / TIME_PER_QUESTION);
  timerNum.textContent = timeLeft;
  timerCircle.style.strokeDashoffset = RING_CIRCUMFERENCE * (1 - ratio);
  laserFill.style.width = `${ratio * 100}%`;

  let color = '#d4ff00';
  if (timeLeft <= 5) {
    color = '#ff385c';
    timerBox.classList.add('urgent');
  } else if (timeLeft <= 9) {
    color = '#ffb800';
    timerBox.classList.remove('urgent');
  } else {
    timerBox.classList.remove('urgent');
  }

  timerCircle.style.stroke = color;
  laserFill.style.backgroundColor = color;
  laserFill.style.boxShadow = `0 0 14px ${color}`;
}

function handleAnswer(chosen, clickedBtn) {
  if (answeredCurrent) return;
  answeredCurrent = true;
  clearInterval(timerInterval);
  timerBox.classList.remove('urgent');

  const item = activeQuestions[currentIndex];
  const isCorrect = chosen === item.answer;
  const buttons = optionsGrid.querySelectorAll('.option-btn');

  buttons.forEach(btn => {
    btn.disabled = true;
    const text = btn.querySelector('span:last-child').textContent;
    if (text === item.answer) {
      btn.classList.add('correct');
    } else if (btn === clickedBtn && !isCorrect) {
      btn.classList.add('wrong');
    } else {
      btn.classList.add('dimmed');
    }
  });

  if (isCorrect) {
    correctCount++;
    streak++;
    if (streak > maxStreak) maxStreak = streak;

    const speedBonus = timeLeft * 10;
    const streakBonus = (streak - 1) * 25;
    const gained = 100 + speedBonus + streakBonus;
    score += gained;

    liveScore.textContent = score;
    pointsPopup.textContent = `+${gained} PTS`;
    pointsPopup.classList.add('show');

    if (streak >= 2) {
      streakNum.textContent = streak;
      streakBadge.classList.remove('hidden');
    }

    feedbackMsg.textContent = streak >= 3 ? `🔥 ON FIRE! ${streak}x STREAK!` : '✓ LOCKED IN! CORRECT ANSWER.';
    feedbackMsg.className = 'feedback-msg good';
    sfxCorrect();
  } else {
    streak = 0;
    streakBadge.classList.add('hidden');
    questionStage.classList.add('shake');
    feedbackMsg.textContent = `✕ MISSED — Correct: ${item.answer}`;
    feedbackMsg.className = 'feedback-msg bad';
    sfxWrong();
  }

  matchHistory.push({
    q: item.q,
    chosen,
    answer: item.answer,
    isCorrect
  });

  nextBtn.textContent = currentIndex === QUESTIONS_PER_MATCH - 1 ? 'VIEW RESULTS →' : 'NEXT QUESTION →';
  feedbackBar.classList.remove('hidden');
}

function handleTimeout() {
  if (answeredCurrent) return;
  answeredCurrent = true;
  timerBox.classList.remove('urgent');

  const item = activeQuestions[currentIndex];
  const buttons = optionsGrid.querySelectorAll('.option-btn');

  buttons.forEach(btn => {
    btn.disabled = true;
    const text = btn.querySelector('span:last-child').textContent;
    if (text === item.answer) btn.classList.add('correct');
    else btn.classList.add('dimmed');
  });

  streak = 0;
  streakBadge.classList.add('hidden');
  questionStage.classList.add('shake');
  feedbackMsg.textContent = `⏱ TIME'S UP! Correct: ${item.answer}`;
  feedbackMsg.className = 'feedback-msg bad';
  sfxWrong();

  matchHistory.push({
    q: item.q,
    chosen: 'Timed Out',
    answer: item.answer,
    isCorrect: false
  });

  nextBtn.textContent = currentIndex === QUESTIONS_PER_MATCH - 1 ? 'VIEW RESULTS →' : 'NEXT QUESTION →';
  feedbackBar.classList.remove('hidden');
}

function advanceQuestion() {
  if (!answeredCurrent) return;
  if (currentIndex < QUESTIONS_PER_MATCH - 1) {
    currentIndex++;
    renderQuestion();
  } else {
    showResults();
  }
}

// =========================================
// RESULTS & HIGH SCORE SAVING (LEVEL UP)
// =========================================
function showResults() {
  clearInterval(timerInterval);
  showScreen(resultScreen);

  const accuracy = Math.round((correctCount / QUESTIONS_PER_MATCH) * 100);
  const prevBest = highScores[selectedCategory] || 0;
  const isNewRecord = score > prevBest && score > 0;

  if (isNewRecord) {
    highScores[selectedCategory] = score;
    localStorage.setItem('rapidFireHighScores', JSON.stringify(highScores));
    refreshHighScoreUI();
    newRecordBanner.classList.remove('hidden');
    launchArenaConfetti();
    sfxVictory();
  } else {
    newRecordBanner.classList.add('hidden');
    if (accuracy >= 70) {
      launchArenaConfetti();
      sfxVictory();
    }
  }

  // Animate Accuracy Donut
  accCircle.style.strokeDashoffset = ACC_CIRCUMFERENCE;
  setTimeout(() => {
    accCircle.style.strokeDashoffset = ACC_CIRCUMFERENCE * (1 - accuracy / 100);
  }, 80);

  finalAccuracy.textContent = `${accuracy}%`;
  finalPoints.textContent = score;
  finalCorrect.textContent = `${correctCount} / ${QUESTIONS_PER_MATCH}`;
  finalStreak.textContent = `${maxStreak}x`;
  arenaBestResult.textContent = highScores[selectedCategory];

  if (accuracy >= 90) {
    rankBadge.textContent = 'RANK: S-TIER LEGEND';
    resultHeadline.textContent = 'Absolute Domination!';
    resultSubtext.textContent = 'Lightning reflexes and razor-sharp accuracy.';
  } else if (accuracy >= 70) {
    rankBadge.textContent = 'RANK: PRO CONTENDER';
    resultHeadline.textContent = 'Strong Arena Run!';
    resultSubtext.textContent = 'You handled the pressure well—run it back to beat your record.';
  } else if (accuracy >= 40) {
    rankBadge.textContent = 'RANK: CHALLENGER';
    resultHeadline.textContent = 'Decent Warm-Up!';
    resultSubtext.textContent = 'Check your missed answers below and hit rematch.';
  } else {
    rankBadge.textContent = 'RANK: ROOKIE';
    resultHeadline.textContent = 'Tough Round!';
    resultSubtext.textContent = 'The clock got the best of you—shuffle the deck and strike back.';
  }

  // Build Review Breakdown
  reviewList.innerHTML = matchHistory.map((item, idx) => `
    <div class="rev-item ${item.isCorrect ? '' : 'missed'}">
      <div class="rev-q">${idx + 1}. ${item.q}</div>
      <div class="rev-a">
        <span>Your answer: <strong class="${item.isCorrect ? 'good' : 'bad'}">${item.chosen}</strong></span>
        ${item.isCorrect ? '' : `<span>Correct: <strong class="good">${item.answer}</strong></span>`}
      </div>
    </div>
  `).join('');
}

// =========================================
// CANVAS VICTORY CONFETTI
// =========================================
function launchArenaConfetti() {
  const canvas = document.getElementById('fxCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const palette = ['#d4ff00', '#ff2a85', '#00f5a0', '#ffb800', '#ffffff'];
  const sparks = Array.from({ length: 85 }, () => ({
    x: canvas.width / 2,
    y: canvas.height * 0.35,
    vx: (Math.random() - 0.5) * 16,
    vy: (Math.random() - 0.85) * 16,
    size: Math.random() * 7 + 4,
    color: palette[Math.floor(Math.random() * palette.length)],
    life: 1
  }));

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let active = false;
    sparks.forEach(s => {
      if (s.life <= 0) return;
      active = true;
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.36;
      s.life -= 0.015;
      ctx.globalAlpha = Math.max(0, s.life);
      ctx.fillStyle = s.color;
      ctx.fillRect(s.x, s.y, s.size, s.size * 0.6);
    });
    if (active) requestAnimationFrame(loop);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  loop();
}

// =========================================
// EVENT LISTENERS & KEYBOARD SHORTCUTS
// =========================================
deckCards.forEach(card => {
  card.addEventListener('click', () => {
    deckCards.forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    selectedCategory = card.dataset.category;
    playTone(520, 0.06, 'sine', 0.08);
  });
});

startQuizBtn.addEventListener('click', startMatch);
nextBtn.addEventListener('click', advanceQuestion);
restartBtn.addEventListener('click', startMatch);

switchArenaBtn.addEventListener('click', () => {
  clearInterval(timerInterval);
  showScreen(startScreen);
});

homeLogo.addEventListener('click', () => {
  clearInterval(timerInterval);
  showScreen(startScreen);
});

soundToggle.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  soundToggle.textContent = soundEnabled ? '🔊' : '🔇';
});

// Keyboard Play (1-4 to pick option, Enter to continue)
window.addEventListener('keydown', e => {
  if (!quizScreen.classList.contains('active')) return;
  if (!answeredCurrent && ['1', '2', '3', '4'].includes(e.key)) {
    const idx = Number(e.key) - 1;
    const btn = optionsGrid.querySelectorAll('.option-btn')[idx];
    if (btn) btn.click();
  } else if (answeredCurrent && e.key === 'Enter') {
    advanceQuestion();
  }
});

// Init
refreshHighScoreUI();