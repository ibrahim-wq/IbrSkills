import {
  evaluate,
  format,
} from "mathjs";

export type AngleMode = "DEG" | "RAD";

/**
 * Automatically closes unclosed parentheses.
 *
 * Example:
 * √(25
 * becomes:
 * √(25)
 */
function balanceParentheses(expression: string): string {
  let openCount = 0;

  for (const char of expression) {
    if (char === "(") {
      openCount++;
    } else if (char === ")") {
      openCount--;
    }
  }

  if (openCount > 0) {
    return expression + ")".repeat(openCount);
  }

  return expression;
}

/**
 * Converts calculator display symbols into mathjs syntax.
 */
function normalizeExpression(expression: string): string {
  return expression
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/π/g, "pi")
    .replace(/x²/g, "^2")
    .replace(/xʸ/g, "^")
    .replace(/√/g, "sqrt");
}

/**
 * Creates the mathjs scope for angle mode.
 */
function createScope(angleMode: AngleMode) {
  if (angleMode === "RAD") {
    return {};
  }

  return {
    sin: (value: number) =>
      Math.sin((value * Math.PI) / 180),

    cos: (value: number) =>
      Math.cos((value * Math.PI) / 180),

    tan: (value: number) =>
      Math.tan((value * Math.PI) / 180),
  };
}

export function calculateExpression(
  expression: string,
  angleMode: AngleMode = "DEG"
): string {
  if (!expression.trim()) {
    return "";
  }

  try {
    let normalized = normalizeExpression(expression);

    normalized = balanceParentheses(normalized);

    const scope = createScope(angleMode);

    const result = evaluate(normalized, scope);

    if (
      typeof result !== "number" ||
      !Number.isFinite(result)
    ) {
      return "Error";
    }

    return format(result, {
      precision: 14,
    });
  } catch {
    return "Error";
  }
}

export function isValidExpression(
  expression: string
): boolean {
  if (!expression.trim()) {
    return false;
  }

  try {
    let normalized = normalizeExpression(expression);

    normalized = balanceParentheses(normalized);

    evaluate(normalized);

    return true;
  } catch {
    return false;
  }
}