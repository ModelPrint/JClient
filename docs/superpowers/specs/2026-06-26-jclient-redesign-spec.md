# JClient Redesign Specification

## 1. Backend Infrastructure — systemd Service

### Service Unit
- File: `backend/jclient-backend.service`
- Runs `node /opt/jclient/backend/server.js` as user `jclient`
- `Restart=on-failure` with `RestartSec=5`
- Environment file: `/etc/jclient/backend.env`
- Logs to journald under `jclient-backend` identifier

### Install Script
- `backend/install-systemd.sh`
- Creates `jclient` system user
- Creates `/opt/jclient/backend` directory
- Copies service file to `/etc/systemd/system/`
- Copies backend code to `/opt/jclient/backend/`
- Runs `npm install --production`
- Enables and starts the service

### Usage
```bash
systemctl start jclient-backend
systemctl enable jclient-backend
journalctl -u jclient-backend -f
```

---

## 2. Launcher UI/UX Redesign

### Dependencies
- Keep existing: React 18, Vite, Tailwind, Three.js, lucide-react
- Add: `framer-motion` for animated transitions and micro-interactions

### Architecture
- Framer Motion `AnimatePresence` wraps page rendering in `App.tsx`
- Page transitions: fade + scale (0.98→1) + slide up, 0.4s spring
- Sidebar: animated active indicator (morphing highlight bar), hover glow
- HomePage: Three.js particle background, staggered card entrance, parallax skin preview
- All pages: unified staggered child animations via `motion.div` variants

### Component-Specific Changes

#### App.tsx (Root)
- Replace hash-based navigation with AnimatePresence keyed on page state
- Import `motion` and `AnimatePresence` from framer-motion
- Sidebar nav items: motion.button with hover/tap animations
- Logo: gradient text with pulse glow animation

#### HomePage.tsx
- Hero section: floating skin preview with Three.js particle aura, animated gradient border
- Feature cards: staggered entrance, hover lift with neon border glow
- CTA buttons: magnetic hover effect (scale + glow expand)

#### CosmeticsPage.tsx (major rewrite)
- Category tabs (Capes, Particles, Hats, Emotes) with animated underline
- Cosmetic grid with staggered cards
- Each card: hover scale, equipped badge, equip/unequip toggle
- Preview modal on click: full-size 3D preview using Three.js

#### FriendsPage.tsx (major rewrite)
- Real-time online/offline list with WebSocket
- Friend request button with animated pulse
- Status dots with glow animation

#### SettingsPage.tsx (functional upgrade)
- Java path picker (text input + browse button)
- Theme accent color picker
- Toggle switches with Framer Motion spring animation
- Memory slider (RAM allocation)

### Style Enhancements
- More CSS custom properties for animation control
- `@keyframes` for neon pulse, float, shimmer, aurora drift
- Glass morphism backdrop with animated border gradient

---

## 3. Branding — App Icon

### Icon Specification
- Format: SVG, stored at `apps/launcher/public/icon.svg`
- Style: minimalist flat, cyan (`#00f0ff`) + dark indigo (`#0d0d1a`)
- Design: Stylized "JC" monogram with geometric precision
- The icon is used as the Tauri window icon and the favicon

### Tauri Integration
- Reference the icon in `tauri.conf.json`
- Generate PNG from SVG for Tauri build

---

## 4. Feature Implementation

### Cosmetics System

#### Data Model
```typescript
interface Cosmetic {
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

#### Backend API
- `GET /api/cosmetics` — list all cosmetics
- `GET /api/cosmetics/daily-free` — daily free cosmetic rotation
- `POST /api/cosmetics/equip/:id` — equip a cosmetic
- `POST /api/cosmetics/unequip/:id` — unequip a cosmetic

#### Frontend State
- `CosmeticsContext` (React Context) manages equipped state
- Fallback to localStorage when no backend available
- Real-time update via WebSocket when connected

### Cape System
- Three.js cape renderer component (`CapeRenderer.tsx`)
- Renders animated cape on the skin preview model
- Cape textures: SVG-generated patterns (dragon wings, galaxy, flame, etc.)
- Free daily cape rotation via backend

### Expandable Feature Registry
- `useFeatureRegistry` hook: centralized registry for features
- Each feature: `{ id, name, icon, component, category }`
- Navigation auto-populates from registry
- New features register themselves without modifying App.tsx

---

## Implementation Order
1. Backend systemd service (independent)
2. UI redesign: add framer-motion, update App.tsx, update all pages
3. Icon: create SVG
4. Cosmetics system: backend endpoints + frontend pages + cape system

---

## Files to Create
- `backend/jclient-backend.service`
- `backend/install-systemd.sh`
- `apps/launcher/public/icon.svg`

## Files to Modify
- `backend/server.js` — add cosmetics endpoints, daily-free endpoint
- `apps/launcher/package.json` — add framer-motion
- `apps/launcher/src/App.tsx` — AnimatePresence, motion
- `apps/launcher/src/styles.css` — enhanced animations
- `apps/launcher/src/pages/HomePage.tsx` — full redesign
- `apps/launcher/src/pages/CosmeticsPage.tsx` — full rewrite
- `apps/launcher/src/pages/FriendsPage.tsx` — full rewrite
- `apps/launcher/src/pages/SettingsPage.tsx` — functional upgrade
- `apps/launcher/src/components/SkinPreview.tsx` — Three.js cape renderer
- `apps/launcher/src/data/mockData.ts` — expanded cosmetics data
