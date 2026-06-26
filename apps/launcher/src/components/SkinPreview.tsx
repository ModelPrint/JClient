// SkinPreview.tsx - Live 3D preview of Minecraft skin
import React, { useRef, useEffect } from 'react';

const SkinPreview = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // 3D Preview logic would go here using Three.js or similar
  // For now, placeholder with animated elements
  
  return (
    <div className="skin-preview-wrapper">
      <h2>Dein Skin</h2>
      <div className="skin-preview-container">
        <canvas ref={canvasRef} className="skin-canvas" width="200" height="300" />
        <div className="skin-placeholder neon-glow">
          <p>3D Skin Vorschau</p>
        </div>
      </div>
    </div>
  );
};

export default SkinPreview;