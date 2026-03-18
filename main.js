// ─────────────────────────────────────────
//  Skribbl – Main Entry Point
//  Initialises global state, home/lobby
//  screens, and wires up event listeners.
// ─────────────────────────────────────────

/**
 * Global game state.
 * All modules read/write this object.
 */
const G = {
  // player
  name:   '',
  avatar: '🐶',
  room:   '',
  isHost: true,

  // game
  players:    [],
  drawer:     0,       // index of drawer in G.players
  word:       '',
  round:      1,
  maxRounds:  3,
  timeLeft:   60,
  wordOpts:   [],
  timer:      null,
  hasGuessed: false,

  // canvas
  strokes:    [],
  color:      '#111111',
  size:       4,
  tool:       'pen',
  fillShapes: true,
  painting:   false,
  shapeStart: null,
  snap:       null,
  ready:      false,   // canvas initialised?

  // theme
  currentPreset: 'ember',
};

/** Emoji options for avatar selection */
const EMOJIS = [
  '🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼',
  '🐨','🐯','🦁','🐮','🐷','🐸','🐵','🦄',
];

// ── avatar grid ───────────────────────────
function buildAvatars() {
  const grid = document.getElementById('av-grid');
  grid.innerHTML = '';
  EMOJIS.forEach(e => {
    const d = document.createElement('div');
    d.className = 'av' + (e === G.avatar ? ' sel' : '');
    d.textContent = e;
    d.onclick = () => {
      G.avatar = e;
      document.querySelectorAll('.av').forEach(x => x.classList.remove('sel'));
      d.classList.add('sel');
    };
    grid.appendChild(d);
  });
}

// ── home screen validation ────────────────
function validateHome() {
  const n = document.getElementById('h-name').value.trim();
  const r = document.getElementById('h-room').value.trim();
  document.getElementById('btn-c').disabled = !n;
  document.getElementById('btn-j').disabled = !n || r.length < 4;
}

// ── create room ───────────────────────────
function doCreate() {
  const n = document.getElementById('h-name').value.trim();
  if (!n) return;

  G.name   = n;
  G.isHost = true;
  G.room   = Math.random().toString(36).substr(2, 6).toUpperCase();
  G.players = [{ name: n, avatar: G.avatar, score: 0, idx: 0, hasGuessed: false }];

  document.getElementById('l-code').textContent    = G.room;
  document.getElementById('btn-start').style.display = '';
  document.getElementById('l-wait').style.display  = 'none';

  updateLobby();
  showScreen('lobby');
}

// ── join room ─────────────────────────────
function doJoin() {
  const n = document.getElementById('h-name').value.trim();
  const r = document.getElementById('h-room').value.trim();
  if (!n || !r) return;

  G.name   = n;
  G.isHost = false;
  G.room   = r.toUpperCase();

  // Simulate a pre-existing host for demo purposes
  G.players = [
    { name: 'Alex', avatar: '🦁', score: 0, idx: 0, hasGuessed: false },
    { name: n,      avatar: G.avatar, score: 0, idx: 1, hasGuessed: false },
  ];

  document.getElementById('l-code').textContent      = G.room;
  document.getElementById('btn-start').style.display = 'none';
  document.getElementById('l-wait').style.display    = '';

  updateLobby();
  showScreen('lobby');

  // Simulate players appearing
  setTimeout(() => addMsg('Alex joined the room!', 'system'), 400);
  setTimeout(() => addMsg(n + ' joined the room!', 'system'), 700);
}

// ── lobby ─────────────────────────────────
function updateLobby() {
  document.getElementById('l-players').innerHTML = G.players.map((p, i) => `
    <div class="pchip">
      <div style="font-size:18px">${p.avatar}</div>
      <div>
        <div style="font-size:13px;font-weight:700">${esc(p.name)}${i === 0 ? ' 👑' : ''}</div>
        <div style="font-size:10px;opacity:0.45">${p.score} pts</div>
      </div>
    </div>`
  ).join('');
}

function copyCode() {
  navigator.clipboard && navigator.clipboard.writeText(G.room);
  const el   = document.getElementById('l-code');
  const orig = el.textContent;
  el.textContent = 'Copied!';
  setTimeout(() => el.textContent = orig, 1200);
}

// ── start game ────────────────────────────
function startGame() {
  G.ready  = false;
  G.round  = 1;
  G.drawer = 0;

  showScreen('game');
  initCanvas();
  buildPalette();
  setTool('pen');

  document.getElementById('g-round').textContent = `Round 1/${G.maxRounds}`;
  addMsg('Game started! Get ready…', 'system');
  setTimeout(startDrawTurn, 400);
}

// ── go home / restart ─────────────────────
function goHome() {
  clearInterval(G.timer);
  G.ready      = false;
  G.players    = [];
  G.word       = '';
  G.round      = 1;
  G.strokes    = [];
  G.hasGuessed = false;
  G.timeLeft   = 60;

  document.getElementById('chat-feed').innerHTML = '';
  showScreen('home');
}

// ── event listeners ───────────────────────
document.getElementById('h-name').addEventListener('input', validateHome);
document.getElementById('h-room').addEventListener('input', function () {
  this.value = this.value.toUpperCase();
  validateHome();
});

// ── boot ──────────────────────────────────
buildAvatars();
applyPreset('ember');
updateCustomPreview();
