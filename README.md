# 🎨 Skribbl – Draw, Guess & Have Fun!

A fully client-side Skribbl.io-style drawing & guessing game built with **vanilla HTML, CSS, and JavaScript** — no frameworks, no build tools, no dependencies.

---

## ✨ Features

- 🎨 **Full drawing canvas** — Pen, Brush, Pencil, Eraser, Rect, Circle, Line tools
- 🪣 **Flood fill** — paint-bucket fill any enclosed area
- 🔁 **Undo / Clear**
- 🎭 **16 emoji avatars** to choose from
- 💬 **Guess panel** — live chat with correct-guess detection and scoring
- 🏆 **Scoreboard** — live player scores update in real time
- 🔥 **7 built-in themes** with emoji icons  
  (Deep Ember 🔥, Deep Ocean 🌊, Forest 🌿, Cyber Neon ⚡, Candy 🍭, Midnight 🌙, Lava 🌋)
- 🎨 **Custom theme builder** — pick any colour for 9 UI elements with live preview
- 📱 **Touch / mobile support** on canvas

---

## 🗂️ Project Structure

```
skribbl/
├── index.html          ← Main HTML + all screens
├── css/
│   └── style.css       ← All styles (theme variables, layout, animations)
└── js/
    ├── words.js        ← Word list + randWords() helper
    ├── themes.js       ← Theme presets + custom builder logic
    ├── canvas.js       ← Drawing engine (strokes, shapes, flood fill)
    ├── game.js         ← Round logic, timer, chat, scoreboard
    └── main.js         ← Global state (G), home/lobby screens, boot
```

---

## 🚀 Getting Started

### Option 1 – Open directly in browser

Just open `index.html` in any modern browser. No server needed.

### Option 2 – Serve locally

```bash
# Python 3
python -m http.server 8080

# Node (npx)
npx serve .
```

Then visit `http://localhost:8080`.

### Option 3 – Deploy to GitHub Pages

1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Set source to `main` branch, `/ (root)`
4. Your game will be live at `https://<you>.github.io/<repo>/`

---

## 🎮 How to Play

1. Enter your name and pick an avatar
2. **Create Room** → share the 6-letter room code with friends
3. Friends enter the code and click **Join Room**
4. Host clicks **Start Game**
5. The drawer picks a word from 3 options and draws it on the canvas
6. Other players type guesses in the chat — the faster you guess, the more points!
7. After all rounds the leaderboard shows the winner 🏆

---

## 🎨 Theming

Click any theme button in the top bar to switch instantly.  
Click **🎨 Custom** to open the colour builder — pick any colour for:

| Setting | Controls |
|---|---|
| Background 1 / 2 / 3 | The gradient background |
| Accent / Title | Titles, word display, highlights |
| Primary Button | Create Room, Start Game, etc. |
| Secondary Button | Join Room, timer |
| Card Background | Panel backgrounds |
| Input Background | Input fields, rows |
| Text Color | All body text |

Hit **✓ Apply My Theme** to see it live.

---

## 🔧 Adding Multiplayer

This demo runs locally (single browser tab). To add real multiplayer:

1. Sign up for [Supabase](https://supabase.com) (free tier)
2. Use **Realtime Broadcast** channels to sync `G.strokes`, guesses, and game events
3. Replace the simulated `doJoin()` player array with live presence data

---

## 📄 License

MIT — do whatever you like with it!
