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
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

const pageTransition = {
  type: 'tween' as const,
  duration: 0.25,
  ease: 'easeInOut',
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
          <div className="logo">
            <span className="logo-icon">JC</span>
            <span className="logo-text">JClient</span>
          </div>
        </div>
        {NAV_ITEMS.map((item, index) => (
          <motion.button
            key={item.id}
            className={`nav-item ${page === item.id ? 'active' : ''}`}
            onClick={() => navigate(item.id)}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.08 + index * 0.04, duration: 0.2 }}
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            {page === item.id && (
              <motion.div
                className="nav-active-indicator"
                layoutId="activeNav"
                transition={{ type: 'tween', duration: 0.2 }}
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
    </div>
  );
}
