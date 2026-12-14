import React from 'react';
import { OBSERVATORY_PLATES } from '../data/observatoryData';
import { useI18n } from '../i18n/I18nContext';
import { DerivedMetrics, SimulationParams } from '../lib/relativity';
import { ObservatoryPlate } from './ObservatoryPlate';

interface EquationsSectionProps {
  params: SimulationParams;
  metrics: DerivedMetrics;
}

export const EquationsSection: React.FC<EquationsSectionProps> = ({
  params,
  metrics,
}) => {
  const { t } = useI18n();

  return (
    <section
      id="equations"
      className="py-16 sm:py-20 lg:py-28 border-t border-[#273344]"
    >
      <div className="max-w-[1280px] 2xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 sm:mb-14" data-anim="section-header">
          <p className="font-mono text-[11px] tracking-[0.16em] text-[#758194] mb-3">
            {t.equations.kicker}
          </p>
          <h2 className="font-serif text-[clamp(1.9rem,3.6vw,3rem)] text-[#F0EEE9] leading-[1.08] max-w-2xl text-balance">
            {t.equations.titlePrefix}{' '}
            <span className="italic">{t.equations.titleItalic}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Editorial essay & archival optics plate */}
          <div className="lg:col-span-5 min-w-0 space-y-8" data-anim="eq-prose">
            <div className="space-y-4 text-[15px] leading-[1.7] text-[#A6AFBC]">
              <p>
                {t.equations.paragraph1Part1}{' '}
                <span className="font-mono text-[13px] text-[#F0EEE9]">g_tφ</span>{' '}
                {t.equations.paragraph1Part2}
              </p>
              <p>
                {t.equations.paragraph2Part1}{' '}
                <span className="font-mono text-[13px] text-[#F0EEE9]">
                  I_ν / ν³
                </span>{' '}
                {t.equations.paragraph2Part2}
              </p>
            </div>

            <ObservatoryPlate
              src={OBSERVATORY_PLATES.optics.src}
              alt={t.equations.plateAlt}
              plateIndex={OBSERVATORY_PLATES.optics.plateIndex}
              caption={t.equations.plateCaption}
              aspectClass="aspect-[4/3]"
              parallax
            />
          </div>

          {/* Right column: Unboxed editorial mathematical formulation */}
          <div className="lg:col-span-7 min-w-0 divide-y divide-[#273344] border-y border-[#273344]">
            {/* Equation 1 */}
            <article className="py-6 sm:py-7" data-anim="eq-item">
              <div className="flex flex-wrap items-baseline justify-between gap-2 sm:gap-3 mb-3">
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#829FCB]">
                  {t.equations.eq1.label}
                </span>
                <span className="font-mono text-[11px] text-[#758194] tabular-nums">
                  {t.equations.livePrefix}: Ω_H ={' '}
                  {metrics.frameDraggingOmega.toFixed(3)} c / r_g
                </span>
              </div>
              <div className="bg-[#101827] border border-[#273344] rounded-[3px] px-3.5 sm:px-4 py-3.5 font-mono text-[12px] sm:text-[13px] text-[#F0EEE9] overflow-x-auto">
                ds² = −(1 − 2Mr/Σ) dt² − (4Mar sin²θ / Σ) dt dφ + (Σ/Δ) dr² + Σ dθ² + R² sin²θ dφ²
              </div>
              <p className="mt-3 text-[14px] leading-relaxed text-[#A6AFBC]">
                {t.equations.eq1.bodyPart1}{' '}
                <span className="font-mono text-[12px] text-[#F0EEE9]">
                  Σ = r² + a² cos²θ
                </span>{' '}
                {t.equations.eq1.bodyAnd}{' '}
                <span className="font-mono text-[12px] text-[#F0EEE9]">
                  Δ = r² − 2Mr + a²
                </span>
                . {t.equations.eq1.bodyPart2}{' '}
                <span className="font-mono text-[12px] text-[#F0EEE9] tabular-nums">
                  a* = {params.spin.toFixed(3)}
                </span>
                , {t.equations.eq1.bodyPart3}{' '}
                <span className="font-mono text-[12px] text-[#F0EEE9] tabular-nums">
                  r_+ = {metrics.horizonRadius.toFixed(3)} r_g
                </span>
                .
              </p>
            </article>

            {/* Equation 2 */}
            <article className="py-6 sm:py-7" data-anim="eq-item">
              <div className="flex flex-wrap items-baseline justify-between gap-2 sm:gap-3 mb-3">
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#D5A36C]">
                  {t.equations.eq2.label}
                </span>
                <span className="font-mono text-[11px] text-[#758194] tabular-nums">
                  {t.equations.livePrefix}: r_ISCO ={' '}
                  {metrics.iscoRadius.toFixed(3)} r_g
                </span>
              </div>
              <div className="bg-[#101827] border border-[#273344] rounded-[3px] px-3.5 sm:px-4 py-3.5 font-mono text-[12px] sm:text-[13px] text-[#F0EEE9] overflow-x-auto">
                r_ISCO / r_g = 3 + Z₂ − sgn(a*) · √[ (3 − Z₁)(3 + Z₁ + 2Z₂) ]
              </div>
              <p className="mt-3 text-[14px] leading-relaxed text-[#A6AFBC]">
                {t.equations.eq2.bodyPart1}{' '}
                <span className="font-mono text-[12px] text-[#F0EEE9] tabular-nums">
                  η = {metrics.radiativeEfficiency.toFixed(1)}%
                </span>
                {t.equations.eq2.bodyPart2}
              </p>
            </article>

            {/* Equation 3 */}
            <article className="py-6 sm:py-7" data-anim="eq-item">
              <div className="flex flex-wrap items-baseline justify-between gap-2 sm:gap-3 mb-3">
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#76C9C5]">
                  {t.equations.eq3.label}
                </span>
                <span className="font-mono text-[11px] text-[#758194] tabular-nums">
                  {t.equations.livePrefix}: I_max / I_min ={' '}
                  {metrics.dopplerBoostRatio.toFixed(1)} : 1
                </span>
              </div>
              <div className="bg-[#101827] border border-[#273344] rounded-[3px] px-3.5 sm:px-4 py-3.5 font-mono text-[12px] sm:text-[13px] text-[#F0EEE9] overflow-x-auto">
                I_obs(ν_obs) = g³ · I_emit(ν_obs / g),   g = √(1 − β²) / (1 − β cos φ sin i) · √(1 − r_s/r)
              </div>
              <p className="mt-3 text-[14px] leading-relaxed text-[#A6AFBC]">
                {t.equations.eq3.bodyPart1}{' '}
                <span className="font-mono text-[12px] text-[#F0EEE9]">g³</span>{' '}
                {t.equations.eq3.bodyOr}{' '}
                <span className="font-mono text-[12px] text-[#F0EEE9]">g⁴</span>{' '}
                {t.equations.eq3.bodyPart2}{' '}
                <span className="font-mono text-[12px] text-[#F0EEE9] tabular-nums">
                  i = {params.inclination}°
                </span>
                , {t.equations.eq3.bodyPart3}
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};
