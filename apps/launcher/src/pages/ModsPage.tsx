// ModsPage.tsx - Marketplace for mods, resource packs, shaders
import React from 'react';
import ModCard from '../components/ModCard';

const ModsPage = () => {
  // Mock data would come from API
  const mods = [
    { id: 1, title: 'OptiFine', description: 'Performance optimization', thumbnail: '/optifine.png', installed: false },
    { id: 2, title: 'Sodium', description: 'Modern FPS booster', thumbnail: '/sodium.png', installed: true },
  ];

  const handleInstall = (modId: number) => {
    console.log(`Installing mod ${modId}`);
  };

  return (
    <div className="mods-page">
      <h1 className="page-title">Mods & Addons</h1>
      <div className="mods-grid">
        {mods.map(mod => (
          <ModCard
            key={mod.id}
            title={mod.title}
            description={mod.description}
            thumbnail={mod.thumbnail}
            isInstalled={mod.installed}
            onInstall={() => handleInstall(mod.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default ModsPage;