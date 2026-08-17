import { compile } from "mathjs";

export type GraphPoint = {
  x: number;
  y: number | null;
};

export type GraphFunction = {
  id: string;
  expression: string;
};

export type GraphSeries = {
  id: string;
  expression: string;
  points: GraphPoint[];
};

export type GraphViewport = {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
};

export function evaluateFunction(
  expression: string,
  x: number
): number | null {
  const trimmed = expression.trim();

  if (!trimmed) {
    return null;
  }

  try {
    const node = compile(trimmed);

    const value = node.evaluate({ x });

    if (
      typeof value !== "number" ||
      !Number.isFinite(value)
    ) {
      return null;
    }

    return value;
  } catch {
    return null;
  }
}

export function generateGraphSeries(
  graphFunction: GraphFunction,
  viewport: GraphViewport,
  samples = 500
): GraphSeries {
  const points: GraphPoint[] = [];

  const width =
    viewport.xMax - viewport.xMin;

  const step = width / (samples - 1);

  for (let index = 0; index < samples; index++) {
    const x =
      viewport.xMin + index * step;

    const y = evaluateFunction(
      graphFunction.expression,
      x
    );

    points.push({
      x,
      y,
    });
  }

  return {
    id: graphFunction.id,
    expression: graphFunction.expression,
    points,
  };
}

export function generateGridLines(
  min: number,
  max: number,
  targetLines = 10
): number[] {
  const range = max - min;

  if (!Number.isFinite(range) || range <= 0) {
    return [];
  }

  const rawStep =
    range / targetLines;

  const magnitude =
    Math.pow(
      10,
      Math.floor(Math.log10(rawStep))
    );

  const normalized =
    rawStep / magnitude;

  let multiplier = 1;

  if (normalized >= 5) {
    multiplier = 5;
  } else if (normalized >= 2) {
    multiplier = 2;
  }

  const step =
    multiplier * magnitude;

  const start =
    Math.ceil(min / step) * step;

  const lines: number[] = [];

  for (
    let value = start;
    value <= max;
    value += step
  ) {
    lines.push(
      Number(value.toFixed(12))
    );
  }

  return lines;
}

export function formatAxisValue(
  value: number
): string {
  if (
    Math.abs(value) < 0.000001
  ) {
    return "0";
  }

  if (
    Math.abs(value) >= 1000 ||
    Math.abs(value) < 0.01
  ) {
    return value.toExponential(1);
  }

  return Number(
    value.toFixed(4)
  ).toString();
}
