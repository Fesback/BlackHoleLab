export type ObservingBand = '86 GHz' | '230 GHz' | '345 GHz' | '6.4 keV';

export interface SimulationParams {
  targetName: string;
  spin: number; // dimensionless a* in [-0.998, 0.998]
  inclination: number; // observer angle in degrees [5, 85]
  accretionRate: number; // Mdot / Mdot_Edd [0.05, 1.0]
  band: ObservingBand;
}

export interface DerivedMetrics {
  iscoRadius: number; // in r_g
  horizonRadius: number; // r_+ in r_g
  photonCaptureRadius: number; // b_c in r_g
  radiativeEfficiency: number; // percentage
  peakTemperatureK: number; // Kelvin (order of magnitude 10^9 K for RIAF / 10^7 for stellar)
  dopplerBoostRatio: number; // I_max / I_min
  frameDraggingOmega: number; // omega_H at horizon in c/r_g
}

export function computeIscoRadius(spin: number): number {
  const a = Math.max(-0.998, Math.min(0.998, spin));
  const a2 = a * a;
  const oneMinusA2 = Math.max(1e-6, 1 - a2);
  const z1 =
    1 +
    Math.cbrt(oneMinusA2) * (Math.cbrt(1 + a) + Math.cbrt(1 - a));
  const z2 = Math.sqrt(3 * a2 + z1 * z1);
  const sign = a >= 0 ? 1 : -1;
  return 3 + z2 - sign * Math.sqrt(Math.max(0, (3 - z1) * (3 + z1 + 2 * z2)));
}

export function computeEventHorizon(spin: number): number {
  const a = Math.max(-0.998, Math.min(0.998, spin));
  return 1 + Math.sqrt(Math.max(0, 1 - a * a));
}

export function computeRadiativeEfficiency(spin: number): number {
  const rIsco = computeIscoRadius(spin);
  const a = Math.max(-0.998, Math.min(0.998, spin));
  const sqrtR = Math.sqrt(rIsco);
  const numerator = rIsco * rIsco - 2 * rIsco + a * sqrtR;
  const denomInner = rIsco * rIsco - 3 * rIsco + 2 * a * sqrtR;
  if (denomInner <= 0) return 5.72;
  const energy = numerator / (rIsco * Math.sqrt(denomInner));
  return Math.max(3.5, Math.min(42.1, (1 - energy) * 100));
}

export function computeLocalDopplerFactor(
  r: number,
  phi: number,
  inclinationDeg: number,
  spin: number
): { g: number; beta: number; gravRedshift: number } {
  const sinI = Math.sin((inclinationDeg * Math.PI) / 180);
  const rSafe = Math.max(1.25, r);
  const denom = Math.pow(rSafe, 1.5) + spin;
  const omega = 1 / Math.max(0.4, denom);
  const beta = Math.min(0.86, Math.max(0.05, rSafe * omega * 0.92));
  const lorentzInv = Math.sqrt(Math.max(0.05, 1 - beta * beta));
  const gravRedshift = Math.sqrt(Math.max(0.14, 1 - 1.65 / rSafe));
  // Approaching side at cos(phi) > 0
  const doppler = lorentzInv / (1 - beta * Math.cos(phi) * sinI);
  return {
    g: doppler * gravRedshift,
    beta,
    gravRedshift,
  };
}

export function computeDerivedMetrics(params: SimulationParams): DerivedMetrics {
  const iscoRadius = computeIscoRadius(params.spin);
  const horizonRadius = computeEventHorizon(params.spin);
  const radiativeEfficiency = computeRadiativeEfficiency(params.spin);
  const photonCaptureRadius = 5.196 - params.spin * 0.28;

  const { g: gMax } = computeLocalDopplerFactor(
    iscoRadius * 1.15,
    0,
    params.inclination,
    params.spin
  );
  const { g: gMin } = computeLocalDopplerFactor(
    iscoRadius * 1.15,
    Math.PI,
    params.inclination,
    params.spin
  );
  const dopplerBoostRatio = Math.pow(gMax / Math.max(0.05, gMin), 3);

  const bandFactor =
    params.band === '86 GHz'
      ? 0.85
      : params.band === '230 GHz'
        ? 1.0
        : params.band === '345 GHz'
          ? 1.18
          : 1.65;

  const peakTemperatureK =
    (1.9e9 + params.accretionRate * 4.4e9) *
    Math.pow(6 / iscoRadius, 0.42) *
    bandFactor;

  const frameDraggingOmega =
    params.spin / (2 * horizonRadius);

  return {
    iscoRadius,
    horizonRadius,
    photonCaptureRadius,
    radiativeEfficiency,
    peakTemperatureK,
    dopplerBoostRatio,
    frameDraggingOmega,
  };
}

export interface RadialPoint {
  r: number;
  emissivity: number;
  temperature: number;
}

export function computeEmissivityProfile(
  spin: number,
  accretionRate: number
): RadialPoint[] {
  const rIsco = computeIscoRadius(spin);
  const points: RadialPoint[] = [];
  const rMax = 24;
  const steps = 80;

  let maxVal = 0;
  const raw: { r: number; f: number; t: number }[] = [];

  for (let i = 0; i <= steps; i++) {
    const r = rIsco + (i / steps) * (rMax - rIsco);
    const boundary = Math.max(0, 1 - Math.sqrt(rIsco / r));
    const flux = (accretionRate * boundary) / Math.pow(r, 2.55);
    const temp = Math.pow(Math.max(0, flux), 0.25);
    if (flux > maxVal) maxVal = flux;
    raw.push({ r, f: flux, t: temp });
  }

  const norm = maxVal > 0 ? maxVal : 1;
  for (const item of raw) {
    points.push({
      r: item.r,
      emissivity: item.f / norm,
      temperature: item.t / Math.pow(norm, 0.25),
    });
  }
  return points;
}

export interface SpectralPoint {
  energyRatio: number; // E / E_0
  flux: number;
}

export function computeSpectralLineProfile(
  spin: number,
  inclinationDeg: number
): SpectralPoint[] {
  const rIsco = computeIscoRadius(spin);
  const bins = 90;
  const eMin = 0.45;
  const eMax = 1.35;
  const spectrum = new Array<number>(bins).fill(0);

  const rSteps = 44;
  const phiSteps = 72;

  for (let ir = 0; ir < rSteps; ir++) {
    const r = rIsco * 1.03 + (ir / rSteps) * (18 - rIsco);
    const emissivity = Math.pow(r, -2.6) * (1 - Math.sqrt(rIsco / r));
    const dr = (18 - rIsco) / rSteps;

    for (let ip = 0; ip < phiSteps; ip++) {
      const phi = (ip / phiSteps) * Math.PI * 2;
      const { g } = computeLocalDopplerFactor(r, phi, inclinationDeg, spin);
      const weight = emissivity * Math.pow(g, 3.2) * r * dr;
      const sigma = 0.022;

      for (let b = 0; b < bins; b++) {
        const e = eMin + (b / (bins - 1)) * (eMax - eMin);
        const diff = e - g;
        spectrum[b] += weight * Math.exp(-(diff * diff) / (2 * sigma * sigma));
      }
    }
  }

  const maxFlux = Math.max(...spectrum, 1e-9);
  return spectrum.map((val, b) => ({
    energyRatio: eMin + (b / (bins - 1)) * (eMax - eMin),
    flux: val / maxFlux,
  }));
}
