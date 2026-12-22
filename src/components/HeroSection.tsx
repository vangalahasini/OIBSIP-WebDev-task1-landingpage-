import { ArrowRight } from 'lucide-react';
import { SafeImage } from './SafeImage';

const HERO_IMAGE = '/src/assets/images/hero_bramwell_monitors_1797945024155.jpg';

const KEY_METRICS = [
  { value: '38 Hz – 28 kHz', label: 'Frequency range (−3 dB)' },
  { value: '±1.2 dB', label: 'On-axis linearity' },
  { value: '180 W', label: 'Bi-amplified Class-D per monitor' },
  { value: '5 Years', label: 'Workshop service warranty' },
];

export function HeroSection() {
  return (
    <section id="top" className="w-full pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Top Editorial Intro Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#4B5563] mb-4">
              Bramwell Audio · Field One · Portland Workshop
            </p>
            <h1 className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-[#111827] text-balance text-[clamp(2.35rem,4.6vw,3.95rem)]">
              Honest sound for compact rooms.
            </h1>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <p className="text-base sm:text-[17px] leading-[1.65] text-[#4B5563] max-w-[46ch]">
              Field One is an active two-way reference monitor machined from solid aluminum. Built
              for mix engineers, film editors, and careful home listeners who need uncolored detail
              at arm’s length.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#reserve"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                Reserve a Pair
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#specs"
                className="inline-flex items-center min-h-[44px] text-sm font-medium text-[#111827] hover:text-[#1D4ED8] underline underline-offset-4 decoration-[#DDE2E8] hover:decoration-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
              >
                View Specifications
              </a>
            </div>
          </div>
        </div>

        {/* Dominant 16:9 Product Photograph */}
        <figure className="w-full overflow-hidden rounded-xl border border-[#DDE2E8] bg-[#EEF1F4]">
          <div className="aspect-[16/9] w-full">
            <SafeImage
              src={HERO_IMAGE}
              alt="A pair of Bramwell Field One anodized silver aluminum desktop reference monitors flanking a display on a pale ash desk"
              fallbackLabel="Bramwell Field One — Desktop Reference Pair"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </figure>

        {/* Full-Width 4-Column Acoustic Summary Strip */}
        <dl className="mt-10 sm:mt-12 pt-8 pb-8 border-y border-[#DDE2E8] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {KEY_METRICS.map((item) => (
            <div key={item.label} className="flex flex-col gap-1.5">
              <dt className="text-xs sm:text-[13px] font-medium text-[#6B7280] order-2">
                {item.label}
              </dt>
              <dd className="font-mono-tabular text-xl sm:text-2xl font-medium tracking-tight text-[#111827] order-1">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
