import React, { useEffect, useRef } from 'react';

/* Espace latent : nuage de points en sphère, rotation lente,
   les points proches du curseur s'écartent et s'éclairent. */
const LatentSpace = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const N = 520;
    const points = [];
    for (let i = 0; i < N; i += 1) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = i * 2.399963;
      points.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
    }
    let width = 0;
    let height = 0;
    let angle = 0.4;
    let raf = null;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.42;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const projected = points.map((p) => {
        const x = p.x * cos - p.z * sin;
        const z = p.x * sin + p.z * cos;
        return { sx: cx + x * radius, sy: cy + p.y * radius, z };
      }).sort((a, b) => a.z - b.z);
      projected.forEach((p) => {
        let { sx, sy } = p;
        const dx = sx - mouse.x;
        const dy = sy - mouse.y;
        const dist = Math.hypot(dx, dy);
        let glow = 0;
        if (dist < 110 && dist > 0.01) {
          const force = (110 - dist) / 110;
          sx += (dx / dist) * force * 26;
          sy += (dy / dist) * force * 26;
          glow = force;
        }
        const depth = (p.z + 1) / 2;
        const size = 0.8 + depth * 2.1 + glow * 1.6;
        const alpha = 0.25 + depth * 0.75;
        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fillStyle = glow > 0.25
          ? 'rgba(143,188,255,' + alpha + ')'
          : 'rgba(232,239,255,' + alpha + ')';
        ctx.fill();
      });
    };

    const loop = () => {
      angle += 0.0022;
      draw();
      raf = window.requestAnimationFrame(loop);
    };

    const onMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
      if (reduced) draw();
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      if (reduced) draw();
    };

    resize();
    draw();
    if (!reduced) raf = window.requestAnimationFrame(loop);
    const observer = new ResizeObserver(() => { resize(); draw(); });
    observer.observe(canvas);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      observer.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className="latent" role="img" aria-label="Visualisation interactive d'un espace latent">
      <div className="latent-label"><span>Latent space / 001</span><span>Survoler pour analyser</span></div>
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="latent-label latent-foot"><span>Input → Embed → Predict</span><span>[ Survoler pour analyser ]</span></div>
    </div>
  );
};

export default LatentSpace;
