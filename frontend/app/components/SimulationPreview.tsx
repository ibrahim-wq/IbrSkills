export default function SimulationPreview() {
  return (
    <section className="bg-slate-900 py-24">
      <div className="mx-auto max-w-6xl px-6">

        <div className="text-center">
          <p className="text-blue-400 font-semibold uppercase tracking-widest">
            Live Simulation
          </p>

          <h2 className="mt-4 text-4xl font-bold text-white">
            See Mathematics & Physics in Action
          </h2>

          <p className="mt-6 mx-auto max-w-3xl text-gray-400">
            Instead of memorizing formulas, interact with simulations,
            animations and visual explanations that make every concept
            easy to understand.
          </p>
        </div>

        <div className="mt-16 rounded-3xl border border-slate-700 bg-slate-800 p-10">

          <div className="aspect-video rounded-2xl bg-slate-950 flex items-center justify-center">

            <span className="text-2xl font-bold text-blue-400">
              Simulation Preview
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}