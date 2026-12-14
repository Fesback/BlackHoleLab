import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ASTRONOMICAL_TARGETS,
  AstronomicalTarget,
  OBSERVATORY_PLATES,
  TargetCategory,
} from '../data/observatoryData';
import { useI18n } from '../i18n/I18nContext';
import { ObservatoryPlate } from './ObservatoryPlate';

interface CatalogSectionProps {
  activeTargetId: string | null;
  onSelectTarget: (target: AstronomicalTarget) => void;
}

const CATEGORIES: TargetCategory[] = [
  'All Targets',
  'Supermassive AGN',
  'Galactic Center',
  'X-Ray Binaries',
];

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  activeTargetId,
  onSelectTarget,
}) => {
  const { t } = useI18n();
  const [filter, setFilter] = useState<TargetCategory>('All Targets');
  const [selectedId, setSelectedId] = useState<string>(ASTRONOMICAL_TARGETS[0].id);

  const categoryLabels: Record<TargetCategory, string> = {
    'All Targets': t.catalog.categories.all,
    'Supermassive AGN': t.catalog.categories.agn,
    'Galactic Center': t.catalog.categories.galactic,
    'X-Ray Binaries': t.catalog.categories.xrb,
  };

  const filteredTargets = useMemo(() => {
    if (filter === 'All Targets') return ASTRONOMICAL_TARGETS;
    return ASTRONOMICAL_TARGETS.filter((item) => item.category === filter);
  }, [filter]);

  const inspectedTarget = useMemo(() => {
    return (
      filteredTargets.find((item) => item.id === selectedId) ??
      filteredTargets[0] ??
      ASTRONOMICAL_TARGETS[0]
    );
  }, [filteredTargets, selectedId]);

  const inspectedCopy = t.catalog.targets[inspectedTarget.id];

  const showingLabel = t.catalog.showingCount
    .replace('{visible}', String(filteredTargets.length))
    .replace('{total}', String(ASTRONOMICAL_TARGETS.length));

  return (
    <section
      id="catalog"
      className="py-16 sm:py-20 lg:py-28 border-t border-[#273344]"
    >
      <div className="max-w-[1280px] 2xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top split: Headline + Plate III */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-6 min-w-0" data-anim="section-header">
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#758194] mb-3">
              {t.catalog.kicker}
            </p>
            <h2 className="font-serif text-[clamp(1.9rem,3.6vw,3rem)] text-[#F0EEE9] leading-[1.08] text-balance">
              {t.catalog.titlePrefix}{' '}
              <span className="italic">{t.catalog.titleItalic}</span>
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#A6AFBC] max-w-xl">
              {t.catalog.description}
            </p>
          </div>

          <div className="lg:col-span-6 min-w-0">
            <ObservatoryPlate
              src={OBSERVATORY_PLATES.array.src}
              alt={t.catalog.plateAlt}
              plateIndex={OBSERVATORY_PLATES.array.plateIndex}
              caption={t.catalog.plateCaption}
              aspectClass="aspect-[16/9]"
              parallax
            />
          </div>
        </div>

        {/* Category Filter Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#273344]">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label={t.catalog.kicker}
          >
            {CATEGORIES.map((category) => {
              const isActive = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(category)}
                  className={`min-h-[40px] px-3.5 py-2 text-[12px] font-medium rounded-[3px] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#151F2E] text-[#F0EEE9] border-[#758194]'
                      : 'bg-transparent text-[#A6AFBC] border-transparent hover:text-[#F0EEE9] hover:border-[#273344]'
                  }`}
                >
                  {categoryLabels[category]}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[11px] text-[#758194] tabular-nums">
            {showingLabel}
          </span>
        </div>

        {/* Main Table / Mobile List + Selected Dossier Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-6 items-start">
          {/* Mobile & Small Tablet Card-List Layout (< md) */}
          <div className="md:hidden divide-y divide-[#273344] border-b border-[#273344]">
            {filteredTargets.map((target) => {
              const isSelected = inspectedTarget.id === target.id;
              const isLoaded = activeTargetId === target.id;
              const localizedTarget = t.catalog.targets[target.id];
              return (
                <button
                  key={target.id}
                  type="button"
                  onClick={() => setSelectedId(target.id)}
                  data-anim="cat-row"
                  className={`w-full text-left py-4 px-3 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#101827] text-[#F0EEE9]'
                      : 'bg-transparent text-[#A6AFBC] hover:bg-[#101827]/50'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-serif text-[20px] text-[#F0EEE9]">
                      {localizedTarget.name}
                    </span>
                    <span className="font-mono text-[11px] text-[#D5A36C]">
                      {target.band}
                    </span>
                  </div>
                  <div className="font-mono text-[11px] text-[#758194] mt-0.5">
                    {localizedTarget.designation} · {localizedTarget.categoryLabel}
                    {isLoaded ? ` · ${t.catalog.activeInModel}` : ''}
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-3 font-mono text-[11px] tabular-nums text-[#A6AFBC]">
                    <div>
                      <span className="block text-[10px] text-[#758194]">
                        {t.catalog.headers.mass}
                      </span>
                      {target.massSolar}
                    </div>
                    <div>
                      <span className="block text-[10px] text-[#758194]">
                        {t.catalog.headers.spin}
                      </span>
                      {target.spin >= 0
                        ? `+${target.spin.toFixed(2)}`
                        : target.spin.toFixed(2)}
                    </div>
                    <div className="text-right">
                      <span className="block text-[10px] text-[#758194]">
                        {t.catalog.headers.inclination}
                      </span>
                      {target.inclination}°
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Desktop & Tablet Table (md+) */}
          <div className="hidden md:block lg:col-span-8 min-w-0 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#273344] font-mono text-[11px] tracking-wider text-[#758194]">
                  <th className="py-3 pr-4 font-normal">
                    {t.catalog.headers.source}
                  </th>
                  <th className="py-3 px-4 font-normal">
                    {t.catalog.headers.class}
                  </th>
                  <th className="py-3 px-4 font-normal">
                    {t.catalog.headers.mass}
                  </th>
                  <th className="py-3 px-4 font-normal">
                    {t.catalog.headers.spin}
                  </th>
                  <th className="py-3 px-4 font-normal">
                    {t.catalog.headers.inclination}
                  </th>
                  <th className="py-3 pl-4 font-normal text-right">
                    {t.catalog.headers.shadow}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#273344]/70 text-[13px]">
                {filteredTargets.map((target) => {
                  const isSelected = inspectedTarget.id === target.id;
                  const isLoaded = activeTargetId === target.id;
                  const localizedTarget = t.catalog.targets[target.id];
                  return (
                    <tr
                      key={target.id}
                      onClick={() => setSelectedId(target.id)}
                      data-anim="cat-row"
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-[#101827] text-[#F0EEE9]'
                          : 'text-[#A6AFBC] hover:bg-[#101827]/50 hover:text-[#F0EEE9]'
                      }`}
                    >
                      <td className="py-3.5 pr-4 whitespace-nowrap">
                        <div className="font-serif text-[18px] text-[#F0EEE9]">
                          {localizedTarget.name}
                        </div>
                        <div className="font-mono text-[11px] text-[#758194]">
                          {localizedTarget.designation}
                          {isLoaded ? ` · ${t.catalog.activeInModel}` : ''}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap text-[#A6AFBC]">
                        {localizedTarget.categoryLabel}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap font-mono text-[12px] tabular-nums">
                        {target.massSolar}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap font-mono text-[12px] tabular-nums">
                        {target.spin >= 0
                          ? `+${target.spin.toFixed(2)}`
                          : target.spin.toFixed(2)}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap font-mono text-[12px] tabular-nums">
                        {target.inclination}°
                      </td>
                      <td className="py-3.5 pl-4 whitespace-nowrap font-mono text-[12px] tabular-nums text-right">
                        {target.angularShadow}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Selected Dossier Panel */}
          <aside
            data-anim="cat-dossier"
            className="lg:col-span-4 min-w-0 bg-[#101827] border border-[#273344] rounded-[3px] p-5 sm:p-6"
          >
            <div className="flex items-baseline justify-between gap-3 border-b border-[#273344] pb-4">
              <div>
                <p className="font-mono text-[11px] tracking-widest text-[#758194]">
                  {t.catalog.metadataLabel}
                </p>
                <h3 className="font-serif text-2xl text-[#F0EEE9] mt-1">
                  {inspectedCopy.name}
                </h3>
              </div>
              <span className="font-mono text-[11px] text-[#D5A36C]">
                {inspectedTarget.band}
              </span>
            </div>

            <dl className="divide-y divide-[#273344]/70 text-[13px] my-4">
              <div className="py-2.5 flex flex-wrap justify-between gap-2">
                <dt className="text-[#758194]">{t.catalog.coordinatesLabel}</dt>
                <dd className="font-mono text-[12px] text-[#F0EEE9] tabular-nums text-right">
                  {inspectedTarget.coordinates}
                </dd>
              </div>
              <div className="py-2.5 flex flex-wrap justify-between gap-2">
                <dt className="text-[#758194]">{t.catalog.distanceLabel}</dt>
                <dd className="font-mono text-[12px] text-[#F0EEE9] tabular-nums">
                  {inspectedTarget.distance}
                </dd>
              </div>
              <div className="py-2.5 flex flex-wrap justify-between gap-2">
                <dt className="text-[#758194]">{t.catalog.epochLabel}</dt>
                <dd className="font-mono text-[12px] text-[#F0EEE9]">
                  {inspectedTarget.epoch}
                </dd>
              </div>
              <div className="py-2.5 flex flex-wrap justify-between gap-2">
                <dt className="text-[#758194]">{t.catalog.accretionLabel}</dt>
                <dd className="font-mono text-[12px] text-[#F0EEE9] tabular-nums">
                  {inspectedTarget.accretionRate.toFixed(2)} Ṁ_Edd
                </dd>
              </div>
            </dl>

            <p className="text-[13px] leading-[1.65] text-[#A6AFBC] mb-6">
              {inspectedCopy.notes}
            </p>

            <button
              type="button"
              onClick={() => onSelectTarget(inspectedTarget)}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13px] font-medium bg-[#F0EEE9] text-[#090E17] rounded-[3px] border border-[#F0EEE9] hover:bg-[#DEDBD3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.catalog.loadTargetBtn}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
};
