# 🏝️ Dev Island — Interactive 3D Portfolio

> A playable 3D portfolio built with React Three Fiber. Walk around a stylized island, explore zones to discover portfolio content, and play a mini-game in the arcade.

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

---

## ✨ Features

| Feature | Details |
|---|---|
| 🌍 **3D World** | Low-poly Developer Island with 6 interactive zones |
| 🕹️ **Player Controls** | WASD movement, mouse camera rotation, sprint |
| 🏠 **About Zone** | Cabin with bio, stats, and social links |
| 💻 **Projects Zone** | Computer Lab with project cards |
| 🌱 **Skills Zone** | Glowing crystal Skill Garden |
| 📄 **Resume Zone** | Animated Billboard with PDF download |
| 📞 **Contact Zone** | Phone Booth with contact form |
| 🎮 **Arcade Zone** | Coin Collector mini-game with leaderboard |
| 📱 **Mobile Support** | Virtual joystick, touch controls |
| 🗺️ **Minimap** | Real-time minimap with zone indicators |
| ⚡ **Supabase** | Optional — contact form + high scores |

---

## 🖥️ Tech Stack

- **React 18** + **Vite** — Frontend framework
- **Three.js** + **React Three Fiber** — 3D rendering
- **Drei** — R3F helpers (Sky, Stars, etc.)
- **Zustand** — Global state management
- **Framer Motion** — UI animations
- **TailwindCSS** — Utility styling
- **Supabase** — Backend (optional)
- **Netlify** — Deployment

---

## 🚀 Quick Start

### 1. Clone & Install
```bash
git clone https://github.com/yourusername/3d-portfolio.git
cd 3d-portfolio
npm install
```

### 2. Configure Environment (optional)
```bash
cp .env.example .env
# Edit .env with your Supabase credentials (optional)
```

### 3. Run Dev Server
```bash
npm run dev
# → http://localhost:5173
```

### 4. Build for Production
```bash
npm run build
npm run preview  # Test the build locally
```

---

## ⚙️ Customization

### 📝 Update Portfolio Content

Edit **`src/data/portfolio.js`** — this is the single source of truth for all content:

```js
// Your name and bio
export const about = {
  name: 'Your Name',
  role: 'Your Role',
  bio: 'Your bio...',
  links: { github: '...', linkedin: '...', email: '...' }
}

// Your projects
export const projects = [
  { title: 'My Project', description: '...', tags: ['React', 'Node.js'], ... }
]

// Your skills
export const skills = {
  'Frontend': [{ name: 'React', level: 95 }],
  // ...
}
```

### 🗺️ Change Zone Positions

Edit the `ZONES` array in **`src/3d/Player.jsx`** and the corresponding structure positions in **`src/3d/World.jsx`**.

### 🎨 Change Colors/Theme

Edit **`src/index.css`** CSS variables:
```css
:root {
  --cyan: #00f5ff;
  --amber: #ffb800;
  --green: #00ff9d;
  /* etc. */
}
```

### 📄 Add Your Resume

Place your PDF at **`public/assets/resume.pdf`** — the download button will automatically point to it.

---

## 🗄️ Supabase Setup (Optional)

Supabase enables:
- Contact form submissions
- Coin Collector game leaderboard
- Dynamic projects/skills (optional)

### Step 1: Create Project
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Note your **Project URL** and **anon key**

### Step 2: Run Schema
Open **Supabase Dashboard → SQL Editor** and paste the contents of **`supabase/schema.sql`**. Click **Run**.

### Step 3: Add Env Vars

**Local development** — `.env` file:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGci...
```

**Netlify** — add via dashboard (see Deployment section below).

---

## 🌐 Netlify Deployment

### Option A: Drag & Drop
```bash
npm run build
# Drag the `dist/` folder to Netlify Drop
```

### Option B: CLI
```bash
npm install -g netlify-cli
netlify login
netlify init   # Follow prompts, set build command: npm run build, publish: dist
netlify deploy --prod
```

### Option C: GitHub Integration
1. Push repo to GitHub
2. Netlify Dashboard → **Add New Site** → **Import from Git**
3. Select repo, confirm build settings (auto-detected from `netlify.toml`)
4. Click **Deploy Site**

### Environment Variables on Netlify
Netlify Dashboard → Your Site → **Site Configuration** → **Environment Variables**:
```
VITE_SUPABASE_URL        = https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY   = eyJhbGci...
```

---

## 🎮 Game Controls

| Action | Control |
|---|---|
| Move | WASD or Arrow Keys |
| Sprint | Hold Shift |
| Rotate Camera | Left-click + Drag |
| Interact with Zone | Walk near + press **E** or **Space** |
| Close Panel | **Escape** or click backdrop |
| Mobile Move | Virtual joystick (bottom-left) |
| Mobile Interact | E button (bottom-right) |

---

## 📁 Project Structure

```
3d-portfolio/
├── public/
│   ├── assets/
│   │   └── resume.pdf          ← Add your resume here
│   └── favicon.svg
├── src/
│   ├── 3d/
│   │   ├── World.jsx            ← Main 3D scene
│   │   ├── Island.jsx           ← Terrain, trees, particles
│   │   ├── Player.jsx           ← Character + camera + controls
│   │   ├── InteractiveObject.jsx← Reusable interaction zone
│   │   └── structures/
│   │       ├── Cabin.jsx        ← About Me zone
│   │       ├── ComputerLab.jsx  ← Projects zone
│   │       ├── SkillGarden.jsx  ← Skills zone
│   │       ├── Billboard.jsx    ← Resume zone
│   │       ├── PhoneBooth.jsx   ← Contact zone
│   │       └── ArcadeZone.jsx   ← Game zone
│   ├── components/
│   │   ├── LoadingScreen.jsx    ← Boot animation
│   │   ├── Instructions.jsx     ← First-time overlay
│   │   ├── Minimap.jsx          ← Real-time minimap
│   │   ├── HUD.jsx              ← Zone prompts + controls
│   │   └── MobileControls.jsx   ← Virtual joystick
│   ├── ui/
│   │   ├── Panel.jsx            ← Base glassmorphism panel
│   │   ├── AboutPanel.jsx
│   │   ├── ProjectsPanel.jsx
│   │   ├── SkillsPanel.jsx
│   │   ├── ResumePanel.jsx
│   │   └── ContactPanel.jsx
│   ├── game/
│   │   └── CoinCollector.jsx    ← Coin Collector mini-game
│   ├── hooks/
│   │   ├── usePlayerControls.js ← Keyboard + mouse
│   │   ├── useInteraction.js    ← Proximity detection
│   │   └── useMobileControls.js ← Touch joystick
│   ├── store/
│   │   └── useStore.js          ← Zustand global state
│   ├── data/
│   │   └── portfolio.js         ← ✏️ Edit your content here
│   ├── supabase/
│   │   └── client.js            ← Supabase helpers
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── supabase/
│   └── schema.sql               ← DB setup SQL
├── netlify.toml
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## 🔧 Performance Tips

- **Models**: All geometry uses Three.js primitives (no external model loading)
- **Shadows**: Uses 2048×2048 shadow map — reduce to 1024 for slower devices
- **Particles**: Fireflies count is 40 — reduce in `Island.jsx` for mobile
- **Stars**: Drei `<Stars>` count is 3000 — reduce for performance
- **Fog**: Reduces far-object rendering load

---

## 🐛 Troubleshooting

**Black screen on load**
→ WebGL may not be supported. Check browser/drivers.

**Controls not working**
→ Click the canvas first to focus it.

**Supabase contact form not sending**
→ Check `.env` vars are set with `VITE_` prefix.

**Mobile joystick not appearing**
→ Joystick only shows on mobile user agents. Use browser DevTools device mode.

---

## 📝 License

MIT — fork freely and make it yours!

---

*Built with 🏝️ and too much caffeine. Inspired by indie game portfolios.*
