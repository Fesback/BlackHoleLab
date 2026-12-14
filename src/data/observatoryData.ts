import { ObservingBand } from '../lib/relativity';

export type TargetCategory =
  | 'All Targets'
  | 'Supermassive AGN'
  | 'Galactic Center'
  | 'X-Ray Binaries';

export interface AstronomicalTarget {
  id: string;
  name: string;
  designation: string;
  category: Exclude<TargetCategory, 'All Targets'>;
  coordinates: string;
  massSolar: string;
  distance: string;
  angularShadow: string;
  spin: number;
  inclination: number;
  accretionRate: number;
  band: ObservingBand;
  notes: string;
  epoch: string;
}

export const ASTRONOMICAL_TARGETS: AstronomicalTarget[] = [
  {
    id: 'm87',
    name: 'M87*',
    designation: 'NGC 4486 Core',
    category: 'Supermassive AGN',
    coordinates: '12h 30m 49.4s  +12° 23′ 28″',
    massSolar: '6.5 × 10⁹ M☉',
    distance: '16.8 Mpc',
    angularShadow: '42.0 ± 3.0 μas',
    spin: 0.9,
    inclination: 17,
    accretionRate: 0.22,
    band: '230 GHz',
    notes:
      'Low-luminosity active galactic nucleus in Virgo A launching a 1.5 kpc relativistic plasma jet. Pronounced southern brightness asymmetry driven by prograde Doppler beaming.',
    epoch: 'EHT 2017 / 2024',
  },
  {
    id: 'sgra',
    name: 'Sagittarius A*',
    designation: 'Galactic Center',
    category: 'Galactic Center',
    coordinates: '17h 45m 40.0s  −29° 00′ 28″',
    massSolar: '4.15 × 10⁶ M☉',
    distance: '8.18 kpc',
    angularShadow: '51.8 ± 2.3 μas',
    spin: 0.5,
    inclination: 28,
    accretionRate: 0.14,
    band: '230 GHz',
    notes:
      'Compact radio source at the Milky Way dynamical center. Rapid intraday variability across submillimeter horizons on timescales of 4–30 minutes.',
    epoch: 'EHT 2022',
  },
  {
    id: 'cygx1',
    name: 'Cygnus X-1',
    designation: 'HDE 226868',
    category: 'X-Ray Binaries',
    coordinates: '19h 58m 21.7s  +35° 12′ 06″',
    massSolar: '21.2 ± 2.2 M☉',
    distance: '2.22 kpc',
    angularShadow: '0.0002 μas',
    spin: 0.98,
    inclination: 27,
    accretionRate: 0.72,
    band: '6.4 keV',
    notes:
      'High-mass X-ray binary system exhibiting a near-extremal prograde spin measured via relativistic Fe Kα reflection spectroscopy and thermal continuum fitting.',
    epoch: 'NuSTAR / NICER',
  },
  {
    id: 'm104',
    name: 'M104 Core',
    designation: 'Sombrero AGN',
    category: 'Supermassive AGN',
    coordinates: '12h 39m 59.4s  −11° 37′ 23″',
    massSolar: '1.0 × 10⁹ M☉',
    distance: '9.55 Mpc',
    angularShadow: '10.6 μas',
    spin: 0.35,
    inclination: 82,
    accretionRate: 0.34,
    band: '345 GHz',
    notes:
      'Nearly edge-on lenticular LINER nucleus. High inclination amplifies gravitational lensing of the far disk over the photon shadow and produces extreme bilateral Doppler contrast.',
    epoch: 'ALMA Band 7',
  },
  {
    id: 'cena',
    name: 'Centaurus A',
    designation: 'NGC 5128',
    category: 'Supermassive AGN',
    coordinates: '13h 25m 27.6s  −43° 01′ 09″',
    massSolar: '5.5 × 10⁷ M☉',
    distance: '3.8 Mpc',
    angularShadow: '1.5 μas',
    spin: -0.45,
    inclination: 65,
    accretionRate: 0.46,
    band: '86 GHz',
    notes:
      'Nearest radio-loud active galaxy displaying limb-brightened jet collimation down to 0.014 pc. Modeled here with retrograde orbital angular momentum.',
    epoch: 'GMVA + ALMA',
  },
  {
    id: 'grs1915',
    name: 'GRS 1915+105',
    designation: 'V1487 Aquilae',
    category: 'X-Ray Binaries',
    coordinates: '19h 15m 11.6s  +10° 56′ 45″',
    massSolar: '12.4 ± 2.0 M☉',
    distance: '8.6 kpc',
    angularShadow: '0.0001 μas',
    spin: 0.97,
    inclination: 60,
    accretionRate: 0.88,
    band: '6.4 keV',
    notes:
      'Galactic microquasar exhibiting high-amplitude X-ray limit-cycle oscillations and superluminal radio ejections near the Eddington accretion regime.',
    epoch: 'Chandra HETG',
  },
];

export const OBSERVATORY_PLATES = {
  dome: {
    src: '/src/assets/images/observatory_dome_night_1797275600139.jpg',
    alt: 'Contemporary astronomical observatory dome at high altitude under deep navy night sky',
    plateIndex: 'PLATE I',
    caption: 'High-Altitude Millimeter & Optical Dome · Elevation 2,840 m · Seeing 0.42″',
  },
  optics: {
    src: '/src/assets/images/interferometer_optics_1797275601360.jpg',
    alt: 'Precision optical interferometer mirrors and dark anodized aluminum mounts inside an instrumentation laboratory',
    plateIndex: 'PLATE II',
    caption: 'Cryogenic Phase-Delay Optical Bench · Interferometric Beam Combiner',
  },
  array: {
    src: '/src/assets/images/vlbi_array_twilight_1797275601737.jpg',
    alt: 'Millimeter-wave radio telescope interferometer dish array on a high desert plateau at twilight',
    plateIndex: 'PLATE III',
    caption: 'Submillimeter Interferometric Baseline Array · Chajnantor Plateau, 5,058 m',
  },
};
