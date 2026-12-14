import { Locale } from '../i18n/types';

export type ReleaseStatus = 'coming-soon' | 'available';

export interface ReleaseConfig {
  status: ReleaseStatus;
  appName: string;
  version: string | null;
  expectedReleaseDate: Record<Locale, string>;
  releaseDate: string | null;
  fileSize: string | null;
  operatingSystem: Record<Locale, string>;
  runtimeStack: string[];
  minimumRequirements: Record<Locale, string[]>;
  downloadUrl: string | null;
  sourceCodeUrl: string | null;
  releaseNotesUrl: string | null;
}

/**
 * Central distribution configuration for the Schwarzschild Laboratory desktop binary.
 * Update `status` to `'available'` and populate the GitHub Releases metadata below
 * when a public build is published — no layout files need to be modified.
 */
export const releaseConfig: ReleaseConfig = {
  status: 'coming-soon',
  appName: 'Schwarzschild Laboratory',
  version: null,
  expectedReleaseDate: {
    en: 'To be announced',
    es: 'Por anunciar',
  },
  releaseDate: null,
  fileSize: null,
  operatingSystem: {
    en: 'Windows Desktop (x64)',
    es: 'Escritorio Windows (x64)',
  },
  runtimeStack: ['Windows Desktop', 'Native C++ Application', 'OpenGL 4.5'],
  minimumRequirements: {
    en: [
      'Windows 10 or Windows 11 (64-bit)',
      'GPU with OpenGL 4.5 Core Profile & compute shader support',
      '8 GB system memory · 4 GB VRAM recommended',
      '4-core x86_64 processor (AVX2)',
    ],
    es: [
      'Windows 10 o Windows 11 (64 bits)',
      'GPU compatible con OpenGL 4.5 Core Profile y shaders de cómputo',
      '8 GB de memoria RAM · 4 GB de VRAM recomendados',
      'Procesador x86_64 de 4 núcleos (AVX2)',
    ],
  },
  // Populate with the official GitHub Releases asset URL upon public release:
  // e.g. 'https://github.com/<org>/<repo>/releases/download/v1.0.0/SchwarzschildLab-win64.zip'
  downloadUrl: null,
  sourceCodeUrl: null,
  releaseNotesUrl: null,
};
