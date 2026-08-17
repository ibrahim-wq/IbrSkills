"use client";

import {
  Calculator,
  Clock3,
  Delete,
  Equal,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

import {
  calculateExpression,
  type AngleMode,
} from "./calculatorEngine";

type Props = {
  onClose: () => void;
};

type HistoryItem = {
  expression: string;
  result: string;
};

const keys = [
  ["sin", "cos", "tan", "log", "ln"],
  ["(", ")", "√", "x²", "xʸ"],
  ["7", "8", "9", "÷", "DEL"],
  ["4", "5", "6", "×", "−"],
  ["1", "2", "3", "+", "%"],
  ["0", ".", "π", "e", "="],
];

export default function ScientificCalculator({
  onClose,
}: Props) {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");
  const [angleMode, setAngleMode] =
    useState<AngleMode>("DEG");

  const [history, setHistory] = useState<
    HistoryItem[]
  >([]);

  function handleKey(key: string) {
    if (key === "DEL") {
      setExpression((value) => value.slice(0, -1));
      return;
    }

    if (key === "=") {
      calculate();
      return;
    }

    if (key === "x²") {
      setExpression((value) => `${value}^2`);
      return;
    }

    if (key === "xʸ") {
      setExpression((value) => `${value}^`);
      return;
    }

    if (key === "√") {
      setExpression((value) => `${value}√(`);
      return;
    }

    setExpression((value) => `${value}${key}`);
  }

  function clearCalculator() {
    setExpression("");
    setResult("");
  }

  function calculate() {
    if (!expression.trim()) {
      return;
    }

    const calculated = calculateExpression(
      expression,
      angleMode
    );

    setResult(calculated);

    if (calculated !== "Error") {
      setHistory((items) => [
        {
          expression,
          result: calculated,
        },
        ...items,
      ].slice(0, 20));
    }
  }

  function useHistory(item: HistoryItem) {
    setExpression(item.expression);
    setResult(item.result);
  }

  useEffect(() => {
    function handleKeyboard(event: KeyboardEvent) {
      const key = event.key;

      if (
        /^[0-9.]$/.test(key) ||
        ["+", "-", "*", "/", "(", ")", "%"].includes(key)
      ) {
        const mapped =
          key === "*" ? "×" :
            key === "/" ? "÷" :
              key;

        setExpression((value) => `${value}${mapped}`);
        return;
      }

      if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
        return;
      }

      if (key === "Backspace") {
        setExpression((value) => value.slice(0, -1));
        return;
      }

      if (key === "Escape") {
        clearCalculator();
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyboard
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyboard
      );
    };
  }, [expression, angleMode]);

  return (
    <div className="fixed right-[320px] top-1/2 z-[120] w-[360px] -translate-y-1/2 overflow-hidden rounded-3xl border border-white/15 bg-slate-950 text-white shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-lime-400/10 p-2 text-lime-400">
            <Calculator size={20} />
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-lime-400">
              IbrSkills
            </p>

            <h2 className="font-bold">
              Scientific Calculator
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-xl p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
          aria-label="Close calculator"
        >
          <X size={20} />
        </button>
      </div>

      {/* Display */}
      <div className="border-b border-white/10 p-5">
        <div className="min-h-[28px] break-all text-right text-sm text-slate-400">
          {expression || "0"}
        </div>

        <div className="mt-2 min-h-[48px] break-all text-right text-3xl font-bold text-white">
          {result || "0"}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() =>
              setAngleMode(
                angleMode === "DEG"
                  ? "RAD"
                  : "DEG"
              )
            }
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-lime-400 transition hover:bg-white/10"
          >
            {angleMode}
          </button>

          <button
            type="button"
            onClick={clearCalculator}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10"
          >
            <Delete size={14} />
            AC
          </button>
        </div>
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-5 gap-2 p-4">
        {keys.flat().map((key) => {
          const isEqual = key === "=";
          const isOperator = [
            "+",
            "−",
            "×",
            "÷",
            "%",
          ].includes(key);

          return (
            <button
              key={key}
              type="button"
              onClick={() => handleKey(key)}
              className={`flex h-12 items-center justify-center rounded-xl text-sm font-semibold transition active:scale-95 ${isEqual
                ? "bg-lime-400 text-slate-950 hover:bg-lime-300"
                : isOperator
                  ? "bg-blue-500/15 text-blue-300 hover:bg-blue-500/25"
                  : key === "DEL"
                    ? "bg-red-500/10 text-red-300 hover:bg-red-500/20"
                    : "bg-white/5 text-slate-200 hover:bg-white/10"
                }`}
            >
              {key === "DEL" ? (
                <Delete size={17} />
              ) : isEqual ? (
                <Equal size={18} />
              ) : (
                key
              )}
            </button>
          );
        })}
      </div>

      {/* History */}
      <div className="border-t border-white/10 p-4">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          <Clock3 size={14} />
          History
        </div>

        {history.length === 0 ? (
          <p className="text-xs text-slate-500">
            No calculations yet.
          </p>
        ) : (
          <div className="max-h-32 space-y-2 overflow-y-auto">
            {history.map((item, index) => (
              <button
                key={`${item.expression}-${index}`}
                type="button"
                onClick={() => useHistory(item)}
                className="w-full rounded-xl bg-white/5 p-2 text-right transition hover:bg-white/10"
              >
                <p className="truncate text-xs text-slate-400">
                  {item.expression}
                </p>

                <p className="truncate text-sm font-semibold text-white">
                  = {item.result}
                </p>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="px-4 pb-4 text-center text-[11px] text-slate-500">
        Keyboard supported • {angleMode} mode
      </div>
    </div>
  );
}

