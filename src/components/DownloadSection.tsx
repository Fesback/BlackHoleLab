import React from 'react';
import { ArrowUpRight, Download, Lock } from 'lucide-react';
import { releaseConfig } from '../config/release';
import { useI18n } from '../i18n/I18nContext';
import { RoadmapItemStatus } from '../i18n/types';

function getRoadmapStatusTone(status: RoadmapItemStatus): string {
  switch (status) {
    case 'complete':
      return 'text-[#76C9C5]';
    case 'in-progress':
      return 'text-[#D5A36C]';
    case 'scheduled':
      return 'text-[#829FCB]';
    case 'pending':
    default:
      return 'text-[#758194]';
  }
}

export const DownloadSection: React.FC = () => {
  const { locale, t } = useI18n();
  const isAvailable = releaseConfig.status === 'available';
  const hasValidDownloadUrl = Boolean(releaseConfig.downloadUrl);

  return (
    <section
      id="download"
      className="py-16 sm:py-20 lg:py-28 border-t border-[#273344]"
    >
      <div className="max-w-[1280px] 2xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 sm:mb-14" data-anim="section-header">
          <p className="font-mono text-[11px] tracking-[0.16em] text-[#758194] mb-3">
            {t.download.kicker}
          </p>
          <h2 className="font-serif text-[clamp(1.9rem,3.6vw,3rem)] text-[#F0EEE9] leading-[1.08] max-w-2xl text-balance">
            {t.download.titlePrefix}{' '}
            <span className="italic">{t.download.titleItalic}</span>
          </h2>
        </div>

        {/* Main Asymmetric 12-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7 Columns: Announcement, Release Panel & Action */}
          <div className="lg:col-span-7 min-w-0 space-y-8">
            <div className="space-y-4" data-anim="dl-intro">
              <p className="font-mono text-[12px] tracking-[0.14em] text-[#D5A36C]">
                {isAvailable
                  ? t.download.availableHeading
                  : t.download.comingSoonHeading}
              </p>
              <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#A6AFBC] max-w-2xl">
                {isAvailable ? t.download.availableBody : t.download.comingSoonBody}
              </p>
            </div>

            {/* Refined Release Specification Panel */}
            <div
              data-anim="dl-panel"
              className="bg-[#101827] border border-[#273344] rounded-[3px] p-5 sm:p-7"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-[#273344]">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[#758194]">
                    {t.download.releasePanelTitle}
                  </p>
                  <h3 className="font-serif text-2xl text-[#F0EEE9] mt-1">
                    {releaseConfig.appName}
                  </h3>
                </div>
                <span
                  className={`font-mono text-[11px] tracking-wider ${
                    isAvailable ? 'text-[#76C9C5]' : 'text-[#D5A36C]'
                  }`}
                >
                  {t.download.statusLabel}:{' '}
                  {isAvailable
                    ? t.download.statusAvailable
                    : t.download.statusComingSoon}
                </span>
              </div>

              {!isAvailable ? (
                <dl className="divide-y divide-[#273344]/70 text-[13px] my-4">
                  <div className="py-3 flex flex-wrap justify-between gap-2 sm:gap-4">
                    <dt className="text-[#758194]">{t.download.platformLabel}</dt>
                    <dd className="font-mono text-[12px] text-[#F0EEE9]">
                      {releaseConfig.runtimeStack[0]}
                    </dd>
                  </div>
                  <div className="py-3 flex flex-wrap justify-between gap-2 sm:gap-4">
                    <dt className="text-[#758194]">{t.download.architectureLabel}</dt>
                    <dd className="font-mono text-[12px] text-[#F0EEE9]">
                      {releaseConfig.runtimeStack[1]}
                    </dd>
                  </div>
                  <div className="py-3 flex flex-wrap justify-between gap-2 sm:gap-4">
                    <dt className="text-[#758194]">{t.download.graphicsApiLabel}</dt>
                    <dd className="font-mono text-[12px] text-[#76C9C5]">
                      {releaseConfig.runtimeStack[2]}
                    </dd>
                  </div>
                  <div className="py-3 flex flex-wrap justify-between gap-2 sm:gap-4">
                    <dt className="text-[#758194]">{t.download.statusLabel}</dt>
                    <dd className="font-mono text-[12px] text-[#D5A36C]">
                      {t.download.statusComingSoon}
                    </dd>
                  </div>
                  <div className="py-3 flex flex-wrap justify-between gap-2 sm:gap-4">
                    <dt className="text-[#758194]">
                      {t.download.expectedReleaseLabel}
                    </dt>
                    <dd className="font-mono text-[12px] text-[#A6AFBC]">
                      {releaseConfig.expectedReleaseDate[locale]}
                    </dd>
                  </div>
                </dl>
              ) : (
                <dl className="divide-y divide-[#273344]/70 text-[13px] my-4">
                  <div className="py-3 flex flex-wrap justify-between gap-2 sm:gap-4">
                    <dt className="text-[#758194]">{t.download.versionLabel}</dt>
                    <dd className="font-mono text-[12px] text-[#76C9C5] tabular-nums">
                      {releaseConfig.version ?? '—'}
                    </dd>
                  </div>
                  <div className="py-3 flex flex-wrap justify-between gap-2 sm:gap-4">
                    <dt className="text-[#758194]">{t.download.releaseDateLabel}</dt>
                    <dd className="font-mono text-[12px] text-[#F0EEE9] tabular-nums">
                      {releaseConfig.releaseDate ?? '—'}
                    </dd>
                  </div>
                  <div className="py-3 flex flex-wrap justify-between gap-2 sm:gap-4">
                    <dt className="text-[#758194]">{t.download.fileSizeLabel}</dt>
                    <dd className="font-mono text-[12px] text-[#F0EEE9] tabular-nums">
                      {releaseConfig.fileSize ?? '—'}
                    </dd>
                  </div>
                  <div className="py-3 flex flex-wrap justify-between gap-2 sm:gap-4">
                    <dt className="text-[#758194]">{t.download.osLabel}</dt>
                    <dd className="font-mono text-[12px] text-[#F0EEE9]">
                      {releaseConfig.operatingSystem[locale]}
                    </dd>
                  </div>
                </dl>
              )}

              {/* Minimum System Requirements */}
              <div className="pt-4 border-t border-[#273344]">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#758194] mb-3">
                  {t.download.requirementsLabel}
                </p>
                <ul className="space-y-1.5 text-[13px] text-[#A6AFBC]">
                  {releaseConfig.minimumRequirements[locale].map((req) => (
                    <li key={req} className="flex items-baseline gap-2.5">
                      <span
                        className="font-mono text-[11px] text-[#758194]"
                        aria-hidden="true"
                      >
                        —
                      </span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Bar */}
              <div className="mt-6 pt-5 border-t border-[#273344] flex flex-wrap items-center gap-4">
                {isAvailable && hasValidDownloadUrl ? (
                  <a
                    href={releaseConfig.downloadUrl ?? undefined}
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2.5 px-5 py-2.5 text-[13px] font-medium bg-[#F0EEE9] text-[#090E17] rounded-[3px] border border-[#F0EEE9] hover:bg-[#DEDBD3] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-4 h-4" />
                    <span>{t.download.downloadAvailableBtn}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="min-h-[44px] inline-flex items-center gap-2.5 px-5 py-2.5 text-[13px] font-medium bg-[#151F2E] text-[#758194] rounded-[3px] border border-[#273344] cursor-not-allowed whitespace-nowrap shrink-0"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>{t.download.downloadUnavailableBtn}</span>
                  </button>
                )}

                {isAvailable && releaseConfig.sourceCodeUrl && (
                  <a
                    href={releaseConfig.sourceCodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 text-[13px] font-medium bg-transparent text-[#F0EEE9] rounded-[3px] border border-[#273344] hover:bg-[#151F2E] hover:border-[#758194] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t.download.sourceCodeLink}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}

                {isAvailable && releaseConfig.releaseNotesUrl && (
                  <a
                    href={releaseConfig.releaseNotesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-[13px] text-[#A6AFBC] hover:text-[#F0EEE9] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t.download.releaseNotesLink}</span>
                  </a>
                )}
              </div>

              {!isAvailable && (
                <p className="mt-3 text-[12px] leading-relaxed text-[#758194]">
                  {t.download.downloadUnavailableHint}
                </p>
              )}
            </div>
          </div>

          {/* Right 5 Columns: Technical Roadmap & Distribution Architecture */}
          <div className="lg:col-span-5 min-w-0">
            <div className="border-t border-[#273344] pt-5">
              <div className="flex items-baseline justify-between gap-4 mb-5">
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#A6AFBC]">
                  {t.download.roadmapTitle}
                </span>
                <span className="font-mono text-[11px] text-[#758194]">
                  C++20 / GL 4.5
                </span>
              </div>

              <div className="divide-y divide-[#273344] border-y border-[#273344]">
                {t.download.roadmapMilestones.map((item) => (
                  <div
                    key={item.index}
                    data-anim="dl-milestone"
                    className="py-4"
                  >
                    <div className="flex items-baseline justify-between gap-4 mb-1.5">
                      <div className="flex items-baseline gap-3 min-w-0">
                        <span className="font-mono text-[11px] text-[#758194] tabular-nums shrink-0">
                          {item.index}
                        </span>
                        <h4 className="font-serif text-[18px] sm:text-[19px] text-[#F0EEE9]">
                          {item.title}
                        </h4>
                      </div>
                      <span
                        className={`font-mono text-[11px] whitespace-nowrap shrink-0 ${getRoadmapStatusTone(
                          item.status
                        )}`}
                      >
                        {t.download.roadmapStatusLabels[item.status]}
                      </span>
                    </div>
                    <p className="text-[13px] leading-[1.6] text-[#A6AFBC] pl-7">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-5 font-mono text-[11px] leading-relaxed text-[#758194]">
                {t.download.distributionNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
