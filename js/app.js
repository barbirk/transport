/**
 * LES TRANSPORTS QC 1905 — MAIN APP
 */
const APP = {
  xp: 0,
  progress: { lessons: [], quizzes: [], games: [] },
  history: ['view-home'],
  activeCtx: null,

  init() {
    this.loadProgress();
    setLang(getLang());
    const savedTheme = localStorage.getItem('tq-theme') || 'dark';
    document.body.setAttribute('data-theme', savedTheme);

    document.getElementById('btn-lang').addEventListener('click', () => {
      setLang(getLang() === 'fr' ? 'en' : 'fr');
      document.getElementById('btn-lang').textContent = getLang() === 'fr' ? 'EN' : 'FR';
      this.refreshCurrentView();
    });
    document.getElementById('btn-lang').textContent = getLang() === 'fr' ? 'EN' : 'FR';

    document.getElementById('btn-theme').addEventListener('click', () => {
      const isDark = document.body.getAttribute('data-theme') === 'dark';
      const newTheme = isDark ? 'light' : 'dark';
      document.body.setAttribute('data-theme', newTheme);
      localStorage.setItem('tq-theme', newTheme);
      document.getElementById('btn-theme').textContent = isDark ? '☀️' : '🌙';
    });
    document.getElementById('btn-theme').textContent = savedTheme === 'dark' ? '☀️' : '🌙';

    document.getElementById('btn-home').addEventListener('click', () => this.navigate('view-home'));
    document.querySelectorAll('[data-back]').forEach(btn => btn.addEventListener('click', () => this.goBack()));

    document.querySelectorAll('.nav-card').forEach(card => {
      card.addEventListener('click', () => this.navigate(`view-${card.dataset.view}`));
    });

    this.initGlossary();
    this.initHero();
    this.initTrainAnimation();

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').catch(err => console.log('SW setup failed', err));
    }
    this.updateStats();
  },

  loadProgress() {
    const saved = localStorage.getItem('tq-progress');
    if (saved) {
      const data = JSON.parse(saved);
      this.xp = data.xp || 0;
      this.progress = data.progress || { lessons: [], quizzes: [], games: [] };
    }
  },

  saveProgress() {
    localStorage.setItem('tq-progress', JSON.stringify({ xp: this.xp, progress: this.progress }));
    this.updateStats();
  },

  updateStats() {
    document.getElementById('xp-total').textContent = this.xp;
    const lT = APP_DATA.lessons.length, qT = APP_DATA.quizzes.length, gT = APP_DATA.games.length;
    document.getElementById('prog-lessons').style.width = `${(this.progress.lessons.length / lT) * 100}%`;
    document.getElementById('prog-quiz').style.width = `${(this.progress.quizzes.length / qT) * 100}%`;
    document.getElementById('prog-games').style.width = `${(this.progress.games.length / gT) * 100}%`;
  },

  awardXP(amount) {
    this.xp += amount;
    this.saveProgress();
    this.showToast(`+${amount} ⭐`);
  },

  showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
  },

  setMascotMsg(key) {
    document.getElementById('mascot-msg').innerHTML = t(key);
  },

  navigate(viewId, push = true) {
    document.querySelectorAll('main > section').forEach(sec => sec.classList.add('hidden'));
    document.getElementById(viewId).classList.remove('hidden');
    window.scrollTo(0,0);
    if (push && this.history[this.history.length-1] !== viewId) this.history.push(viewId);
    applyI18n();
    if (viewId === 'view-home') this.setMascotMsg('mascot.welcome');
    else if (viewId === 'view-lessons') { this.renderList('lessons'); this.setMascotMsg('mascot.lesson'); }
    else if (viewId === 'view-quiz') { this.renderList('quizzes'); this.setMascotMsg('mascot.quiz'); }
    else if (viewId === 'view-games') { this.renderList('games'); this.setMascotMsg('mascot.game'); }
  },

  goBack() {
    if (this.history.length > 1) {
      this.history.pop();
      this.navigate(this.history[this.history.length - 1], false);
    } else this.navigate('view-home');
  },

  refreshCurrentView() {
    const curr = this.history[this.history.length - 1];
    if (curr === 'view-lessons') this.renderList('lessons');
    if (curr === 'view-quiz') this.renderList('quizzes');
    if (curr === 'view-games') this.renderList('games');
    if (curr === 'view-glossary') { document.getElementById('glossary-search').value = ''; this.initGlossary(); }
    if (curr === 'view-lesson-detail' && this.activeCtx) this.renderLesson(this.activeCtx);
  },

  initHero() {
    const emojis = ['🚂','🚢','🐴','⚓','🛤️','💨','🗺️','🚗'];
    const container = document.querySelector('.floating-emojis');
    for (let i=0; i<18; i++) {
      const span = document.createElement('span');
      span.textContent = emojis[Math.floor(Math.random()*emojis.length)];
      span.style.left = `${Math.random()*100}%`;
      span.style.top = `${Math.random()*100}%`;
      span.style.opacity = `${(Math.random()*0.12 + 0.05).toFixed(2)}`;
      span.style.fontSize = `${Math.random()*2+1}rem`;
      span.style.setProperty('--dur', `${(Math.random()*4+4).toFixed(1)}s`);
      span.style.setProperty('--delay', `${(Math.random()*4).toFixed(1)}s`);
      container.appendChild(span);
    }
  },

  initTrainAnimation() {
    const track = document.querySelector('.train-track');
    if (!track) return;
    const train = document.createElement('div');
    train.className = 'moving-train';
    train.innerHTML = '🚂💨';
    track.appendChild(train);
  },

  /* ── LIST RENDERER ── */
  renderList(type) {
    const lang = getLang();
    const container = document.getElementById(`${type === 'quizzes' ? 'quiz' : type}-list`);
    container.innerHTML = '';
    APP_DATA[type].forEach(item => {
      const isDone = this.progress[type].includes(item.id);
      const card = document.createElement('div');
      card.className = `list-card ${isDone ? 'completed' : ''}`;
      card.style.borderColor = isDone ? 'var(--accent-green)' : item.color;
      card.innerHTML = `
        <div class="list-icon">${item.icon || '🎮'}</div>
        <div class="list-info">
          <h3>${item.title[lang]}</h3>
          <div class="list-status">${isDone ? '✅ ' + (lang==='fr'?'Terminé':'Completed') : '⭐ ' + (item.xp || 50) + ' XP'}</div>
        </div>`;
      card.addEventListener('click', () => {
        if (type === 'lessons') this.renderLesson(item);
        if (type === 'quizzes') this.startQuiz(item);
        if (type === 'games') this.startGame(item);
      });
      container.appendChild(card);
    });
  },

  /* ── LESSONS ── */
  renderLesson(lesson) {
    this.activeCtx = lesson;
    const lang = getLang();
    document.getElementById('lesson-title').textContent = `${lesson.icon} ${lesson.title[lang]}`;
    const content = document.getElementById('lesson-content');
    content.innerHTML = '';
    lesson.sections.forEach(sec => {
      const h3 = document.createElement('h3');
      h3.textContent = sec.title[lang];
      h3.style.cssText = `color:${lesson.color};margin:24px 0 16px;border-bottom:2px solid ${lesson.color};display:inline-block;`;
      content.appendChild(h3);
      sec.cards.forEach(card => {
        const div = document.createElement('div');
        div.className = 'lesson-card';
        div.style.borderColor = lesson.color;
        let html = '';
        if (card.title) html += `<h3>${card.title[lang]}</h3>`;
        switch(card.type) {
          case 'info': html += `<p>${card.content[lang]}</p>`; break;
          case 'stats': html += `<div class="card-stats">${card.stats.map(s=>`<div class="stat-item"><div class="stat-icon">${s.icon}</div><div class="stat-val">${s.value}</div><div class="stat-lbl">${s.label[lang]}</div></div>`).join('')}</div>`; break;
          case 'flip': html += `<div class="card-flip" onclick="this.classList.toggle('flipped')"><div class="flip-inner"><div class="flip-front">${card.front[lang]}<br><small style="font-size:0.8rem;opacity:0.8;margin-top:8px">(${lang==='fr'?'Clique pour tourner':'Click to flip'})</small></div><div class="flip-back">${card.back[lang]}</div></div></div>`; break;
          case 'callout': html += `<div class="card-callout" style="border-left-color:${lesson.color}"><div class="callout-emoji">${card.emoji}</div><div>${card.content[lang]}</div></div>`; break;
          case 'comparison': html += `<div class="card-compare"><div class="compare-item"><div class="compare-icon">${card.item1.icon}</div><h4>${card.item1.title[lang]}</h4><p>${card.item1.content[lang]}</p></div><div class="compare-item"><div class="compare-icon">${card.item2.icon}</div><h4>${card.item2.title[lang]}</h4><p>${card.item2.content[lang]}</p></div></div>`; break;
        }
        div.innerHTML = html;
        content.appendChild(div);
      });
    });
    const btn = document.getElementById('btn-lesson-complete');
    btn.style.background = lesson.color;
    btn.style.boxShadow = '0 4px 0 rgba(0,0,0,0.3)';
    btn.onclick = () => {
      if (!this.progress.lessons.includes(lesson.id)) {
        this.progress.lessons.push(lesson.id);
        this.awardXP(50);
      }
      this.fireConfetti();
      setTimeout(() => this.goBack(), 1500);
    };
    this.navigate('view-lesson-detail');
  },

  /* ── QUIZ ── */
  startQuiz(quiz) {
    this.activeCtx = quiz;
    const lang = getLang();
    let qIdx = 0, lives = 3, score = 0;
    const qs = [...quiz.questions].sort(() => Math.random() - 0.5);
    document.getElementById('btn-quit-quiz').onclick = () => this.goBack();
    const content = document.getElementById('quiz-content');
    const renderQ = () => {
      if (lives <= 0 || qIdx >= qs.length) {
        this.showResults({ score, total: qs.length, type: 'quiz', id: quiz.id, xp: score * 10 });
        return;
      }
      const q = qs[qIdx];
      document.getElementById('quiz-progress').style.width = `${(qIdx / qs.length) * 100}%`;
      document.getElementById('quiz-progress').style.background = quiz.color;
      document.getElementById('quiz-lives').textContent = '❤️'.repeat(lives) + '🖤'.repeat(3-lives);
      content.innerHTML = `
        <div class="question-text">${q.q[lang]}</div>
        <div class="options-grid" id="q-options">
          ${q.opts[lang].map((opt, i) => `<button class="option-btn" data-idx="${i}">${opt}</button>`).join('')}
        </div>
        <div id="q-fb"></div>
        <div style="text-align:center;margin-top:24px;">
          <button class="btn-accent hidden" id="btn-q-next">${t('quiz.next')}</button>
        </div>`;
      let answered = false;
      content.querySelectorAll('.option-btn').forEach(btn => {
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          const isCorrect = parseInt(btn.dataset.idx) === q.a;
          btn.classList.add(isCorrect ? 'correct' : 'wrong');
          if (!isCorrect) { lives--; content.querySelector(`.option-btn[data-idx="${q.a}"]`).classList.add('correct'); }
          else score++;
          document.getElementById('q-fb').innerHTML = `<div class="quiz-feedback ${isCorrect?'correct':'wrong'}"><strong>${isCorrect ? t('quiz.correct') : t('quiz.wrong')}</strong><br>${q.exp[lang]}</div>`;
          const nextBtn = document.getElementById('btn-q-next');
          nextBtn.style.background = quiz.color;
          nextBtn.classList.remove('hidden');
          nextBtn.onclick = () => { qIdx++; renderQ(); };
        };
      });
    };
    renderQ();
    this.navigate('view-quiz-active');
  },

  /* ── GAMES ── */
  startGame(game) {
    this.activeCtx = game;
    document.getElementById('game-title').textContent = game.title[getLang()];
    document.getElementById('btn-quit-game').onclick = () => this.goBack();
    const content = document.getElementById('game-content');
    content.innerHTML = '';
    if (game.type === 'match') GAMES.initMatch(game, content);
    if (game.type === 'timeline') GAMES.initTimeline(game, content);
    if (game.type === 'scramble') GAMES.initScramble(game, content);
    if (game.type === 'sort') GAMES.initSort(game, content);
    if (game.type === 'fillin') GAMES.initFillIn(game, content);
    if (game.type === 'truefalse') GAMES.initTrueFalse(game, content);
    this.navigate('view-game-active');
  },

  /* ── RESULTS ── */
  showResults({ score, total, type, id, xp }) {
    const lang = getLang();
    const pct = score / total;
    document.getElementById('results-score').textContent = `${score}/${total}`;
    document.getElementById('results-xp').textContent = `+${xp}`;
    let msg = t('results.good');
    if (pct === 1) msg = t('results.perfect');
    else if (pct >= 0.7) msg = t('results.great');
    document.getElementById('results-title').textContent = msg;
    if (pct >= 0.7) {
      if (type === 'quiz' && !this.progress.quizzes.includes(id)) { this.progress.quizzes.push(id); this.awardXP(xp); }
      if (type === 'game' && !this.progress.games.includes(id)) { this.progress.games.push(id); this.awardXP(xp); }
      this.fireConfetti();
    }
    document.getElementById('btn-results-home').onclick = () => this.navigate('view-home');
    document.getElementById('btn-results-retry').onclick = () => {
      this.goBack();
      if (type === 'quiz') this.startQuiz(this.activeCtx);
      if (type === 'game') this.startGame(this.activeCtx);
    };
    this.navigate('view-results');
  },

  /* ── GLOSSARY ── */
  initGlossary() {
    const lang = getLang();
    const list = document.getElementById('glossary-list');
    const input = document.getElementById('glossary-search');
    const sorted = [...APP_DATA.glossary].sort((a,b) => a.term[lang].localeCompare(b.term[lang]));
    const renderG = (query = '') => {
      list.innerHTML = '';
      const q = query.toLowerCase();
      sorted.forEach(item => {
        if (!query || item.term[lang].toLowerCase().includes(q) || item.def[lang].toLowerCase().includes(q)) {
          list.innerHTML += `<div class="glossary-item"><div class="glossary-term">${item.term[lang]}</div><div>${item.def[lang]}</div></div>`;
        }
      });
    };
    input.oninput = (e) => renderG(e.target.value);
    renderG();
  },

  /* ── FX ── */
  fireConfetti() {
    const colors = ['#D4A843', '#0097A7', '#C62828', '#1565C0', '#4CAF50', '#FF6D00'];
    for (let i=0; i<60; i++) {
      const c = document.createElement('div');
      c.className = 'confetti';
      c.style.left = `${Math.random()*100}vw`;
      c.style.top = '-10px';
      c.style.background = colors[Math.floor(Math.random()*colors.length)];
      c.style.transform = `rotate(${Math.random()*360}deg)`;
      document.body.appendChild(c);
      const anim = c.animate([
        { transform: 'translate3d(0,0,0) rotate(0deg)', opacity: 1 },
        { transform: `translate3d(${Math.random()*200-100}px, 100vh, 0) rotate(${Math.random()*720}deg)`, opacity: 0 }
      ], { duration: 1500 + Math.random()*1000, easing: 'cubic-bezier(.37,0,.63,1)' });
      anim.onfinish = () => c.remove();
    }
  }
};

window.addEventListener('DOMContentLoaded', () => APP.init());
