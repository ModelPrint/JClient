import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Gamepad2 } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { type: 'tween', duration: 0.25 } },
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

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <motion.div className="settings-card card" variants={cardVariants}>
          <h3>
            <Monitor size={17} color="var(--text-secondary)" /> General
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

        <motion.div className="settings-card card" variants={cardVariants}>
          <h3>
            <Gamepad2 size={17} color="var(--text-secondary)" /> Minecraft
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
                style={{ width: 160, accentColor: 'var(--accent)' }}
              />
              <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-secondary)', minWidth: 24 }}>
                {ramAmount}GB
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
