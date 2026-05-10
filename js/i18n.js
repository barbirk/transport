/**
 * LES TRANSPORTS QC 1905 — i18n
 */
let _lang = localStorage.getItem('tq-lang') || 'fr';
function getLang() { return _lang; }
function setLang(l) { _lang = l; localStorage.setItem('tq-lang', l); applyI18n(); }
function t(key) { const d = STRINGS[key]; if (!d) return key; return d[_lang] || d.fr || key; }

function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    const v = t(k);
    if (v) el.innerHTML = v;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPh);
  });
  document.documentElement.lang = _lang;
}

const STRINGS = {
  'app.title':         { fr: 'Les Transports', en: 'Transportation' },
  'app.subtitle':      { fr: 'Le Québec vers 1905', en: 'Quebec around 1905' },
  'nav.home':          { fr: 'Accueil', en: 'Home' },
  'nav.lessons':       { fr: 'Leçons', en: 'Lessons' },
  'nav.quiz':          { fr: 'Quiz', en: 'Quiz' },
  'nav.games':         { fr: 'Jeux', en: 'Games' },
  'nav.glossary':      { fr: 'Mots', en: 'Words' },
  'nav.back':          { fr: 'Retour', en: 'Back' },
  'home.title':        { fr: 'Les Transports<br>vers 1905', en: 'Transportation<br>around 1905' },
  'home.subtitle':     { fr: 'Découvre comment on se déplaçait au Québec!', en: 'Discover how people got around in Quebec!' },
  'home.lessons':      { fr: 'Mes Leçons', en: 'Lessons' },
  'home.lessons.desc': { fr: 'Explore les trois dossiers', en: 'Explore all three chapters' },
  'home.quiz':         { fr: 'Quiz', en: 'Quiz' },
  'home.quiz.desc':    { fr: 'Teste tes connaissances!', en: 'Test your knowledge!' },
  'home.games':        { fr: 'Mini-Jeux', en: 'Mini-Games' },
  'home.games.desc':   { fr: 'Joue et apprends!', en: 'Play and learn!' },
  'home.glossary':     { fr: 'Glossaire', en: 'Glossary' },
  'home.glossary.desc':{ fr: 'Les mots importants', en: 'Key vocabulary' },
  'lessons.title':     { fr: '📚 Mes Leçons', en: '📚 My Lessons' },
  'lesson.complete':   { fr: '✅ Leçon terminée!', en: '✅ Lesson complete!' },
  'lesson.xp':         { fr: 'étoiles gagnées!', en: 'stars earned!' },
  'quiz.title':        { fr: '🎯 Quiz', en: '🎯 Quiz' },
  'quiz.start':        { fr: 'Commencer', en: 'Start' },
  'quiz.check':        { fr: 'Vérifier', en: 'Check' },
  'quiz.next':         { fr: 'Suivant →', en: 'Next →' },
  'quiz.correct':      { fr: '✅ Bonne réponse!', en: '✅ Correct!' },
  'quiz.wrong':        { fr: '❌ Pas tout à fait…', en: '❌ Not quite…' },
  'quiz.finished':     { fr: 'Quiz terminé!', en: 'Quiz complete!' },
  'games.title':       { fr: '🎮 Mini-Jeux', en: '🎮 Mini-Games' },
  'game.check':        { fr: 'Vérifier', en: 'Check' },
  'game.next':         { fr: 'Suivant', en: 'Next' },
  'game.restart':      { fr: 'Rejouer', en: 'Play Again' },
  'glossary.title':    { fr: '📖 Glossaire', en: '📖 Glossary' },
  'glossary.search':   { fr: '🔍 Chercher un mot…', en: '🔍 Search a word…' },
  'results.score':     { fr: 'Ton score', en: 'Your score' },
  'results.xp':        { fr: 'étoiles!', en: 'stars!' },
  'results.perfect':   { fr: '🎉 Parfait! Tu es une championne!', en: '🎉 Perfect! You\'re a champion!' },
  'results.great':     { fr: '🌟 Super bien! Continue comme ça!', en: '🌟 Great job! Keep it up!' },
  'results.good':      { fr: '👍 Bien essayé! Relis la leçon et réessaie!', en: '👍 Good try! Review the lesson and try again!' },
  'results.home':      { fr: 'Accueil', en: 'Home' },
  'results.retry':     { fr: 'Réessayer', en: 'Try Again' },
  'mascot.welcome':    { fr: 'Tchou tchou! Je suis Loco, ton guide. Monte à bord pour découvrir les transports de 1905!', en: 'All aboard! I\'m Loco, your guide. Hop on to discover how people traveled in 1905!' },
  'mascot.lesson':     { fr: 'Super! Lis bien chaque carte. Tu peux retourner les cartes pour en savoir plus!', en: 'Great! Read each card carefully. Flip cards for more info!' },
  'mascot.quiz':       { fr: 'C\'est l\'heure du quiz! Réfléchis bien avant de répondre!', en: 'Quiz time! Think carefully before you answer!' },
  'mascot.game':       { fr: 'C\'est parti pour un mini-jeu! Tu peux le faire!', en: 'Time for a mini-game! You\'ve got this!' },
  'mascot.perfect':    { fr: 'Incroyable! Tu as tout bon! Tu connais les transports de 1905 par cœur!', en: 'Amazing! You got everything right! You\'re a real transport expert!' },
  'match.instructions':{ fr: 'Relie chaque terme à sa définition. Clique sur un terme, puis sur la bonne définition.', en: 'Match each term to its definition. Click a term, then the correct definition.' },
  'timeline.instructions':{ fr: 'Mets les événements dans l\'ordre chronologique. Glisse et dépose les cartes.', en: 'Put the events in chronological order. Drag and drop the cards.' },
  'timeline.check':    { fr: 'Vérifier l\'ordre', en: 'Check Order' },
  'scramble.instructions':{ fr: 'Déchiffre le mot mélangé! Utilise l\'indice si tu as besoin d\'aide.', en: 'Unscramble the word! Use the hint if you need help.' },
  'sort.instructions': { fr: 'Glisse chaque élément dans la bonne catégorie!', en: 'Drag each item into the correct category!' },
  'fillin.instructions':{ fr: 'Clique sur le bon mot pour compléter la phrase.', en: 'Click the correct word to complete the sentence.' },
  'truefalse.instructions':{ fr: 'Lis chaque affirmation et décide si elle est vraie ou fausse!', en: 'Read each statement and decide if it\'s true or false!' },
};
