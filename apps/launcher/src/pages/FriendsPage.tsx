import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';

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
  visible: { transition: { staggerChildren: 0.05 } },
};

const friendVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: { opacity: 1, x: 0, transition: { type: 'tween', duration: 0.2 } },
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
      transition={{ duration: 0.2 }}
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
              whileHover={{ x: 3 }}
            >
              <div className="friend-avatar">
                {friend.username.charAt(0).toUpperCase()}
                <span
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    border: '2px solid var(--bg-card)',
                    background: statusConfig[friend.status].color,
                  }}
                />
              </div>
              <div className="friend-info">
                <div className="friend-name">{friend.username}</div>
                <div className="friend-status">
                  <span style={{ color: statusConfig[friend.status].color, fontWeight: 400 }}>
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
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <MessageCircle size={13} />
                </motion.button>
                <motion.button
                  className="friend-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <X size={13} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
