/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Menu, Pause, Play, RotateCcw, X } from 'lucide-react';
import { AccretionDiskCanvas } from './components/AccretionDiskCanvas';
import { AmbientParticles } from './components/AmbientParticles';
import { CatalogSection } from './components/CatalogSection';
import { DownloadSection } from './components/DownloadSection';
import { EquationsSection } from './components/EquationsSection';
import { ObservatoryPlate } from './components/ObservatoryPlate';
import { SpectralCharts } from './components/SpectralCharts';
import {
  ASTRONOMICAL_TARGETS,
  AstronomicalTarget,
  OBSERVATORY_PLATES,
} from './data/observatoryData';
import { useObservatoryScrollAnimations } from './hooks/useObservatoryScrollAnimations';
import { useI18n } from './i18n/I18nContext';
import { Locale } from './i18n/types';
import {
  ObservingBand,
  SimulationParams,
  computeDerivedMetrics,
} from './lib/relativity';

const DEFAULT_PARAMS: SimulationParams = {
  targetName: 'M87*',
  spin: 0.9,
  inclination: 64,
  accretionRate: 0.42,
  band: '230 GHz',
};

const BAND_OPTIONS: ObservingBand[] = ['86 GHz', '230 GHz', '345 GHz', '6.4 keV'];

type PresetId = 'm87' | 'sgra' | 'cygx1' | 'extremal';

const QUICK_PRESETS: {
  id: PresetId;
  targetId: string | null;
  params: SimulationParams;
}[] = [
  {
    id: 'm87',
    targetId: 'm87',
    params: {
      targetName: 'M87*',
      spin: 0.9,
      inclination: 17,
      accretionRate: 0.22,
      band: '230 GHz',
    },
  },
  {
    id: 'sgra',
    targetId: 'sgra',
    params: {
      targetName: 'Sagittarius A*',
      spin: 0.5,
      inclination: 28,
      accretionRate: 0.14,
      band: '230 GHz',
    },
  },
  {
    id: 'cygx1',
    targetId: 'cygx1',
    params: {
      targetName: 'Cygnus X-1',
      spin: 0.98,
      inclination: 27,
      accretionRate: 0.72,
      band: '6.4 keV',
    },
  },
  {
    id: 'extremal',
    targetId: null,
    params: {
      targetName: 'Extremal Kerr',
      spin: 0.998,
      inclination: 72,
      accretionRate: 0.58,
      band: '345 GHz',
    },
  },
];

export default function App() {
  const { locale, setLocale, t } = useI18n();
  const [params, setParams] = useState<SimulationParams>(DEFAULT_PARAMS);
  const [activeTargetId, setActiveTargetId] = useState<string | null>('m87');
  const [activePresetId, setActivePresetId] = useState<PresetId | 'custom'>('m87');
  const [loadedNoticeTargetId, setLoadedNoticeTargetId] = useState<string | null>(
    null
  );
  const [showMetricOverlay, setShowMetricOverlay] = useState(true);
  const [showDopplerVectors, setShowDopplerVectors] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pageRootRef = useRef<HTMLDivElement | null>(null);
  const observatoryRef = useRef<HTMLElement | null>(null);

  useObservatoryScrollAnimations(pageRootRef);

  // Close mobile menu on Escape or resize to desktop
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const metrics = useMemo(() => computeDerivedMetrics(params), [params]);

  const scrollToObservatory = () => {
    setMobileMenuOpen(false);
    observatoryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleLoadCatalogTarget = (target: AstronomicalTarget) => {
    setParams({
      targetName: target.name,
      spin: target.spin,
      inclination: target.inclination,
      accretionRate: target.accretionRate,
      band: target.band,
    });
    setActiveTargetId(target.id);
    if (target.id === 'm87' || target.id === 'sgra' || target.id === 'cygx1') {
      setActivePresetId(target.id);
    } else {
      setActivePresetId('custom');
    }
    setLoadedNoticeTargetId(target.id);
    scrollToObservatory();
  };

  const displayTargetName = useMemo(() => {
    if (activeTargetId && t.catalog.targets[activeTargetId]) {
      return t.catalog.targets[activeTargetId].name;
    }
    if (activePresetId === 'extremal') {
      return t.observatory.presets.extremal;
    }
    return t.observatory.customMetric;
  }, [activeTargetId, activePresetId, t]);

  const navItems = [
    { href: '#monograph', label: t.nav.monograph },
    { href: '#observatory', label: t.nav.observatory },
    { href: '#equations', label: t.nav.equations },
    { href: '#catalog', label: t.nav.catalog },
    { href: '#download', label: t.nav.download },
  ];

  return (
    <div
      ref={pageRootRef}
      className="relative min-h-screen bg-[#090E17] text-[#F0EEE9] flex flex-col overflow-x-clip"
    >
      {/* Subtle Multi-Layer Parallax Ambient Particle Background */}
      <AmbientParticles />

      {/* Top Bar: Exact 3-Zone Contract with Responsive Mobile Menu */}
      <header className="sticky top-0 z-40 bg-[#090E17]/92 backdrop-blur-sm border-b border-[#273344]">
        <div className="max-w-[1280px] 2xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#monograph"
            className="font-serif text-[18px] sm:text-[21px] lg:text-[22px] tracking-tight text-[#F0EEE9] whitespace-nowrap truncate min-w-0"
          >
            {t.nav.brand}
          </a>

          {/* Zone 2: 5 single-line links (desktop) */}
          <nav
            className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-[#A6AFBC]"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#F0EEE9] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Switcher + Primary Action / Mobile Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div
              className="inline-flex items-center border border-[#273344] rounded-[3px] overflow-hidden"
              role="group"
              aria-label={t.nav.languageLabel}
            >
              {(['en', 'es'] as Locale[]).map((lang) => {
                const isSelected = locale === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLocale(lang)}
                    aria-pressed={isSelected}
                    className={`min-h-[36px] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#151F2E] text-[#F0EEE9]'
                        : 'bg-transparent text-[#758194] hover:text-[#A6AFBC]'
                    }`}
                  >
                    {lang.toUpperCase()}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={scrollToObservatory}
              className="hidden lg:inline-flex px-4 py-2 text-[12px] font-medium bg-[#F0EEE9] text-[#090E17] rounded-[3px] border border-[#F0EEE9] hover:bg-[#DEDBD3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.inspectParameters}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[3px] border border-[#273344] text-[#F0EEE9] hover:bg-[#151F2E] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-[#273344] bg-[#090E17] px-4 sm:px-6 py-4 space-y-1"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center min-h-[44px] px-2 text-[15px] text-[#A6AFBC] hover:text-[#F0EEE9] border-b border-[#273344]/50 last:border-b-0 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3">
              <button
                type="button"
                onClick={scrollToObservatory}
                className="w-full min-h-[44px] px-4 py-2.5 text-[13px] font-medium bg-[#F0EEE9] text-[#090E17] rounded-[3px] border border-[#F0EEE9] hover:bg-[#DEDBD3] transition-colors cursor-pointer"
              >
                {t.nav.inspectParameters}
              </button>
            </div>
          </nav>
        )}
      </header>

      <main className="relative z-10 flex-1">
        {/* Section 01: Editorial Monograph Hero */}
        <section id="monograph" className="pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-24 lg:pb-24">
          <div className="max-w-[1280px] 2xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              {/* Left Typography Column */}
              <div className="lg:col-span-7 min-w-0 flex flex-col justify-between">
                <div>
                  <p
                    data-anim="hero-kicker"
                    className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#758194] mb-5 sm:mb-6"
                  >
                    {t.hero.kicker}
                  </p>

                  <h1 className="font-serif font-normal text-[clamp(2.25rem,5.2vw,4rem)] leading-[1.04] tracking-[-0.01em] text-[#F0EEE9] text-balance">
                    <span data-anim="hero-word" className="inline-block">
                      {t.hero.headlinePrefix}
                    </span>{' '}
                    <span data-anim="hero-word" className="inline-block italic">
                      {t.hero.headlineItalic}
                    </span>{' '}
                    <span data-anim="hero-word" className="inline-block">
                      {t.hero.headlineSuffix}
                    </span>
                  </h1>

                  <p
                    data-anim="hero-meta"
                    className="mt-6 sm:mt-7 text-[15px] sm:text-[16px] leading-[1.7] text-[#A6AFBC] max-w-xl"
                  >
                    {t.hero.abstract}
                  </p>

                  <div
                    data-anim="hero-meta"
                    className="mt-8 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
                  >
                    <button
                      type="button"
                      onClick={scrollToObservatory}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2.5 px-5 py-2.5 text-[13px] font-medium bg-[#F0EEE9] text-[#090E17] rounded-[3px] border border-[#F0EEE9] hover:bg-[#DEDBD3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{t.hero.primaryCta}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <a
                      href="#equations"
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[13px] font-medium bg-transparent text-[#F0EEE9] rounded-[3px] border border-[#273344] hover:bg-[#151F2E] hover:border-[#758194] transition-colors whitespace-nowrap shrink-0"
                    >
                      {t.hero.secondaryCta}
                    </a>
                  </div>
                </div>

                <div
                  data-anim="hero-meta"
                  className="mt-10 sm:mt-12 pt-5 sm:pt-6 border-t border-[#273344] flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-[#758194]"
                >
                  <span>{t.hero.authors}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.hero.division}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-[11px]">{t.hero.issn}</span>
                </div>
              </div>

              {/* Right Plate Column */}
              <div className="lg:col-span-5 min-w-0 flex flex-col justify-between">
                <ObservatoryPlate
                  src={OBSERVATORY_PLATES.dome.src}
                  alt={t.hero.plateAlt}
                  plateIndex={OBSERVATORY_PLATES.dome.plateIndex}
                  caption={t.hero.plateCaption}
                  aspectClass="aspect-[4/3] lg:h-[400px]"
                  parallax
                />
              </div>
            </div>

            {/* Full-width 4-column unboxed typographic proof strip */}
            <div className="mt-12 sm:mt-16 pt-8 border-t border-[#273344] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-0 lg:divide-x lg:divide-[#273344]">
              <div data-anim="hero-metric" className="lg:pr-8">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#758194]">
                  {t.hero.metrics.schwarzschildLabel}
                </p>
                <p className="font-serif text-[28px] sm:text-3xl text-[#F0EEE9] mt-1.5 tabular-nums">
                  2.95{' '}
                  <span className="font-mono text-xs text-[#A6AFBC] ml-1">
                    {t.hero.metrics.schwarzschildUnit}
                  </span>
                </p>
              </div>
              <div data-anim="hero-metric" className="lg:px-8">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#758194]">
                  {t.hero.metrics.kerrLabel}
                </p>
                <p className="font-serif text-[28px] sm:text-3xl text-[#F0EEE9] mt-1.5 tabular-nums">
                  42.1{' '}
                  <span className="font-mono text-xs text-[#A6AFBC] ml-1">
                    {t.hero.metrics.kerrUnit}
                  </span>
                </p>
              </div>
              <div data-anim="hero-metric" className="lg:px-8">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#758194]">
                  {t.hero.metrics.vlbiLabel}
                </p>
                <p className="font-serif text-[28px] sm:text-3xl text-[#F0EEE9] mt-1.5 tabular-nums">
                  19.2{' '}
                  <span className="font-mono text-xs text-[#A6AFBC] ml-1">
                    {t.hero.metrics.vlbiUnit}
                  </span>
                </p>
              </div>
              <div data-anim="hero-metric" className="lg:pl-8">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#758194]">
                  {t.hero.metrics.epochLabel}
                </p>
                <p className="font-serif text-[28px] sm:text-3xl text-[#F0EEE9] mt-1.5 tabular-nums">
                  J2000.0{' '}
                  <span className="font-mono text-xs text-[#A6AFBC] ml-1">
                    {t.hero.metrics.epochUnit}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 02: Interactive Relativistic Accretion Disk Observatory */}
        <section
          id="observatory"
          ref={observatoryRef}
          className="py-16 sm:py-20 lg:py-28 border-t border-[#273344]"
        >
          <div className="max-w-[1280px] 2xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
              <div data-anim="section-header">
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#758194] mb-3">
                  {t.observatory.kicker}
                </p>
                <h2 className="font-serif text-[clamp(1.9rem,3.6vw,3rem)] text-[#F0EEE9] leading-[1.08] text-balance">
                  {t.observatory.titlePrefix}{' '}
                  <span className="italic">{t.observatory.titleItalic}</span>{' '}
                  {t.observatory.titleSuffix}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  className="min-h-[42px] inline-flex items-center gap-2 px-3.5 py-2 text-[12px] font-medium bg-[#101827] text-[#F0EEE9] rounded-[3px] border border-[#273344] hover:bg-[#151F2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isPaused ? (
                    <>
                      <Play className="w-3.5 h-3.5 text-[#76C9C5]" />
                      <span>{t.observatory.resumeFlow}</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3.5 h-3.5 text-[#D5A36C]" />
                      <span>{t.observatory.pauseFlow}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setParams(DEFAULT_PARAMS);
                    setActiveTargetId('m87');
                    setActivePresetId('m87');
                    setLoadedNoticeTargetId(null);
                  }}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 text-[12px] font-medium bg-transparent text-[#A6AFBC] rounded-[3px] border border-[#273344] hover:text-[#F0EEE9] hover:bg-[#151F2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.observatory.reset}</span>
                </button>
              </div>
            </div>

            {/* Catalog Load Notification Banner */}
            {loadedNoticeTargetId && t.catalog.targets[loadedNoticeTargetId] && (
              <div
                role="status"
                className="mb-6 bg-[#101827] border border-[#273344] rounded-[3px] px-4 py-3 flex items-center justify-between gap-4 text-[13px] text-[#A6AFBC]"
              >
                <span>
                  {t.catalog.loadedNoticePrefix}{' '}
                  <span className="text-[#F0EEE9] font-medium">
                    {t.catalog.targets[loadedNoticeTargetId].name}
                  </span>{' '}
                  {t.catalog.loadedNoticeSuffix}
                </span>
                <button
                  type="button"
                  onClick={() => setLoadedNoticeTargetId(null)}
                  className="min-h-[36px] inline-flex items-center gap-1 font-mono text-[11px] text-[#758194] hover:text-[#F0EEE9] transition-colors shrink-0 cursor-pointer"
                  aria-label={t.catalog.dismissNotice}
                >
                  <span>{t.catalog.dismissNotice}</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Asymmetric Split Console: Canvas first on mobile, Controls left on desktop */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Parameter Console */}
              <div
                data-anim="obs-controls"
                className="order-2 lg:order-1 lg:col-span-4 min-w-0 bg-[#101827] border border-[#273344] rounded-[3px] p-5 sm:p-6 space-y-6"
              >
                <div className="flex items-center justify-between border-b border-[#273344] pb-3.5 gap-2">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#A6AFBC]">
                    {t.observatory.physicalParameters}
                  </span>
                  <span className="font-mono text-[11px] text-[#D5A36C] truncate">
                    {displayTargetName}
                  </span>
                </div>

                {/* Preset Targets */}
                <div>
                  <span className="block font-mono text-[11px] tracking-wider text-[#758194] mb-2.5">
                    {t.observatory.calibrationPresets}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {QUICK_PRESETS.map((preset) => {
                      const isActive = activePresetId === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => {
                            setParams(preset.params);
                            setActivePresetId(preset.id);
                            setActiveTargetId(preset.targetId);
                            setLoadedNoticeTargetId(null);
                          }}
                          className={`min-h-[40px] px-3 py-2 text-[12px] font-medium rounded-[3px] border text-left transition-colors whitespace-nowrap truncate cursor-pointer ${
                            isActive
                              ? 'bg-[#151F2E] text-[#F0EEE9] border-[#758194]'
                              : 'bg-[#090E17]/60 text-[#A6AFBC] border-[#273344] hover:text-[#F0EEE9] hover:border-[#758194]/60'
                          }`}
                        >
                          {t.observatory.presets[preset.id]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Spin Slider */}
                <div>
                  <div className="flex items-baseline justify-between mb-1.5">
                    <label
                      htmlFor="spin-slider"
                      className="text-[13px] text-[#F0EEE9]"
                    >
                      {t.observatory.spinLabel}{' '}
                      <span className="font-mono text-[11px] text-[#758194]">a*</span>
                    </label>
                    <span className="font-mono text-[12px] text-[#F0EEE9] tabular-nums">
                      {params.spin >= 0
                        ? `+${params.spin.toFixed(3)}`
                        : params.spin.toFixed(3)}
                    </span>
                  </div>
                  <input
                    id="spin-slider"
                    type="range"
                    min={-0.998}
                    max={0.998}
                    step={0.002}
                    value={params.spin}
                    onChange={(e) => {
                      setParams((prev) => ({
                        ...prev,
                        targetName: 'Custom Metric',
                        spin: parseFloat(e.target.value),
                      }));
                      setActiveTargetId(null);
                      setActivePresetId('custom');
                    }}
                    className="obs-slider"
                  />
                  <div className="flex justify-between mt-1 font-mono text-[10px] text-[#758194]">
                    <span>{t.observatory.spinRetro}</span>
                    <span>0.000</span>
                    <span>{t.observatory.spinPro}</span>
                  </div>
                </div>

                {/* Inclination Slider */}
                <div>
                  <div className="flex items-baseline justify-between mb-1.5">
                    <label
                      htmlFor="inclination-slider"
                      className="text-[13px] text-[#F0EEE9]"
                    >
                      {t.observatory.inclinationLabel}{' '}
                      <span className="font-mono text-[11px] text-[#758194]">i</span>
                    </label>
                    <span className="font-mono text-[12px] text-[#F0EEE9] tabular-nums">
                      {params.inclination}°
                    </span>
                  </div>
                  <input
                    id="inclination-slider"
                    type="range"
                    min={5}
                    max={85}
                    step={1}
                    value={params.inclination}
                    onChange={(e) => {
                      setParams((prev) => ({
                        ...prev,
                        targetName: 'Custom Metric',
                        inclination: parseInt(e.target.value, 10),
                      }));
                      setActiveTargetId(null);
                      setActivePresetId('custom');
                    }}
                    className="obs-slider"
                  />
                  <div className="flex justify-between mt-1 font-mono text-[10px] text-[#758194]">
                    <span>{t.observatory.inclinationFaceOn}</span>
                    <span>45°</span>
                    <span>{t.observatory.inclinationEdgeOn}</span>
                  </div>
                </div>

                {/* Accretion Rate Slider */}
                <div>
                  <div className="flex items-baseline justify-between mb-1.5">
                    <label
                      htmlFor="mdot-slider"
                      className="text-[13px] text-[#F0EEE9]"
                    >
                      {t.observatory.accretionLabel}{' '}
                      <span className="font-mono text-[11px] text-[#758194]">
                        Ṁ / Ṁ_Edd
                      </span>
                    </label>
                    <span className="font-mono text-[12px] text-[#F0EEE9] tabular-nums">
                      {params.accretionRate.toFixed(2)}
                    </span>
                  </div>
                  <input
                    id="mdot-slider"
                    type="range"
                    min={0.05}
                    max={1.0}
                    step={0.01}
                    value={params.accretionRate}
                    onChange={(e) => {
                      setParams((prev) => ({
                        ...prev,
                        targetName: 'Custom Metric',
                        accretionRate: parseFloat(e.target.value),
                      }));
                      setActiveTargetId(null);
                      setActivePresetId('custom');
                    }}
                    className="obs-slider"
                  />
                </div>

                {/* Observing Band */}
                <div>
                  <span className="block font-mono text-[11px] tracking-wider text-[#758194] mb-2.5">
                    {t.observatory.observingBand}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {BAND_OPTIONS.map((band) => {
                      const active = params.band === band;
                      return (
                        <button
                          key={band}
                          type="button"
                          onClick={() =>
                            setParams((prev) => ({ ...prev, band }))
                          }
                          className={`min-h-[38px] px-3 py-1.5 font-mono text-[11px] rounded-[3px] border transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'bg-[#151F2E] text-[#76C9C5] border-[#76C9C5]/60'
                              : 'bg-transparent text-[#A6AFBC] border-[#273344] hover:text-[#F0EEE9]'
                          }`}
                        >
                          {band}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Overlay Toggles */}
                <div className="pt-2 border-t border-[#273344] space-y-2.5">
                  <span className="block font-mono text-[11px] tracking-wider text-[#758194]">
                    {t.observatory.diagnosticOverlays}
                  </span>
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => setShowMetricOverlay((v) => !v)}
                      aria-pressed={showMetricOverlay}
                      className={`min-h-[42px] px-3 py-2 text-[12px] rounded-[3px] border flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        showMetricOverlay
                          ? 'bg-[#151F2E] text-[#F0EEE9] border-[#829FCB]/60'
                          : 'bg-transparent text-[#A6AFBC] border-[#273344] hover:text-[#F0EEE9]'
                      }`}
                    >
                      <span className="truncate">{t.observatory.metricGrid}</span>
                      <span className="font-mono text-[11px] text-[#829FCB] shrink-0">
                        {showMetricOverlay ? t.observatory.on : t.observatory.off}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowDopplerVectors((v) => !v)}
                      aria-pressed={showDopplerVectors}
                      className={`min-h-[42px] px-3 py-2 text-[12px] rounded-[3px] border flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        showDopplerVectors
                          ? 'bg-[#151F2E] text-[#F0EEE9] border-[#76C9C5]/60'
                          : 'bg-transparent text-[#A6AFBC] border-[#273344] hover:text-[#F0EEE9]'
                      }`}
                    >
                      <span className="truncate">{t.observatory.dopplerVectors}</span>
                      <span className="font-mono text-[11px] text-[#76C9C5] shrink-0">
                        {showDopplerVectors ? t.observatory.on : t.observatory.off}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Derived Output Readouts */}
                <dl className="pt-3 border-t border-[#273344] divide-y divide-[#273344]/60 text-[12px]">
                  <div className="py-2 flex justify-between gap-2">
                    <dt className="text-[#758194]">{t.observatory.readouts.isco}</dt>
                    <dd className="font-mono text-[#F0EEE9] tabular-nums">
                      {metrics.iscoRadius.toFixed(2)} r_g
                    </dd>
                  </div>
                  <div className="py-2 flex justify-between gap-2">
                    <dt className="text-[#758194]">
                      {t.observatory.readouts.photonCapture}
                    </dt>
                    <dd className="font-mono text-[#F0EEE9] tabular-nums">
                      {metrics.photonCaptureRadius.toFixed(2)} r_g
                    </dd>
                  </div>
                  <div className="py-2 flex justify-between gap-2">
                    <dt className="text-[#758194]">
                      {t.observatory.readouts.peakTemp}
                    </dt>
                    <dd className="font-mono text-[#D5A36C] tabular-nums">
                      {(metrics.peakTemperatureK / 1e9).toFixed(2)} × 10⁹ K
                    </dd>
                  </div>
                  <div className="py-2 flex justify-between gap-2">
                    <dt className="text-[#758194]">
                      {t.observatory.readouts.dopplerRatio}
                    </dt>
                    <dd className="font-mono text-[#76C9C5] tabular-nums">
                      {metrics.dopplerBoostRatio.toFixed(1)} : 1
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Right Visualization Stage */}
              <div className="order-1 lg:order-2 lg:col-span-8 min-w-0">
                <AccretionDiskCanvas
                  params={params}
                  displayTargetName={displayTargetName}
                  showMetricOverlay={showMetricOverlay}
                  showDopplerVectors={showDopplerVectors}
                  isPaused={isPaused}
                />
                <p className="mt-2.5 font-serif italic text-[13px] text-[#A6AFBC]">
                  {t.observatory.canvas.captionPrefix}{' '}
                  <span className="font-mono not-italic text-[11px]">
                    {t.observatory.canvas.captionMiddle}
                  </span>{' '}
                  {t.observatory.canvas.captionSuffix}
                </p>
              </div>
            </div>

            {/* Calibrated SVG Scientific Charts */}
            <SpectralCharts params={params} />
          </div>
        </section>

        {/* Section 03: Field Equations & Theoretical Framework */}
        <EquationsSection params={params} metrics={metrics} />

        {/* Section 04: Observational Catalog */}
        <CatalogSection
          activeTargetId={activeTargetId}
          onSelectTarget={handleLoadCatalogTarget}
        />

        {/* Section 05: Download the Laboratory */}
        <DownloadSection />
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="relative z-10 border-t border-[#273344] bg-[#090E17] py-10">
        <div className="max-w-[1280px] 2xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 text-[12px] text-[#758194]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-serif text-[16px] text-[#F0EEE9]">
              {t.footer.brand}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.footer.subtitle}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="#observatory"
              className="hover:text-[#F0EEE9] transition-colors whitespace-nowrap"
            >
              {t.footer.simulator}
            </a>
            <a
              href="#equations"
              className="hover:text-[#F0EEE9] transition-colors whitespace-nowrap"
            >
              {t.footer.equations}
            </a>
            <a
              href="#catalog"
              className="hover:text-[#F0EEE9] transition-colors whitespace-nowrap"
            >
              {t.footer.catalog} ({ASTRONOMICAL_TARGETS.length})
            </a>
            <a
              href="#download"
              className="hover:text-[#F0EEE9] transition-colors whitespace-nowrap"
            >
              {t.footer.download}
            </a>
            <a
              href="#monograph"
              className="text-[#A6AFBC] hover:text-[#F0EEE9] transition-colors whitespace-nowrap"
            >
              {t.footer.returnToZenith}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
