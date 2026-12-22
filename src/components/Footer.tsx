export function Footer() {
  return (
    <footer className="w-full bg-white border-t border-[#DDE2E8] py-14 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#EEF1F4]">
          {/* Brand summary */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-[#111827] w-fit"
            >
              Bramwell Audio
            </a>
            <p className="text-sm leading-[1.65] text-[#6B7280] max-w-[38ch]">
              Precision near-field reference monitors machined and calibrated in small batches for
              honest listening.
            </p>
          </div>

          {/* Navigation mirror */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-[#111827]">Explore</h3>
            <ul className="flex flex-col gap-2.5 text-sm text-[#6B7280]">
              <li>
                <a href="#design" className="hover:text-[#111827] transition-colors">
                  Design
                </a>
              </li>
              <li>
                <a href="#specs" className="hover:text-[#111827] transition-colors">
                  Specifications
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#111827] transition-colors">
                  Workshop
                </a>
              </li>
              <li>
                <a href="#listening" className="hover:text-[#111827] transition-colors">
                  Testimonials
                </a>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-[#111827]">Contact</h3>
            <ul className="flex flex-col gap-2.5 text-sm text-[#6B7280]">
              <li>
                <a
                  href="mailto:hello@bramwellaudio.com"
                  className="hover:text-[#111827] transition-colors"
                >
                  hello@bramwellaudio.com
                </a>
              </li>
              <li className="font-mono-tabular">+1 (503) 555-0194</li>
              <li>412 SE Alder St, Suite 2B</li>
              <li>Portland, OR 97214</li>
            </ul>
          </div>

          {/* Social links */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-[#111827]">Connect</h3>
            <ul className="flex flex-col gap-2.5 text-sm text-[#6B7280]">
              <li>
                <a
                  href="#reserve"
                  className="hover:text-[#111827] transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="#reserve"
                  className="hover:text-[#111827] transition-colors"
                >
                  YouTube
                </a>
              </li>
              <li>
                <a
                  href="#reserve"
                  className="hover:text-[#111827] transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="#reserve"
                  className="hover:text-[#111827] transition-colors"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom legal line */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-[13px] text-[#6B7280]">
          <p>© 2026 Bramwell Audio. All rights reserved.</p>
          <p>Sample landing page built with semantic HTML5 and responsive CSS.</p>
        </div>
      </div>
    </footer>
  );
}
