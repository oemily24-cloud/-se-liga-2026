const WORLDS = [
  { name: "Reino da Adição", short: "Adição", icon: "🏰", topic: "Adição", tint: "#f0ebff", color: "#7956e9", levels: 5, description: "Some números e descubra tesouros!", mascot: "🧙", quote: "Juntando pedacinho por pedacinho, chegamos a uma grande resposta!" },
  { name: "Floresta da Subtração", short: "Subtração", icon: "🌳", topic: "Subtração", tint: "#e7f8ee", color: "#45b878", levels: 5, description: "Encontre o que falta na floresta.", mascot: "🦊", quote: "Tire o que já usou e descubra quanto sobrou!" },
  { name: "Montanha da Multiplicação", short: "Multiplicação", icon: "⛰️", topic: "Multiplicação", tint: "#fff2dd", color: "#e9a23c", levels: 5, description: "Escaladas e tabuadas incríveis!", mascot: "🐉", quote: "Multiplicar é somar grupos iguais. Quantos grupos você vê?" },
  { name: "Castelo da Divisão", short: "Divisão", icon: "🏯", topic: "Divisão", tint: "#eaf2ff", color: "#6094e8", levels: 5, description: "Reparta tesouros com justiça.", mascot: "🦉", quote: "Dividir é repartir em grupos iguais. Vamos conferir?" },
  { name: "Ilha das Frações", short: "Frações", icon: "🏝️", topic: "Frações", tint: "#ffedf0", color: "#e9748b", levels: 5, description: "Cada pedaço conta nesta ilha.", mascot: "🐢", quote: "O número de baixo conta os pedaços iguais do inteiro!" },
  { name: "Cidade da Geometria", short: "Geometria", icon: "🏙️", topic: "Geometria", tint: "#e3f7f4", color: "#37aa9b", levels: 5, description: "Formas e ângulos por todo lado.", mascot: "🤖", quote: "Repare no número de lados e cantinhos da figura!" },
  { name: "Universo das Equações", short: "Equações", icon: "🚀", topic: "Equações", tint: "#f2eaff", color: "#925ad5", levels: 5, description: "Decifre os enigmas do espaço.", mascot: "👽", quote: "O sinal de igual diz: os dois lados têm o mesmo valor!" },
];
const TOPICS = ["Adição", "Subtração", "Multiplicação", "Divisão", "Tabuada", "Frações", "Números decimais", "Porcentagem", "Geometria", "Equações", "Problemas do cotidiano", "Raciocínio lógico"];
const DIFFICULTIES = { easy: "Fácil", medium: "Médio", hard: "Difícil", expert: "Especialista" };
const GAMES = [
  { name: "Corrida da Tabuada", icon: "🏎️", tint: "#fff0df", description: "Acerte as multiplicações e acelere até a linha de chegada!", topic: "Tabuada", kind: "race" },
  { name: "Caça aos Números", icon: "🔎", tint: "#e8f6ff", description: "Encontre a resposta escondida entre os números!", topic: "Adição", kind: "hunt" },
  { name: "Desafio Relâmpago", icon: "⚡", tint: "#fff6d8", description: "Resolva os desafios antes que o tempo acabe!", topic: "Raciocínio lógico", kind: "timed" },
  { name: "Quebra-cabeça Matemático", icon: "🧩", tint: "#f1eaff", description: "Desvende enigmas e encaixe as peças da resposta!", topic: "Raciocínio lógico", kind: "puzzle" },
  { name: "Batalha dos Números", icon: "🐲", tint: "#ffedf0", description: "Use o poder dos números para vencer o monstrinho!", topic: "Multiplicação", kind: "battle" },
  { name: "Construindo com Geometria", icon: "🔺", tint: "#e5f7ef", description: "Explore figuras, lados e formas para construir!", topic: "Geometria", kind: "build" },
];
const CHARACTERS = [
  { name: "MAT", icon: "🤖", trait: "Robô amigo e curioso", unlock: 0, phrase: "Cada desafio é uma chance de brilhar!" },
  { name: "Luna", icon: "🦊", trait: "Raposa esperta das florestas", unlock: 25, phrase: "Um passo de cada vez. Você consegue!" },
  { name: "Tico", icon: "🐲", trait: "Dragão que ama tabuada", unlock: 70, phrase: "Você está ficando mais forte a cada resposta!" },
  { name: "Estela", icon: "🦄", trait: "Unicórnio explorador do universo", unlock: 140, phrase: "Acredite: você pode alcançar as estrelas!" },
  { name: "Olívia", icon: "🦉", trait: "Coruja sábia do castelo", unlock: 250, phrase: "Pensar com calma também é uma super habilidade." },
  { name: "Nina", icon: "🐢", trait: "Tartaruga das ilhas tranquilas", unlock: 400, phrase: "Aprender devagar também é avançar!" },
];
const ACHIEVEMENTS = [
  { name: "Primeira aventura", icon: "🚩", text: "Resolva seu primeiro desafio", test: s => s.total >= 1 },
  { name: "Faísca brilhante", icon: "✨", text: "Acerte 5 desafios", test: s => s.correct >= 5 },
  { name: "Pequeno gênio", icon: "🧠", text: "Acerte 20 desafios", test: s => s.correct >= 20 },
  { name: "Colecionador", icon: "🪙", text: "Conquiste 50 moedas", test: s => s.coins >= 50 },
  { name: "Mestre dos mundos", icon: "🌎", text: "Desbloqueie 3 mundos", test: s => unlockedWorldCount(s) >= 3 },
  { name: "Mente relâmpago", icon: "⚡", text: "Resolva um desafio relâmpago", test: s => s.fastChallenge },
  { name: "Determinação", icon: "💪", text: "Tente novamente depois de errar", test: s => s.retries >= 1 },
  { name: "Estrela da semana", icon: "🏆", text: "Conquiste 10 estrelas", test: s => s.stars >= 10 },
];
const WEEKDAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const STORAGE_KEY = "mathquest-progress-v1";

function freshState() {
  return { name: "Aventureiro", avatar: "🧑‍🚀", xp: 0, coins: 0, stars: 0, total: 0, correct: 0, retries: 0, fastChallenge: false, sound: true, worldProgress: {}, skillStats: {}, history: [], activity: {}, streak: 0, lastPlayed: "" };
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return freshState();
    const state = { ...freshState(), ...parsed };
    for (const key of ["worldProgress", "skillStats", "activity"]) if (!state[key] || typeof state[key] !== "object" || Array.isArray(state[key])) state[key] = {};
    if (!Array.isArray(state.history)) state.history = [];
    for (const key of ["xp", "coins", "stars", "total", "correct", "retries", "streak"]) state[key] = Number.isFinite(state[key]) && state[key] >= 0 ? state[key] : 0;
    return state;
  } catch (error) {
    console.warn("Não foi possível carregar o progresso salvo.", error);
    return freshState();
  }
}
let state = loadState();
let session = null;
let soundContext = null;

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch (error) { console.warn("Não foi possível salvar o progresso.", error); toast("Seu progresso não pôde ser salvo neste dispositivo."); }
}
function unlockedWorldCount(s = state) {
  let count = 1;
  for (let i = 0; i < WORLDS.length - 1; i++) if ((s.worldProgress[i] || 0) >= WORLDS[i].levels) count++; else break;
  return count;
}
function isWorldUnlocked(index) { return index === 0 || (state.worldProgress[index - 1] || 0) >= WORLDS[index - 1].levels; }
function skillAccuracy(topic) {
  const stat = state.skillStats[topic];
  return stat && stat.total ? Math.round((stat.correct / stat.total) * 100) : 0;
}
function playerLevel() { return Math.floor(state.xp / 100) + 1; }
function playerTitle(level = playerLevel()) { return ["Explorador", "Aventureiro", "Desbravador", "Mestre dos números", "Lenda matemática"][Math.min(Math.floor((level - 1) / 3), 4)]; }
function xpIntoLevel() { return state.xp % 100; }
function accuracy() { return state.total ? Math.round(state.correct / state.total * 100) : 0; }
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]); }
function todayKey(date = new Date()) { return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`; }

function renderWorldCards(target) {
  document.getElementById(target).innerHTML = WORLDS.map((world, index) => {
    const progress = Math.min(state.worldProgress[index] || 0, world.levels);
    const locked = !isWorldUnlocked(index);
    const complete = progress >= world.levels;
    return `<article class="world-card ${locked ? "locked" : ""}" data-world="${index}" style="--world-tint:${world.tint};--world-color:${world.color}" ${locked ? 'aria-disabled="true" title="Complete o mundo anterior para desbloquear"' : 'tabindex="0" role="button" aria-label="Jogar ' + escapeHTML(world.name) + '"'}>
      <div class="world-card-top"><span class="world-icon">${world.icon}</span><span class="world-status">${locked ? "🔒" : complete ? "✓" : "→"}</span></div>
      <h3>${escapeHTML(world.name)}</h3><p>${escapeHTML(world.description)}</p>
      <div class="world-card-bottom"><span>${locked ? "Bloqueado" : complete ? "Mundo completo! ✨" : `${progress}/${world.levels} fases`}</span><span class="world-progress"><i style="width:${progress / world.levels * 100}%"></i></span></div>
    </article>`;
  }).join("");
}
function renderSidebarWorlds() {
  document.getElementById("sidebar-worlds").innerHTML = WORLDS.slice(0, 5).map((w, i) => `<div class="world-side ${isWorldUnlocked(i) ? "" : "locked"}" style="--world-tint:${w.tint}"><span class="world-dot">${w.icon}</span><span>${escapeHTML(w.short)}</span>${isWorldUnlocked(i) ? "" : '<span aria-label="Bloqueado">🔒</span>'}</div>`).join("");
}
function renderGames() {
  document.getElementById("games-grid").innerHTML = GAMES.map((game, i) => `<article class="game-tile" data-game="${i}" style="--game-tint:${game.tint}" tabindex="0" role="button"><div class="game-tile-icon">${game.icon}</div><h3>${escapeHTML(game.name)}</h3><p>${escapeHTML(game.description)}</p><span class="game-play" aria-hidden="true">→</span></article>`).join("");
}
function renderTopicSelect() {
  const select = document.getElementById("topic-select");
  select.innerHTML = TOPICS.map(topic => `<option value="${escapeHTML(topic)}">${escapeHTML(topic)}</option>`).join("");
}
function renderActivityChart() {
  const today = new Date();
  const days = Array.from({ length: 7 }, (_, i) => { const date = new Date(today); date.setDate(today.getDate() - (6 - i)); return date; });
  const values = days.map(date => state.activity[todayKey(date)] || 0);
  const max = Math.max(...values, 1);
  document.getElementById("activity-chart").innerHTML = days.map((date, i) => `<div class="chart-day ${i === 6 ? "today" : ""}" title="${values[i]} desafios"><div class="chart-bar-track"><div class="chart-bar" style="height:${Math.max(values[i] ? values[i] / max * 100 : 5, 5)}%"></div></div><span>${WEEKDAYS[date.getDay()]}</span></div>`).join("");
  document.getElementById("week-total").textContent = `${values.reduce((sum, n) => sum + n, 0)} ${values.reduce((sum, n) => sum + n, 0) === 1 ? "desafio" : "desafios"}`;
}
function renderSkills() {
  const el = document.getElementById("skill-progress");
  el.innerHTML = TOPICS.map(topic => {
    const stat = state.skillStats[topic] || { correct: 0, total: 0 };
    const percent = stat.total ? Math.round(stat.correct / stat.total * 100) : 0;
    return `<div class="skill-row"><div class="skill-head"><span>${escapeHTML(topic)}</span><span>${stat.correct}/${stat.total} · ${percent}%</span></div><div class="skill-track"><span style="width:${percent}%"></span></div></div>`;
  }).join("");
}
function formatTime(seconds) {
  const minutes = Math.round(seconds / 60);
  return minutes < 1 ? "Menos de 1" : String(minutes);
}
function renderHistory() {
  const el = document.getElementById("history-list");
  const recent = state.history.slice(0, 8);
  if (!recent.length) { el.innerHTML = '<div class="history-empty">Sua jornada começa agora! Resolva um desafio para ver seu histórico aqui. ✨</div>'; return; }
  el.innerHTML = recent.map(item => `<div class="history-row"><span class="history-emoji">${escapeHTML(item.icon || "✦")}</span><div class="history-copy"><strong>${escapeHTML(item.label || item.topic)}</strong><small>${escapeHTML(item.date || "")} · ${item.correct ? "Acertou!" : "Quase lá!"}</small></div><span class="history-reward">${item.correct ? `+${item.coins} 🪙` : "+0 🪙"}</span></div>`).join("");
}
function renderAchievements() {
  document.getElementById("achievement-grid").innerHTML = ACHIEVEMENTS.map(item => {
    const earned = item.test(state);
    return `<article class="achievement-card ${earned ? "" : "locked"}"><div class="achievement-icon">${item.icon}</div><h3>${escapeHTML(item.name)} ${earned ? "✓" : ""}</h3><p>${escapeHTML(item.text)}</p></article>`;
  }).join("");
}
function renderCharacters() {
  document.getElementById("character-grid").innerHTML = CHARACTERS.map((character, i) => {
    const unlocked = state.xp >= character.unlock;
    return `<article class="character-card" style="${unlocked ? "" : "opacity:.62"}"><span class="character-portrait">${character.icon}</span><div><h3>${character.name} ${i === 0 ? "✦" : ""}</h3><p>${character.trait}</p><small>${unlocked ? `“${character.phrase}”` : `Desbloqueia com ${character.unlock} XP 🔒`}</small></div></article>`;
  }).join("");
}
function renderRanking() {
  const el = document.getElementById("ranking-list");
  if (!state.total) { el.innerHTML = '<div class="ranking-empty">Jogue desafios para começar seu ranking pessoal desta semana!</div>'; return; }
  const players = [{ name: state.name || "Aventureiro", avatar: state.avatar, score: state.xp, own: true }, { name: "Luna", avatar: "🦊", score: Math.max(12, Math.round(state.xp * .8)), own: false }, { name: "Tico", avatar: "🐲", score: Math.max(5, Math.round(state.xp * .55)), own: false }].sort((a, b) => b.score - a.score);
  el.innerHTML = players.map((player, index) => `<div class="ranking-player"><span class="ranking-avatar">${player.avatar}</span><strong>${index + 1}. ${escapeHTML(player.name)}${player.own ? " (você)" : ""}</strong><small>${player.score} XP · ${index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉"}</small></div>`).join("");
}
function render() {
  const level = playerLevel();
  document.getElementById("welcome-name").textContent = state.name || "aventureiro";
  document.getElementById("sidebar-name").textContent = state.name || "Aventureiro";
  document.getElementById("sidebar-avatar").textContent = state.avatar;
  document.getElementById("sidebar-level").textContent = `Nível ${level} · ${playerTitle(level)}`;
  document.getElementById("coin-count").textContent = state.coins;
  document.getElementById("streak-count").textContent = state.streak;
  document.getElementById("stat-level").textContent = level;
  document.getElementById("stat-title").textContent = playerTitle(level);
  document.getElementById("xp-progress-fill").style.width = `${xpIntoLevel()}%`;
  document.getElementById("stat-stars").textContent = state.stars;
  document.getElementById("stat-challenges").textContent = state.total;
  document.getElementById("stat-accuracy").textContent = `${accuracy()}%`;
  document.getElementById("accuracy-progress-fill").style.width = `${accuracy()}%`;
  const phase = Math.min((state.worldProgress[0] || 0) + 1, WORLDS[0].levels);
  document.getElementById("hero-progress-fill").style.width = `${(state.worldProgress[0] || 0) / WORLDS[0].levels * 100}%`;
  document.getElementById("hero-progress-label").textContent = `Fase ${phase} de ${WORLDS[0].levels}`;
  document.getElementById("sound-toggle").classList.toggle("muted", !state.sound);
  document.getElementById("sound-toggle").setAttribute("aria-label", state.sound ? "Desativar sons" : "Ativar sons");
  renderWorldCards("home-worlds");
  renderWorldCards("all-worlds");
  renderSidebarWorlds();
  renderActivityChart();
  renderSkills();
  renderHistory();
  renderAchievements();
  renderCharacters();
  renderRanking();
  document.getElementById("progress-xp").textContent = state.xp;
  document.getElementById("progress-accuracy").textContent = `${accuracy()}%`;
  document.getElementById("progress-worlds").textContent = `${unlockedWorldCount()}/7`;
  const seconds = state.history.reduce((sum, item) => sum + (item.seconds || 0), 0);
  document.getElementById("progress-time").textContent = formatTime(seconds);
}

function showView(name) {
  const target = document.getElementById(`view-${name}`);
  if (!target) return;
  document.querySelectorAll(".view").forEach(view => view.classList.remove("active"));
  target.classList.add("active");
  document.querySelectorAll(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.view === name));
  const names = { inicio: "Início", mundos: "Mapa de mundos", jogos: "Minijogos", progresso: "Meu progresso", conquistas: "Conquistas", jogar: "Desafio" };
  document.getElementById("breadcrumb-current").textContent = names[name] || name;
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function toast(message, success = false) {
  const region = document.getElementById("toast-region");
  const el = document.createElement("div");
  el.className = `toast ${success ? "success" : ""}`;
  el.textContent = message;
  region.append(el);
  window.setTimeout(() => el.remove(), 3000);
}
function playTone(success = true) {
  if (!state.sound) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    soundContext ||= new AudioCtx();
    if (soundContext.state === "suspended") soundContext.resume();
    const oscillator = soundContext.createOscillator();
    const gain = soundContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(success ? 660 : 240, soundContext.currentTime);
    if (success) oscillator.frequency.exponentialRampToValueAtTime(990, soundContext.currentTime + 0.13);
    gain.gain.setValueAtTime(0.13, soundContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, soundContext.currentTime + 0.19);
    oscillator.connect(gain); gain.connect(soundContext.destination); oscillator.start(); oscillator.stop(soundContext.currentTime + 0.2);
  } catch (error) { console.warn("Não foi possível reproduzir o efeito sonoro.", error); }
}

function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function operationQuestion(symbol, a, b, answer, explanation, extra = {}) { return { text: `${a} ${symbol} ${b}`, answer, explanation, ...extra }; }
function generateQuestion(topic, difficulty, questionsSeen = new Set()) {
  const range = { easy: [1, 10], medium: [5, 30], hard: [10, 100], expert: [20, 200] }[difficulty] || [1, 10];
  const [min, max] = range;
  const a = rand(min, max), b = rand(min, max);
  const addition = () => operationQuestion("+", a, b, a + b, `${a} + ${b}: comece com ${a} e conte mais ${b}. O resultado é ${a + b}.`);
  const subtraction = () => { const x = Math.max(a, b), y = Math.min(a, b); return operationQuestion("−", x, y, x - y, `${x} − ${y}: tire ${y} de ${x}. Sobram ${x - y}.`); };
  const multiplication = () => { const x = rand(difficulty === "easy" ? 1 : 2, difficulty === "easy" ? 10 : difficulty === "medium" ? 12 : 20), y = rand(difficulty === "easy" ? 1 : 2, difficulty === "easy" ? 10 : difficulty === "medium" ? 12 : 20); return operationQuestion("×", x, y, x * y, `${x} × ${y} significa somar ${x} grupos de ${y} (ou ${y} grupos de ${x}). O resultado é ${x * y}.`); };
  const division = () => { const divisor = rand(2, difficulty === "easy" ? 5 : 12), result = rand(2, difficulty === "easy" ? 10 : 20), dividend = divisor * result; return operationQuestion("÷", dividend, divisor, result, `${dividend} ÷ ${divisor}: quantos grupos de ${divisor} cabem em ${dividend}? ${result} grupos.`); };
  const fraction = () => { const denominator = rand(2, 8), numerator = rand(1, denominator - 1); return { text: `Quanto é ${numerator}/${denominator} de ${denominator * rand(2, 8)}?`, answer: null, dynamic: true, fraction: [numerator, denominator], explanation: `Para calcular ${numerator}/${denominator} de um número, divida por ${denominator} e multiplique por ${numerator}.` }; };
  const geometry = () => {
    const figures = [
      { question: "Quantos lados tem um hexágono?", answer: 6, explanation: "Um hexágono tem 6 lados. O prefixo “hexa” significa seis!" },
      { question: "Quantos lados iguais tem um quadrado?", answer: 4, explanation: "Um quadrado tem 4 lados iguais e 4 ângulos retos." },
      { question: "Quantos vértices tem um triângulo?", answer: 3, explanation: "Um triângulo tem 3 lados e 3 vértices (cantinhos)." },
      { question: "Quantos graus tem um ângulo reto?", answer: 90, explanation: "Um ângulo reto mede 90 graus, como o cantinho de um livro." },
      { question: "Quantos lados tem um pentágono?", answer: 5, explanation: "Pentágono tem 5 lados. O prefixo “penta” significa cinco!" },
      { question: "Qual é o perímetro de um quadrado com lados de 4 cm?", answer: 16, explanation: "O perímetro é a soma dos lados: 4 + 4 + 4 + 4 = 16 cm." },
    ];
    const available = figures.filter(item => !questionsSeen.has(item.question));
    const figure = available.length ? available[rand(0, available.length - 1)] : figures[rand(0, figures.length - 1)];
    return { text: figure.question, answer: figure.answer, explanation: figure.explanation, unit: figure.answer === 90 ? "°" : figure.question.includes("perímetro") ? "cm" : "lados" };
  };
  const equation = () => { const x = rand(min, Math.max(min + 1, Math.min(max, 40))), n = rand(1, 15); return { text: `Se x + ${n} = ${x + n}, quanto vale x?`, answer: x, explanation: `Subtraia ${n} dos dois lados: x = ${x + n} − ${n} = ${x}.` }; };
  const everyday = () => { const price = rand(2, 12) * 2, count = rand(2, 5); return { text: `Um caderno custa R$ ${price}. Quanto custam ${count} cadernos?`, answer: price * count, explanation: `Multiplique o preço pela quantidade: R$ ${price} × ${count} = R$ ${price * count}.`, prefix: "R$ " }; };
  const logic = () => { const first = rand(1, 10), step = rand(2, 6), answer = first + step * 3; return { text: `Qual número vem a seguir? ${first}, ${first + step}, ${first + 2 * step}, ___`, answer, explanation: `A sequência aumenta ${step} a cada passo. Então ${first + 2 * step} + ${step} = ${answer}.` }; };
  const decimal = () => { const x = rand(1, 9), y = rand(1, 9), answer = Number(((x + y) * 1.1).toFixed(1)); return { text: `Quanto é ${x},${y} + ${y},${x}?`, answer, explanation: `Some as partes inteiras: ${x} + ${y} = ${x + y}. As partes decimais ${y}/10 + ${x}/10 somam ${x + y}/10. O total é ${formatNumber(answer)}.` }; };
  const percent = () => { const percentValue = [10, 20, 25, 50, 75][rand(0, 4)], amount = rand(1, 10) * 20; return { text: `Quanto é ${percentValue}% de ${amount}?`, answer: amount * percentValue / 100, explanation: `${percentValue}% significa ${percentValue} de cada 100. Calcule ${amount} × ${percentValue} ÷ 100 = ${amount * percentValue / 100}.` }; };
  let question;
  switch (topic) {
    case "Subtração": question = subtraction(); break;
    case "Multiplicação": case "Tabuada": question = multiplication(); break;
    case "Divisão": question = division(); break;
    case "Frações": question = fraction(); break;
    case "Números decimais": question = decimal(); break;
    case "Porcentagem": question = percent(); break;
    case "Geometria": question = geometry(); break;
    case "Equações": question = equation(); break;
    case "Problemas do cotidiano": question = everyday(); break;
    case "Raciocínio lógico": question = logic(); break;
    default: question = addition();
  }
  if (question.dynamic) {
    const [numerator, denominator] = question.fraction;
    const whole = rand(2, 8) * denominator;
    question.text = `Quanto é ${numerator}/${denominator} de ${whole}?`;
    question.answer = whole / denominator * numerator;
  }
  question.choices = makeChoices(question.answer);
  question.displayAnswer = `${question.prefix || ""}${formatNumber(question.answer)}${question.unit || ""}`;
  question.topic = topic;
  return question;
}
function makeChoices(answer) {
  const wrong = new Set();
  let safety = 0;
  while (wrong.size < 3 && safety++ < 50) {
    const offset = rand(1, Math.max(4, Math.round(Math.abs(answer) * 0.22) || 4));
    const choice = Math.random() > 0.5 ? answer + offset : answer - offset;
    if (choice !== answer && Number.isFinite(choice)) wrong.add(choice);
  }
  for (let fallback = answer + 1; wrong.size < 3; fallback++) if (fallback !== answer) wrong.add(fallback);
  return [...wrong, answer].sort(() => Math.random() - 0.5);
}
function formatNumber(number) { return Number.isInteger(number) ? String(number) : number.toLocaleString("pt-BR", { maximumFractionDigits: 2 }); }

function startWorld(index) {
  if (!isWorldUnlocked(index)) { toast("Complete o mundo anterior para abrir este destino! 🔒"); return; }
  const world = WORLDS[index];
  const level = Math.min(state.worldProgress[index] || 0, world.levels - 1);
  startSession({ topic: world.topic, difficulty: adaptiveDifficulty(world.topic), worldIndex: index, level, gameKind: "world", gameName: world.name, total: 5 });
}
function adaptiveDifficulty(topic) {
  const stat = state.skillStats[topic];
  if (!stat || stat.total < 3) return "easy";
  const rate = stat.correct / stat.total;
  if (rate >= 0.9) return "hard";
  if (rate >= 0.72) return "medium";
  if (rate < 0.4) return "easy";
  return "medium";
}
function startSession(options) {
  if (session?.timer) window.clearInterval(session.timer);
  session = { ...options, score: 0, misses: 0, index: 0, question: null, locked: false, startedAt: Date.now(), questionAt: Date.now(), timeLeft: options.gameKind === "timed" ? 30 : null, retryUsed: false, questionsSeen: new Set(), correctStreak: 0, easierNext: false };
  showView("jogar");
  renderQuestion();
}
function renderQuestion() {
  if (!session) return;
  if (session.index >= session.total) { finishSession(); return; }
  if (session.gameKind === "hunt") session.topic = "Adição";
  else if (session.gameKind === "battle") session.topic = "Multiplicação";
  else if (session.gameKind === "race") session.topic = "Tabuada";
  else if (session.gameKind === "build") session.topic = "Geometria";
  else if (session.gameKind === "puzzle") session.topic = "Raciocínio lógico";
  let question;
  for (let attempt = 0; attempt < 20; attempt++) {
    question = generateQuestion(session.topic, session.difficulty, session.questionsSeen);
    if (!session.questionsSeen.has(question.text)) break;
  }
  session.question = question;
  session.questionsSeen.add(question.text);
  session.locked = false;
  session.retryUsed = false;
  session.questionAt = Date.now();
  const world = session.worldIndex !== undefined ? WORLDS[session.worldIndex] : null;
  const game = GAMES.find(item => item.kind === session.gameKind);
  const label = game ? game.name.toUpperCase() : world ? `${world.name.toUpperCase()} · FASE ${session.level + 1}` : session.topic.toUpperCase();
  document.getElementById("game-world-label").textContent = label;
  document.getElementById("game-counter").textContent = session.gameKind === "timed" ? `⏱ ${session.timeLeft}s` : `DESAFIO ${session.index + 1}/${session.total}`;
  const hearts = "♥".repeat(Math.max(0, 3 - session.misses)) + "♡".repeat(Math.min(session.misses, 3));
  const gamePrompt = session.gameKind === "race" ? "Acerte para acelerar seu carrinho!" : session.gameKind === "hunt" ? "Encontre o número certo entre as opções!" : session.gameKind === "timed" ? "O tempo está passando. Você consegue!" : session.gameKind === "puzzle" ? "Pense com calma e monte a solução!" : session.gameKind === "battle" ? "Acerte para diminuir a energia do monstro!" : session.gameKind === "build" ? "Descubra as propriedades da figura!" : "Escolha a resposta certa para avançar!";
  document.getElementById("quiz-card").innerHTML = `
    <div class="quiz-top"><div class="quiz-category"><span>${world ? world.icon : game ? game.icon : "✦"}</span>${escapeHTML(session.topic.toUpperCase())}<span class="difficulty-chip">${DIFFICULTIES[session.difficulty]}</span></div><div class="quiz-hearts" aria-label="${3 - session.misses} tentativas restantes">${hearts}</div></div>
    <div class="quiz-progress-track"><span style="width:${session.index / session.total * 100}%"></span></div>
    <div class="question-area"><div class="question-label">${escapeHTML(gamePrompt)}</div><h2>${isNumericQuestion(session.question.text) ? "Quanto é?" : escapeHTML(session.question.text)}</h2>${isNumericQuestion(session.question.text) ? `<div class="math-question" aria-hidden="true">${escapeHTML(session.question.text)}</div>` : ""}</div>
    <div class="answer-grid">${session.question.choices.map((choice, i) => `<button class="answer-option" data-answer="${choice}" aria-label="Alternativa ${String.fromCharCode(65 + i)}: ${escapeHTML(session.question.prefix || "")}${formatNumber(choice)}${escapeHTML(session.question.unit || "")}"><span class="answer-letter">${String.fromCharCode(65 + i)}</span>${escapeHTML(session.question.prefix || "")}${formatNumber(choice)}${escapeHTML(session.question.unit || "")}</button>`).join("")}</div>
    <div class="feedback-slot" id="feedback-slot"></div>
    <div class="quiz-actions" id="quiz-actions"></div>`;
  if (session.gameKind === "timed" && !session.timer) startTimer();
}
function isNumericQuestion(text) { return /^[\d\s.,+\-×÷/%=x]+$/.test(text); }
function startTimer() {
  session.timer = window.setInterval(() => {
    if (!session || session.gameKind !== "timed") return;
    session.timeLeft--;
    const counter = document.getElementById("game-counter");
    if (counter) counter.textContent = `⏱ ${Math.max(0, session.timeLeft)}s`;
    if (session.timeLeft <= 0) { window.clearInterval(session.timer); session.timer = null; finishSession(); }
  }, 1000);
}
function submitAnswer(answer) {
  if (!session || session.locked) return;
  const correct = Number(answer) === session.question.answer;
  const buttons = [...document.querySelectorAll(".answer-option")];
  const selected = buttons.find(button => Number(button.dataset.answer) === Number(answer));
  if (correct) {
    session.locked = true;
    if (selected) selected.classList.add("correct");
    buttons.forEach(button => { button.disabled = true; });
    const elapsed = (Date.now() - session.questionAt) / 1000;
    session.score += session.retryUsed ? 0.5 : 1;
    session.correctStreak = session.retryUsed ? 0 : session.correctStreak + 1;
    document.getElementById("feedback-slot").innerHTML = `<div class="feedback-box"><strong>Isso aí! Mandou muito bem! ✨</strong>${escapeHTML(session.question.explanation)}<span class="retry-hint">${session.retryUsed ? "Acertar depois de tentar de novo também é uma vitória! 💪" : session.misses ? "Recuperou a coragem e acertou! 💪" : "Mais uma estrela brilhando no seu céu! ⭐"}</span></div>`;
    document.getElementById("quiz-actions").innerHTML = `<button class="button button-primary" data-action="next-question">${session.index === session.total - 1 ? "Ver resultado" : "Próximo desafio"} →</button>`;
    session.lastElapsed = elapsed;
    playTone(true);
    return;
  }
  session.misses++;
  session.retryUsed = true;
  session.correctStreak = 0;
  if (session.misses >= 2) session.easierNext = true;
  state.retries++;
  saveState();
  if (selected) selected.classList.add("incorrect");
  buttons.forEach(button => { button.disabled = true; });
  const explanation = session.misses >= 2 ? `A resposta certa é ${session.question.displayAnswer}. ${session.question.explanation}` : `Quase! Uma dica: ${session.question.explanation}`;
  document.getElementById("feedback-slot").innerHTML = `<div class="feedback-box wrong"><strong>${session.misses >= 2 ? "Hora de aprender com essa!" : "Boa tentativa — tente mais uma vez! 💛"}</strong>${escapeHTML(explanation)}<span class="retry-hint">${session.misses >= 2 ? "Veja as alternativas e escolha de novo." : "O MAT está torcendo por você!"}</span></div>`;
  document.getElementById("quiz-actions").innerHTML = `<button class="button button-secondary" data-action="retry-question">Escolher outra resposta ↺</button>`;
  playTone(false);
  renderAchievements();
}
function retryQuestion() {
  if (!session) return;
  document.querySelectorAll(".answer-option").forEach(button => { button.disabled = false; button.classList.remove("incorrect"); });
  session.locked = false;
  document.getElementById("feedback-slot").innerHTML = "";
  document.getElementById("quiz-actions").innerHTML = "";
}
function nextQuestion() {
  if (!session) return;
  const difficultyOrder = ["easy", "medium", "hard", "expert"];
  const currentDifficulty = difficultyOrder.indexOf(session.difficulty);
  if (session.easierNext) {
    session.difficulty = difficultyOrder[Math.max(0, currentDifficulty - 1)];
    session.easierNext = false;
  } else if (session.correctStreak >= 3) {
    session.difficulty = difficultyOrder[Math.min(difficultyOrder.length - 1, currentDifficulty + 1)];
    session.correctStreak = 0;
  }
  session.index++;
  renderQuestion();
}
function finishSession() {
  if (!session) return;
  if (session.timer) window.clearInterval(session.timer);
  const finished = session;
  session = null;
  const won = finished.score >= Math.ceil(finished.total * 0.6);
  const accuracyRate = Math.round(finished.score / finished.total * 100);
  const coinsEarned = Math.max(1, Math.round(finished.score * (finished.difficulty === "expert" ? 6 : finished.difficulty === "hard" ? 5 : finished.difficulty === "medium" ? 4 : 3)));
  const xpEarned = Math.max(5, Math.round(finished.score * 10));
  const starsEarned = finished.score >= finished.total ? 3 : finished.score >= finished.total * .6 ? 2 : finished.score > 0 ? 1 : 0;
  state.xp += xpEarned;
  state.coins += coinsEarned;
  state.stars += starsEarned;
  state.total += finished.total;
  state.correct += Math.round(finished.score);
  state.skillStats[finished.topic] ||= { correct: 0, total: 0 };
  state.skillStats[finished.topic].correct += Math.round(finished.score);
  state.skillStats[finished.topic].total += finished.total;
  const key = todayKey();
  state.activity[key] = (state.activity[key] || 0) + finished.total;
  if (state.lastPlayed !== key) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    state.streak = state.lastPlayed === todayKey(yesterday) ? state.streak + 1 : 1;
    state.lastPlayed = key;
  }
  if (finished.gameKind === "timed") state.fastChallenge = true;
  if (finished.worldIndex !== undefined && won) state.worldProgress[finished.worldIndex] = Math.min(WORLDS[finished.worldIndex].levels, Math.max(state.worldProgress[finished.worldIndex] || 0, finished.level + 1));
  const label = finished.gameKind === "world" ? `${finished.gameName} · Fase ${Math.min(finished.level + 1, WORLDS[finished.worldIndex].levels)}` : finished.gameKind ? GAMES.find(g => g.kind === finished.gameKind)?.name || finished.topic : `${finished.topic} · ${DIFFICULTIES[finished.difficulty]}`;
  state.history.unshift({ topic: finished.topic, label, icon: WORLDS[finished.worldIndex]?.icon || GAMES.find(g => g.kind === finished.gameKind)?.icon || "✦", correct: won, coins: won ? coinsEarned : Math.round(coinsEarned * .25), seconds: Math.round((Date.now() - finished.startedAt) / 1000), date: new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short" }).format(new Date()) });
  state.history = state.history.slice(0, 60);
  saveState();
  render();
  const nextWorld = finished.worldIndex !== undefined ? WORLDS[finished.worldIndex + 1] : null;
  const unlocked = finished.worldIndex !== undefined && won && finished.level + 1 >= WORLDS[finished.worldIndex].levels && nextWorld;
  document.getElementById("result-content").innerHTML = `<div class="result-inner"><div class="result-emoji">${won ? starsEarned === 3 ? "🏆" : "🎉" : "💪"}</div><h2>${won ? starsEarned === 3 ? "Incrível! Três estrelas!" : "Missão concluída!" : "Cada tentativa te ensina!"}</h2><p>${won ? `Acertou ${Math.round(finished.score)} de ${finished.total} desafios. Continue assim!` : `Acertou ${Math.round(finished.score)} de ${finished.total}. Pratique mais um pouquinho e tente de novo!`}</p><div class="result-rewards"><span>🪙 +${coinsEarned}</span><span>⭐ +${starsEarned}</span><span>✨ +${xpEarned} XP</span></div>${unlocked ? `<p>🎊 ${escapeHTML(nextWorld.name)} está desbloqueado!</p>` : ""}<button class="button button-primary" data-action="${unlocked ? "next-world" : "finish-session"}" data-world="${finished.worldIndex !== undefined ? finished.worldIndex + 1 : ""}">${unlocked ? "Explorar próximo mundo →" : "Continuar aventura →"}</button>${finished.worldIndex !== undefined && won && finished.level + 1 < WORLDS[finished.worldIndex].levels ? `<button class="button button-secondary" data-action="next-level" data-world="${finished.worldIndex}">Próxima fase →</button>` : ""}</div>`;
  document.getElementById("result-dialog").showModal();
  if (won) playTone(true);
}

function beginWorldSession(index, level) {
  const world = WORLDS[index];
  startSession({ topic: world.topic, difficulty: adaptiveDifficulty(world.topic), worldIndex: index, level, gameKind: "world", gameName: world.name, total: 5 });
}
function launchGame(index) {
  const game = GAMES[index];
  if (!game) return;
  startSession({ topic: game.topic, difficulty: document.getElementById("difficulty-select").value, gameKind: game.kind, gameName: game.name, total: game.kind === "timed" ? 8 : 5 });
}
function runAction(action, button) {
  if (action === "continue") startWorld(0);
  else if (action === "next-question") nextQuestion();
  else if (action === "retry-question") retryQuestion();
  else if (action === "back") {
    const destination = session?.worldIndex !== undefined ? "mundos" : "jogos";
    if (session?.timer) window.clearInterval(session.timer);
    session = null;
    showView(destination);
  } else if (action === "finish-session") { document.getElementById("result-dialog").close(); showView("inicio"); }
  else if (action === "next-level") {
    const index = Number(button.dataset.world), level = state.worldProgress[index] || 0;
    document.getElementById("result-dialog").close();
    beginWorldSession(index, level);
  } else if (action === "next-world") {
    const index = Number(button.dataset.world);
    document.getElementById("result-dialog").close();
    startWorld(index);
  } else if (action === "start-topic") {
    startSession({ topic: document.getElementById("topic-select").value, difficulty: document.getElementById("difficulty-select").value, gameKind: null, total: 5 });
  } else if (action === "save-profile") {
    const name = document.getElementById("name-input").value.trim();
    if (name) state.name = name;
    state.avatar = document.getElementById("avatar-select").value;
    saveState(); render(); toast("Perfil atualizado. Boa aventura, " + (state.name || "aventureiro") + "! ✨", true);
  } else if (action === "hint") {
    const world = WORLDS[(state.worldProgress[0] || 0) >= WORLDS[0].levels ? 1 : 0];
    toast(`Dica do MAT: ${world.quote}`);
  }
}

document.addEventListener("click", event => {
  const viewControl = event.target.closest("[data-view]");
  const button = event.target.closest("button");
  const worldCard = event.target.closest(".world-card");
  const gameTile = event.target.closest(".game-tile");
  if (viewControl) { event.preventDefault(); showView(viewControl.dataset.view); return; }
  if (button?.dataset.action) { runAction(button.dataset.action, button); return; }
  if (button?.classList.contains("nav-link")) return;
  if (button?.classList.contains("sound-button")) { state.sound = !state.sound; saveState(); render(); if (state.sound) playTone(true); return; }
  if (button?.classList.contains("answer-option")) { submitAnswer(button.dataset.answer); return; }
  if (worldCard) { startWorld(Number(worldCard.dataset.world)); return; }
  if (gameTile) launchGame(Number(gameTile.dataset.game));
});
document.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches(".world-card[role='button'],.game-tile")) {
    event.preventDefault();
    event.target.click();
  }
  if (!session || !document.getElementById("view-jogar").classList.contains("active")) return;
  const index = Number(event.key) - 1;
  if (index >= 0 && index < 4) {
    const option = document.querySelectorAll(".answer-option")[index];
    if (option && !option.disabled) option.click();
  }
});
document.getElementById("mobile-menu").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("result-dialog").addEventListener("click", event => { if (event.target === event.currentTarget) { event.currentTarget.close(); showView("inicio"); } });
document.getElementById("name-input").value = state.name;
document.getElementById("avatar-select").value = state.avatar;
document.getElementById("today-chip").querySelector("span").textContent = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
renderTopicSelect();
renderGames();
render();
