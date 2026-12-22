import { SafeImage } from './SafeImage';

const LISTENING_ROOM_IMAGE = '/src/assets/images/studio_listening_room_1797945024583.jpg';

const SPEC_GROUPS = [
  {
    category: 'Acoustic Performance',
    rows: [
      { label: 'Frequency Response (−3 dB)', value: '38 Hz – 28,000 Hz' },
      { label: 'On-Axis Linearity (100 Hz – 20 kHz)', value: '±1.2 dB' },
      { label: 'Pair Matching Tolerance', value: '±0.3 dB (individually swept)' },
      { label: 'Maximum SPL (pair at 1 m)', value: '108 dB peak' },
    ],
  },
  {
    category: 'Drivers & Amplification',
    rows: [
      { label: 'Low-Frequency Driver', value: '5.25" anodized cone, long-throw' },
      { label: 'High-Frequency Driver', value: 'Pleated aluminum ribbon in waveguide' },
      { label: 'Amplifier Power (per cabinet)', value: '120 W LF + 60 W HF Class-D' },
      { label: 'Crossover Frequency', value: '2,400 Hz linear-phase DSP' },
    ],
  },
  {
    category: 'Connectivity & Cabinet',
    rows: [
      { label: 'Analog Inputs', value: 'Balanced XLR & 1/4" TRS combo' },
      { label: 'Digital Input', value: 'USB-C (24-bit / 96 kHz) & Optical' },
      { label: 'Dimensions (W × H × D)', value: '176 × 284 × 212 mm' },
      { label: 'Weight (per monitor)', value: '6.4 kg' },
    ],
  },
];

export function SpecsSection() {
  return (
    <section
      id="specs"
      className="w-full py-16 sm:py-24 bg-[#0F141C] text-[#F1F5F9] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-12 sm:mb-16">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#60A5FA] mb-3 tracking-[0.01em]">
              Technical Specifications
            </p>
            <h2 className="font-display font-bold tracking-[-0.02em] leading-[1.15] text-white text-balance text-[clamp(1.85rem,3.2vw,2.65rem)]">
              Measured transparency, no guesswork.
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#CBD5E1] tracking-[0.01em]">
              Every matched pair ships with its printed anechoic sweep sheet signed by the
              technician who calibrated it in our Portland test chamber.
            </p>
            <dl className="mt-8 pt-6 border-t border-white/15 grid grid-cols-2 gap-6">
              <div>
                <dt className="text-xs text-[#94A3B8]">Pair Price (Direct)</dt>
                <dd className="mt-1 font-mono-tabular text-2xl font-medium text-white">$2,480</dd>
              </div>
              <div>
                <dt className="text-xs text-[#94A3B8]">Standard Finishes</dt>
                <dd className="mt-1 text-sm font-medium text-[#E2E8F0]">
                  Anodized Silver · Matte Graphite
                </dd>
              </div>
            </dl>
          </div>

          <figure className="lg:col-span-7 overflow-hidden rounded-xl border border-white/12 bg-[#171E29]">
            <div className="aspect-[16/9] w-full">
              <SafeImage
                src={LISTENING_ROOM_IMAGE}
                alt="Mastering and listening room with concrete acoustic walls, timber slats, and two Bramwell reference monitors on steel stands"
                fallbackLabel="Bramwell Field One in a treated mastering room"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </figure>
        </div>

        {/* Hairline-Ruled Specification Table Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {SPEC_GROUPS.map((group) => (
            <div key={group.category} className="flex flex-col">
              <h3 className="font-display text-base font-semibold text-white pb-4 border-b border-white/20 tracking-[0.01em]">
                {group.category}
              </h3>
              <dl className="divide-y divide-white/10">
                {group.rows.map((row) => (
                  <div key={row.label} className="py-4 flex flex-col gap-1">
                    <dt className="text-xs text-[#94A3B8]">{row.label}</dt>
                    <dd className="font-mono-tabular text-sm text-[#F1F5F9] tracking-[0.01em]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
