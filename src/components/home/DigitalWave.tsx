import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { prefersReducedMotion } from '../../animations/animationUtils';
import { useTheme } from '../../context/ThemeContext';

interface DigitalWaveProps {
  className?: string;
  mousePos?: { x: number; y: number };
}

export const DigitalWave: React.FC<DigitalWaveProps> = ({
  className = '',
  mousePos = { x: 0, y: 0 },
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseTargetRef = useRef({ x: 0, y: 0 });
  const [webglFailed, setWebglFailed] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    mouseTargetRef.current = mousePos;
  }, [mousePos]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const reducedMotion = prefersReducedMotion();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      54,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      1000
    );
    camera.position.set(0, 3.1, 7.2);
    camera.lookAt(0, -0.22, 0);

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    container.appendChild(renderer.domElement);

    // Responsive particle density (lighter on mobile for smooth FPS)
    const cols = isMobile ? 64 : 132;
    const rows = isMobile ? 28 : 56;
    const numParticles = cols * rows;

    const positions = new Float32Array(numParticles * 3);
    const colors = new Float32Array(numParticles * 3);
    const baseColors = new Float32Array(numParticles * 3);

    const colorCyan = new THREE.Color('#36D9F5');
    const colorEmerald = new THREE.Color('#35E6B0');
    const colorLime = new THREE.Color('#D8FF58');
    const tmpColor = new THREE.Color();

    const spacingX = isMobile ? 0.36 : 0.2;
    const spacingZ = isMobile ? 0.4 : 0.25;
    const offsetX = (cols * spacingX) / 2;
    const offsetZ = (rows * spacingZ) / 2;

    let idx = 0;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        positions[idx * 3] = i * spacingX - offsetX;
        positions[idx * 3 + 1] = 0;
        positions[idx * 3 + 2] = j * spacingZ - offsetZ;

        const normX = i / (cols - 1);
        if (normX < 0.38) {
          tmpColor.lerpColors(colorCyan, colorEmerald, normX / 0.38);
        } else if (normX < 0.72) {
          tmpColor.lerpColors(colorEmerald, colorLime, (normX - 0.38) / 0.34);
        } else {
          tmpColor.lerpColors(colorLime, colorEmerald, (normX - 0.72) / 0.28);
        }

        colors[idx * 3] = tmpColor.r;
        colors[idx * 3 + 1] = tmpColor.g;
        colors[idx * 3 + 2] = tmpColor.b;
        baseColors[idx * 3] = tmpColor.r;
        baseColors[idx * 3 + 1] = tmpColor.g;
        baseColors[idx * 3 + 2] = tmpColor.b;
        idx++;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const canvas = document.createElement('canvas');
    canvas.width = 48;
    canvas.height = 48;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(24, 24, 0, 24, 24, 24);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
      gradient.addColorStop(0.35, 'rgba(255, 255, 255, 0.85)');
      gradient.addColorStop(0.7, 'rgba(255, 255, 255, 0.3)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(24, 24, 24, 0, Math.PI * 2);
      ctx.fill();
    }
    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.PointsMaterial({
      size: isMobile ? 0.14 : 0.095,
      vertexColors: true,
      map: texture,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particleSystem = new THREE.Points(geometry, material);
    particleSystem.position.y = -1.0;
    scene.add(particleSystem);

    let animationFrameId = 0;
    let isVisible = true;
    let isPageVisible = !document.hidden;
    const clock = new THREE.Clock();
    let mouseInfluenceX = 0;
    let mouseInfluenceY = 0;

    const renderFrame = (elapsedTime: number) => {
      const posAttr = geometry.attributes.position as THREE.BufferAttribute;
      const colAttr = geometry.attributes.color as THREE.BufferAttribute;
      const posArray = posAttr.array as Float32Array;
      const colArray = colAttr.array as Float32Array;

      mouseInfluenceX += (mouseTargetRef.current.x - mouseInfluenceX) * 0.045;
      mouseInfluenceY += (mouseTargetRef.current.y - mouseInfluenceY) * 0.045;

      let pIdx = 0;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = posArray[pIdx * 3];
          const z = posArray[pIdx * 3 + 2];

          const swell = Math.sin(x * 0.76 + elapsedTime * 1.25) * 0.68;
          const transverseRibbon = Math.cos(z * 0.82 + x * 0.36 + elapsedTime * 1.05) * 0.52;
          const diagonalWave = Math.sin(x * 1.12 + z * 0.62 - elapsedTime * 1.55) * 0.38;
          const ripple = Math.sin(x * 1.5 - z * 0.85 + elapsedTime * 2.0) * 0.18;

          const distToMouse = Math.hypot(
            x - mouseInfluenceX * 8.0,
            z - mouseInfluenceY * 4.0
          );
          const mouseLift = reducedMotion ? 0 : Math.exp(-distToMouse * 0.4) * 0.5;

          const totalHeight = (swell + transverseRibbon + diagonalWave + ripple) * 1.05 + mouseLift;
          posArray[pIdx * 3 + 1] = totalHeight;

          const peakRatio = Math.max(0, Math.min(1, (totalHeight - 0.28) / 1.05));
          if (peakRatio > 0) {
            colArray[pIdx * 3] = baseColors[pIdx * 3] * (1 - peakRatio * 0.82) + colorLime.r * (peakRatio * 0.82);
            colArray[pIdx * 3 + 1] = baseColors[pIdx * 3 + 1] * (1 - peakRatio * 0.82) + colorLime.g * (peakRatio * 0.82);
            colArray[pIdx * 3 + 2] = baseColors[pIdx * 3 + 2] * (1 - peakRatio * 0.82) + colorLime.b * (peakRatio * 0.82);
          } else {
            const troughDim = Math.max(0.4, 1 + totalHeight * 0.26);
            colArray[pIdx * 3] = baseColors[pIdx * 3] * troughDim;
            colArray[pIdx * 3 + 1] = baseColors[pIdx * 3 + 1] * troughDim;
            colArray[pIdx * 3 + 2] = baseColors[pIdx * 3 + 2] * troughDim;
          }
          pIdx++;
        }
      }

      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;

      particleSystem.rotation.y = reducedMotion ? 0 : mouseInfluenceX * 0.06;
      particleSystem.rotation.x = reducedMotion ? 0 : mouseInfluenceY * 0.03;

      renderer.render(scene, camera);
    };

    // Always draw at least one frame (static fallback when reduced motion is enabled)
    renderFrame(1.0);

    const animate = () => {
      if (!isVisible || !isPageVisible || reducedMotion) {
        animationFrameId = 0;
        return;
      }
      renderFrame(clock.getElapsedTime() * 0.55);
      animationFrameId = requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (!animationFrameId && isVisible && isPageVisible && !reducedMotion) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    const stopLoop = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    startLoop();

    // Pause when off-screen
    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = Boolean(entries[0]?.isIntersecting);
              if (isVisible) startLoop();
              else stopLoop();
            },
            { threshold: 0.05 }
          )
        : null;
    observer?.observe(container);

    // Pause when browser tab is hidden
    const handleVisibility = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (reducedMotion) renderFrame(1.0);
    };
    window.addEventListener('resize', handleResize, { passive: true });

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      stopLoop();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    return () => {
      stopLoop();
      observer?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 h-[260px] pointer-events-none select-none ${className}`}
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 100%, rgba(53,230,176,0.16), rgba(54,217,245,0.08) 45%, transparent 75%)',
        }}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`absolute inset-x-0 bottom-0 h-[250px] sm:h-[320px] lg:h-[380px] pointer-events-none select-none overflow-hidden transition-opacity duration-300 ${
        theme === 'light' ? 'opacity-25' : 'opacity-80'
      } ${className}`}
    >
      <div className="hero-wave-fade-top absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-midnight via-midnight/65 to-transparent pointer-events-none z-10" />
      <div className="hero-wave-fade-left absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-midnight/60 to-transparent pointer-events-none z-10" />
      <div className="hero-wave-fade-bottom absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-midnight to-transparent pointer-events-none z-10" />
    </div>
  );
};
