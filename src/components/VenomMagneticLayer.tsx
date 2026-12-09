import { useEffect, useRef } from 'react';

interface ButtonPhysics {
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  pull: number;
  snapPhase: number;
}

interface RestRect {
  left: number;
  right: number;
  top: number;
  bottom: number;
  width: number;
  height: number;
}

interface SymbioteDroplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
}

const DEFAULT_RADIUS = 160;

// Asymmetric muscular Venom tendrils with varied widths, waviness, and branching
const TENDRIL_CONFIGS = [
  { offset: -26, arc: -34, rootW: 11.5, speed: 2.8, phase: 0.4, hasBranch: true, branchDir: -1 },
  { offset: -13, arc: 22, rootW: 8.2, speed: 3.7, phase: 1.7, hasBranch: false, branchDir: 1 },
  { offset: 0, arc: -12, rootW: 13.5, speed: 2.4, phase: 2.9, hasBranch: true, branchDir: 1 },
  { offset: 14, arc: 28, rootW: 7.8, speed: 3.9, phase: 4.1, hasBranch: true, branchDir: -1 },
  { offset: 25, arc: -26, rootW: 10.2, speed: 3.1, phase: 5.3, hasBranch: false, branchDir: 1 },
  { offset: -6, arc: -18, rootW: 6.4, speed: 4.4, phase: 0.9, hasBranch: false, branchDir: -1 },
];

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function cubicPoint(
  t: number,
  p0: number,
  p1: number,
  p2: number,
  p3: number
) {
  const inv = 1 - t;
  return (
    inv * inv * inv * p0 +
    3 * inv * inv * t * p1 +
    3 * inv * t * t * p2 +
    t * t * t * p3
  );
}

function cubicTangent(
  t: number,
  p0: number,
  p1: number,
  p2: number,
  p3: number
) {
  const inv = 1 - t;
  return (
    3 * inv * inv * (p1 - p0) +
    6 * inv * t * (p2 - p1) +
    3 * t * t * (p3 - p2)
  );
}

function drawSymbioteStrand(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  ex: number,
  ey: number,
  arcOffset: number,
  rootWidth: number,
  reach: number,
  tension: number,
  time: number,
  seedPhase: number,
  cursorVx: number,
  cursorVy: number,
  hasBranch: boolean,
  branchDir: number
) {
  const dx = ex - sx;
  const dy = ey - sy;
  const len = Math.hypot(dx, dy);
  if (len < 3) return;

  const nx = -dy / len;
  const ny = dx / len;

  // Dynamic organic whip motion + velocity lag so tendrils feel heavy and viscous
  const whip = (1 - tension * 0.45) * (8 + len * 0.09);
  const wave1 = Math.sin(time + seedPhase) * whip;
  const wave2 = Math.cos(time * 1.32 + seedPhase * 1.4) * (whip * 0.72);
  const lagX = clamp(-cursorVx * 0.35, -18, 18);
  const lagY = clamp(-cursorVy * 0.35, -18, 18);

  const cx1 = sx + dx * 0.32 + nx * (arcOffset * 0.55 + wave1) + lagX * 0.3;
  const cy1 = sy + dy * 0.32 + ny * (arcOffset * 0.55 + wave1) + lagY * 0.3;
  const cx2 = sx + dx * 0.7 + nx * (-arcOffset * 0.32 + wave2) + lagX * 0.65;
  const cy2 = sy + dy * 0.7 + ny * (-arcOffset * 0.32 + wave2) + lagY * 0.65;

  const steps = 18;
  const spine: { x: number; y: number; nx: number; ny: number; w: number }[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const px = cubicPoint(t, sx, cx1, cx2, ex);
    const py = cubicPoint(t, sy, cy1, cy2, ey);
    const tx = cubicTangent(t, sx, cx1, cx2, ex);
    const ty = cubicTangent(t, sy, cy1, cy2, ey);
    const tLen = Math.hypot(tx, ty) || 1;
    const pnx = -ty / tLen;
    const pny = tx / tLen;

    // Viscous necking: thick bulbous root, slender stretched waist, slight hooked bulb at grab tip
    const rootFlare = Math.pow(1 - t, 2.2) * rootWidth;
    const midNeck = (1 - tension * 0.38) * (1.2 + Math.sin(t * Math.PI) * 1.1);
    const tipHook = t > 0.8 ? Math.sin(((t - 0.8) / 0.2) * Math.PI) * 2.1 : 0;
    const halfW = Math.max(0.65, rootFlare + midNeck + tipHook) * (0.42 + reach * 0.58);

    spine.push({ x: px, y: py, nx: pnx, ny: pny, w: halfW });
  }

  // 1. Subtle rim aura so pitch-black Venom pops unmistakably against #0e0d0c
  ctx.beginPath();
  ctx.moveTo(spine[0].x + spine[0].nx * spine[0].w, spine[0].y + spine[0].ny * spine[0].w);
  for (let i = 1; i < spine.length; i++) {
    ctx.lineTo(spine[i].x + spine[i].nx * spine[i].w, spine[i].y + spine[i].ny * spine[i].w);
  }
  for (let i = spine.length - 1; i >= 0; i--) {
    ctx.lineTo(spine[i].x - spine[i].nx * spine[i].w, spine[i].y - spine[i].ny * spine[i].w);
  }
  ctx.closePath();

  ctx.save();
  ctx.shadowColor = 'rgba(245, 240, 235, 0.28)';
  ctx.shadowBlur = 7;
  ctx.fillStyle = '#040404';
  ctx.fill();
  ctx.restore();

  // Crisp silhouette rim stroke (silver-white + faint warm amber)
  ctx.strokeStyle = `rgba(245, 240, 235, ${0.14 + reach * 0.2})`;
  ctx.lineWidth = 0.85;
  ctx.stroke();

  // 2. Wet specular liquid highlight offset along one ridge (gives 3D glossy Venom tar look)
  ctx.beginPath();
  for (let i = 0; i < spine.length; i++) {
    const p = spine[i];
    const hx = p.x + p.nx * (p.w * 0.38);
    const hy = p.y + p.ny * (p.w * 0.38);
    if (i === 0) ctx.moveTo(hx, hy);
    else ctx.lineTo(hx, hy);
  }
  ctx.strokeStyle = `rgba(255, 255, 255, ${0.2 + reach * 0.36})`;
  ctx.lineWidth = 1.25;
  ctx.lineCap = 'round';
  ctx.stroke();

  // 3. Subtle secondary amber bio-glow core filament
  ctx.beginPath();
  for (let i = 0; i < spine.length; i++) {
    const p = spine[i];
    const hx = p.x - p.nx * (p.w * 0.2);
    const hy = p.y - p.ny * (p.w * 0.2);
    if (i === 0) ctx.moveTo(hx, hy);
    else ctx.lineTo(hx, hy);
  }
  ctx.strokeStyle = `rgba(232, 122, 36, ${0.14 + reach * 0.24})`;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // 4. Forked capillary branch splitting off the main tendril
  if (hasBranch && len > 28 && reach > 0.35) {
    const splitIdx = 7;
    const bStart = spine[splitIdx];
    const bLen = Math.min(34, len * 0.34) * reach;
    const bAngle = Math.atan2(dy, dx) + branchDir * (0.55 + Math.sin(time + seedPhase) * 0.18);
    const bx = bStart.x + Math.cos(bAngle) * bLen;
    const by = bStart.y + Math.sin(bAngle) * bLen;
    const bcx = (bStart.x + bx) * 0.5 + nx * branchDir * 9;
    const bcy = (bStart.y + by) * 0.5 + ny * branchDir * 9;

    ctx.beginPath();
    ctx.moveTo(bStart.x, bStart.y);
    ctx.quadraticCurveTo(bcx, bcy, bx, by);
    ctx.strokeStyle = '#050505';
    ctx.lineWidth = 2.6;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(bStart.x, bStart.y);
    ctx.quadraticCurveTo(bcx, bcy, bx, by);
    ctx.strokeStyle = `rgba(245, 240, 235, ${0.26 * reach})`;
    ctx.lineWidth = 0.85;
    ctx.stroke();
  }
}

export function VenomMagneticLayer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const physicsMap = new WeakMap<HTMLElement, ButtonPhysics>();
    const activeSet = new Set<HTMLElement>();
    const droplets: SymbioteDroplet[] = [];

    let pointerX = -9999;
    let pointerY = -9999;
    let prevPointerX = -9999;
    let prevPointerY = -9999;
    let cursorVx = 0;
    let cursorVy = 0;
    let pointerActive = false;
    let lastClosestEl: HTMLElement | null = null;
    let rafId = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const getPhysics = (el: HTMLElement): ButtonPhysics => {
      let state = physicsMap.get(el);
      if (!state) {
        state = { tx: 0, ty: 0, vx: 0, vy: 0, pull: 0, snapPhase: 0 };
        physicsMap.set(el, state);
      }
      return state;
    };

    const spawnDroplets = (x: number, y: number, vx: number, vy: number, count: number) => {
      for (let i = 0; i < count; i++) {
        if (droplets.length > 36) droplets.shift();
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.6 + Math.random() * 2.1;
        droplets.push({
          x,
          y,
          vx: vx * 0.15 + Math.cos(angle) * speed,
          vy: vy * 0.15 + Math.sin(angle) * speed,
          radius: 1.2 + Math.random() * 2.2,
          life: 0,
          maxLife: 18 + Math.random() * 18,
        });
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      if (!pointerActive) {
        prevPointerX = e.clientX;
        prevPointerY = e.clientY;
      }
      pointerX = e.clientX;
      pointerY = e.clientY;
      pointerActive = true;
    };

    const handlePointerLeave = () => {
      pointerActive = false;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    const tick = (nowMs: number) => {
      const time = nowMs * 0.001;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (pointerActive) {
        cursorVx = cursorVx * 0.65 + (pointerX - prevPointerX) * 0.35;
        cursorVy = cursorVy * 0.65 + (pointerY - prevPointerY) * 0.35;
        prevPointerX = pointerX;
        prevPointerY = pointerY;
      } else {
        cursorVx *= 0.7;
        cursorVy *= 0.7;
      }

      const candidates = document.querySelectorAll<HTMLElement>('[data-venom]');
      let closestEl: HTMLElement | null = null;
      let closestDist = Infinity;
      let closestRestRect: RestRect | null = null;
      let closestRadius = DEFAULT_RADIUS;

      if (pointerActive) {
        for (const el of candidates) {
          const rawRect = el.getBoundingClientRect();
          if (rawRect.width === 0 || rawRect.height === 0) continue;

          const state = getPhysics(el);
          const left = rawRect.left - state.tx;
          const right = rawRect.right - state.tx;
          const top = rawRect.top - state.ty;
          const bottom = rawRect.bottom - state.ty;

          const dxOut = Math.max(left - pointerX, 0, pointerX - right);
          const dyOut = Math.max(top - pointerY, 0, pointerY - bottom);
          const dist = Math.hypot(dxOut, dyOut);
          const radius = Number(el.dataset.venomRadius) || DEFAULT_RADIUS;

          if (dist < radius && dist < closestDist) {
            closestDist = dist;
            closestEl = el;
            closestRestRect = {
              left,
              right,
              top,
              bottom,
              width: rawRect.width,
              height: rawRect.height,
            };
            closestRadius = radius;
          }
        }
      }

      // Snap impulse & droplet burst when Venom grabs or releases
      if (closestEl !== lastClosestEl) {
        if (lastClosestEl && pointerActive) {
          spawnDroplets(pointerX, pointerY, cursorVx, cursorVy, 6);
        }
        if (closestEl) {
          const s = getPhysics(closestEl);
          s.snapPhase = 1;
        }
        lastClosestEl = closestEl;
      }

      if (closestEl) {
        activeSet.add(closestEl);
      }

      // Elastic spring simulation on active buttons
      activeSet.forEach((el) => {
        if (!el.isConnected) {
          activeSet.delete(el);
          return;
        }

        const state = getPhysics(el);
        state.snapPhase *= 0.86;
        let targetTx = 0;
        let targetTy = 0;
        let targetPull = 0;
        let tiltDeg = 0;

        if (el === closestEl && closestRestRect) {
          const rawStrength = 1 - closestDist / closestRadius;
          targetPull = Math.pow(clamp(rawStrength, 0, 1), 1.15);

          const cx = (closestRestRect.left + closestRestRect.right) * 0.5;
          const cy = (closestRestRect.top + closestRestRect.bottom) * 0.5;
          const toPointerX = pointerX - cx;
          const toPointerY = pointerY - cy;
          const maxShiftX = Math.min(26, closestRestRect.width * 0.2);
          const maxShiftY = Math.min(18, closestRestRect.height * 0.34);

          targetTx = clamp(toPointerX * 0.28 * targetPull, -maxShiftX, maxShiftX);
          targetTy = clamp(toPointerY * 0.32 * targetPull, -maxShiftY, maxShiftY);
          tiltDeg = clamp((toPointerX / (closestRestRect.width || 1)) * 4.5 * targetPull, -3.5, 3.5);
        }

        const stiffness = 0.24;
        const damping = 0.68;
        state.vx = (state.vx + (targetTx - state.tx) * stiffness) * damping;
        state.vy = (state.vy + (targetTy - state.ty) * stiffness) * damping;
        state.tx += state.vx;
        state.ty += state.vy;
        state.pull += (targetPull - state.pull) * 0.25;

        const isSettled =
          el !== closestEl &&
          Math.abs(state.tx) < 0.08 &&
          Math.abs(state.ty) < 0.08 &&
          Math.abs(state.vx) < 0.05 &&
          Math.abs(state.vy) < 0.05 &&
          state.pull < 0.01;

        if (isSettled) {
          state.tx = 0;
          state.ty = 0;
          state.vx = 0;
          state.vy = 0;
          state.pull = 0;
          el.style.transform = '';
          el.style.transitionProperty = '';
          el.style.willChange = '';
          activeSet.delete(el);
        } else {
          const scale = 1 + state.pull * 0.055 + state.snapPhase * 0.03;
          el.style.transitionProperty =
            'background-color, border-color, color, box-shadow, opacity';
          el.style.willChange = 'transform';
          el.style.transform = `translate3d(${state.tx.toFixed(2)}px, ${state.ty.toFixed(2)}px, 0) rotate(${tiltDeg.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        }
      });

      // Render realistic wet-specular Venom symbiote mass, tendrils, and cursor claws
      if (closestEl && closestRestRect && pointerActive) {
        const state = getPhysics(closestEl);
        const pull = state.pull;

        if (pull > 0.02) {
          const liveLeft = closestRestRect.left + state.tx;
          const liveRight = closestRestRect.right + state.tx;
          const liveTop = closestRestRect.top + state.ty;
          const liveBottom = closestRestRect.bottom + state.ty;

          const anchorX = clamp(pointerX, liveLeft + 10, liveRight - 10);
          const anchorY = clamp(pointerY, liveTop + 8, liveBottom - 8);

          const liveCx = (liveLeft + liveRight) * 0.5;
          const liveCy = (liveTop + liveBottom) * 0.5;
          const dirX = pointerX - liveCx;
          const dirY = pointerY - liveCy;
          const dirLen = Math.hypot(dirX, dirY) || 1;
          const tangX = -dirY / dirLen;
          const tangY = dirX / dirLen;

          const reach = clamp(pull * 1.65 + state.snapPhase * 0.35, 0.2, 1);
          const tension = clamp(closestDist / closestRadius, 0, 1);

          // Spawn micro-droplets occasionally when tugging fast
          if (Math.hypot(cursorVx, cursorVy) > 7 && Math.random() < 0.35) {
            const midX = anchorX + (pointerX - anchorX) * (0.4 + Math.random() * 0.45);
            const midY = anchorY + (pointerY - anchorY) * (0.4 + Math.random() * 0.45);
            spawnDroplets(midX, midY, cursorVx, cursorVy, 1);
          }

          // Clinging symbiote puddle erupting along the button's closest edge
          for (let b = -2; b <= 2; b++) {
            const bx = clamp(anchorX + tangX * b * 11, liveLeft + 4, liveRight - 4);
            const by = clamp(anchorY + tangY * b * 9, liveTop + 4, liveBottom - 4);
            const blobR = (9 - Math.abs(b) * 1.6) * (0.55 + pull * 0.65);

            ctx.beginPath();
            ctx.arc(bx, by, blobR, 0, Math.PI * 2);
            ctx.fillStyle = '#040404';
            ctx.fill();
            ctx.strokeStyle = `rgba(245, 240, 235, ${0.18 * pull})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();

            // Specular dot on each erupting symbiote lobe
            ctx.beginPath();
            ctx.arc(bx - blobR * 0.28, by - blobR * 0.28, blobR * 0.26, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${0.28 * pull})`;
            ctx.fill();
          }

          // Draw muscular branching symbiote strands stretching to grab the cursor
          TENDRIL_CONFIGS.forEach((cfg) => {
            const sx = clamp(
              anchorX + tangX * cfg.offset * (0.55 + pull * 0.45),
              liveLeft + 4,
              liveRight - 4
            );
            const sy = clamp(
              anchorY + tangY * cfg.offset * (0.4 + pull * 0.4),
              liveTop + 4,
              liveBottom - 4
            );

            const tipSpread = 0.2 * (1 - pull * 0.55);
            const targetX = pointerX + tangX * cfg.offset * tipSpread;
            const targetY = pointerY + tangY * cfg.offset * tipSpread;

            const ex = sx + (targetX - sx) * reach;
            const ey = sy + (targetY - sy) * reach;

            drawSymbioteStrand(
              ctx,
              sx,
              sy,
              ex,
              ey,
              cfg.arc,
              cfg.rootW,
              reach,
              tension,
              time * cfg.speed,
              cfg.phase,
              cursorVx,
              cursorVy,
              cfg.hasBranch,
              cfg.branchDir
            );
          });

          // Latching Venom symbiote claws gripping the cursor
          if (reach > 0.35) {
            const clawAlpha = clamp((reach - 0.35) / 0.65, 0, 1);
            const gripRadius = 6 + clawAlpha * 6.5;

            ctx.save();
            ctx.translate(pointerX, pointerY);

            // Outer dark symbiote collar with silver-amber rim
            ctx.beginPath();
            ctx.arc(0, 0, gripRadius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(5, 5, 5, ${0.95 * clawAlpha})`;
            ctx.lineWidth = 3.4;
            ctx.shadowColor = 'rgba(245, 240, 235, 0.35)';
            ctx.shadowBlur = 8;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(0, 0, gripRadius - 0.5, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(245, 240, 235, ${0.38 * clawAlpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();

            // 5 asymmetric organic fangs curling tightly onto the cursor
            for (let i = 0; i < 5; i++) {
              const baseAngle = (i * Math.PI * 2) / 5 + time * 1.15;
              const ox = Math.cos(baseAngle) * (gripRadius + 6);
              const oy = Math.sin(baseAngle) * (gripRadius + 6);
              const mx = Math.cos(baseAngle - 0.32) * (gripRadius + 2);
              const my = Math.sin(baseAngle - 0.32) * (gripRadius + 2);
              const ix = Math.cos(baseAngle + 0.42) * Math.max(2, gripRadius - 3.5);
              const iy = Math.sin(baseAngle + 0.42) * Math.max(2, gripRadius - 3.5);

              ctx.beginPath();
              ctx.moveTo(ox, oy);
              ctx.quadraticCurveTo(mx, my, ix, iy);
              ctx.strokeStyle = `rgba(6, 6, 6, ${0.96 * clawAlpha})`;
              ctx.lineWidth = 2.6;
              ctx.lineCap = 'round';
              ctx.stroke();

              // Wet specular glint on each claw
              ctx.beginPath();
              ctx.moveTo(ox, oy);
              ctx.quadraticCurveTo(mx, my, ix, iy);
              ctx.strokeStyle = `rgba(255, 255, 255, ${0.42 * clawAlpha})`;
              ctx.lineWidth = 0.75;
              ctx.stroke();
            }

            ctx.restore();
          }
        }
      }

      // Animate & render viscous symbiote droplets
      for (let i = droplets.length - 1; i >= 0; i--) {
        const d = droplets[i];
        d.life += 1;
        if (d.life >= d.maxLife) {
          droplets.splice(i, 1);
          continue;
        }
        d.x += d.vx;
        d.y += d.vy;
        d.vx *= 0.94;
        d.vy = d.vy * 0.94 + 0.05;

        const alpha = 1 - d.life / d.maxLife;
        const r = d.radius * (0.4 + alpha * 0.6);

        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(5, 5, 5, ${0.95 * alpha})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(245, 240, 235, ${0.32 * alpha})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      activeSet.forEach((el) => {
        el.style.transform = '';
        el.style.transitionProperty = '';
        el.style.willChange = '';
      });
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[55]"
    />
  );
}
