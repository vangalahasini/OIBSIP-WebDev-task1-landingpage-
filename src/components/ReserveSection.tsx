import { useState, type FormEvent } from 'react';
import { Check, AlertCircle } from 'lucide-react';

type FinishOption = 'Anodized Silver' | 'Matte Graphite';

export function ReserveSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [finish, setFinish] = useState<FinishOption>('Anodized Silver');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setFinish('Anodized Silver');
    setError(null);
  };

  return (
    <section
      id="reserve"
      className="w-full py-16 sm:py-24 bg-[#F7F8FA] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="rounded-xl border border-[#DDE2E8] bg-white p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <p className="text-sm font-medium text-[#1D4ED8]">Batch Reservation</p>
            <h2 className="font-display font-bold tracking-[-0.025em] leading-[1.15] text-[#111827] text-balance text-[clamp(1.8rem,3vw,2.4rem)]">
              Request allocation in our next studio build.
            </h2>
            <p className="text-[15px] sm:text-base leading-[1.65] text-[#4B5563] max-w-[48ch]">
              No deposit is required to join the waitlist. We email build slot confirmations two
              weeks before machining begins, along with a 30-day in-room audition option.
            </p>
            <p className="pt-2 text-xs sm:text-[13px] text-[#6B7280] font-mono-tabular">
              $2,480 per matched pair · Ships insured from Portland, OR
            </p>
          </div>

          <div className="lg:col-span-6">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-lg border border-[#DDE2E8] bg-[#F7F8FA] p-6 sm:p-8 flex flex-col items-start gap-4"
              >
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#111827]">
                  <Check className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                  <span>Reservation Request Recorded</span>
                </div>
                <p className="text-[15px] leading-[1.6] text-[#4B5563]">
                  Thanks, <span className="font-medium text-[#111827]">{name.trim()}</span>. We
                  logged your interest in a Field One pair ({finish}) under{' '}
                  <span className="font-medium text-[#111827]">{email.trim()}</span>. This is a
                  static showcase form, so no email has been sent.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-2 inline-flex items-center justify-center min-h-[40px] px-4 py-2 text-sm font-medium text-[#111827] bg-white border border-[#DDE2E8] hover:bg-[#EEF1F4] rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="reserve-name" className="text-sm font-medium text-[#111827]">
                    Full Name
                  </label>
                  <input
                    id="reserve-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Jordan Patel"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-[15px] text-[#111827] bg-[#F7F8FA] border border-[#DDE2E8] rounded-lg placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="reserve-email" className="text-sm font-medium text-[#111827]">
                    Email Address
                  </label>
                  <input
                    id="reserve-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="jordan@studioexample.com"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-[15px] text-[#111827] bg-[#F7F8FA] border border-[#DDE2E8] rounded-lg placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 transition-colors"
                  />
                </div>

                <fieldset className="flex flex-col gap-2">
                  <legend className="text-sm font-medium text-[#111827] mb-1">
                    Preferred Finish
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(['Anodized Silver', 'Matte Graphite'] as const).map((option) => {
                      const active = finish === option;
                      return (
                        <label
                          key={option}
                          className={`flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-lg border text-sm font-medium cursor-pointer transition-colors duration-150 ${
                            active
                              ? 'border-[#111827] bg-[#111827] text-white'
                              : 'border-[#DDE2E8] bg-[#F7F8FA] text-[#4B5563] hover:text-[#111827] hover:border-[#9CA3AF]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="finish"
                            value={option}
                            checked={active}
                            onChange={() => setFinish(option)}
                            className="sr-only"
                          />
                          {option}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {error && (
                  <p
                    role="alert"
                    className="flex items-center gap-2 text-sm text-[#B91C1C]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-1 inline-flex items-center justify-center min-h-[46px] px-6 py-3 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  Request Build Slot
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
