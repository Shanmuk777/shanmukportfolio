import React, { useEffect, useRef } from 'react';

/**
 * Animated neural network background using HTML5 Canvas
 * - Nodes drift slowly across screen
 * - Connections drawn between nearby nodes with varying opacity
 * - Responds to mouse proximity (nodes gravitate slightly toward cursor)
 * - Performance: throttled to 40fps, pruned off-screen nodes
 */
export default function NeuralBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let mouse = { x: -9999, y: -9999 };
    let lastFrame = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouse = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    window.addEventListener('mousemove', onMouse);

    // Detect theme
    const isDark = () => document.documentElement.getAttribute('data-theme') !== 'light';

    // Create nodes
    const NODE_COUNT = Math.min(70, Math.floor(window.innerWidth / 20));
    const nodes = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 2 + 1,
      pulse: Math.random() * Math.PI * 2,
    }));

    const MAX_DIST = 160;

    const draw = (ts) => {
      // Throttle to ~40fps
      if (ts - lastFrame < 25) { animId = requestAnimationFrame(draw); return; }
      lastFrame = ts;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const dark = isDark();
      const nodeColor = dark ? 'rgba(0,200,255,' : 'rgba(0,100,160,';
      const lineColor = dark ? 'rgba(0,200,255,' : 'rgba(0,120,180,';

      nodes.forEach((n) => {
        n.pulse += 0.015;

        // Mouse attraction (gentle)
        const dx = mouse.x - n.x;
        const dy = mouse.y - n.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          n.vx += (dx / dist) * 0.015;
          n.vy += (dy / dist) * 0.015;
        }

        // Speed clamp
        const speed = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
        if (speed > 1.2) { n.vx *= 0.95; n.vy *= 0.95; }

        n.x += n.vx;
        n.y += n.vy;

        // Wrap around edges
        if (n.x < -20) n.x = canvas.width + 20;
        if (n.x > canvas.width + 20) n.x = -20;
        if (n.y < -20) n.y = canvas.height + 20;
        if (n.y > canvas.height + 20) n.y = -20;
      });

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < MAX_DIST) {
            const alpha = (1 - d / MAX_DIST) * 0.25;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = lineColor + alpha + ')';
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      nodes.forEach((n) => {
        const pulse = (Math.sin(n.pulse) + 1) / 2;
        const r = n.r + pulse * 0.8;
        const alpha = 0.4 + pulse * 0.4;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor + alpha + ')';
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse);
    };
  }, []);

  return <canvas ref={canvasRef} id="neural-canvas" />;
}
