// 3D Skin Preview mit Three.js

// SkinPreview.jsx
import React, { useRef, useEffect } from 'react';
import * as THREE from 'three');

const SkinPreview = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  let scene, camera, renderer;
  
  useEffect(() => {
    // Initialisiere Three.js-Engine
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current });
    
    // Lade die Skin-Textur
    const textureLoader = new THREE.TextureLoader();
    const skinTexture = textureLoader.load('/assets/skins/userSkin.png');
    
    // Erstelle Kubemap für 3D-Skin
    const cubeGeometry = new THREE.CubeGeometry();
    const material = new THREE.MeshBasicMaterial({ map: skinTexture });
    const cube = new THREE.Mesh(cubeGeometry, material);
    scene.add(cube);
    
    // Animation
    const rotation = new THREE.Vector3(0, 1, 0);
    
    const animate = () => {
      cube.rotation.y += 0.01;
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    
    animate();
  },
  []);
  
  return (
    <div className="skin-preview-threejs">
      <canvas ref={canvasRef} style={{ width: '100%', height: 'auto' }} />
      <h3>3D-Skin-Vorschau</h3>
    </div>
  );
};

export default SkinPreview;