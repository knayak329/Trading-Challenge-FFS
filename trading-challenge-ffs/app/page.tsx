export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f8fa] text-[#172033]">

      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">

          <div>
            <h1 className="text-lg font-bold tracking-tight">
              Fordham Finance Society
            </h1>

            <p className="text-xs text-gray-500">
              $100M Investment Management Challenge
            </p>
          </div>

          <button className="rounded-lg bg-[#172033] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#26344b]">
            Member Login
          </button>

        </div>
      </nav>


      {/* Hero */}
      <section className="mx-auto max-w-7xl px-8 py-28">

        <div className="max-w-4xl">

          <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            Fordham Finance Society
          </p>

          <h2 className="text-6xl font-bold leading-[1.05] tracking-tight md:text-7xl">

            $100 Million.
            <br />

            One Portfolio.
            <br />

            Ten Trading Days.

          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-600">

            Build and manage a $100 million portfolio while balancing
            performance, risk, and your investment mandate.

          </p>


          <div className="mt-10 flex gap-4">

            <button className="rounded-lg bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700">
              Enter Challenge
            </button>

            <button className="rounded-lg border border-gray-300 bg-white px-6 py-3.5 font-semibold transition hover:bg-gray-50">
              View Rules
            </button>

          </div>

        </div>

      </section>


      {/* Challenge Statistics */}
      <section className="border-y border-gray-200 bg-white">

        <div className="mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-3">

          <div className="border-b border-gray-200 px-8 py-10 md:border-b-0 md:border-r">

            <p className="text-sm font-medium text-gray-500">
              Starting Capital
            </p>

            <p className="mt-2 text-3xl font-bold">
              $100M
            </p>

          </div>


          <div className="border-b border-gray-200 px-8 py-10 md:border-b-0 md:border-r">

            <p className="text-sm font-medium text-gray-500">
              Trading Period
            </p>

            <p className="mt-2 text-3xl font-bold">
              10 Days
            </p>

          </div>


          <div className="px-8 py-10">

            <p className="text-sm font-medium text-gray-500">
              Challenge Objective
            </p>

            <p className="mt-2 text-3xl font-bold">
              Invest. Adapt. Defend.
            </p>

          </div>

        </div>

      </section>


      {/* How It Works */}
      <section className="mx-auto max-w-7xl px-8 py-24">

        <div className="max-w-xl">

          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
            The Challenge
          </p>

          <h3 className="mt-3 text-3xl font-bold">
            Think like an investment manager.
          </h3>

          <p className="mt-4 leading-7 text-gray-600">
            Teams receive a $100 million portfolio and an investor mandate.
            Over two weeks, teams can buy, sell, and hold eligible assets while
            responding to changing market conditions.
          </p>

        </div>


        <div className="mt-12 grid gap-6 md:grid-cols-3">

          <div className="rounded-xl border border-gray-200 bg-white p-7">

            <div className="text-sm font-bold text-blue-600">
              01
            </div>

            <h4 className="mt-4 text-xl font-bold">
              Build
            </h4>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              Construct a portfolio around your team's investment mandate,
              risk tolerance, and objectives.
            </p>

          </div>


          <div className="rounded-xl border border-gray-200 bg-white p-7">

            <div className="text-sm font-bold text-blue-600">
              02
            </div>

            <h4 className="mt-4 text-xl font-bold">
              Adapt
            </h4>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              Buy and sell throughout the challenge as markets move and your
              investment thesis evolves.
            </p>

          </div>


          <div className="rounded-xl border border-gray-200 bg-white p-7">

            <div className="text-sm font-bold text-blue-600">
              03
            </div>

            <h4 className="mt-4 text-xl font-bold">
              Defend
            </h4>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              At the end of the challenge, explain the decisions that shaped
              your portfolio and defend your results.
            </p>

          </div>

        </div>

      </section>


      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-8">

          <p className="text-sm text-gray-500">
            Fordham Finance Society
          </p>

          <p className="text-sm text-gray-400">
            Investment Management Challenge
          </p>

        </div>

      </footer>

    </main>
  );
}