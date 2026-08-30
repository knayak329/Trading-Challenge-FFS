import { Barlow_Condensed, Inter } from "next/font/google";

const headingFont = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function Home() {
  return (
    <main
      className={`${bodyFont.className} min-h-screen bg-[#F5F3EE] text-[#1E2933]`}
    >
      {/* University Bar */}
      <div className="bg-[#750014] text-white">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] md:px-10">
          <span>Fordham University</span>
          <span className="hidden md:block">
            Gabelli School of Business
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="border-b border-[#D8D4CC] bg-[#F5F3EE]">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 md:px-10">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center border border-[#750014] text-sm font-bold tracking-tight text-[#750014]">
              FFS
            </div>

            <div>
              <div className="text-[15px] font-bold tracking-tight text-[#750014]">
                Fordham Finance Society
              </div>

              <div className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-[#5A6675]">
                Investment Management Challenge
              </div>
            </div>
          </div>

          <button className="border border-[#750014] bg-[#750014] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-[#5B0010]">
            Member Login
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#D8D4CC] bg-[#F5F3EE]">
        <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
          <div className="max-w-5xl">
            <div className="mb-8 flex items-center gap-4">
              <div className="h-[2px] w-12 bg-[#750014]" />

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#750014]">
                Fordham Finance Society
              </p>
            </div>

            <h1
              className={`${headingFont.className} text-[76px] font-bold uppercase leading-[0.82] tracking-[-0.025em] text-[#1E2933] md:text-[110px] lg:text-[132px]`}
            >
              $100 Million.
              <br />
              One Portfolio.
              <br />
              Fourteen Days.
            </h1>

            <div className="mt-10 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-[1fr_280px]">
              <p className="max-w-2xl text-[17px] leading-8 text-[#5A6675]">
                A 14-day investment management challenge designed to test how
                you allocate capital, manage risk, adapt to changing markets,
                and defend your decisions.
              </p>

              <div className="border-l border-[#C9C5BD] pl-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#750014]">
                  The Challenge
                </p>

                <p className="mt-3 text-sm leading-6 text-[#5A6675]">
                  Build. Adapt. Defend.
                  <br />
                  Your portfolio tells the story.
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <button className="bg-[#750014] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.1em] text-white transition hover:bg-[#5B0010]">
                Enter Challenge
              </button>

              <button className="border border-[#A9A59D] bg-transparent px-7 py-3.5 text-xs font-bold uppercase tracking-[0.1em] text-[#1E2933] transition hover:bg-white">
                View Rules
              </button>
            </div>
          </div>
        </div>

        {/* Decorative Market Element */}
        <div className="pointer-events-none absolute -right-24 top-0 hidden h-full w-[42%] overflow-hidden lg:block">
          <div className="absolute right-[-100px] top-16 h-[500px] w-[500px] rotate-12 border border-[#750014] opacity-[0.06]" />

          <div className="absolute right-[-30px] top-28 h-[420px] w-[420px] rotate-12 border border-[#750014] opacity-[0.07]" />

          <div className="absolute right-20 top-48 flex items-end gap-2 opacity-[0.08]">
            {[65, 100, 78, 125, 95, 145, 112, 170, 140, 190, 165, 215].map(
              (height, index) => (
                <div
                  key={index}
                  className="w-5 bg-[#750014]"
                  style={{ height: `${height}px` }}
                />
              ),
            )}
          </div>
        </div>
      </section>

      {/* Challenge Metrics */}
      <section className="border-b border-[#D8D4CC] bg-[#750014] text-white">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 md:grid-cols-3">
          <div className="border-b border-white/20 px-6 py-9 md:border-b-0 md:border-r md:px-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">
              Starting Capital
            </p>

            <p
              className={`${headingFont.className} mt-2 text-5xl font-bold uppercase tracking-tight`}
            >
              $100M
            </p>

            <p className="mt-2 text-xs text-white/60">
              Virtual portfolio capital
            </p>
          </div>

          <div className="border-b border-white/20 px-6 py-9 md:border-b-0 md:border-r md:px-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">
              Challenge Period
            </p>

            <p
              className={`${headingFont.className} mt-2 text-5xl font-bold uppercase tracking-tight`}
            >
              14 Days
            </p>

            <p className="mt-2 text-xs text-white/60">
              Two-week competition
            </p>
          </div>

          <div className="px-6 py-9 md:px-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">
              Objective
            </p>

            <p
              className={`${headingFont.className} mt-2 text-5xl font-bold uppercase tracking-tight`}
            >
              Invest.
            </p>

            <p className="mt-2 text-xs text-white/60">
              Adapt. Defend.
            </p>
          </div>
        </div>
      </section>

      {/* The Challenge */}
      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
        <div className="grid gap-16 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#750014]">
              The Challenge
            </p>

            <h2
              className={`${headingFont.className} mt-4 text-6xl font-bold uppercase leading-[0.9] tracking-tight text-[#1E2933] md:text-7xl`}
            >
              Think like
              <br />
              an investor.
            </h2>
          </div>

          <div>
            <p className="max-w-2xl text-xl leading-9 text-[#5A6675]">
              Teams receive a $100 million portfolio and an investor mandate.
              Over a 14-day challenge period, teams can buy, sell, and hold
              eligible assets during market hours while responding to changing
              market conditions.
            </p>

            <div className="mt-10 h-px w-full bg-[#D8D4CC]" />
          </div>
        </div>

        {/* Three Principles */}
        <div className="mt-20 grid border-t border-[#D8D4CC] md:grid-cols-3">
          {/* Build */}
          <div className="border-b border-[#D8D4CC] py-10 md:border-b-0 md:border-r md:pr-10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#750014]">01</span>

              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#5A6675]">
                Allocate
              </span>
            </div>

            <h3
              className={`${headingFont.className} mt-10 text-6xl font-bold uppercase tracking-tight text-[#1E2933]`}
            >
              Build
            </h3>

            <p className="mt-4 max-w-sm text-sm leading-7 text-[#5A6675]">
              Construct a portfolio around your team&apos;s investment
              mandate, risk tolerance, and objectives.
            </p>
          </div>

          {/* Adapt */}
          <div className="border-b border-[#D8D4CC] py-10 md:border-b-0 md:border-r md:px-10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#750014]">02</span>

              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#5A6675]">
                Manage
              </span>
            </div>

            <h3
              className={`${headingFont.className} mt-10 text-6xl font-bold uppercase tracking-tight text-[#1E2933]`}
            >
              Adapt
            </h3>

            <p className="mt-4 max-w-sm text-sm leading-7 text-[#5A6675]">
              Buy and sell throughout the 14-day challenge as markets move and
              your investment thesis evolves.
            </p>
          </div>

          {/* Defend */}
          <div className="py-10 md:pl-10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#750014]">03</span>

              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#5A6675]">
                Conviction
              </span>
            </div>

            <h3
              className={`${headingFont.className} mt-10 text-6xl font-bold uppercase tracking-tight text-[#1E2933]`}
            >
              Defend
            </h3>

            <p className="mt-4 max-w-sm text-sm leading-7 text-[#5A6675]">
              Explain the decisions that shaped your portfolio and defend your
              results at the end of the challenge.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#1E2933] text-white">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-10 px-6 py-20 md:flex-row md:items-end md:px-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B8BDC3]">
              Fordham Finance Society
            </p>

            <h2
              className={`${headingFont.className} mt-4 max-w-3xl text-6xl font-bold uppercase leading-[0.9] tracking-tight md:text-8xl`}
            >
              What will you
              <br />
              do with $100M?
            </h2>
          </div>

          <button className="w-fit bg-[#750014] px-7 py-4 text-xs font-bold uppercase tracking-[0.1em] text-white transition hover:bg-[#5B0010]">
            Enter Challenge
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#F5F3EE]">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <p className="text-sm font-bold text-[#750014]">
              Fordham Finance Society
            </p>

            <p className="mt-1 text-xs text-[#5A6675]">
              Gabelli School of Business
            </p>
          </div>

          <p className="text-xs text-[#5A6675]">
            $100M Investment Management Challenge
          </p>
        </div>
      </footer>
    </main>
  );
}