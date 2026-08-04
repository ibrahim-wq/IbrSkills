export default function SimulationPreview() {
  return (
    <section className="bg-slate-950 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left Side */}

          <div>

            <span className="rounded-full border border-[#C7E85A]/40 px-4 py-2 text-sm text-[#C7E85A]">
              LIVE SIMULATIONS
            </span>

            <h2 className="mt-6 text-5xl font-bold text-white">
              Learn by
              <span className="text-[#C7E85A]"> Experimenting</span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-300">
              Change values, observe results instantly and understand
              Mathematics and Physics visually instead of memorizing formulas.
            </p>

            <button className="mt-10 rounded-xl bg-[#C7E85A] px-8 py-4 font-bold text-black transition hover:scale-105">
              Launch Simulation
            </button>

          </div>

          {/* Right Side */}

          <div className="rounded-3xl border border-[#C7E85A]/20 bg-[#173314] p-8">

            <div className="mb-6 flex items-center justify-between">

              <h3 className="text-xl font-bold text-white">
                Projectile Motion
              </h3>

              <span className="rounded-full bg-[#C7E85A] px-4 py-1 text-sm font-bold text-black">
                LIVE
              </span>

            </div>

            <div className="flex h-72 items-center justify-center rounded-2xl border border-dashed border-[#C7E85A]/30 bg-[#10270d]">

              <p className="text-center text-gray-400">
                Interactive Simulation Preview
                <br />
                (Three.js Simulation Coming Soon)
              </p>

            </div>

            <div className="mt-8 grid grid-cols-3 gap-4">

              <div className="rounded-xl bg-[#10270d] p-4 text-center">
                <p className="text-sm text-gray-400">Velocity</p>
                <h4 className="mt-2 text-xl font-bold text-[#C7E85A]">
                  25 m/s
                </h4>
              </div>

              <div className="rounded-xl bg-[#10270d] p-4 text-center">
                <p className="text-sm text-gray-400">Angle</p>
                <h4 className="mt-2 text-xl font-bold text-[#C7E85A]">
                  45°
                </h4>
              </div>

              <div className="rounded-xl bg-[#10270d] p-4 text-center">
                <p className="text-sm text-gray-400">Gravity</p>
                <h4 className="mt-2 text-xl font-bold text-[#C7E85A]">
                  9.8
                </h4>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}