import React, { useMemo, useState } from 'react';
import { useI18n } from '../i18n/I18nContext';
import {
  SimulationParams,
  computeEmissivityProfile,
  computeIscoRadius,
  computeSpectralLineProfile,
} from '../lib/relativity';

interface SpectralChartsProps {
  params: SimulationParams;
}

export const SpectralCharts: React.FC<SpectralChartsProps> = ({ params }) => {
  const { t } = useI18n();
  const [radialHoverIdx, setRadialHoverIdx] = useState<number | null>(null);
  const [specHoverIdx, setSpecHoverIdx] = useState<number | null>(null);

  const radialData = useMemo(
    () => computeEmissivityProfile(params.spin, params.accretionRate),
    [params.spin, params.accretionRate]
  );

  const spectralData = useMemo(
    () => computeSpectralLineProfile(params.spin, params.inclination),
    [params.spin, params.inclination]
  );

  const rIsco = useMemo(() => computeIscoRadius(params.spin), [params.spin]);

  const w = 520;
  const h = 190;
  const pad = { top: 18, right: 16, bottom: 30, left: 42 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;

  const radialPaths = useMemo(() => {
    const xMap = (r: number) => pad.left + ((r - 1) / 23) * plotW;
    const yMap = (v: number) => pad.top + (1 - v) * plotH;

    let fluxD = '';
    let tempD = '';
    radialData.forEach((pt, idx) => {
      const x = xMap(pt.r).toFixed(1);
      const yF = yMap(pt.emissivity).toFixed(1);
      const yT = yMap(pt.temperature).toFixed(1);
      fluxD += `${idx === 0 ? 'M' : 'L'}${x},${yF} `;
      tempD += `${idx === 0 ? 'M' : 'L'}${x},${yT} `;
    });

    const firstX = xMap(radialData[0]?.r ?? rIsco).toFixed(1);
    const lastX = xMap(radialData[radialData.length - 1]?.r ?? 24).toFixed(1);
    const areaD = `${fluxD} L${lastX},${pad.top + plotH} L${firstX},${pad.top + plotH} Z`;

    return { fluxD, tempD, areaD, xMap, yMap };
  }, [radialData, rIsco, plotW, plotH, pad.left, pad.top]);

  const spectralPaths = useMemo(() => {
    const xMap = (e: number) => pad.left + ((e - 0.45) / 0.9) * plotW;
    const yMap = (v: number) => pad.top + (1 - v) * plotH;

    let lineD = '';
    spectralData.forEach((pt, idx) => {
      const x = xMap(pt.energyRatio).toFixed(1);
      const y = yMap(pt.flux).toFixed(1);
      lineD += `${idx === 0 ? 'M' : 'L'}${x},${y} `;
    });

    const areaD = `${lineD} L${xMap(1.35).toFixed(1)},${pad.top + plotH} L${xMap(0.45).toFixed(1)},${pad.top + plotH} Z`;
    return { lineD, areaD, xMap, yMap };
  }, [spectralData, plotW, plotH, pad.left, pad.top]);

  const activeRadialPt =
    radialHoverIdx !== null ? radialData[radialHoverIdx] : null;
  const activeSpecPt =
    specHoverIdx !== null ? spectralData[specHoverIdx] : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
      {/* Chart 1: Radial Emissivity Profile */}
      <div
        data-anim="chart-card"
        className="bg-[#101827] border border-[#273344] rounded-[3px] p-4 sm:p-5 min-w-0"
      >
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-4 mb-3">
          <div>
            <p className="font-mono text-[11px] tracking-widest text-[#758194]">
              {t.observatory.charts.radialKicker}
            </p>
            <h3 className="font-serif text-xl text-[#F0EEE9] mt-0.5">
              {t.observatory.charts.radialTitle} <span className="italic">F(r)</span>
            </h3>
          </div>
          <div className="font-mono text-[11px] text-[#A6AFBC] tabular-nums sm:text-right">
            {activeRadialPt ? (
              <span>
                r = {activeRadialPt.r.toFixed(2)} r_g · F ={' '}
                {(activeRadialPt.emissivity * 100).toFixed(1)}%
              </span>
            ) : (
              <span>r_ISCO = {rIsco.toFixed(2)} r_g</span>
            )}
          </div>
        </div>

        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="w-full h-auto overflow-visible select-none cursor-crosshair"
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const relX = ((e.clientX - rect.left) / rect.width) * w;
            const r = 1 + ((relX - pad.left) / plotW) * 23;
            let bestIdx = 0;
            let bestDiff = Infinity;
            radialData.forEach((pt, idx) => {
              const d = Math.abs(pt.r - r);
              if (d < bestDiff) {
                bestDiff = d;
                bestIdx = idx;
              }
            });
            setRadialHoverIdx(bestIdx);
          }}
          onPointerLeave={() => setRadialHoverIdx(null)}
        >
          {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
            const y = pad.top + (1 - tick) * plotH;
            return (
              <line
                key={tick}
                x1={pad.left}
                x2={pad.left + plotW}
                y1={y}
                y2={y}
                stroke="#273344"
                strokeWidth="0.75"
              />
            );
          })}
          {[5, 10, 15, 20].map((rTick) => {
            const x = radialPaths.xMap(rTick);
            return (
              <g key={rTick}>
                <line
                  x1={x}
                  x2={x}
                  y1={pad.top}
                  y2={pad.top + plotH}
                  stroke="#273344"
                  strokeWidth="0.75"
                  strokeDasharray="2 3"
                />
                <text
                  x={x}
                  y={h - 8}
                  textAnchor="middle"
                  className="fill-[#758194] text-[9px] font-mono"
                >
                  {rTick} r_g
                </text>
              </g>
            );
          })}

          <text
            x={pad.left - 8}
            y={pad.top + 4}
            textAnchor="end"
            className="fill-[#758194] text-[9px] font-mono"
          >
            1.0
          </text>
          <text
            x={pad.left - 8}
            y={pad.top + plotH}
            textAnchor="end"
            className="fill-[#758194] text-[9px] font-mono"
          >
            0.0
          </text>

          <line
            x1={radialPaths.xMap(rIsco)}
            x2={radialPaths.xMap(rIsco)}
            y1={pad.top}
            y2={pad.top + plotH}
            stroke="#829FCB"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          <path d={radialPaths.areaD} fill="#D5A36C" fillOpacity="0.1" />
          <path
            d={radialPaths.tempD}
            fill="none"
            stroke="#829FCB"
            strokeWidth="1.25"
            strokeDasharray="4 3"
          />
          <path
            d={radialPaths.fluxD}
            fill="none"
            stroke="#D5A36C"
            strokeWidth="1.75"
          />

          {activeRadialPt && (
            <g>
              <line
                x1={radialPaths.xMap(activeRadialPt.r)}
                x2={radialPaths.xMap(activeRadialPt.r)}
                y1={pad.top}
                y2={pad.top + plotH}
                stroke="#F0EEE9"
                strokeOpacity="0.4"
                strokeWidth="1"
              />
              <circle
                cx={radialPaths.xMap(activeRadialPt.r)}
                cy={radialPaths.yMap(activeRadialPt.emissivity)}
                r="3.2"
                fill="#D5A36C"
                stroke="#090E17"
                strokeWidth="1"
              />
            </g>
          )}
        </svg>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 mt-2 text-[11px] font-mono text-[#758194]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-[#D5A36C]" />
            {t.observatory.charts.radialFluxLegend}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 border-t border-dashed border-[#829FCB]" />
            {t.observatory.charts.radialTempLegend}
          </span>
        </div>
      </div>

      {/* Chart 2: Relativistic Broadened Line Profile */}
      <div
        data-anim="chart-card"
        className="bg-[#101827] border border-[#273344] rounded-[3px] p-4 sm:p-5 min-w-0"
      >
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-4 mb-3">
          <div>
            <p className="font-mono text-[11px] tracking-widest text-[#758194]">
              {t.observatory.charts.spectralKicker}
            </p>
            <h3 className="font-serif text-xl text-[#F0EEE9] mt-0.5">
              {t.observatory.charts.spectralTitle}{' '}
              <span className="italic">E / E₀</span>
            </h3>
          </div>
          <div className="font-mono text-[11px] text-[#A6AFBC] tabular-nums sm:text-right">
            {activeSpecPt ? (
              <span>
                E/E₀ = {activeSpecPt.energyRatio.toFixed(2)} · I ={' '}
                {(activeSpecPt.flux * 100).toFixed(1)}%
              </span>
            ) : (
              <span>
                i = {params.inclination}° {t.observatory.charts.spectralAsymmetry}
              </span>
            )}
          </div>
        </div>

        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="w-full h-auto overflow-visible select-none cursor-crosshair"
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const relX = ((e.clientX - rect.left) / rect.width) * w;
            const eRatio = 0.45 + ((relX - pad.left) / plotW) * 0.9;
            let bestIdx = 0;
            let bestDiff = Infinity;
            spectralData.forEach((pt, idx) => {
              const d = Math.abs(pt.energyRatio - eRatio);
              if (d < bestDiff) {
                bestDiff = d;
                bestIdx = idx;
              }
            });
            setSpecHoverIdx(bestIdx);
          }}
          onPointerLeave={() => setSpecHoverIdx(null)}
        >
          {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
            const y = pad.top + (1 - tick) * plotH;
            return (
              <line
                key={tick}
                x1={pad.left}
                x2={pad.left + plotW}
                y1={y}
                y2={y}
                stroke="#273344"
                strokeWidth="0.75"
              />
            );
          })}

          {[0.6, 0.8, 1.0, 1.2].map((eTick) => {
            const x = spectralPaths.xMap(eTick);
            return (
              <g key={eTick}>
                <line
                  x1={x}
                  x2={x}
                  y1={pad.top}
                  y2={pad.top + plotH}
                  stroke={eTick === 1.0 ? '#758194' : '#273344'}
                  strokeWidth="0.75"
                  strokeDasharray={eTick === 1.0 ? '4 2' : '2 3'}
                />
                <text
                  x={x}
                  y={h - 8}
                  textAnchor="middle"
                  className="fill-[#758194] text-[9px] font-mono"
                >
                  {eTick.toFixed(1)}
                </text>
              </g>
            );
          })}

          <text
            x={pad.left - 8}
            y={pad.top + 4}
            textAnchor="end"
            className="fill-[#758194] text-[9px] font-mono"
          >
            1.0
          </text>
          <text
            x={pad.left - 8}
            y={pad.top + plotH}
            textAnchor="end"
            className="fill-[#758194] text-[9px] font-mono"
          >
            0.0
          </text>

          <path d={spectralPaths.areaD} fill="#76C9C5" fillOpacity="0.1" />
          <path
            d={spectralPaths.lineD}
            fill="none"
            stroke="#76C9C5"
            strokeWidth="1.75"
          />

          {activeSpecPt && (
            <g>
              <line
                x1={spectralPaths.xMap(activeSpecPt.energyRatio)}
                x2={spectralPaths.xMap(activeSpecPt.energyRatio)}
                y1={pad.top}
                y2={pad.top + plotH}
                stroke="#F0EEE9"
                strokeOpacity="0.4"
                strokeWidth="1"
              />
              <circle
                cx={spectralPaths.xMap(activeSpecPt.energyRatio)}
                cy={spectralPaths.yMap(activeSpecPt.flux)}
                r="3.2"
                fill="#76C9C5"
                stroke="#090E17"
                strokeWidth="1"
              />
            </g>
          )}
        </svg>

        <div className="flex items-center justify-between gap-4 mt-2 text-[11px] font-mono text-[#758194]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-[#76C9C5]" />
            {t.observatory.charts.spectralLegend}
          </span>
          <span>{t.observatory.charts.spectralRest}</span>
        </div>
      </div>
    </div>
  );
};
