// ModCard.tsx - Card component for marketplace items
import React from 'react';

interface ModCardProps {
  title: string;
  description: string;
  thumbnail: string;
  isInstalled: boolean;
  onInstall: () => void;
}

const ModCard: React.FC<ModCardProps> = ({ title, description, thumbnail, isInstalled, onInstall }) => {
  return (
    <div className="module-card">
      <img src={thumbnail} alt={title} className="module-thumbnail" />
      <h3 className="module-title" style={{ color: 'var(--neon-cyan)' }}>
        {title}
      </h3>
      <p className="module-description" style={{ color: 'var(--text-secondary)' }}>
        {description}
      </p>
      {isInstalled ? (
        <p style={{ color: '#00FF00' }}>Installed</p>
      ) : (
        <button 
          className="btn-hover" 
          onClick={onInstall}
          style={{ marginTop: '8px' }}
        >
          Install
        </button>
      )}
    </div>
  );
};

export default ModCard;