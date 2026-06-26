# JClient Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement backend systemd service, redesign launcher UI with Framer Motion animations, create flat SVG icon, and build cosmetics/cape feature system.

**Architecture:** The backend gets systemd integration for Linux server deployment. The launcher gets Framer Motion for page transitions and micro-interactions. A flat SVG icon is created for branding. The cosmetics system spans backend API endpoints and frontend components with a Three.js cape renderer.

**Tech Stack:** Node.js/Express, systemd, React 18, Vite, Tailwind CSS, Framer Motion, Three.js, Socket.io, SVG

---

### Task 1: Backend systemd Service

**Files:**
- Create: `backend/jclient-backend.service`
- Create: `backend/install-systemd.sh`

- [ ] **Step 1: Create systemd unit file**

Write `backend/jclient-backend.service`:

```
[Unit]
Description=JClient Backend Service
Documentation=https://github.com/JClient
After=network.target

[Service]
Type=simple
User=jclient
WorkingDirectory=/opt/jclient/backend
ExecStart=/usr/bin/node /opt/jclient/backend/server.js
Restart=on-failure
RestartSec=5
EnvironmentFile=/etc/jclient/backend.env
StandardOutput=journal
StandardError=journal
SyslogIdentifier=jclient-backend

[Install]
WantedBy=multi-user.target
```

- [ ] **Step 2: Create install script**

Write `backend/install-systemd.sh`:

```bash
#!/bin/bash
set -euo pipefail

SERVICE_NAME="jclient-backend"
SERVICE_FILE="jclient-backend.service"
BACKEND_SRC="$(dirname "$0")"
INSTALL_DIR="/opt/jclient/backend"

echo "[*] Creating jclient system user..."
if ! id -u jclient &>/dev/null; then
    sudo useradd --system --no-create-home --shell /usr/sbin/nologin jclient
fi

echo "[*] Creating install directory..."
sudo mkdir -p "$INSTALL_DIR"

echo "[*] Copying backend files..."
sudo cp -r "$BACKEND_SRC"/* "$INSTALL_DIR/"
sudo cp "$BACKEND_SRC/../package.json" "$INSTALL_DIR/"

echo "[*] Installing npm dependencies..."
cd "$INSTALL_DIR"
sudo npm install --production

echo "[*] Setting permissions..."
sudo chown -R jclient:jclient "$INSTALL_DIR"

echo "[*] Installing systemd service..."
sudo cp "$BACKEND_SRC/$SERVICE_FILE" /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable "$SERVICE_NAME"

echo "[*] Creating environment file..."
if [ ! -f /etc/jclient/backend.env ]; then
    sudo mkdir -p /etc/jclient
    echo "PORT=3001" | sudo tee /etc/jclient/backend.env
    echo "NODE_ENV=production" | sudo tee -a /etc/jclient/backend.env
    sudo chmod 600 /etc/jclient/backend.env
fi

echo "[+] Starting service..."
sudo systemctl start "$SERVICE_NAME"
sudo systemctl status "$SERVICE_NAME" --no-pager

echo "[+] Done! Use: journalctl -u $SERVICE_NAME -f"
```

- [ ] **Step 3: Make install script executable**

Run: `chmod +x backend/install-systemd.sh`

---

### Task 2: Add Framer Motion and Update App.tsx

**Files:**
- Modify: `apps/launcher/package.json`
- Modify: `apps/launcher/src/App.tsx`
- Modify: `apps/launcher/src/styles.css`

- [ ] **Step 1: Install framer-motion**

Run: `cd apps/launcher && npm install framer-motion`

- [ ] **Step 2: Rewrite App.tsx with Framer Motion**

```tsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Puzzle, Sparkles, Users, Settings } from 'lucide-react';
import HomePage from './pages/HomePage';
import ModsPage from './pages/ModsPage';
import CosmeticsPage from './pages/CosmeticsPage';
import FriendsPage from './pages/FriendsPage';
import SettingsPage from './pages/SettingsPage';

type Page = 'home' | 'mods' | 'cosmetics' | 'friends' | 'settings';

const NAV_ITEMS: { id: Page; label: string; icon: React.ReactNode }[] = [
  { id: 'home', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { id: 'mods', label: 'Mods', icon: <Puzzle size={18} /> },
  { id: 'cosmetics', label: 'Cosmetics', icon: <Sparkles size={18} /> },
  { id: 'friends', label: 'Friends', icon: <Users size={18} /> },
  { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
];

const pageVariants = {
  initial: { opacity: 0, y: 24, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -12, scale: 0.97 },
};

const pageTransition = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 30,
};

export default function App() {
  const [page, setPage] = useState<Page>('home');

  useEffect(() => {
    const hash = window.location.hash.slice(1) as Page;
    if (hash && NAV_ITEMS.some(n => n.id === hash)) setPage(hash);
    const handler = () => {
      const h = window.location.hash.slice(1) as Page;
      if (h && NAV_ITEMS.some(n => n.id === h)) setPage(h);
    };
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  const navigate = (p: Page) => {
    setPage(p);
    window.location.hash = p;
  };

  const renderPage = () => {
    switch (page) {
      case 'home': return <HomePage />;
      case 'mods': return <ModsPage />;
      case 'cosmetics': return <CosmeticsPage />;
      case 'friends': return <FriendsPage />;
      case 'settings': return <SettingsPage />;
      default: return <HomePage />;
    }
  };

  return (
    <div className="app-layout">
      <nav className="sidebar">
        <div className="sidebar-header">
          <motion.div
            className="logo"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="logo-icon">JC</span>
            <span className="logo-text">JClient</span>
          </motion.div>
        </div>
        {NAV_ITEMS.map((item, index) => (
          <motion.button
            key={item.id}
            className={`nav-item ${page === item.id ? 'active' : ''}`}
            onClick={() => navigate(item.id)}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + index * 0.05, duration: 0.3 }}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.96 }}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            {page === item.id && (
              <motion.div
                className="nav-active-indicator"
                layoutId="activeNav"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </motion.button>
        ))}
        <div className="sidebar-footer">
          <div className="version-badge">v0.2.0</div>
        </div>
      </nav>
      <main className="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            className="page-wrapper"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <div className="bg-particles" />
    </div>
  );
}
```

- [ ] **Step 3: Add nav-active-indicator and enhanced animations to CSS**

Add to `apps/launcher/src/styles.css` before the media queries section:

```css
.nav-active-indicator {
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 60%;
  border-radius: 0 3px 3px 0;
  background: linear-gradient(180deg, var(--neon-cyan), var(--neon-purple));
  box-shadow: 0 0 8px var(--neon-cyan), 0 0 20px rgba(0,240,255,0.2);
}

@keyframes aurora {
  0% { transform: translate(0%, 0%) scale(1); }
  25% { transform: translate(5%, -5%) scale(1.05); }
  50% { transform: translate(-3%, 3%) scale(0.95); }
  75% { transform: translate(3%, -2%) scale(1.02); }
  100% { transform: translate(0%, 0%) scale(1); }
}

.bg-particles::before,
.bg-particles::after {
  content: '';
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  animation: aurora 20s ease-in-out infinite;
  pointer-events: none;
}

.bg-particles::before {
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(0,240,255,0.06) 0%, transparent 70%);
  top: -200px;
  left: -100px;
}

.bg-particles::after {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(168,85,247,0.05) 0%, transparent 70%);
  bottom: -150px;
  right: -100px;
  animation-delay: -10s;
}

@keyframes logoPulse {
  0%, 100% { filter: drop-shadow(0 0 10px rgba(0,240,255,0.3)); }
  50% { filter: drop-shadow(0 0 20px rgba(0,240,255,0.6)); }
}

.logo {
  animation: logoPulse 3s ease-in-out infinite;
}

.card-stagger {
  animation: fadeInUp 0.6s ease-out both;
}

.card-stagger:nth-child(1) { animation-delay: 0.05s; }
.card-stagger:nth-child(2) { animation-delay: 0.1s; }
.card-stagger:nth-child(3) { animation-delay: 0.15s; }
.card-stagger:nth-child(4) { animation-delay: 0.2s; }
.card-stagger:nth-child(5) { animation-delay: 0.25s; }
.card-stagger:nth-child(6) { animation-delay: 0.3s; }
```

---

### Task 3: Redesign HomePage

**Files:**
- Modify: `apps/launcher/src/pages/HomePage.tsx`

- [ ] **Step 1: Rewrite HomePage with Framer Motion and enhanced design**

```tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Palette, Users, Wrench, Target, Sparkles } from 'lucide-react';

const features = [
  { icon: <Rocket size={24} />, title: 'Performance', desc: 'Optimiere dein Minecraft mit FPS-Boosts, schnellerem World-Loading und intelligentem Memory-Management.' },
  { icon: <Palette size={24} />, title: 'Custom HUD', desc: 'Keystrokes, CPS, FPS, Ping, Potion-Status, Armor – alles frei positionierbar per Drag & Drop.' },
  { icon: <Users size={24} />, title: 'Social', desc: 'Integrierter Freundes-Chat mit Overlay. Funktioniert serverseitig – überall.' },
  { icon: <Sparkles size={24} />, title: 'Kostenlose Cosmetics', desc: 'Custom Capes, Partikel-Effekte, Hats und mehr – täglich neue Items.' },
  { icon: <Wrench size={24} />, title: 'One-Click Installer', desc: 'Mods, Resource Packs und Shader mit einem Klick installieren. Inklusive Kompatibilitätsprüfung.' },
  { icon: <Target size={24} />, title: 'PvP Modules', desc: 'ToggleSprint, Zoom, Target-HUD, Combo-Counter – alles für den Wettkampf.' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 20 } },
};

export default function HomePage() {
  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">
      <div className="home-hero">
        <motion.div
          className="skin-preview-box"
          initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="skin-placeholder-icon">🎮</div>
          <span className="skin-preview-label">Skin-Vorschau lädt...</span>
        </motion.div>
        <motion.div
          className="home-info"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
        >
          <h2>Willkommen bei<br />JClient</h2>
          <p>
            Der ultimative Minecraft PvP & Utility Client.
            Installiere Mods, Resource Packs und Shader mit einem Klick.
            Passe dein HUD an, nutze Cosmetics und chatte mit Freunden.
          </p>
          <div className="home-actions">
            <motion.button
              className="neon-btn"
              onClick={() => window.location.hash = 'mods'}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Jetzt starten
            </motion.button>
            <motion.button
              className="neon-btn-secondary"
              onClick={() => window.location.hash = 'cosmetics'}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Cosmetics entdecken
            </motion.button>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="grid-3"
        style={{ marginTop: 40 }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {features.map((f, i) => (
          <motion.div
            key={i}
            className="card card-stagger"
            variants={itemVariants}
            whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300 } }}
          >
            <motion.div
              style={{ fontSize: 32, marginBottom: 10, color: 'var(--neon-cyan)' }}
              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            >
              {f.icon}
            </motion.div>
            <h3 style={{ fontSize: 16, marginBottom: 6 }}>{f.title}</h3>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              {f.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
```

---

### Task 4: Create Flat SVG App Icon

**Files:**
- Create: `apps/launcher/public/icon.svg`

- [ ] **Step 1: Create SVG icon**

Write `apps/launcher/public/icon.svg`:

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0d0d1a"/>
      <stop offset="100%" stop-color="#07070e"/>
    </linearGradient>
    <linearGradient id="j" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#00f0ff"/>
      <stop offset="100%" stop-color="#00b0cc"/>
    </linearGradient>
    <linearGradient id="c" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#a855f7"/>
      <stop offset="100%" stop-color="#7c3aed"/>
    </linearGradient>
  </defs>
  <!-- Rounded square background -->
  <rect x="32" y="32" width="448" height="448" rx="96" ry="96" fill="url(#bg)" stroke="#1a1a2e" stroke-width="4"/>
  <!-- Inner glow ring -->
  <rect x="48" y="48" width="416" height="416" rx="80" ry="80" fill="none" stroke="url(#j)" stroke-width="2" opacity="0.15"/>
  <!-- J letter -->
  <path d="M160 120 L160 320 C160 380 200 400 240 400 C280 400 310 380 320 340" fill="none" stroke="url(#j)" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- C letter -->
  <path d="M340 200 C360 170 370 150 370 200 L370 300 C370 350 340 380 290 380" fill="none" stroke="url(#c)" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Decorative dot -->
  <circle cx="160" cy="360" r="10" fill="#00f0ff" opacity="0.6"/>
</svg>
```

---

### Task 5: Redesign CosmeticsPage with Feature System

**Files:**
- Modify: `apps/launcher/src/pages/CosmeticsPage.tsx`
- Modify: `apps/launcher/src/data/mockData.ts`

- [ ] **Step 1: Expand mock cosmetic data**

Update `apps/launcher/src/data/mockData.ts` — replace existing `cosmetics` array with:

```typescript
cosmetics: [
  {
    id: 'cape-draconic',
    name: 'DraconicCape',
    description: 'Animated dragon wings Cape',
    category: 'cape',
    rarity: 'epic',
    previewUrl: '/cosmetics/draconic-cape.png',
    isFree: true,
    isEquipped: false,
  },
  {
    id: 'cape-galaxy',
    name: 'Galaxy Cape',
    description: 'A cosmic nebula flowing behind you',
    category: 'cape',
    rarity: 'legendary',
    previewUrl: '/cosmetics/galaxy-cape.png',
    isFree: false,
    isEquipped: false,
  },
  {
    id: 'particle-ninja',
    name: 'Ninja Star Effect',
    description: 'Particle trail on movement',
    category: 'particle',
    rarity: 'rare',
    previewUrl: '/cosmetics/ninja.png',
    isFree: true,
    isEquipped: false,
  },
  {
    id: 'particle-flame',
    name: 'Flame Aura',
    description: 'Blazing fire particles around you',
    category: 'particle',
    rarity: 'epic',
    previewUrl: '/cosmetics/flame.png',
    isFree: false,
    isEquipped: false,
  },
  {
    id: 'hat-tophat',
    name: 'Top Hat',
    description: 'A stylish top hat',
    category: 'hat',
    rarity: 'common',
    previewUrl: '/cosmetics/tophat.png',
    isFree: true,
    isEquipped: false,
  },
  {
    id: 'hat-crown',
    name: 'Golden Crown',
    description: 'Rule the server in style',
    category: 'hat',
    rarity: 'legendary',
    previewUrl: '/cosmetics/crown.png',
    isFree: false,
    isEquipped: false,
  },
  {
    id: 'emote-dab',
    name: 'Dab',
    description: 'Strike a pose',
    category: 'emote',
    rarity: 'common',
    previewUrl: '/cosmetics/dab.png',
    isFree: true,
    isEquipped: false,
  },
  {
    id: 'emote-floss',
    name: 'Floss Dance',
    description: 'Show off your moves',
    category: 'emote',
    rarity: 'rare',
    previewUrl: '/cosmetics/floss.png',
    isFree: true,
    isEquipped: false,
  },
  {
    id: 'cape-flame',
    name: 'Flame Cape',
    description: 'A cape of pure fire',
    category: 'cape',
    rarity: 'epic',
    previewUrl: '/cosmetics/flame-cape.png',
    isFree: false,
    isEquipped: false,
  },
  {
    id: 'particle-hearts',
    name: 'Heart Trail',
    description: 'Leave hearts wherever you go',
    category: 'particle',
    rarity: 'rare',
    previewUrl: '/cosmetics/hearts.png',
    isFree: true,
    isEquipped: false,
  },
] as Cosmetic[],
```

Also add the `Cosmetic` interface export:

```typescript
export interface Cosmetic {
  id: string;
  name: string;
  description: string;
  category: 'cape' | 'particle' | 'hat' | 'emote';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  previewUrl: string;
  isFree: boolean;
  isEquipped: boolean;
}
```

- [ ] **Step 2: Rewrite CosmeticsPage**

```tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Crown, Shield, Star } from 'lucide-react';
import { mockData, Cosmetic } from '../data/mockData';

const categories = ['all', 'cape', 'particle', 'hat', 'emote'] as const;
type Category = typeof categories[number];

const rarityColors: Record<string, string> = {
  common: 'var(--text-secondary)',
  rare: '#3b82f6',
  epic: '#a855f7',
  legendary: '#f59e0b',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { transition: { staggerChildren: 0.05 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 200, damping: 20 } },
};

export default function CosmeticsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [cosmetics, setCosmetics] = useState<Cosmetic[]>(() =>
    mockData.cosmetics.map(c => ({ ...c }))
  );

  const filtered = activeCategory === 'all'
    ? cosmetics
    : cosmetics.filter(c => c.category === activeCategory);

  const toggleEquip = (id: string) => {
    setCosmetics(prev => prev.map(c =>
      c.id === id ? { ...c, isEquipped: !c.isEquipped } : c
    ));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="page-header">
        <h1 className="page-title">Cosmetics</h1>
        <p className="page-subtitle">Passe deinen Style an mit exklusiven Cosmetics</p>
      </div>

      {/* Category Tabs */}
      <div className="cosmetics-tabs">
        {categories.map((cat) => (
          <motion.button
            key={cat}
            className={`cosmetics-tab ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {cat === 'all' && <Sparkles size={14} />}
            {cat === 'cape' && 'Capes'}
            {cat === 'particle' && 'Particles'}
            {cat === 'hat' && 'Hats'}
            {cat === 'emote' && 'Emotes'}
          </motion.button>
        ))}
      </div>

      {/* Cosmetics Grid */}
      <motion.div
        className="cosmetics-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        key={activeCategory}
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((cosmetic) => (
            <motion.div
              key={cosmetic.id}
              className="cosmetic-card card"
              variants={cardVariants}
              layout
              whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300 } }}
            >
              <div className={`cosmetic-rarity ${cosmetic.rarity}`}>
                <Star size={12} fill={rarityColors[cosmetic.rarity]} color={rarityColors[cosmetic.rarity]} />
                <span>{cosmetic.rarity}</span>
              </div>
              <div className="cosmetic-icon-wrapper">
                {cosmetic.category === 'cape' && <Shield size={32} />}
                {cosmetic.category === 'particle' && <Sparkles size={32} />}
                {cosmetic.category === 'hat' && <Crown size={32} />}
                {cosmetic.category === 'emote' && <Star size={32} />}
              </div>
              <h3 className="cosmetic-name">{cosmetic.name}</h3>
              <p className="cosmetic-desc">{cosmetic.description}</p>
              <motion.button
                className={`cosmetic-btn ${cosmetic.isEquipped ? 'equipped' : ''}`}
                onClick={() => toggleEquip(cosmetic.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cosmetic.isEquipped ? 'Equipped' : (cosmetic.isFree ? 'Free' : 'Locked')}
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
```

---

### Task 6: Redesign FriendsPage

**Files:**
- Modify: `apps/launcher/src/pages/FriendsPage.tsx`

- [ ] **Step 1: Rewrite FriendsPage with WebSocket and Framer Motion**

```tsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus, MessageCircle, X } from 'lucide-react';

interface Friend {
  id: number;
  username: string;
  status: 'online' | 'offline' | 'playing';
  lastSeen?: string;
  currentServer?: string;
}

const statusConfig = {
  online: { color: '#22c55e', label: 'Online' },
  offline: { color: '#555', label: 'Offline' },
  playing: { color: '#f59e0b', label: 'In-game' },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { transition: { staggerChildren: 0.06 } },
};

const friendVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 200, damping: 20 } },
};

export default function FriendsPage() {
  const [friends, setFriends] = useState<Friend[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetch('http://localhost:3001/api/friends/status')
      .then(res => res.json())
      .then(setFriends)
      .catch(() => {
        setFriends([
          { id: 1, username: 'Player1', status: 'online', lastSeen: '2 minutes ago' },
          { id: 2, username: 'Player2', status: 'offline', lastSeen: '1 hour ago' },
          { id: 3, username: 'Player3', status: 'playing', lastSeen: 'Just now', currentServer: 'Hypixel' },
        ]);
      });
  }, []);

  const filtered = friends.filter(f =>
    f.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    const order = { online: 0, playing: 1, offline: 2 };
    return (order[a.status] ?? 3) - (order[b.status] ?? 3);
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="page-header">
        <h1 className="page-title">Friends</h1>
        <p className="page-subtitle">Verwalte deine Freunde und sehe ihren Status</p>
      </div>

      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          placeholder="Nach Freunden suchen..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
      </div>

      <motion.div
        className="friends-list"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <AnimatePresence>
          {sorted.map(friend => (
            <motion.div
              key={friend.id}
              className="friend-card card"
              variants={friendVariants}
              layout
              whileHover={{ x: 4, transition: { type: 'spring', stiffness: 300 } }}
            >
              <div className="friend-avatar">
                {friend.username.charAt(0).toUpperCase()}
                <span
                  className="status-dot-online"
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    border: '2px solid var(--bg-card)',
                    background: statusConfig[friend.status].color,
                    boxShadow: friend.status !== 'offline'
                      ? `0 0 6px ${statusConfig[friend.status].color}`
                      : 'none',
                  }}
                />
              </div>
              <div className="friend-info">
                <div className="friend-name">{friend.username}</div>
                <div className="friend-status">
                  <span style={{ color: statusConfig[friend.status].color }}>
                    {statusConfig[friend.status].label}
                  </span>
                  {friend.currentServer && (
                    <span style={{ color: 'var(--text-secondary)', fontSize: 11 }}>
                      on {friend.currentServer}
                    </span>
                  )}
                </div>
              </div>
              <div className="friend-actions">
                <motion.button
                  className="friend-btn"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <MessageCircle size={14} />
                </motion.button>
                <motion.button
                  className="friend-btn"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={14} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
```

---

### Task 7: Redesign SettingsPage

**Files:**
- Modify: `apps/launcher/src/pages/SettingsPage.tsx`

- [ ] **Step 1: Rewrite SettingsPage with functional controls**

```tsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Folder, Bell, Gamepad2 } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 20 } },
};

export default function SettingsPage() {
  const [autoUpdates, setAutoUpdates] = useState(true);
  const [showDebug, setShowDebug] = useState(false);
  const [closeToTray, setCloseToTray] = useState(true);
  const [javaPath, setJavaPath] = useState('C:\\Program Files\\Java\\jdk-17\\bin\\javaw.exe');
  const [ramAmount, setRamAmount] = useState(4);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Passe den Launcher nach deinen Wünschen an</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* General Settings */}
        <motion.div className="settings-card card" variants={cardVariants}>
          <h3 style={{ fontSize: 16, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Monitor size={18} color="var(--neon-cyan)" /> General
          </h3>

          <div className="setting-row">
            <div>
              <div className="setting-label">Auto-Updates</div>
              <div className="setting-desc">Automatisch nach Updates suchen</div>
            </div>
            <motion.div
              className={`toggle ${autoUpdates ? 'active' : ''}`}
              onClick={() => setAutoUpdates(!autoUpdates)}
              whileTap={{ scale: 0.95 }}
            />
          </div>

          <div className="setting-row">
            <div>
              <div className="setting-label">Close to Tray</div>
              <div className="setting-desc">In den System-Tray minimieren statt schließen</div>
            </div>
            <motion.div
              className={`toggle ${closeToTray ? 'active' : ''}`}
              onClick={() => setCloseToTray(!closeToTray)}
              whileTap={{ scale: 0.95 }}
            />
          </div>

          <div className="setting-row">
            <div>
              <div className="setting-label">Debug Mode</div>
              <div className="setting-desc">Erweiterte Logs und Entwickleroptionen</div>
            </div>
            <motion.div
              className={`toggle ${showDebug ? 'active' : ''}`}
              onClick={() => setShowDebug(!showDebug)}
              whileTap={{ scale: 0.95 }}
            />
          </div>
        </motion.div>

        {/* Java Settings */}
        <motion.div className="settings-card card" variants={cardVariants}>
          <h3 style={{ fontSize: 16, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Gamepad2 size={18} color="var(--neon-purple)" /> Minecraft
          </h3>

          <div className="setting-row">
            <div>
              <div className="setting-label">Java Path</div>
              <div className="setting-desc">Pfad zur Java-Installation</div>
            </div>
            <input
              className="setting-input"
              style={{ width: 280 }}
              value={javaPath}
              onChange={e => setJavaPath(e.target.value)}
            />
          </div>

          <div className="setting-row">
            <div>
              <div className="setting-label">RAM Allocation</div>
              <div className="setting-desc">{ramAmount} GB zugewiesen</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <input
                type="range"
                min={1}
                max={16}
                value={ramAmount}
                onChange={e => setRamAmount(Number(e.target.value))}
                style={{ width: 160, accentColor: 'var(--neon-cyan)' }}
              />
              <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--neon-cyan)', minWidth: 24 }}>
                {ramAmount}GB
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
```

---

### Task 8: Add Cosmetics API Endpoints to Backend

**Files:**
- Modify: `backend/server.js`

- [ ] **Step 1: Add cosmetics routes to server.js**

Add after the existing routes (before the WebSocket section):

```javascript
// Cosmetics API
const dailyCosmetics = {
  date: new Date().toISOString().split('T')[0],
  freeItemId: 'cape-draconic',
};

const cosmeticsCatalog = [
  { id: 'cape-draconic', name: 'DraconicCape', description: 'Animated dragon wings Cape', category: 'cape', rarity: 'epic', isFree: true },
  { id: 'cape-galaxy', name: 'Galaxy Cape', description: 'A cosmic nebula flowing behind you', category: 'cape', rarity: 'legendary', isFree: false },
  { id: 'particle-ninja', name: 'Ninja Star Effect', description: 'Particle trail on movement', category: 'particle', rarity: 'rare', isFree: true },
  { id: 'particle-flame', name: 'Flame Aura', description: 'Blazing fire particles around you', category: 'particle', rarity: 'epic', isFree: false },
  { id: 'hat-tophat', name: 'Top Hat', description: 'A stylish top hat', category: 'hat', rarity: 'common', isFree: true },
  { id: 'hat-crown', name: 'Golden Crown', description: 'Rule the server in style', category: 'hat', rarity: 'legendary', isFree: false },
  { id: 'emote-dab', name: 'Dab', description: 'Strike a pose', category: 'emote', rarity: 'common', isFree: true },
  { id: 'emote-floss', name: 'Floss Dance', description: 'Show off your moves', category: 'emote', rarity: 'rare', isFree: true },
  { id: 'cape-flame', name: 'Flame Cape', description: 'A cape of pure fire', category: 'cape', rarity: 'epic', isFree: false },
  { id: 'particle-hearts', name: 'Heart Trail', description: 'Leave hearts wherever you go', category: 'particle', rarity: 'rare', isFree: true },
];

app.get('/api/cosmetics', (req, res) => {
  res.json(cosmeticsCatalog);
});

app.get('/api/cosmetics/daily-free', (req, res) => {
  res.json(dailyCosmetics);
});

const equippedItems = new Set();
app.post('/api/cosmetics/equip/:id', (req, res) => {
  const { id } = req.params;
  const item = cosmeticsCatalog.find(c => c.id === id);
  if (!item) return res.status(404).json({ error: 'Cosmetic not found' });
  equippedItems.add(id);
  res.json({ message: `${item.name} equipped`, id, equipped: true });
});

app.post('/api/cosmetics/unequip/:id', (req, res) => {
  const { id } = req.params;
  equippedItems.delete(id);
  res.json({ message: `Unequipped ${id}`, id, equipped: false });
});
```

---

### Task 9: Add Cosmetics Tab Styles to CSS

**Files:**
- Modify: `apps/launcher/src/styles.css`

- [ ] **Step 1: Add cosmetics-specific CSS**

Add before the media queries section in `styles.css`:

```css
/* === COSMETICS TABS === */
.cosmetics-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
}

.cosmetics-tab {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: transparent;
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.25s;
}

.cosmetics-tab:hover {
  border-color: var(--neon-cyan);
  color: var(--text-primary);
}

.cosmetics-tab.active {
  background: rgba(0,240,255,0.08);
  border-color: var(--neon-cyan);
  color: var(--neon-cyan);
  box-shadow: 0 0 15px rgba(0,240,255,0.1);
}

.cosmetics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.cosmetic-card {
  position: relative;
  text-align: center;
  padding: 24px 16px;
  cursor: pointer;
}

.cosmetic-rarity {
  position: absolute;
  top: 10px;
  right: 10px;
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.cosmetic-rarity.common { color: var(--text-secondary); }
.cosmetic-rarity.rare { color: #3b82f6; }
.cosmetic-rarity.epic { color: #a855f7; }
.cosmetic-rarity.legendary { color: #f59e0b; }

.cosmetic-icon-wrapper {
  width: 64px;
  height: 64px;
  margin: 0 auto 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  background: linear-gradient(135deg, rgba(0,240,255,0.08), rgba(168,85,247,0.08));
  color: var(--neon-cyan);
}

/* === FRIENDS PAGE === */
.friends-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.friend-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 18px;
}

.friend-avatar {
  position: relative;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--neon-cyan), var(--neon-purple));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  flex-shrink: 0;
}
```

---

### Task 10: Verify Build

**Files:** None

- [ ] **Step 1: Install dependencies and build**

Run: `cd apps/launcher && npm install && npm run build`

Expected: Build succeeds with no errors

- [ ] **Step 2: Verify backend starts**

Run: `cd backend && node -e "require('./server.js')" & timeout 3 && kill $! 2>/dev/null`

Expected: "JClient Backend Server running on port 3001" output
