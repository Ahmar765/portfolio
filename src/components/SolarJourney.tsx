import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowDown, ArrowLeft, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { portfolioData, type JourneyPlanet } from '../data/portfolio';

function createPlanetTexture(planet: JourneyPlanet['planetStyle']): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, planet.secondaryColor);
    grad.addColorStop(0.5, planet.primaryColor);
    grad.addColorStop(1, planet.secondaryColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (planet.type === 'rocky' || planet.type === 'terracotta') {
      for (let i = 0; i < 18; i++) {
        const y = (i / 18) * canvas.height;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.12)';
        ctx.fillRect(0, y, canvas.width, 10 + (i % 5) * 4);
      }
      for (let i = 0; i < 42; i++) {
        const x = ((i * 97) % 480) + 16;
        const y = ((i * 53) % 210) + 22;
        const r = 4 + (i % 6) * 3.5;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    } else if (planet.type === 'ocean') {
      ctx.fillStyle = planet.secondaryColor;
      for (let i = 0; i < 14; i++) {
        const x = ((i * 113) % 460) + 25;
        const y = ((i * 67) % 180) + 38;
        ctx.beginPath();
        ctx.ellipse(x, y, 24 + (i % 4) * 10, 14 + (i % 3) * 8, i * 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
      for (let i = 0; i < 20; i++) {
        const x = (i * 89) % 500;
        const y = ((i * 41) % 220) + 18;
        ctx.beginPath();
        ctx.ellipse(x, y, 36 + (i % 5) * 12, 5, 0.15, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      const bands = [
        'rgba(255,245,220,0.28)',
        'rgba(120,75,35,0.34)',
        'rgba(245,205,145,0.22)',
        'rgba(80,45,20,0.28)',
      ];
      for (let i = 0; i < 28; i++) {
        const y = (i / 28) * canvas.height;
        ctx.fillStyle = bands[i % bands.length];
        ctx.fillRect(0, y, canvas.width, 9);
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

function createSunGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 128);
    grad.addColorStop(0, 'rgba(255, 245, 210, 1)');
    grad.addColorStop(0.22, 'rgba(251, 146, 60, 0.85)');
    grad.addColorStop(0.55, 'rgba(234, 88, 12, 0.24)');
    grad.addColorStop(1, 'rgba(234, 88, 12, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(canvas);
}

const OVERVIEW_END = 0.15;

function progressToPlanetIndex(progress: number, totalPlanets: number): number | null {
  if (progress < OVERVIEW_END || totalPlanets === 0) return null;
  const normalized = (progress - OVERVIEW_END) / (1 - OVERVIEW_END);
  return Math.min(totalPlanets - 1, Math.max(0, Math.floor(normalized * totalPlanets)));
}

/** Smooth dwell curve so the camera lingers on each planet before drifting to the next */
function dwellBlend(t: number): number {
  const clamped = Math.min(1, Math.max(0, (t - 0.22) / 0.56));
  return clamped * clamped * (3 - 2 * clamped);
}

export function SolarJourney() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  const targetProgressRef = useRef(0);
  const selectedIndexRef = useRef<number | null>(null);

  const planetCount = portfolioData.journeyPlanets.length;

  const scrollToStop = (planetIdx: number | null) => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const sectionTop = sectionEl.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, sectionEl.offsetHeight - window.innerHeight);

    let targetRatio = 0.02;
    if (planetIdx !== null) {
      const seg = (1 - OVERVIEW_END) / planetCount;
      targetRatio = OVERVIEW_END + (planetIdx + 0.35) * seg;
    }

    window.scrollTo({
      top: sectionTop + targetRatio * scrollable,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      const sectionEl = sectionRef.current;
      if (!sectionEl) return;
      const rect = sectionEl.getBoundingClientRect();
      const scrollable = Math.max(1, sectionEl.offsetHeight - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      targetProgressRef.current = raw;
      setScrollProgress(raw);

      const nextIdx = progressToPlanetIndex(raw, planetCount);
      if (nextIdx !== selectedIndexRef.current) {
        selectedIndexRef.current = nextIdx;
        setSelectedIndex(nextIdx);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [planetCount]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#07080c', 0.011);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 220);
    const currentCamPos = new THREE.Vector3(0, 10.5, 24);
    const currentLookAt = new THREE.Vector3(-1.5, 0, 0);
    camera.position.copy(currentCamPos);
    camera.lookAt(currentLookAt);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight('#4a5568', 0.58);
    scene.add(ambientLight);

    const sunPointLight = new THREE.PointLight('#ffb76b', 3.6, 85, 1.08);
    sunPointLight.position.set(0, 0, 0);
    scene.add(sunPointLight);

    const rimLight = new THREE.DirectionalLight('#60a5fa', 0.48);
    rimLight.position.set(-15, 10, -15);
    scene.add(rimLight);

    // Deep twinkling starfield
    const starCount = 1800;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 30 + Math.random() * 70;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = r * Math.cos(phi);

      const tint = Math.random();
      if (tint > 0.8) {
        starColors[i * 3] = 1.0;
        starColors[i * 3 + 1] = 0.85;
        starColors[i * 3 + 2] = 0.65;
      } else if (tint > 0.6) {
        starColors[i * 3] = 0.72;
        starColors[i * 3 + 1] = 0.85;
        starColors[i * 3 + 2] = 1.0;
      } else {
        starColors[i * 3] = 0.96;
        starColors[i * 3 + 1] = 0.96;
        starColors[i * 3 + 2] = 1.0;
      }
    }

    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const starMaterial = new THREE.PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
    });
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    const sunGeo = new THREE.SphereGeometry(2.05, 48, 48);
    const sunMat = new THREE.MeshBasicMaterial({ color: '#ff9b3d' });
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    scene.add(sunMesh);

    const sunGlowTex = createSunGlowTexture();
    const sunSpriteMat = new THREE.SpriteMaterial({
      map: sunGlowTex,
      color: '#ff8c2a',
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sunSprite = new THREE.Sprite(sunSpriteMat);
    sunSprite.scale.set(9.8, 9.8, 1);
    scene.add(sunSprite);

    const planetEntries: {
      mesh: THREE.Mesh;
      group: THREE.Group;
      data: JourneyPlanet;
    }[] = [];

    const disposableGeos: THREE.BufferGeometry[] = [starGeometry, sunGeo];
    const disposableMats: THREE.Material[] = [starMaterial, sunMat, sunSpriteMat];
    const disposableTex: THREE.Texture[] = [sunGlowTex];

    portfolioData.journeyPlanets.forEach((item, index) => {
      const { planetStyle } = item;

      const orbitPoints: THREE.Vector3[] = [];
      const segments = 128;
      for (let i = 0; i < segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        orbitPoints.push(
          new THREE.Vector3(
            Math.cos(a) * planetStyle.orbitRadius,
            0,
            Math.sin(a) * planetStyle.orbitRadius * 0.86
          )
        );
      }
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPoints);
      const orbitMat = new THREE.LineBasicMaterial({
        color: '#ffffff',
        transparent: true,
        opacity: 0.14,
      });
      const orbitLine = new THREE.LineLoop(orbitGeo, orbitMat);
      scene.add(orbitLine);
      disposableGeos.push(orbitGeo);
      disposableMats.push(orbitMat);

      const group = new THREE.Group();
      const tex = createPlanetTexture(planetStyle);
      const geo = new THREE.SphereGeometry(planetStyle.radius, 48, 48);
      const mat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: planetStyle.type === 'ocean' ? 0.52 : 0.84,
        metalness: 0.08,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData = { planetIndex: index, planetName: planetStyle.name };
      group.add(mesh);

      const atmoGeo = new THREE.SphereGeometry(planetStyle.radius * 1.07, 32, 32);
      const atmoMat = new THREE.MeshBasicMaterial({
        color: planetStyle.atmosphereColor,
        transparent: true,
        opacity: 0.14,
        side: THREE.BackSide,
      });
      group.add(new THREE.Mesh(atmoGeo, atmoMat));

      disposableGeos.push(geo, atmoGeo);
      disposableMats.push(mat, atmoMat);
      disposableTex.push(tex);

      if (planetStyle.type === 'ringed') {
        const ringGeo = new THREE.RingGeometry(
          planetStyle.radius * 1.38,
          planetStyle.radius * 2.25,
          64
        );
        const ringMat = new THREE.MeshBasicMaterial({
          color: '#e5c694',
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.48,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2.4;
        ring.rotation.y = 0.25;
        group.add(ring);
        disposableGeos.push(ringGeo);
        disposableMats.push(ringMat);
      }

      scene.add(group);
      planetEntries.push({ mesh, group, data: item });
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-99, -99);
    const parallax = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      parallax.x = pointer.x * 0.85;
      parallax.y = pointer.y * 0.55;

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(planetEntries.map((p) => p.mesh));
      if (hits.length > 0) {
        setHoveredName(hits[0].object.userData.planetName as string);
        renderer.domElement.style.cursor = 'pointer';
      } else {
        setHoveredName(null);
        renderer.domElement.style.cursor = 'default';
      }
    };

    const handleClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(planetEntries.map((p) => p.mesh));
      if (hits.length > 0) {
        const idx = hits[0].object.userData.planetIndex as number;
        scrollToStop(idx);
      }
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('click', handleClick);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const computePlanetPose = (
      idx: number,
      outPos: THREE.Vector3,
      outLook: THREE.Vector3
    ) => {
      const focusEntry = planetEntries[idx];
      const pPos = focusEntry.group.position;
      const r = focusEntry.data.planetStyle.radius;
      const isPortrait = camera.aspect < 0.9;

      const dirToCenter = new THREE.Vector3(-pPos.x, 0, -pPos.z).normalize();
      const rightVec = new THREE.Vector3(-dirToCenter.z, 0, dirToCenter.x);

      const distFactor = isPortrait ? r * 4.4 + 2.8 : r * 3.1 + 1.9;
      const sideOffset = isPortrait ? 0 : -(r * 0.9 + 0.55);
      const lookOffset = isPortrait ? 0 : -(r * 0.95 + 0.45);

      outPos
        .copy(pPos)
        .addScaledVector(dirToCenter, distFactor)
        .addScaledVector(rightVec, sideOffset);
      outPos.y += isPortrait ? r * 0.8 + 0.5 : r * 0.42 + 0.25;

      outLook.copy(pPos).addScaledVector(rightVec, lookOffset);
      if (isPortrait) {
        outLook.y += 0.35;
      }
    };

    let isInViewport = true;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isInViewport = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: '200px' }
    );
    if (sectionRef.current) {
      visibilityObserver.observe(sectionRef.current);
    }

    let animId = 0;
    let idleTime = 0;
    let smoothedProgress = targetProgressRef.current;
    let lastTs = performance.now();

    const targetCamPos = new THREE.Vector3();
    const targetLook = new THREE.Vector3();
    const posA = new THREE.Vector3();
    const lookA = new THREE.Vector3();
    const posB = new THREE.Vector3();
    const lookB = new THREE.Vector3();

    const animate = (now: number) => {
      animId = window.requestAnimationFrame(animate);
      if (!isInViewport) {
        lastTs = now;
        return;
      }
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      // Heavy cinematic inertia so scrolling glides slowly and smoothly
      smoothedProgress += (targetProgressRef.current - smoothedProgress) * 0.036;
      idleTime += dt * 0.055;

      // Gentle orbital sweep driven slowly by scroll progress
      const scrollOrbitPhase = smoothedProgress * 1.15 + idleTime;
      stars.rotation.y = smoothedProgress * 0.28 + idleTime * 0.04;
      sunMesh.rotation.y = smoothedProgress * 1.1 + idleTime * 0.25;
      const sunPulse = 9.4 + Math.sin(now * 0.0015) * 0.45;
      sunSprite.scale.set(sunPulse, sunPulse, 1);

      planetEntries.forEach((entry) => {
        const { orbitRadius, orbitSpeed, angleOffset } = entry.data.planetStyle;
        const angle = angleOffset + scrollOrbitPhase * orbitSpeed;
        entry.group.position.set(
          Math.cos(angle) * orbitRadius,
          0,
          Math.sin(angle) * orbitRadius * 0.86
        );
        entry.mesh.rotation.y += dt * 0.2;
      });

      const n = planetEntries.length;
      if (smoothedProgress < OVERVIEW_END) {
        const t = smoothedProgress / OVERVIEW_END;
        const eased = t * t * (3 - 2 * t);
        const zScale = camera.aspect < 0.9 ? 1.45 : 1.0;
        targetCamPos.set(
          THREE.MathUtils.lerp(0, 1.8, eased) + parallax.x,
          THREE.MathUtils.lerp(11.0, 6.4, eased) + parallax.y * 0.65,
          THREE.MathUtils.lerp(24.5, 16.8, eased) * zScale
        );
        targetLook.set(camera.aspect < 0.9 ? 0 : THREE.MathUtils.lerp(-1.5, -0.5, eased), 0, 0);
      } else if (n > 0) {
        const scaled = ((smoothedProgress - OVERVIEW_END) / (1 - OVERVIEW_END)) * (n - 1);
        const idxA = Math.min(n - 1, Math.max(0, Math.floor(scaled)));
        const idxB = Math.min(n - 1, idxA + 1);
        const smoothBlend = dwellBlend(scaled - idxA);

        computePlanetPose(idxA, posA, lookA);
        computePlanetPose(idxB, posB, lookB);

        targetCamPos.lerpVectors(posA, posB, smoothBlend);
        targetCamPos.x += parallax.x * 0.2;
        targetCamPos.y += parallax.y * 0.16;
        targetLook.lerpVectors(lookA, lookB, smoothBlend);
      }

      // Low camera lerp factor for majestic Steadicam feel
      currentCamPos.lerp(targetCamPos, 0.055);
      currentLookAt.lerp(targetLook, 0.055);
      camera.position.copy(currentCamPos);
      camera.lookAt(currentLookAt);

      renderer.render(scene, camera);
    };

    animId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(animId);
      visibilityObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('click', handleClick);
      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      disposableTex.forEach((t) => t.dispose());
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const activePlanet =
    selectedIndex !== null ? portfolioData.journeyPlanets[selectedIndex] : null;

  const stepPlanet = (dir: -1 | 1) => {
    if (selectedIndex === null) {
      scrollToStop(dir === 1 ? 0 : planetCount - 1);
      return;
    }
    const next = Math.min(planetCount - 1, Math.max(0, selectedIndex + dir));
    scrollToStop(next);
  };

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative h-[720vh] w-full border-y border-white/10 bg-[#07080c]"
    >
      {/* Sticky full-viewport Three.js scene driven slowly by scroll */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div ref={mountRef} className="absolute inset-0 h-full w-full" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0e0d0c]/75 via-transparent to-[#0e0d0c]/80"
        />

        {activePlanet && (
          <button
            type="button"
            onClick={() => scrollToStop(null)}
            className="absolute left-5 top-20 sm:left-8 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121318]/80 px-4 py-2 text-xs font-medium text-[#f5f0eb] backdrop-blur-md transition-colors hover:border-[#e87a24]/60 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#e87a24]" />
            <span>Back to system</span>
          </button>
        )}

        {/* Right-edge scroll progress orbit rail */}
        <div className="absolute right-4 sm:right-7 top-1/2 -translate-y-1/2 z-20 hidden sm:flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => scrollToStop(null)}
            title="Solar System Overview"
            className={`h-3 w-3 rounded-full border transition-all cursor-pointer ${
              selectedIndex === null
                ? 'border-[#e87a24] bg-[#e87a24] scale-125 shadow-[0_0_12px_#e87a24]'
                : 'border-white/30 bg-transparent hover:border-white'
            }`}
          />
          <div className="h-6 w-[1px] bg-white/15" />
          {portfolioData.journeyPlanets.map((planet, idx) => {
            const active = selectedIndex === idx;
            return (
              <button
                key={planet.id}
                type="button"
                onClick={() => scrollToStop(idx)}
                title={`${planet.year} · ${planet.planetStyle.name}`}
                className="group flex items-center gap-2 cursor-pointer"
              >
                <span
                  className={`font-mono-code text-[10px] transition-opacity ${
                    active ? 'opacity-100 text-[#e87a24]' : 'opacity-0 group-hover:opacity-80 text-[#9a938b]'
                  }`}
                >
                  {planet.year}
                </span>
                <span
                  className={`block h-2.5 w-2.5 rounded-full transition-all ${
                    active
                      ? 'bg-[#e87a24] scale-125 shadow-[0_0_10px_#e87a24]'
                      : 'bg-white/25 group-hover:bg-white/60'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {hoveredName && (
          <div className="pointer-events-none absolute right-6 top-20 z-20 rounded-full border border-white/15 bg-[#121318]/85 px-3.5 py-1.5 font-mono-code text-[11px] text-[#f5f0eb] backdrop-blur-md">
            Click to fly to · <span className="text-[#e87a24]">{hoveredName}</span>
          </div>
        )}

        <div className="pointer-events-none relative z-10 mx-auto flex h-full w-full max-w-7xl 2xl:max-w-[1440px] flex-col justify-between px-5 sm:px-8 lg:px-12 xl:px-16 pt-24 pb-8 sm:pb-12">
          <div className="mt-10 sm:mt-12 max-w-md">
            {!activePlanet ? (
              <div className="pointer-events-auto space-y-4 animate-phrase-in">
                <div className="inline-flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#e87a24]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Scroll-Driven 3D Timeline</span>
                </div>
                <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#f5f0eb] leading-[1.06]">
                  My journey{' '}
                  <span className="block font-serif-display italic font-normal text-[#b5ada4]">
                    so far.
                  </span>
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#a8a199]">
                  {portfolioData.journeyIntro}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {portfolioData.journeyPlanets.map((planet, idx) => (
                    <button
                      key={planet.id}
                      type="button"
                      onClick={() => scrollToStop(idx)}
                      className="rounded-full border border-white/15 bg-[#14151b]/75 px-3.5 py-1.5 font-mono-code text-xs text-[#d6cfc7] backdrop-blur-md transition-all hover:border-[#e87a24] hover:text-white cursor-pointer"
                    >
                      {planet.year} · {planet.planetStyle.name}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div
                key={activePlanet.id}
                className="pointer-events-auto rounded-2xl border border-white/15 bg-[#111218]/80 p-6 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.6)] animate-phrase-in"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono-code text-[11px] uppercase tracking-widest text-[#e87a24]">
                    {activePlanet.period}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 font-mono-code text-[10px] text-[#9a938b]">
                    {activePlanet.planetStyle.name}
                  </span>
                </div>

                <h3 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-[#f5f0eb]">
                  {activePlanet.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#9a938b]">
                  {activePlanet.organization}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {activePlanet.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#d6cfc7]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e87a24]" />
                      <span className="leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="pointer-events-auto flex items-end justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#78716c]">
                <span>
                  {activePlanet
                    ? `Orbit ${Math.round(scrollProgress * 100)}%`
                    : 'Scroll gently to glide through planets'}
                </span>
                {!activePlanet && <ArrowDown className="h-3 w-3 animate-bounce text-[#e87a24]" />}
              </div>
              <div className="mt-1 text-4xl sm:text-5xl font-bold tracking-tight text-[#f5f0eb]">
                {activePlanet
                  ? activePlanet.year
                  : portfolioData.journeyPlanets[0]?.year}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepPlanet(-1)}
                aria-label="Previous milestone planet"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#14151b]/80 text-[#f5f0eb] backdrop-blur-md transition-colors hover:border-[#e87a24] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepPlanet(1)}
                aria-label="Next milestone planet"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#14151b]/80 text-[#f5f0eb] backdrop-blur-md transition-colors hover:border-[#e87a24] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
