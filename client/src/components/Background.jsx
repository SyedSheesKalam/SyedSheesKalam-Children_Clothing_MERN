import { useEffect, useRef } from 'react';

// Dynamic background: udte gubbare, ghoomte sitare aur bubbles. Mouse se door hatte hain.
export default function Background() {
  const ref = useRef();
  useEffect(() => {
    const canvas = ref.current, ctx = canvas.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const colors = ['#ff5d8f', '#ffbe0b', '#3a86ff', '#8338ec', '#06d6a0', '#fb5607'];
    const mouse = { x: -999, y: -999 };
    let w, h, frame, items = [];
    const rnd = (a, b) => a + Math.random() * (b - a);

    const resize = () => {
      const d = devicePixelRatio || 1;
      w = innerWidth; h = innerHeight;
      canvas.width = w * d; canvas.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      items = Array.from({ length: Math.min(45, Math.floor(w / 28)) }, (_, i) => ({
        x: rnd(0, w), y: rnd(0, h), r: rnd(8, 22), v: rnd(0.2, 0.8), a: rnd(0, 6),
        c: colors[i % colors.length], kind: ['balloon', 'star', 'bubble'][i % 3],
      }));
      draw();
    };

    const star = (r) => {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const q = (i * Math.PI) / 5, d = i % 2 ? r / 2 : r;
        ctx.lineTo(Math.sin(q) * d, -Math.cos(q) * d);
      }
      ctx.fill();
    };

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const p of items) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.globalAlpha = 0.45;
        ctx.fillStyle = ctx.strokeStyle = p.c;
        if (p.kind === 'star') { ctx.rotate(p.a); star(p.r); }
        else if (p.kind === 'bubble') { ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, p.r, 0, 7); ctx.stroke(); }
        else {
          ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 1.25, 0, 0, 7); ctx.fill();
          ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, p.r * 1.25);
          ctx.quadraticCurveTo(Math.sin(p.a) * 12, p.r * 2, 0, p.r * 2.8); ctx.stroke();
        }
        ctx.restore();
      }
    }

    const tick = () => {
      for (const p of items) {
        p.y -= p.v; p.a += 0.02; p.x += Math.sin(p.a) * 0.4;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d > 0 && d < 100) { p.x += (dx / d) * 3; p.y += (dy / d) * 3; }
        if (p.y < -70) { p.y = h + 40; p.x = rnd(0, w); }
      }
      draw();
      frame = requestAnimationFrame(tick);
    };
    const move = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };

    resize();
    addEventListener('resize', resize);
    addEventListener('pointermove', move);
    if (!still) tick();
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('resize', resize);
      removeEventListener('pointermove', move);
    };
  }, []);
  return <canvas ref={ref} className="bg" aria-hidden="true" />;
}
