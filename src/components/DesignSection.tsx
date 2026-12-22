import { useState } from 'react';
import { SafeImage } from './SafeImage';

const ENCLOSURE_IMAGE = '/src/assets/images/feature_enclosure_detail_1797945024200.jpg';
const TWEETER_IMAGE = '/src/assets/images/feature_ribbon_tweeter_1797945024135.jpg';

type PlacementMode = 'free' | 'desk' | 'wall';

interface PlacementProfile {
  id: PlacementMode;
  label: string;
  adjustment: string;
  summary: string;
  curvePath: string;
}

const PLACEMENT_PROFILES: PlacementProfile[] = [
  {
    id: 'free',
    label: 'Free-Space Stands',
    adjustment: '0 dB low-shelf · Flat reference',
    summary:
      'Use this profile when monitors sit on steel stands at least 60 cm from rear and side walls for full near-field extension.',
    curvePath: 'M 20 82 L 95 72 C 130 70, 165 70, 210 70 L 340 70 C 375 70, 405 71, 440 73 L 480 80',
  },
  {
    id: 'desk',
    label: 'Desktop Surface',
    adjustment: '−2.5 dB @ 160 Hz · Desk reflection dip',
    summary:
      'Compensates for the mid-bass buildup caused by first reflections off wooden or composite studio desks without thinning vocals.',
    curvePath: 'M 20 82 L 95 73 C 125 73, 145 96, 175 96 C 205 96, 225 70, 265 70 L 340 70 C 375 70, 405 71, 440 73 L 480 80',
  },
  {
    id: 'wall',
    label: 'Near Wall',
    adjustment: '−4.0 dB low-shelf below 180 Hz',
    summary:
      'Attenuates boundary reinforcement when monitors must sit within 25 cm of a rear wall in compact editing suites or apartments.',
    curvePath: 'M 20 112 C 65 104, 115 84, 175 71 L 340 70 C 375 70, 405 71, 440 73 L 480 80',
  },
];

export function DesignSection() {
  const [selectedMode, setSelectedMode] = useState<PlacementMode>('free');
  const activeProfile =
    PLACEMENT_PROFILES.find((p) => p.id === selectedMode) ?? PLACEMENT_PROFILES[0];

  return (
    <section
      id="design"
      className="w-full py-16 sm:py-24 border-t border-[#DDE2E8] bg-[#FFFFFF] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-sm font-medium text-[#1D4ED8] mb-3">Acoustic Design</p>
          <h2 className="font-display font-bold tracking-[-0.025em] leading-[1.15] text-[#111827] text-balance text-[clamp(1.85rem,3.2vw,2.65rem)]">
            Every surface serves the signal path.
          </h2>
          <p className="mt-4 text-base leading-[1.65] text-[#4B5563]">
            Rather than dressing up wood-composite boxes, we mill Field One from recycled 6061
            aluminum and align each driver pair before it leaves our bench.
          </p>
        </div>

        {/* Asymmetric 12-column Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Card 01: Wide Machined Enclosure */}
          <article className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-[#DDE2E8] bg-[#F7F8FA] overflow-hidden">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEF1F4] border-b border-[#DDE2E8]">
              <SafeImage
                src={ENCLOSURE_IMAGE}
                alt="Close-up view of the CNC-machined chamfered silver aluminum corner and matte black acoustic mesh grille"
                fallbackLabel="CNC-Machined 6061 Aluminum Enclosure"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="p-6 sm:p-8 flex flex-col gap-3">
              <h3 className="font-display text-xl sm:text-[22px] font-semibold tracking-tight text-[#111827]">
                01. Rigid Aluminum Enclosure
              </h3>
              <p className="text-[15px] sm:text-base leading-[1.65] text-[#4B5563] max-w-[58ch]">
                Eight-millimeter CNC-machined walls remove cabinet resonance that smears snare
                transients and low-mid clarity. Chamfered front edges soften early diffraction
                around the acoustic grille.
              </p>
              <p className="pt-2 text-xs sm:text-[13px] text-[#6B7280] font-mono-tabular">
                6061-T6 bead-blasted billet · Internal volume 4.8 L · Sealed rear brace
              </p>
            </div>
          </article>

          {/* Card 02: Vertical Ribbon Waveguide */}
          <article className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#DDE2E8] bg-[#F7F8FA] overflow-hidden">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#171E29] border-b border-[#DDE2E8]">
              <SafeImage
                src={TWEETER_IMAGE}
                alt="Precision silver ribbon tweeter seated inside a sculpted matte graphite waveguide baffle"
                fallbackLabel="Machined Ribbon Tweeter Waveguide"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="p-6 sm:p-8 flex flex-col gap-3">
              <h3 className="font-display text-xl sm:text-[22px] font-semibold tracking-tight text-[#111827]">
                02. Ribbon Tweeter Waveguide
              </h3>
              <p className="text-[15px] sm:text-base leading-[1.65] text-[#4B5563]">
                An ultra-light pleated aluminum ribbon sits inside a deep milled waveguide for
                wide horizontal dispersion and crisp imaging across the entire desk width.
              </p>
              <p className="pt-2 text-xs sm:text-[13px] text-[#6B7280] font-mono-tabular">
                Crossover 2.4 kHz · 110° horizontal dispersion
              </p>
            </div>
          </article>

          {/* Card 03: Full-Width Interactive Room Calibration Panel */}
          <article className="lg:col-span-12 rounded-xl border border-[#DDE2E8] bg-[#F7F8FA] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <h3 className="font-display text-xl sm:text-[22px] font-semibold tracking-tight text-[#111827]">
                03. Room-Tuned Acoustic Profiles
              </h3>
              <p className="text-[15px] sm:text-base leading-[1.65] text-[#4B5563]">
                Small workspaces shape bass differently depending on desk depth and wall distance.
                Select a placement position on the rear panel to match the filter curve to your
                room.
              </p>

              {/* Interactive segmented selector */}
              <div
                role="tablist"
                aria-label="Monitor placement modes"
                className="flex flex-wrap gap-2 pt-2"
              >
                {PLACEMENT_PROFILES.map((profile) => {
                  const isActive = profile.id === selectedMode;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedMode(profile.id)}
                      className={`min-h-[40px] px-4 py-2 text-sm font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                        isActive
                          ? 'bg-[#111827] text-white border-[#111827]'
                          : 'bg-white text-[#4B5563] border-[#DDE2E8] hover:text-[#111827] hover:border-[#9CA3AF]'
                      }`}
                    >
                      {profile.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clean Illustrative Acoustic Filter Response SVG */}
            <div className="lg:col-span-7 bg-white border border-[#DDE2E8] rounded-lg p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#EEF1F4]">
                <span className="text-sm font-semibold text-[#111827]">
                  {activeProfile.label}
                </span>
                <span className="font-mono-tabular text-xs sm:text-[13px] text-[#1D4ED8]">
                  {activeProfile.adjustment}
                </span>
              </div>

              <svg
                viewBox="0 0 500 150"
                className="w-full h-auto mt-4"
                role="img"
                aria-label={`Illustrative frequency correction curve for ${activeProfile.label}`}
              >
                {/* Reference horizontal grid lines */}
                <line x1="20" y1="35" x2="480" y2="35" stroke="#EEF1F4" strokeWidth="1" />
                <line
                  x1="20"
                  y1="70"
                  x2="480"
                  y2="70"
                  stroke="#DDE2E8"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <line x1="20" y1="105" x2="480" y2="105" stroke="#EEF1F4" strokeWidth="1" />

                {/* Axis labels */}
                <text x="20" y="29" fill="#6B7280" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  +3 dB
                </text>
                <text x="20" y="64" fill="#6B7280" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  0 dB
                </text>
                <text x="20" y="119" fill="#6B7280" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  −6 dB
                </text>

                {/* Active EQ curve */}
                <path
                  d={activeProfile.curvePath}
                  fill="none"
                  stroke="#1D4ED8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-all duration-200"
                />

                {/* Frequency labels */}
                <text x="20" y="142" fill="#6B7280" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  40 Hz
                </text>
                <text x="155" y="142" fill="#6B7280" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  160 Hz
                </text>
                <text x="280" y="142" fill="#6B7280" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  1 kHz
                </text>
                <text x="440" y="142" fill="#6B7280" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  20 kHz
                </text>
              </svg>

              <p className="mt-4 text-sm leading-[1.6] text-[#4B5563]">
                {activeProfile.summary}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
