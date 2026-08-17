"use client";

import { X } from "lucide-react";

import NumberLineSimulation from "./NumberLineSimulation";
import type { SimulationId } from "./simulationTypes";

type Props = {
  simulationId: SimulationId;
  lessonId: string;
  onClose: () => void;
};

export default function SimulationTool({
  simulationId,
  lessonId,
  onClose,
}: Props) {
  function renderSimulation() {
    switch (simulationId) {
      case "number-line":
        return (
          <NumberLineSimulation
            lessonId={lessonId}
          />
        );

      default:
        return (
          <div className="flex min-h-[360px] items-center justify-center rounded-xl border border-dashed border-[var(--border-strong)]">
            <p className="text-sm text-[var(--muted)]">
              Simulation is not available.
            </p>
          </div>
        );
    }
  }

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Interactive Simulation"
        className="
          flex
          max-h-[92vh]
          w-full
          max-w-5xl
          flex-col
          overflow-hidden
          rounded-3xl
          border
          border-[var(--border)]
          bg-[var(--background)]
          shadow-2xl
        "
      >
        {/* HEADER */}

        <header className="flex shrink-0 items-center justify-between border-b border-[var(--border)] px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ibr-lime-500)]">
              IbrSkills
            </p>

            <h2 className="mt-1 text-lg font-bold">
              Interactive Simulation
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close simulation"
            className="
              rounded-xl
              p-2
              text-[var(--muted)]
              transition
              hover:bg-[var(--muted)]
              hover:text-[var(--foreground)]
            "
          >
            <X size={20} />
          </button>
        </header>

        {/* SIMULATION */}

        <div className="min-h-0 overflow-y-auto p-5 sm:p-6">
          {renderSimulation()}
        </div>
      </div>
    </div>
  );
}