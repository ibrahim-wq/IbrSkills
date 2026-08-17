"use client";

import {
  ChevronDown,
  Plus,
  RotateCcw,
  Trash2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  useMemo,
  useRef,
  useState,
} from "react";

import {
  formatAxisValue,
  generateGraphSeries,
  generateGridLines,
  type GraphFunction,
  type GraphViewport,
} from "./graphEngine";

type Props = {
  onClose: () => void;
};

const DEFAULT_VIEWPORT: GraphViewport = {
  xMin: -10,
  xMax: 10,
  yMin: -10,
  yMax: 10,
};

const GRAPH_WIDTH = 700;
const GRAPH_HEIGHT = 460;

const GRAPH_FUNCTIONS: GraphFunction[] = [
  {
    id: "function-1",
    expression: "x^2",
  },
];

function createId() {
  return `function-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}`;
}

function clampViewport(
  viewport: GraphViewport
): GraphViewport {
  const minimumRange = 0.0001;
  const maximumRange = 100000;

  let xRange =
    viewport.xMax - viewport.xMin;

  let yRange =
    viewport.yMax - viewport.yMin;

  xRange = Math.min(
    Math.max(xRange, minimumRange),
    maximumRange
  );

  yRange = Math.min(
    Math.max(yRange, minimumRange),
    maximumRange
  );

  const xCenter =
    (viewport.xMin + viewport.xMax) / 2;

  const yCenter =
    (viewport.yMin + viewport.yMax) / 2;

  return {
    xMin: xCenter - xRange / 2,
    xMax: xCenter + xRange / 2,
    yMin: yCenter - yRange / 2,
    yMax: yCenter + yRange / 2,
  };
}

function worldToSvg(
  x: number,
  y: number,
  viewport: GraphViewport
) {
  const px =
    ((x - viewport.xMin) /
      (viewport.xMax - viewport.xMin)) *
    GRAPH_WIDTH;

  const py =
    GRAPH_HEIGHT -
    ((y - viewport.yMin) /
      (viewport.yMax - viewport.yMin)) *
      GRAPH_HEIGHT;

  return {
    x: px,
    y: py,
  };
}

function buildPath(
  points: {
    x: number;
    y: number | null;
  }[],
  viewport: GraphViewport
) {
  let path = "";
  let drawing = false;

  const visibleYRange =
    viewport.yMax - viewport.yMin;

  for (const point of points) {
    if (point.y === null) {
      drawing = false;
      continue;
    }

    const jumpLimit =
      visibleYRange * 8;

    if (
      Math.abs(point.y) >
      Math.max(
        Math.abs(viewport.yMin),
        Math.abs(viewport.yMax)
      ) *
        20
    ) {
      drawing = false;
      continue;
    }

    const position = worldToSvg(
      point.x,
      point.y,
      viewport
    );

    if (
      !Number.isFinite(position.x) ||
      !Number.isFinite(position.y)
    ) {
      drawing = false;
      continue;
    }

    if (
      !drawing ||
      Math.abs(point.y) >
        Math.abs(viewport.yMax - viewport.yMin) *
          100
    ) {
      path += `M ${position.x} ${position.y}`;
      drawing = true;
    } else {
      path += ` L ${position.x} ${position.y}`;
    }

    void jumpLimit;
  }

  return path;
}

export default function GraphingCalculator({
  onClose,
}: Props) {
  const [functions, setFunctions] =
    useState<GraphFunction[]>(
      GRAPH_FUNCTIONS
    );

  const [viewport, setViewport] =
    useState<GraphViewport>(
      DEFAULT_VIEWPORT
    );

  const [dragging, setDragging] =
    useState(false);

  const [dragStart, setDragStart] =
    useState<{
      x: number;
      y: number;
    } | null>(null);

  const svgRef =
    useRef<SVGSVGElement | null>(null);

  const series = useMemo(() => {
    return functions.map((item) =>
      generateGraphSeries(
        item,
        viewport
      )
    );
  }, [functions, viewport]);

  const xGrid = useMemo(
    () =>
      generateGridLines(
        viewport.xMin,
        viewport.xMax,
        12
      ),
    [viewport.xMin, viewport.xMax]
  );

  const yGrid = useMemo(
    () =>
      generateGridLines(
        viewport.yMin,
        viewport.yMax,
        10
      ),
    [viewport.yMin, viewport.yMax]
  );

  function updateFunction(
    id: string,
    expression: string
  ) {
    setFunctions((items) =>
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              expression,
            }
          : item
      )
    );
  }

  function addFunction() {
    setFunctions((items) => [
      ...items,
      {
        id: createId(),
        expression: "",
      },
    ]);
  }

  function removeFunction(id: string) {
    setFunctions((items) => {
      if (items.length === 1) {
        return [
          {
            id: items[0].id,
            expression: "",
          },
        ];
      }

      return items.filter(
        (item) => item.id !== id
      );
    });
  }

  function resetViewport() {
    setViewport(
      DEFAULT_VIEWPORT
    );
  }

  function zoom(
    factor: number
  ) {
    setViewport((current) =>
      clampViewport({
        xMin:
          (current.xMin +
            current.xMax) /
            2 -
          ((current.xMax -
            current.xMin) *
            factor) /
            2,

        xMax:
          (current.xMin +
            current.xMax) /
            2 +
          ((current.xMax -
            current.xMin) *
            factor) /
            2,

        yMin:
          (current.yMin +
            current.yMax) /
            2 -
          ((current.yMax -
            current.yMin) *
            factor) /
            2,

        yMax:
          (current.yMin +
            current.yMax) /
            2 +
          ((current.yMax -
            current.yMin) *
            factor) /
            2,
      })
    );
  }

  function handleWheel(
    event: React.WheelEvent<SVGSVGElement>
  ) {
    event.preventDefault();

    const factor =
      event.deltaY > 0
        ? 1.15
        : 0.85;

    zoom(factor);
  }

  function handlePointerDown(
    event: React.PointerEvent<SVGSVGElement>
  ) {
    const rect =
      event.currentTarget.getBoundingClientRect();

    setDragging(true);

    setDragStart({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });

    event.currentTarget.setPointerCapture(
      event.pointerId
    );
  }

  function handlePointerMove(
    event: React.PointerEvent<SVGSVGElement>
  ) {
    if (
      !dragging ||
      !dragStart
    ) {
      return;
    }

    const rect =
      event.currentTarget.getBoundingClientRect();

    const currentX =
      event.clientX - rect.left;

    const currentY =
      event.clientY - rect.top;

    const dx =
      currentX - dragStart.x;

    const dy =
      currentY - dragStart.y;

    const xUnitsPerPixel =
      (viewport.xMax -
        viewport.xMin) /
      GRAPH_WIDTH;

    const yUnitsPerPixel =
      (viewport.yMax -
        viewport.yMin) /
      GRAPH_HEIGHT;

    setViewport((current) => ({
      xMin:
        current.xMin -
        dx * xUnitsPerPixel,

      xMax:
        current.xMax -
        dx * xUnitsPerPixel,

      yMin:
        current.yMin +
        dy * yUnitsPerPixel,

      yMax:
        current.yMax +
        dy * yUnitsPerPixel,
    }));

    setDragStart({
      x: currentX,
      y: currentY,
    });
  }

  function handlePointerUp(
    event: React.PointerEvent<SVGSVGElement>
  ) {
    setDragging(false);
    setDragStart(null);

    try {
      event.currentTarget.releasePointerCapture(
        event.pointerId
      );
    } catch {
      // Pointer capture may already be released.
    }
  }

  return (
    <div className="fixed right-[320px] top-1/2 z-[120] w-[min(760px,calc(100vw-350px))] -translate-y-1/2 overflow-hidden rounded-3xl border border-white/15 bg-slate-950 text-white shadow-2xl">
      {/* HEADER */}

      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-lime-400">
            IbrSkills
          </p>

          <h2 className="mt-1 text-lg font-bold">
            Graphing Calculator
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close graphing calculator"
          className="rounded-xl p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
        >
          <X size={20} />
        </button>
      </div>

      {/* FUNCTION BAR */}

      <div className="border-b border-white/10 p-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Functions
          </p>

          <button
            type="button"
            onClick={addFunction}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-lime-400 transition hover:bg-white/10"
          >
            <Plus size={14} />
            Add
          </button>
        </div>

        <div className="mt-3 max-h-28 space-y-2 overflow-y-auto">
          {functions.map(
            (item, index) => (
              <div
                key={item.id}
                className="flex items-center gap-2"
              >
                <span className="w-8 text-xs font-semibold text-slate-500">
                  f{index + 1}
                </span>

                <div className="flex flex-1 items-center rounded-xl border border-white/10 bg-white/5 px-3">
                  <span className="mr-2 text-sm text-lime-400">
                    y =
                  </span>

                  <input
                    value={item.expression}
                    onChange={(event) =>
                      updateFunction(
                        item.id,
                        event.target.value
                      )
                    }
                    placeholder="x^2"
                    className="w-full bg-transparent py-2 text-sm text-white outline-none placeholder:text-slate-600"
                    aria-label={`Function ${index + 1}`}
                  />
                </div>

                <button
                  type="button"
                  onClick={() =>
                    removeFunction(
                      item.id
                    )
                  }
                  className="rounded-lg p-2 text-slate-500 transition hover:bg-red-500/10 hover:text-red-400"
                  aria-label={`Remove function ${index + 1}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            )
          )}
        </div>
      </div>

      {/* GRAPH */}

      <div className="relative bg-slate-900">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${GRAPH_WIDTH} ${GRAPH_HEIGHT}`}
          className={`block h-auto w-full select-none ${
            dragging
              ? "cursor-grabbing"
              : "cursor-grab"
          }`}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          {/* GRID */}

          {xGrid.map((x) => {
            const position =
              worldToSvg(
                x,
                viewport.yMin,
                viewport
              );

            return (
              <g key={`x-${x}`}>
                <line
                  x1={position.x}
                  y1={0}
                  x2={position.x}
                  y2={GRAPH_HEIGHT}
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1"
                />

                {x !== 0 && (
                  <text
                    x={position.x + 4}
                    y={GRAPH_HEIGHT - 8}
                    fill="rgba(255,255,255,0.45)"
                    fontSize="11"
                  >
                    {formatAxisValue(x)}
                  </text>
                )}
              </g>
            );
          })}

          {yGrid.map((y) => {
            const position =
              worldToSvg(
                viewport.xMin,
                y,
                viewport
              );

            return (
              <g key={`y-${y}`}>
                <line
                  x1={0}
                  y1={position.y}
                  x2={GRAPH_WIDTH}
                  y2={position.y}
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1"
                />

                {y !== 0 && (
                  <text
                    x={8}
                    y={position.y - 5}
                    fill="rgba(255,255,255,0.45)"
                    fontSize="11"
                  >
                    {formatAxisValue(y)}
                  </text>
                )}
              </g>
            );
          })}

          {/* X AXIS */}

          {viewport.yMin <= 0 &&
            viewport.yMax >= 0 && (
              <line
                x1={0}
                y1={
                  worldToSvg(
                    0,
                    0,
                    viewport
                  ).y
                }
                x2={GRAPH_WIDTH}
                y2={
                  worldToSvg(
                    0,
                    0,
                    viewport
                  ).y
                }
                stroke="rgba(255,255,255,0.55)"
                strokeWidth="1.5"
              />
            )}

          {/* Y AXIS */}

          {viewport.xMin <= 0 &&
            viewport.xMax >= 0 && (
              <line
                x1={
                  worldToSvg(
                    0,
                    0,
                    viewport
                  ).x
                }
                y1={0}
                x2={
                  worldToSvg(
                    0,
                    0,
                    viewport
                  ).x
                }
                y2={GRAPH_HEIGHT}
                stroke="rgba(255,255,255,0.55)"
                strokeWidth="1.5"
              />
            )}

          {/* FUNCTIONS */}

          {series.map((item, index) => {
            const path = buildPath(
              item.points,
              viewport
            );

            if (!path) {
              return null;
            }

            return (
              <path
                key={item.id}
                d={path}
                fill="none"
                stroke={
                  index % 3 === 0
                    ? "#a3e635"
                    : index % 3 === 1
                      ? "#60a5fa"
                      : "#f472b6"
                }
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            );
          })}
        </svg>
      </div>

      {/* CONTROLS */}

      <div className="flex items-center justify-between border-t border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => zoom(0.8)}
            className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
            aria-label="Zoom in"
          >
            <ZoomIn size={16} />
          </button>

          <button
            type="button"
            onClick={() => zoom(1.25)}
            className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
            aria-label="Zoom out"
          >
            <ZoomOut size={16} />
          </button>

          <button
            type="button"
            onClick={resetViewport}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <RotateCcw size={14} />
            Reset
          </button>
        </div>

        <div className="flex items-center gap-1 text-xs text-slate-500">
          <ChevronDown
            size={13}
            className="rotate-180"
          />
          Drag to pan
        </div>
      </div>
    </div>
  );
}
