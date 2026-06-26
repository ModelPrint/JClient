import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Crown, Shield, Star } from 'lucide-react';
import { mockData, Cosmetic } from '../data/mockData';

const categories = ['all', 'cape', 'particle', 'hat', 'emote'] as const;
type Category = typeof categories[number];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { transition: { staggerChildren: 0.04 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { type: 'tween', duration: 0.25 } },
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
      transition={{ duration: 0.2 }}
    >
      <div className="page-header">
        <h1 className="page-title">Cosmetics</h1>
        <p className="page-subtitle">Passe deinen Style an mit exklusiven Cosmetics</p>
      </div>

      <div className="cosmetics-tabs">
        {categories.map((cat) => (
          <motion.button
            key={cat}
            className={`cosmetics-tab ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {cat === 'all' && <Sparkles size={14} />}
            {cat === 'cape' && 'Capes'}
            {cat === 'particle' && 'Particles'}
            {cat === 'hat' && 'Hats'}
            {cat === 'emote' && 'Emotes'}
          </motion.button>
        ))}
      </div>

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
              whileHover={{ y: -3 }}
            >
              <div className={`cosmetic-rarity ${cosmetic.rarity}`}>
                <Star size={10} />
                <span>{cosmetic.rarity}</span>
              </div>
              <div className="cosmetic-icon-wrapper">
                {cosmetic.category === 'cape' && <Shield size={28} />}
                {cosmetic.category === 'particle' && <Sparkles size={28} />}
                {cosmetic.category === 'hat' && <Crown size={28} />}
                {cosmetic.category === 'emote' && <Star size={28} />}
              </div>
              <h3 className="cosmetic-name">{cosmetic.name}</h3>
              <p className="cosmetic-desc">{cosmetic.description}</p>
              <motion.button
                className={`cosmetic-btn ${cosmetic.isEquipped ? 'equipped' : ''}`}
                onClick={() => toggleEquip(cosmetic.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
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
