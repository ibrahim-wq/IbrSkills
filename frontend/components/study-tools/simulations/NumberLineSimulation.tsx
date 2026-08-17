"use client";

import {
  Minus,
  Plus,
  RotateCcw,
} from "lucide-react";
import { useState } from "react";

type Props = {
  lessonId: string;
};

const MIN_VALUE = -20;
const MAX_VALUE = 20;
const VIEW_MIN = -10;
const VIEW_MAX = 10;

const SVG_WIDTH = 760;
const SVG_HEIGHT = 240;

function valueToX(value: number) {
  return (
    ((value - VIEW_MIN) /
      (VIEW_MAX - VIEW_MIN)) *
    SVG_WIDTH
  );
}

export default function NumberLineSimulation({
  lessonId,
}: Props) {
  const [value, setValue] = useState(0);
  const [step, setStep] = useState(1);

  function changeValue(amount: number) {
    setValue((current) =>
      Math.min(
        MAX_VALUE,
        Math.max(
          MIN_VALUE,
          Number((current + amount).toFixed(2))
        )
      )
    );
  }

  function reset() {
    setValue(0);
    setStep(1);
  }

  const pointX = valueToX(value);

  return (
    <section
      aria-label="Interactive number line"
      className="space-y-6"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ibr-lime-500)]">
          Mathematics
        </p>

        <h3 className="mt-1 text-2xl font-bold">
          Interactive Number Line
        </h3>

        <p className="mt-2 text-sm text-[var(--muted)]">
          Move the point along the number line
          and observe its value.
        </p>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-center">
        <p className="text-sm text-[var(--muted)]">
          Current Value
        </p>

        <p className="mt-1 text-4xl font-bold text-[var(--ibr-lime-500)]">
          {value}
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <svg
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          className="mx-auto block min-w-[680px] w-full"
          role="img"
          aria-label={`Number line. Current value ${value}`}
        >
          <line
            x1={valueToX(VIEW_MIN)}
            y1="120"
            x2={valueToX(VIEW_MAX)}
            y2="120"
            stroke="currentColor"
            strokeWidth="3"
            className="text-slate-400"
          />

          <polygon
            points="0,120 12,113 12,127"
            className="fill-slate-400"
          />

          <polygon
            points="760,120 748,113 748,127"
            className="fill-slate-400"
          />

          {Array.from(
            { length: VIEW_MAX - VIEW_MIN + 1 },
            (_, index) => {
              const number =
                VIEW_MIN + index;

              const x = valueToX(number);
              const major = number % 5 === 0;

              return (
                <g key={number}>
                  <line
                    x1={x}
                    y1={major ? 102 : 110}
                    x2={x}
                    y2={major ? 138 : 130}
                    stroke="currentColor"
                    strokeWidth={major ? 2 : 1}
                    className="text-slate-400"
                  />

                  <text
                    x={x}
                    y="158"
                    textAnchor="middle"
                    fontSize={major ? 14 : 11}
                    className={
                      major
                        ? "fill-slate-700 dark:fill-slate-200"
                        : "fill-slate-400 dark:fill-slate-500"
                    }
                  >
                    {number}
                  </text>
                </g>
              );
            }
          )}

          <circle
            cx={pointX}
            cy="120"
            r="12"
            className="fill-[var(--ibr-lime-500)]"
          />

          <circle
            cx={pointX}
            cy="120"
            r="19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-[var(--ibr-lime-500)] opacity-30"
          />

          <text
            x={pointX}
            y="78"
            textAnchor="middle"
            fontSize="16"
            fontWeight="700"
            className="fill-[var(--ibr-lime-500)]"
          >
            {value}
          </text>
        </svg>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => changeValue(-step)}
          disabled={value <= MIN_VALUE}
          className="
            flex min-h-14 items-center justify-center gap-2
            rounded-xl border border-[var(--border)]
            bg-[var(--surface)] px-4 font-semibold
            transition hover:bg-[var(--muted)]
            disabled:cursor-not-allowed disabled:opacity-40
          "
        >
          <Minus size={18} />
          Move Left
        </button>

        <label className="flex flex-col justify-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4">
          <span className="text-xs font-medium text-[var(--muted)]">
            Step
          </span>

          <select
            value={step}
            onChange={(event) =>
              setStep(Number(event.target.value))
            }
            className="bg-transparent font-semibold outline-none"
          >
            <option value={0.5}>0.5</option>
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={5}>5</option>
          </select>
        </label>

        <button
          type="button"
          onClick={() => changeValue(step)}
          disabled={value >= MAX_VALUE}
          className="
            flex min-h-14 items-center justify-center gap-2
            rounded-xl bg-[var(--ibr-forest-800)]
            px-4 font-semibold text-white transition
            hover:bg-[var(--ibr-forest-700)]
            disabled:cursor-not-allowed disabled:opacity-40
            dark:bg-[var(--ibr-lime-500)]
            dark:text-[var(--ibr-forest-950)]
            dark:hover:bg-[var(--ibr-lime-400)]
          "
        >
          Move Right
          <Plus size={18} />
        </button>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={reset}
          className="
            inline-flex items-center gap-2 rounded-lg
            border border-[var(--border)] px-4 py-2
            text-sm font-medium transition
            hover:bg-[var(--muted)]
          "
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>

      <p className="text-center text-xs text-[var(--muted)]">
        Simulation connected to lesson: {lessonId}
      </p>
    </section>
  );
}
