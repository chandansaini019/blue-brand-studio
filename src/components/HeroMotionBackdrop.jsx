import React, { useEffect, useRef } from 'react';

export default function HeroMotionBackdrop() {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onPointerMove = (e) => {
      pointerRef.current.tx = e.clientX / Math.max(1, window.innerWidth);
      pointerRef.current.ty = e.clientY / Math.max(1, window.innerHeight);
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Drifting responsive UI wireframe frames (Web Design & Dev)
    const wireframes = [
      { xRatio: 0.12, yRatio: 0.24, w: 220, h: 138, speed: 0.18, phase: 0.2 },
      { xRatio: 0.84, yRatio: 0.28, w: 190, h: 122, speed: 0.22, phase: 1.7 },
      { xRatio: 0.18, yRatio: 0.74, w: 170, h: 108, speed: 0.16, phase: 3.1 },
      { xRatio: 0.82, yRatio: 0.76, w: 235, h: 146, speed: 0.2, phase: 4.4 },
    ];

    const startTime = performance.now();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const drawWireframeCard = (cx, cy, w, h, alpha, t, phase) => {
      const x = cx - w / 2;
      const y = cy - h / 2;
      ctx.save();
      ctx.strokeStyle = `rgba(56, 139, 255, ${alpha})`;
      ctx.fillStyle = `rgba(0, 87, 255, ${alpha * 0.16})`;
      ctx.lineWidth = 1;

      // Browser window frame
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 8);
      ctx.fill();
      ctx.stroke();

      // Top browser bar + 3 dots
      ctx.beginPath();
      ctx.moveTo(x, y + 20);
      ctx.lineTo(x + w, y + 20);
      ctx.stroke();

      for (let d = 0; d < 3; d += 1) {
        ctx.beginPath();
        ctx.arc(x + 12 + d * 9, y + 10, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(147, 197, 253, ${alpha * 1.4})`;
        ctx.fill();
      }

      // Wireframe layout blocks inside card
      ctx.fillStyle = `rgba(56, 139, 255, ${alpha * 0.45})`;
      ctx.fillRect(x + 14, y + 32, w * 0.48, 8);
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.22})`;
      ctx.fillRect(x + 14, y + 48, w * 0.72, 5);
      ctx.fillRect(x + 14, y + 59, w * 0.56, 5);

      // Mini animated bar / growth bars inside card
      const barBaseY = y + h - 16;
      for (let b = 0; b < 5; b += 1) {
        const barH = 12 + Math.abs(Math.sin(t * 1.2 + phase + b * 0.7)) * 22;
        ctx.fillStyle =
          b === 4
            ? `rgba(0, 87, 255, ${alpha * 1.6})`
            : `rgba(147, 197, 253, ${alpha * 0.55})`;
        ctx.fillRect(x + 14 + b * 14, barBaseY - barH, 8, barH);
      }

      // Mini ascending line inside right side of card
      ctx.beginPath();
      ctx.strokeStyle = `rgba(96, 165, 250, ${alpha * 1.5})`;
      ctx.lineWidth = 1.4;
      const chartX = x + w * 0.58;
      const chartW = w * 0.34;
      for (let s = 0; s <= 4; s += 1) {
        const px = chartX + (chartW / 4) * s;
        const py =
          barBaseY -
          8 -
          s * 6 -
          Math.sin(t * 1.4 + phase + s) * 4;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      ctx.restore();
    };

    const render = (now) => {
      const t = reduceMotion ? 0 : (now - startTime) * 0.001;
      const ptr = pointerRef.current;
      ptr.x += (ptr.tx - ptr.x) * 0.05;
      ptr.y += (ptr.ty - ptr.y) * 0.05;

      const ox = (ptr.x - 0.5) * 28;
      const oy = (ptr.y - 0.5) * 18;

      ctx.clearRect(0, 0, width, height);

      // 1. Subtle architectural layout grid + moving scanline
      const gridSize = 72;
      ctx.strokeStyle = 'rgba(56, 139, 255, 0.055)';
      ctx.lineWidth = 1;
      const shiftX = (t * 10 - ox * 0.4) % gridSize;
      const shiftY = (t * 6 - oy * 0.4) % gridSize;

      ctx.beginPath();
      for (let gx = shiftX; gx < width; gx += gridSize) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
      }
      for (let gy = shiftY; gy < height; gy += gridSize) {
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
      }
      ctx.stroke();

      // 2. Sweeping ascending ROAS / conversion curves across background (Digital Marketing)
      for (let c = 0; c < 2; c += 1) {
        ctx.beginPath();
        const baseY = height * (0.68 + c * 0.1);
        for (let x = 0; x <= width; x += 24) {
          const norm = x / Math.max(1, width);
          const climb = norm * height * 0.24;
          const wave = Math.sin(norm * 5 - t * (0.7 + c * 0.25) + c) * 18;
          const y = baseY - climb + wave - oy * 0.3;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          c === 0 ? 'rgba(0, 87, 255, 0.32)' : 'rgba(96, 165, 250, 0.18)';
        ctx.lineWidth = c === 0 ? 2 : 1.25;
        ctx.stroke();

        // Moving pulse dot riding the growth curve
        const dotNorm = ((t * (0.14 + c * 0.05)) % 1);
        const dotX = dotNorm * width;
        const dotY =
          baseY -
          dotNorm * height * 0.24 +
          Math.sin(dotNorm * 5 - t * (0.7 + c * 0.25) + c) * 18 -
          oy * 0.3;
        ctx.beginPath();
        ctx.arc(dotX, dotY, 4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(96, 165, 250, 0.85)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(dotX, dotY, 12, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 87, 255, 0.22)';
        ctx.fill();
      }

      // 3. Floating responsive UI wireframe cards on perimeter (leaving center clear for H1)
      if (width >= 640) {
        wireframes.forEach((wf) => {
          const cx = wf.xRatio * width + Math.sin(t * wf.speed + wf.phase) * 18 - ox;
          const cy = wf.yRatio * height + Math.cos(t * wf.speed + wf.phase) * 14 - oy;
          drawWireframeCard(cx, cy, wf.w, wf.h, 0.26, t, wf.phase);
        });
      }

      if (!reduceMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-[#040711]">
      {/* Dark-cobalt digital studio monitor backdrop */}
      <img
        src="/assets/hero-agency-blue.jpg"
        alt=""
        className="w-full h-full object-cover opacity-40 animate-hero-reel"
      />
      {/* Deep cobalt wash & center vignette so giant hero typography stays crisp */}
      <div className="absolute inset-0 bg-[#001e5c]/45 mix-blend-color" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(4,7,17,0.45)_0%,rgba(4,7,17,0.88)_78%)]" />
      {/* Business-specific 60fps Web Wireframes + Growth Curves Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
    </div>
  );
}
