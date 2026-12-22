const TESTIMONIALS = [
  {
    quote:
      'Low-end translation was the main reason I swapped out our older two-way pair. On the Field Ones, mixes built in our small edit suite now hold up immediately on cinema arrays.',
    author: 'Nadia Kowalski',
    role: 'Re-Recording Mixer',
    organization: 'Northline Post, Seattle',
  },
  {
    quote:
      'Most compact monitors exaggerate the upper treble to sound impressive in the first minute. These stay calm over eight-hour mastering sessions and expose subtle vocal sibilance right away.',
    author: 'David Okafor',
    role: 'Mastering Engineer',
    organization: 'Alder Room Audio, Toronto',
  },
  {
    quote:
      'We put a pair on our main architecture desk for both video reviews and evening records. Even seated off-axis between two monitors, the stereo image stays locked in the center.',
    author: 'Claire Deschamps',
    role: 'Principal Architect',
    organization: 'Deschamps + Partners, Vancouver',
  },
];

export function AboutTestimonialsSection() {
  return (
    <>
      {/* About Workshop Section */}
      <section
        id="about"
        className="w-full py-16 sm:py-24 bg-[#F7F8FA] border-b border-[#DDE2E8] scroll-mt-16"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#1D4ED8] mb-3">About Bramwell</p>
            <h2 className="font-display font-bold tracking-[-0.025em] leading-[1.15] text-[#111827] text-balance text-[clamp(1.85rem,3.2vw,2.65rem)]">
              Small batches machined and tuned under one roof.
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5 text-base leading-[1.7] text-[#4B5563]">
            <p>
              Founded in 2019 in Southeast Portland, Bramwell Audio builds near-field speakers
              without distributor markups or disposable plastic parts. Our enclosures are milled
              from regional recycled aluminum, assembled by hand, and serviced with modular
              internal electronics designed to last decades rather than product cycles.
            </p>
            <p>
              Every Field One monitor receives a 24-hour burn-in before being paired to its match
              by frequency response. If a driver or power board ever needs replacement years from
              now, we stock spare modules in-house and turn repairs around within five business
              days.
            </p>
            <div className="mt-4 pt-6 border-t border-[#DDE2E8] grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-mono-tabular text-xl font-medium text-[#111827]">6061-T6</p>
                <p className="mt-1 text-sm text-[#6B7280]">Recycled aluminum billet</p>
              </div>
              <div>
                <p className="font-mono-tabular text-xl font-medium text-[#111827]">±0.3 dB</p>
                <p className="mt-1 text-sm text-[#6B7280]">Matched pair tolerance</p>
              </div>
              <div>
                <p className="font-mono-tabular text-xl font-medium text-[#111827]">40 Pairs</p>
                <p className="mt-1 text-sm text-[#6B7280]">Built per monthly batch</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Listening / Attributable Testimonials Section */}
      <section
        id="listening"
        className="w-full py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#DDE2E8] scroll-mt-16"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#1D4ED8] mb-3">In Working Rooms</p>
            <h2 className="font-display font-bold tracking-[-0.025em] leading-[1.15] text-[#111827] text-balance text-[clamp(1.85rem,3vw,2.45rem)]">
              Notes from engineers and listeners.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.author}
                className="flex flex-col justify-between pt-6 border-t border-[#DDE2E8]"
              >
                <blockquote className="text-[15px] sm:text-base leading-[1.68] text-[#111827]">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 pt-4">
                  <p className="text-sm font-semibold text-[#111827]">{item.author}</p>
                  <p className="mt-0.5 text-xs sm:text-[13px] text-[#6B7280]">
                    {item.role} · {item.organization}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
