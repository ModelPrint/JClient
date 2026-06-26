import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Palette, Users, Wrench, Target, Sparkles } from 'lucide-react';

const features = [
  { icon: <Rocket size={22} />, title: 'Performance', desc: 'Optimiere dein Minecraft mit FPS-Boosts, schnellerem World-Loading und intelligentem Memory-Management.' },
  { icon: <Palette size={22} />, title: 'Custom HUD', desc: 'Keystrokes, CPS, FPS, Ping, Potion-Status, Armor – alles frei positionierbar per Drag & Drop.' },
  { icon: <Users size={22} />, title: 'Social', desc: 'Integrierter Freundes-Chat mit Overlay. Funktioniert serverseitig – überall.' },
  { icon: <Sparkles size={22} />, title: 'Kostenlose Cosmetics', desc: 'Custom Capes, Partikel-Effekte, Hats und mehr – täglich neue Items.' },
  { icon: <Wrench size={22} />, title: 'One-Click Installer', desc: 'Mods, Resource Packs und Shader mit einem Klick installieren. Inklusive Kompatibilitätsprüfung.' },
  { icon: <Target size={22} />, title: 'PvP Modules', desc: 'ToggleSprint, Zoom, Target-HUD, Combo-Counter – alles für den Wettkampf.' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'tween', duration: 0.3, ease: 'easeOut' } },
};

export default function HomePage() {
  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">
      <div className="home-hero">
        <motion.div
          className="skin-preview-box"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
        >
          <div className="skin-placeholder-icon">🎮</div>
          <span className="skin-preview-label">Skin-Vorschau lädt...</span>
        </motion.div>
        <motion.div
          className="home-info"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <h2>Willkommen bei<br />JClient</h2>
          <p>
            Der ultimative Minecraft PvP & Utility Client.
            Installiere Mods, Resource Packs und Shader mit einem Klick.
            Passe dein HUD an, nutze Cosmetics und chatte mit Freunden.
          </p>
          <div className="home-actions">
            <motion.button
              className="btn-primary"
              onClick={() => window.location.hash = 'mods'}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Jetzt starten
            </motion.button>
            <motion.button
              className="btn-secondary"
              onClick={() => window.location.hash = 'cosmetics'}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Cosmetics entdecken
            </motion.button>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="grid-3"
        style={{ marginTop: 36 }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {features.map((f, i) => (
          <motion.div
            key={i}
            className="card card-stagger"
            variants={itemVariants}
            whileHover={{ y: -3 }}
          >
            <div style={{ marginBottom: 10, color: 'var(--text-secondary)' }}>
              {f.icon}
            </div>
            <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 6 }}>{f.title}</h3>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              {f.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
