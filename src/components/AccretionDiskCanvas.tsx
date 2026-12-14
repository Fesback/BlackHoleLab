import React, { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n/I18nContext';
import {
  SimulationParams,
  computeIscoRadius,
  computeLocalDopplerFactor,
} from '../lib/relativity';

interface AccretionDiskCanvasProps {
  params: SimulationParams;
  displayTargetName: string;
  showMetricOverlay: boolean;
  showDopplerVectors: boolean;
  isPaused: boolean;
}

interface DiskFilament {
  rNorm: number;
  phi: number;
  arcLen: number;
  radialJitter: number;
  brightness: number;
  width: number;
}

interface ProbeReadout {
  alphaRg: number;
  betaRg: number;
  rRg: number;
  dopplerG: number;
  velocityC: number;
  inShadow: boolean;
}

const STAR_SEED = Array.from({ length: 110 }, (_, idx) => {
  const s1 = Math.sin(idx * 127.1 + 31.7) * 43758.5453;
  const s2 = Math.sin(idx * 269.5 + 183.3) * 43758.5453;
  const s3 = Math.sin(idx * 419.2 + 71.1) * 43758.5453;
  return {
    x: s1 - Math.floor(s1),
    y: s2 - Math.floor(s2),
    alpha: 0.12 + (s3 - Math.floor(s3)) * 0.35,
    radius: s3 - Math.floor(s3) > 0.85 ? 1.15 : 0.7,
  };
});

const FILAMENTS: DiskFilament[] = Array.from({ length: 520 }, (_, idx) => {
  const s1 = Math.sin(idx * 91.7 + 12.3) * 19432.11;
  const s2 = Math.sin(idx * 173.9 + 54.1) * 28311.77;
  const s3 = Math.sin(idx * 311.3 + 98.7) * 39281.43;
  const u1 = s1 - Math.floor(s1);
  const u2 = s2 - Math.floor(s2);
  const u3 = s3 - Math.floor(s3);
  const rNorm = Math.pow(u1, 1.55);
  return {
    rNorm,
    phi: u2 * Math.PI * 2,
    arcLen: 0.14 + u3 * 0.34,
    radialJitter: (u3 - 0.5) * 0.35,
    brightness: 0.55 + u3 * 0.45,
    width: 0.8 + (1 - rNorm) * 2.1,
  };
});

export const AccretionDiskCanvas: React.FC<AccretionDiskCanvasProps> = ({
  params,
  displayTargetName,
  showMetricOverlay,
  showDopplerVectors,
  isPaused,
}) => {
  const { t } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const paramsRef = useRef(params);
  const overlayRef = useRef(showMetricOverlay);
  const vectorsRef = useRef(showDopplerVectors);
  const pausedRef = useRef(isPaused);
  const tCanvasRef = useRef(t.observatory.canvas);
  const timeRef = useRef(0);
  const mouseRef = useRef<{ x: number; y: number } | null>(null);

  const [probe, setProbe] = useState<ProbeReadout | null>(null);

  useEffect(() => {
    paramsRef.current = params;
  }, [params]);

  useEffect(() => {
    overlayRef.current = showMetricOverlay;
  }, [showMetricOverlay]);

  useEffect(() => {
    vectorsRef.current = showDopplerVectors;
  }, [showDopplerVectors]);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    tCanvasRef.current = t.observatory.canvas;
  }, [t]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let lastTs = performance.now();

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(320, Math.floor(rect.width));
      const h = Math.max(360, Math.floor(rect.height));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (!pausedRef.current && !prefersReducedMotion) {
        timeRef.current += dt;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.save();
      ctx.scale(dpr, dpr);

      ctx.fillStyle = '#090E17';
      ctx.fillRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const unitRg = Math.min(width, height) / 36;

      const p = paramsRef.current;
      const labels = tCanvasRef.current;
      const rIsco = computeIscoRadius(p.spin);
      const rOuter = 17.5;
      const incRad = (p.inclination * Math.PI) / 180;
      const cosI = Math.cos(incRad);
      const sinI = Math.sin(incRad);
      const shadowShiftX = -0.38 * p.spin * sinI * unitRg;
      const bCrit = (5.196 - p.spin * 0.28) * unitRg;

      const ambientGlow = ctx.createRadialGradient(
        cx + shadowShiftX,
        cy,
        bCrit * 0.8,
        cx,
        cy,
        unitRg * 22
      );
      ambientGlow.addColorStop(0, 'rgba(213, 163, 108, 0.08)');
      ambientGlow.addColorStop(0.35, 'rgba(130, 159, 203, 0.035)');
      ambientGlow.addColorStop(1, 'rgba(9, 14, 23, 0)');
      ctx.fillStyle = ambientGlow;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < STAR_SEED.length; i++) {
        const star = STAR_SEED[i];
        const sx = star.x * width;
        const sy = star.y * height;
        const dx = sx - (cx + shadowShiftX);
        const dy = sy - cy;
        const dist = Math.hypot(dx, dy);
        if (dist < bCrit * 1.15) continue;
        const lensBoost = dist < bCrit * 2.5 ? 0.55 : 1;
        ctx.fillStyle = `rgba(240, 238, 233, ${(star.alpha * lensBoost).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      const bandShift =
        p.band === '6.4 keV'
          ? 1.15
          : p.band === '345 GHz'
            ? 0.96
            : p.band === '86 GHz'
              ? 0.8
              : 1.0;

      const getPlasmaColor = (
        g: number,
        r: number,
        alphaScale: number
      ): string => {
        const boundary = Math.max(0, 1 - Math.sqrt(rIsco / Math.max(rIsco, r)));
        const radialProfile =
          (0.45 + 0.85 * p.accretionRate) *
          Math.pow(rIsco / Math.max(rIsco, r), 1.35) *
          Math.pow(boundary, 0.45);
        const intensity = Math.min(
          1,
          Math.pow(g, 2.55) * radialProfile * 1.35 * bandShift
        );

        let red = 185;
        let green = 132;
        let blue = 88;

        if (g > 1.04) {
          const tShift = Math.min(1, (g - 1.04) * 1.85);
          if (p.band === '6.4 keV' || p.band === '345 GHz') {
            red = Math.round(213 + (162 - 213) * tShift * 0.45);
            green = Math.round(163 + (214 - 163) * tShift);
            blue = Math.round(108 + (218 - 108) * tShift);
          } else {
            red = Math.round(213 + (240 - 213) * tShift);
            green = Math.round(163 + (238 - 163) * tShift);
            blue = Math.round(108 + (233 - 108) * tShift);
          }
        } else {
          const tShift = Math.min(1, (1.04 - g) * 1.9);
          red = Math.round(213 - 92 * tShift);
          green = Math.round(163 - 86 * tShift);
          blue = Math.round(108 - 54 * tShift);
        }

        const alpha = Math.max(0.012, Math.min(0.42, intensity * alphaScale));
        return `rgba(${red}, ${green}, ${blue}, ${alpha.toFixed(3)})`;
      };

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      const time = timeRef.current;
      const lensStrength = Math.pow(sinI, 1.35);

      for (let i = 0; i < FILAMENTS.length; i++) {
        const f = FILAMENTS[i];
        const r = rIsco * 1.03 + f.rNorm * (rOuter - rIsco) + f.radialJitter;
        if (r <= rIsco) continue;

        const omega = 1.85 / (Math.pow(r, 1.5) + p.spin * 0.65);
        const phiCenter = f.phi + time * omega * 2.4;

        const samples = 6;
        const dPhi = f.arcLen / samples;

        if (lensStrength > 0.08) {
          const sinMid = Math.sin(phiCenter);
          if (sinMid < 0.15) {
            const { g } = computeLocalDopplerFactor(
              r,
              phiCenter,
              p.inclination,
              p.spin
            );
            ctx.strokeStyle = getPlasmaColor(
              g,
              r,
              0.16 * f.brightness * lensStrength
            );
            ctx.lineWidth = Math.max(0.7, f.width * 0.9);
            ctx.beginPath();

            for (let s = 0; s <= samples; s++) {
              const phi = phiCenter - f.arcLen * 0.5 + s * dPhi;
              const x0 = r * Math.cos(phi);
              const zFar = -r * Math.sin(phi);
              const rProj = Math.max(
                bCrit / unitRg + 0.12,
                Math.hypot(x0, zFar * 0.25)
              );
              const lift =
                Math.sqrt(Math.max(0, rProj * rProj - x0 * x0)) *
                (0.45 + 0.55 * lensStrength);
              const px = cx + shadowShiftX * 0.35 + x0 * unitRg;
              const py =
                cy -
                Math.max(0, lift * unitRg * 0.88) -
                zFar * cosI * unitRg * 0.15;
              if (s === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.stroke();

            if (r < 9.5 && lensStrength > 0.28) {
              ctx.strokeStyle = getPlasmaColor(
                g * 0.92,
                r,
                0.085 * f.brightness * lensStrength
              );
              ctx.lineWidth = Math.max(0.6, f.width * 0.65);
              ctx.beginPath();
              for (let s = 0; s <= samples; s++) {
                const phi = phiCenter - f.arcLen * 0.5 + s * dPhi;
                const x0 = r * Math.cos(phi);
                const bUnder = bCrit / unitRg + (r - rIsco) * 0.12;
                const drop = Math.sqrt(
                  Math.max(0, bUnder * bUnder - x0 * x0 * 0.92)
                );
                const px = cx + shadowShiftX * 0.5 + x0 * unitRg * 0.92;
                const py = cy + drop * unitRg * 0.88;
                if (s === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
              }
              ctx.stroke();
            }
          }
        }

        const sinCenter = Math.sin(phiCenter);
        if (sinCenter < 0) {
          const { g } = computeLocalDopplerFactor(
            r,
            phiCenter,
            p.inclination,
            p.spin
          );
          ctx.strokeStyle = getPlasmaColor(g, r, 0.22 * f.brightness);
          ctx.lineWidth = f.width;
          ctx.beginPath();
          for (let s = 0; s <= samples; s++) {
            const phi = phiCenter - f.arcLen * 0.5 + s * dPhi;
            const px = cx + r * Math.cos(phi) * unitRg;
            const py = cy + r * Math.sin(phi) * cosI * unitRg;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
        }
      }
      ctx.restore();

      const shadowRx = bCrit * 0.94;
      const shadowRy = bCrit * (0.94 - 0.04 * sinI);
      const sxCenter = cx + shadowShiftX;

      const shadowGrad = ctx.createRadialGradient(
        sxCenter,
        cy,
        shadowRx * 0.65,
        sxCenter,
        cy,
        shadowRx * 1.18
      );
      shadowGrad.addColorStop(0, '#04070D');
      shadowGrad.addColorStop(0.78, '#050911');
      shadowGrad.addColorStop(0.92, 'rgba(5, 9, 17, 0.92)');
      shadowGrad.addColorStop(1, 'rgba(9, 14, 23, 0)');

      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.ellipse(
        sxCenter,
        cy,
        shadowRx * 1.18,
        shadowRy * 1.18,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      ctx.fillStyle = '#04070C';
      ctx.beginPath();
      ctx.ellipse(
        sxCenter,
        cy,
        shadowRx * 0.88,
        shadowRy * 0.88,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const photonSegments = 64;
      for (let i = 0; i < photonSegments; i++) {
        const a0 = (i / photonSegments) * Math.PI * 2;
        const a1 = ((i + 1) / photonSegments) * Math.PI * 2;
        const mid = (a0 + a1) * 0.5;
        const boost = 0.5 + 0.5 * Math.cos(mid) * sinI;
        const ringAlpha = 0.08 + boost * 0.24 * (0.4 + 0.6 * p.accretionRate);
        ctx.strokeStyle =
          boost > 0.62
            ? `rgba(240, 238, 233, ${ringAlpha.toFixed(3)})`
            : `rgba(213, 163, 108, ${ringAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.ellipse(
          sxCenter,
          cy,
          shadowRx * 0.96,
          shadowRy * 0.96,
          0,
          a0,
          a1 + 0.02
        );
        ctx.stroke();
      }
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < FILAMENTS.length; i++) {
        const f = FILAMENTS[i];
        const r = rIsco * 1.03 + f.rNorm * (rOuter - rIsco) + f.radialJitter;
        if (r <= rIsco) continue;

        const omega = 1.85 / (Math.pow(r, 1.5) + p.spin * 0.65);
        const phiCenter = f.phi + time * omega * 2.4;
        const sinCenter = Math.sin(phiCenter);

        if (sinCenter >= -0.05) {
          const { g } = computeLocalDopplerFactor(
            r,
            phiCenter,
            p.inclination,
            p.spin
          );
          ctx.strokeStyle = getPlasmaColor(g, r, 0.25 * f.brightness);
          ctx.lineWidth = f.width;
          const samples = 6;
          const dPhi = f.arcLen / samples;
          ctx.beginPath();
          for (let s = 0; s <= samples; s++) {
            const phi = phiCenter - f.arcLen * 0.5 + s * dPhi;
            const px = cx + r * Math.cos(phi) * unitRg;
            const py = cy + r * Math.sin(phi) * cosI * unitRg;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
        }
      }
      ctx.restore();

      if (overlayRef.current) {
        ctx.save();
        ctx.strokeStyle = 'rgba(130, 159, 203, 0.22)';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 4]);

        ctx.beginPath();
        ctx.ellipse(
          cx,
          cy,
          rIsco * unitRg,
          rIsco * cosI * unitRg,
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();

        ctx.strokeStyle = 'rgba(130, 159, 203, 0.12)';
        ctx.beginPath();
        ctx.ellipse(
          cx,
          cy,
          15 * unitRg,
          15 * cosI * unitRg,
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();

        ctx.strokeStyle = 'rgba(118, 201, 197, 0.35)';
        ctx.beginPath();
        ctx.ellipse(
          sxCenter,
          cy,
          bCrit,
          bCrit * (1 - 0.04 * sinI),
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = 'rgba(166, 175, 188, 0.14)';
        ctx.beginPath();
        ctx.moveTo(cx - unitRg * 17.5, cy);
        ctx.lineTo(cx + unitRg * 17.5, cy);
        ctx.moveTo(cx, cy - unitRg * 11);
        ctx.lineTo(cx, cy + unitRg * 11);
        ctx.stroke();

        ctx.font = '10px "JetBrains Mono", monospace';
        ctx.fillStyle = 'rgba(118, 201, 197, 0.82)';
        ctx.fillText(
          `b_c = ${(bCrit / unitRg).toFixed(2)} r_g`,
          sxCenter + bCrit + 8,
          cy - 10
        );
        ctx.fillStyle = 'rgba(130, 159, 203, 0.85)';
        ctx.fillText(
          `r_ISCO = ${rIsco.toFixed(2)} r_g`,
          cx + rIsco * unitRg + 8,
          cy + rIsco * cosI * unitRg * 0.45 + 14
        );

        const barX = 24;
        const barY = height - 22;
        const barW = unitRg * 5;
        ctx.strokeStyle = 'rgba(240, 238, 233, 0.45)';
        ctx.beginPath();
        ctx.moveTo(barX, barY);
        ctx.lineTo(barX + barW, barY);
        ctx.moveTo(barX, barY - 4);
        ctx.lineTo(barX, barY + 4);
        ctx.moveTo(barX + barW, barY - 4);
        ctx.lineTo(barX + barW, barY + 4);
        ctx.stroke();
        ctx.fillStyle = 'rgba(166, 175, 188, 0.85)';
        ctx.fillText(labels.scaleUnit, barX, barY - 8);
        ctx.restore();
      }

      if (vectorsRef.current) {
        ctx.save();
        ctx.font = '10px "JetBrains Mono", monospace';
        const vecR = Math.max(rIsco + 1.8, 7.5) * unitRg;
        const vecY = vecR * cosI;

        const appX = cx + vecR;
        ctx.strokeStyle = '#76C9C5';
        ctx.fillStyle = '#76C9C5';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(appX, cy + 16);
        ctx.lineTo(appX, cy - 28);
        ctx.lineTo(appX - 4, cy - 21);
        ctx.moveTo(appX, cy - 28);
        ctx.lineTo(appX + 4, cy - 21);
        ctx.stroke();
        ctx.fillText(labels.approachingVec, appX - 134, cy - 34);

        const recX = cx - vecR;
        ctx.strokeStyle = '#D5A36C';
        ctx.fillStyle = '#D5A36C';
        ctx.beginPath();
        ctx.moveTo(recX, cy - 16);
        ctx.lineTo(recX, cy + 28);
        ctx.lineTo(recX - 4, cy + 21);
        ctx.moveTo(recX, cy + 28);
        ctx.lineTo(recX + 4, cy + 21);
        ctx.stroke();
        ctx.fillText(labels.recedingVec, recX + 10, cy + 40 + vecY * 0.05);
        ctx.restore();
      }

      if (mouseRef.current) {
        const mx = mouseRef.current.x;
        const my = mouseRef.current.y;
        ctx.save();
        ctx.strokeStyle = 'rgba(240, 238, 233, 0.25)';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 3]);
        ctx.beginPath();
        ctx.moveTo(mx, 0);
        ctx.lineTo(mx, height);
        ctx.moveTo(0, my);
        ctx.lineTo(width, my);
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseRef.current = { x, y };

    const cx = rect.width * 0.5;
    const cy = rect.height * 0.5;
    const unitRg = Math.min(rect.width, rect.height) / 36;
    const alphaRg = (x - cx) / unitRg;
    const betaRg = (cy - y) / unitRg;

    const incRad = (params.inclination * Math.PI) / 180;
    const cosI = Math.max(0.08, Math.cos(incRad));
    const yEq = betaRg / cosI;
    const rRg = Math.hypot(alphaRg, yEq);
    const phi = Math.atan2(-yEq, alphaRg);

    const bCrit = 5.196 - params.spin * 0.28;
    const skyR = Math.hypot(
      alphaRg + 0.38 * params.spin * Math.sin(incRad),
      betaRg
    );
    const inShadow = skyR < bCrit * 0.9;

    const { g, beta } = computeLocalDopplerFactor(
      Math.max(1.3, rRg),
      phi,
      params.inclination,
      params.spin
    );

    setProbe({
      alphaRg,
      betaRg,
      rRg,
      dopplerG: g,
      velocityC: beta,
      inShadow,
    });
  };

  const handlePointerLeave = () => {
    mouseRef.current = null;
    setProbe(null);
  };

  return (
    <div
      ref={containerRef}
      data-anim="obs-canvas"
      className="relative w-full h-[310px] sm:h-[410px] md:h-[470px] lg:h-[540px] bg-[#090E17] border border-[#273344] rounded-[3px] overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="w-full h-full block cursor-crosshair touch-pan-y"
        aria-label={t.observatory.canvas.ariaLabel}
      />

      <div className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 flex flex-col gap-0.5 text-[10px] sm:text-[11px] font-mono tracking-wider text-[#A6AFBC]">
        <span className="text-[#F0EEE9]">
          {t.observatory.canvas.figPrefix} · {displayTargetName.toUpperCase()} ·{' '}
          {params.band}
        </span>
        <span className="text-[#758194] tabular-nums">
          a* ={' '}
          {params.spin >= 0
            ? `+${params.spin.toFixed(3)}`
            : params.spin.toFixed(3)}{' '}
          · i = {params.inclination}°
        </span>
      </div>

      <div className="pointer-events-none absolute top-3 right-3 sm:top-4 sm:right-4 text-right font-mono text-[10px] sm:text-[11px] tabular-nums">
        {probe ? (
          <div className="bg-[#090E17]/90 border border-[#273344] px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-[2px] text-[#A6AFBC] space-y-0.5">
            <div className="text-[#F0EEE9]">
              (α, β) = ({probe.alphaRg.toFixed(2)}, {probe.betaRg.toFixed(2)}) r_g
            </div>
            {probe.inShadow ? (
              <div className="text-[#D5A36C]">
                {t.observatory.canvas.shadowRegion}
              </div>
            ) : (
              <>
                <div>
                  r = {probe.rRg.toFixed(2)} r_g · v ={' '}
                  {(probe.velocityC * 100).toFixed(1)}% c
                </div>
                <div
                  className={
                    probe.dopplerG >= 1 ? 'text-[#76C9C5]' : 'text-[#D5A36C]'
                  }
                >
                  {t.observatory.canvas.dopplerLabel} = {probe.dopplerG.toFixed(3)}
                </div>
              </>
            )}
          </div>
        ) : (
          <span className="hidden sm:inline text-[#758194]">
            {t.observatory.canvas.moveCursorHint}
          </span>
        )}
      </div>

      <div className="pointer-events-none absolute bottom-3 right-3 sm:bottom-4 sm:right-4 hidden sm:flex items-center gap-4 text-[11px] font-mono text-[#758194]">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-0.5 bg-[#76C9C5]" />
          {t.observatory.canvas.blueshiftLegend}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-0.5 bg-[#D5A36C]" />
          {t.observatory.canvas.redshiftLegend}
        </span>
      </div>
    </div>
  );
};
