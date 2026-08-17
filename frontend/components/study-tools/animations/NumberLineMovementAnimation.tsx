"use client";

import {
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { useEffect, useState } from "react";

type Props = {
  lessonId: string;
};

const START_VALUE = -5;
const END_VALUE = 5;
const STEP = 1;
const STEP_DURATION = 650;

const VIEW_MIN = -10;
const VIEW_MAX = 10;

const SVG_WIDTH = 760;
const SVG_HEIGHT = 260;

const AXIS_Y = 135;

const AXIS_LEFT = 35;
const AXIS_RIGHT = SVG_WIDTH - 35;
const AXIS_WIDTH = AXIS_RIGHT - AXIS_LEFT;

function valueToX(value: number) {
  return (
    AXIS_LEFT +
    ((value - VIEW_MIN) /
      (VIEW_MAX - VIEW_MIN)) *
    AXIS_WIDTH
  );
}

export default function NumberLineMovementAnimation({
  lessonId,
}: Props) {
  const [value, setValue] = useState(START_VALUE);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) {
      return;
    }

    if (value >= END_VALUE) {
      return;
    }

    const timer = window.setTimeout(() => {
      const nextValue = Math.min(
        END_VALUE,
        value + STEP
      );

      setValue(nextValue);

      if (nextValue >= END_VALUE) {
        setPlaying(false);
      }
    }, STEP_DURATION);

    return () => {
      window.clearTimeout(timer);
    };
  }, [playing, value]);

  function play() {
    if (value >= END_VALUE) {
      setValue(START_VALUE);
    }

    setPlaying(true);
  }

  function pause() {
    setPlaying(false);
  }

  function reset() {
    setPlaying(false);
    setValue(START_VALUE);
  }

  const pointX = valueToX(value);

  const ticks = Array.from(
    { length: VIEW_MAX - VIEW_MIN + 1 },
    (_, index) => VIEW_MIN + index
  );

  return (
    <section
      aria-label="Number line movement animation"
      className="space-y-6"
    >
      {/* HEADER */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ibr-lime-500)]">
          Mathematics
        </p>

        <h3 className="mt-1 text-2xl font-bold">
          Number Line Movement
        </h3>

        <p className="mt-2 text-sm text-[var(--muted)]">
          Watch the point move from -5 to +5 one step at a time.
        </p>
      </div>

      {/* CURRENT VALUE */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-center">
        <p className="text-sm text-[var(--muted)]">
          Current Value
        </p>

        <p className="mt-1 text-4xl font-bold text-[var(--ibr-lime-500)]">
          {value}
        </p>
      </div>

      {/* ANIMATION CANVAS */}
      <div className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <svg
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          className="mx-auto block min-w-[680px] w-full"
          role="img"
          aria-label={`Number line animation. Current value ${value}`}
        >
          {/* Main axis */}
          <line
            x1={AXIS_LEFT}
            y1={AXIS_Y}
            x2={AXIS_RIGHT}
            y2={AXIS_Y}
            stroke="currentColor"
            strokeWidth="3"
            className="text-slate-400"
          />

          {/* Left arrow */}
          <polygon
            points={`
              ${AXIS_LEFT - 12},${AXIS_Y}
              ${AXIS_LEFT},${AXIS_Y - 7}
              ${AXIS_LEFT},${AXIS_Y + 7}
            `}
            className="fill-slate-400"
          />

          {/* Right arrow */}
          <polygon
            points={`
              ${AXIS_RIGHT + 12},${AXIS_Y}
              ${AXIS_RIGHT},${AXIS_Y - 7}
              ${AXIS_RIGHT},${AXIS_Y + 7}
            `}
            className="fill-slate-400"
          />

          {/* Ticks */}
          {ticks.map((number) => {
            const x = valueToX(number);
            const major = number % 5 === 0;

            return (
              <g key={number}>
                <line
                  x1={x}
                  y1={
                    major
                      ? AXIS_Y - 18
                      : AXIS_Y - 11
                  }
                  x2={x}
                  y2={
                    major
                      ? AXIS_Y + 18
                      : AXIS_Y + 11
                  }
                  stroke="currentColor"
                  strokeWidth={
                    major ? 2 : 1
                  }
                  className="text-slate-400"
                />

                <text
                  x={x}
                  y={AXIS_Y + 42}
                  textAnchor="middle"
                  fontSize={
                    major ? 14 : 11
                  }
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
          })}

          {/* Starting point */}
          <circle
            cx={valueToX(START_VALUE)}
            cy={AXIS_Y}
            r="7"
            className="fill-slate-400"
          />

          {/* Destination point */}
          <circle
            cx={valueToX(END_VALUE)}
            cy={AXIS_Y}
            r="7"
            className="fill-slate-400"
          />

          {/* Moving point */}
          <circle
            cx={pointX}
            cy={AXIS_Y}
            r="13"
            className="
              fill-[var(--ibr-lime-500)]
              transition-all
              duration-500
              ease-in-out
            "
          />

          <circle
            cx={pointX}
            cy={AXIS_Y}
            r="21"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="
              text-[var(--ibr-lime-500)]
              opacity-30
            "
          />

          {/* Current value */}
          <text
            x={pointX}
            y={AXIS_Y - 45}
            textAnchor="middle"
            fontSize="18"
            fontWeight="700"
            className="fill-[var(--ibr-lime-500)]"
          >
            {value}
          </text>

          {/* Direction indicator */}
          <text
            x={SVG_WIDTH / 2}
            y="35"
            textAnchor="middle"
            fontSize="14"
            fontWeight="600"
            className="fill-slate-500 dark:fill-slate-400"
          >
            -5 → +5
          </text>
        </svg>
      </div>

      {/* CONTROLS */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {!playing ? (
          <button
            type="button"
            onClick={play}
            className="
              inline-flex
              min-h-12
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-[var(--ibr-forest-800)]
              px-6
              font-semibold
              text-white
              transition
              hover:bg-[var(--ibr-forest-700)]
              dark:bg-[var(--ibr-lime-500)]
              dark:text-[var(--ibr-forest-950)]
              dark:hover:bg-[var(--ibr-lime-400)]
            "
          >
            <Play size={18} />
            {value >= END_VALUE
              ? "Replay"
              : "Play"}
          </button>
        ) : (
          <button
            type="button"
            onClick={pause}
            className="
              inline-flex
              min-h-12
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-[var(--border)]
              bg-[var(--surface)]
              px-6
              font-semibold
              transition
              hover:bg-[var(--muted)]
            "
          >
            <Pause size={18} />
            Pause
          </button>
        )}

        <button
          type="button"
          onClick={reset}
          className="
            inline-flex
            min-h-12
            items-center
            justify-center
            gap-2
            rounded-xl
            border
            border-[var(--border)]
            px-5
            text-sm
            font-medium
            transition
            hover:bg-[var(--muted)]
          "
        >
          <RotateCcw size={16} />
          Reset
        </button>
      </div>

      {/* STATUS */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-center">
        <p className="text-sm text-[var(--muted)]">
          {playing
            ? "Animation is playing..."
            : value >= END_VALUE
              ? "Animation complete."
              : "Animation paused."}
        </p>
      </div>

      {/* LESSON CONTEXT */}
      <p className="text-center text-xs text-[var(--muted)]">
        Animation connected to lesson:{" "}
        {lessonId}
      </p>
    </section>
  );
}