"use client";

import {
  Eraser,
  Pencil,
  Redo2,
  Trash2,
  Undo2,
  X,
} from "lucide-react";
import {
  PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

type Point = {
  x: number;
  y: number;
};

type Stroke = {
  id: string;
  points: Point[];
  width: number;
  type: "pen" | "eraser";
};

type Props = {
  lessonId: string;
  onClose: () => void;
};

const DEFAULT_WIDTH = 3;

const WIDTH_OPTIONS = [2, 3, 5, 8];

const PEN_COLOR = "#C7E85A";

export default function PenTool({
  lessonId,
  onClose,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const drawingRef = useRef(false);

  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [redoStack, setRedoStack] = useState<Stroke[]>([]);

  const [width, setWidth] = useState(DEFAULT_WIDTH);

  const [mode, setMode] = useState<"pen" | "eraser">(
    "pen"
  );

  const storageKey = `ibrskills-annotations-${lessonId}`;

  /*
   * ============================================================
   * DOCUMENT DIMENSIONS
   * ============================================================
   */

  const getDocumentSize = useCallback(() => {
    if (typeof document === "undefined") {
      return {
        width: window.innerWidth,
        height: window.innerHeight,
      };
    }

    const width = Math.max(
      document.documentElement.scrollWidth,
      document.body?.scrollWidth ?? 0,
      window.innerWidth
    );

    const height = Math.max(
      document.documentElement.scrollHeight,
      document.body?.scrollHeight ?? 0,
      window.innerHeight
    );

    return {
      width,
      height,
    };
  }, []);

  /*
   * ============================================================
   * LOAD SAVED DRAWINGS
   * ============================================================
   */

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);

      if (!saved) {
        return;
      }

      const parsed = JSON.parse(saved);

      if (!Array.isArray(parsed)) {
        return;
      }

      const validStrokes = parsed.filter(
        (stroke): stroke is Stroke =>
          stroke &&
          typeof stroke.id === "string" &&
          Array.isArray(stroke.points) &&
          typeof stroke.width === "number" &&
          (stroke.type === "pen" ||
            stroke.type === "eraser")
      );

      setStrokes(validStrokes);
    } catch (error) {
      console.error(
        "Failed to load lesson annotations:",
        error
      );
    }
  }, [storageKey]);

  /*
   * ============================================================
   * SAVE DRAWINGS
   * ============================================================
   */

  useEffect(() => {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify(strokes)
      );
    } catch (error) {
      console.error(
        "Failed to save lesson annotations:",
        error
      );
    }
  }, [strokes, storageKey]);

  /*
   * ============================================================
   * CANVAS SETUP
   * ============================================================
   */

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const dpr = window.devicePixelRatio || 1;

    canvas.width = Math.floor(
      window.innerWidth * dpr
    );

    canvas.height = Math.floor(
      window.innerHeight * dpr
    );

    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;

    const context = canvas.getContext("2d");

    if (!context) {
      return;
    }

    context.setTransform(
      dpr,
      0,
      0,
      dpr,
      0,
      0
    );
  }, []);

  /*
   * ============================================================
   * DRAW ALL SAVED STROKES
   * ============================================================
   */

  const redrawCanvas = useCallback(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");

    if (!context) {
      return;
    }

    const dpr = window.devicePixelRatio || 1;

    const {
      width: documentWidth,
      height: documentHeight,
    } = getDocumentSize();

    context.setTransform(
      dpr,
      0,
      0,
      dpr,
      0,
      0
    );

    context.clearRect(
      0,
      0,
      window.innerWidth,
      window.innerHeight
    );

    context.lineCap = "round";
    context.lineJoin = "round";

    const scrollX = window.scrollX;
    const scrollY = window.scrollY;

    for (const stroke of strokes) {
      if (stroke.points.length === 0) {
        continue;
      }

      context.save();

      context.lineWidth = stroke.width;

      if (stroke.type === "eraser") {
        context.globalCompositeOperation =
          "destination-out";
      } else {
        context.globalCompositeOperation =
          "source-over";

        context.strokeStyle = PEN_COLOR;
      }

      context.beginPath();

      stroke.points.forEach((point, index) => {
        const documentX =
          point.x * documentWidth;

        const documentY =
          point.y * documentHeight;

        const screenX =
          documentX - scrollX;

        const screenY =
          documentY - scrollY;

        if (index === 0) {
          context.moveTo(
            screenX,
            screenY
          );
        } else {
          context.lineTo(
            screenX,
            screenY
          );
        }
      });

      context.stroke();

      context.restore();
    }
  }, [getDocumentSize, strokes]);

  /*
   * ============================================================
   * INITIALIZE CANVAS
   * ============================================================
   */

  useEffect(() => {
    resizeCanvas();
    redrawCanvas();

    function handleResize() {
      resizeCanvas();
      redrawCanvas();
    }

    function handleScroll() {
      redrawCanvas();
    }

    window.addEventListener(
      "resize",
      handleResize
    );

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );

      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, [redrawCanvas, resizeCanvas]);

  /*
   * ============================================================
   * REDRAW WHEN STROKES CHANGE
   * ============================================================
   */

  useEffect(() => {
    redrawCanvas();
  }, [strokes, redrawCanvas]);

  /*
   * ============================================================
   * GET DOCUMENT-BASED POINTER POSITION
   * ============================================================
   */

  function getPoint(
    event: ReactPointerEvent<HTMLCanvasElement>
  ): Point {
    const {
      width: documentWidth,
      height: documentHeight,
    } = getDocumentSize();

    const documentX =
      event.clientX + window.scrollX;

    const documentY =
      event.clientY + window.scrollY;

    return {
      x: documentX / documentWidth,
      y: documentY / documentHeight,
    };
  }

  /*
   * ============================================================
   * START DRAWING
   * ============================================================
   */

  function handlePointerDown(
    event: ReactPointerEvent<HTMLCanvasElement>
  ) {
    event.preventDefault();

    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    canvas.setPointerCapture(
      event.pointerId
    );

    drawingRef.current = true;

    const point = getPoint(event);

    const newStroke: Stroke = {
      id: crypto.randomUUID(),
      points: [point],
      width,
      type: mode,
    };

    setStrokes((current) => [
      ...current,
      newStroke,
    ]);

    setRedoStack([]);
  }

  /*
   * ============================================================
   * DRAW
   * ============================================================
   */

  function handlePointerMove(
    event: ReactPointerEvent<HTMLCanvasElement>
  ) {
    if (!drawingRef.current) {
      return;
    }

    event.preventDefault();

    const point = getPoint(event);

    setStrokes((current) => {
      if (current.length === 0) {
        return current;
      }

      const updated = [...current];

      const lastIndex =
        updated.length - 1;

      const lastStroke =
        updated[lastIndex];

      updated[lastIndex] = {
        ...lastStroke,
        points: [
          ...lastStroke.points,
          point,
        ],
      };

      return updated;
    });
  }

  /*
   * ============================================================
   * STOP DRAWING
   * ============================================================
   */

  function handlePointerUp(
    event?: ReactPointerEvent<HTMLCanvasElement>
  ) {
    drawingRef.current = false;

    if (
      event &&
      canvasRef.current?.hasPointerCapture(
        event.pointerId
      )
    ) {
      canvasRef.current.releasePointerCapture(
        event.pointerId
      );
    }
  }

  /*
   * ============================================================
   * UNDO
   * ============================================================
   */

  function undo() {
    if (strokes.length === 0) {
      return;
    }

    const lastStroke =
      strokes[strokes.length - 1];

    setStrokes((current) =>
      current.slice(0, -1)
    );

    setRedoStack((current) => [
      ...current,
      lastStroke,
    ]);
  }

  /*
   * ============================================================
   * REDO
   * ============================================================
   */

  function redo() {
    if (redoStack.length === 0) {
      return;
    }

    const lastRedo =
      redoStack[redoStack.length - 1];

    setRedoStack((current) =>
      current.slice(0, -1)
    );

    setStrokes((current) => [
      ...current,
      lastRedo,
    ]);
  }

  /*
   * ============================================================
   * CLEAR
   * ============================================================
   */

  function clearAnnotations() {
    if (strokes.length === 0) {
      return;
    }

    const confirmed = window.confirm(
      "Clear all drawings from this lesson?"
    );

    if (!confirmed) {
      return;
    }

    setStrokes([]);
    setRedoStack([]);
  }

  /*
   * ============================================================
   * RETURN UI
   * ============================================================
   */

  return (
    <>
      {/* ========================================================
          DRAWING CANVAS
      ======================================================== */}

      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={() => {
          // Pointer capture keeps drawing alive.
        }}
        className="fixed inset-0 z-[95] cursor-crosshair touch-none"
        style={{
          pointerEvents: "auto",
        }}
        aria-label="Lesson annotation canvas"
      />

      {/* ========================================================
          PEN TOOL PANEL
      ======================================================== */}

      <div className="fixed right-[320px] top-1/2 z-[120] w-[360px] -translate-y-1/2 overflow-hidden rounded-3xl border border-white/15 bg-slate-950 text-white shadow-2xl">
        {/* Header */}

        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-lime-400/10 p-2 text-lime-400">
              <Pencil size={20} />
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-lime-400">
                IbrSkills
              </p>

              <h2 className="font-bold">
                Pen & Annotation
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close pen tool"
            className="rounded-xl p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Toolbar */}

        <div className="space-y-4 p-4">
          {/* Mode */}

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Tool
            </p>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  setMode("pen")
                }
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition ${mode === "pen"
                  ? "border-lime-400 bg-lime-400/15 text-lime-400"
                  : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                  }`}
              >
                <Pencil size={16} />
                Pen
              </button>

              <button
                type="button"
                onClick={() =>
                  setMode("eraser")
                }
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition ${mode === "eraser"
                  ? "border-lime-400 bg-lime-400/15 text-lime-400"
                  : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                  }`}
              >
                <Eraser size={16} />
                Eraser
              </button>
            </div>
          </div>

          {/* Thickness */}

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Thickness
            </p>

            <div className="grid grid-cols-4 gap-2">
              {WIDTH_OPTIONS.map(
                (option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      setWidth(option)
                    }
                    className={`rounded-xl border py-2 text-xs font-semibold transition ${width === option
                      ? "border-lime-400 bg-lime-400/15 text-lime-400"
                      : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                      }`}
                  >
                    {option}px
                  </button>
                )
              )}
            </div>
          </div>

          {/* Actions */}

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Actions
            </p>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={undo}
                disabled={
                  strokes.length === 0
                }
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-2 py-3 text-xs font-semibold text-slate-300 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <Undo2 size={15} />
                Undo
              </button>

              <button
                type="button"
                onClick={redo}
                disabled={
                  redoStack.length === 0
                }
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-2 py-3 text-xs font-semibold text-slate-300 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <Redo2 size={15} />
                Redo
              </button>

              <button
                type="button"
                onClick={
                  clearAnnotations
                }
                disabled={
                  strokes.length === 0
                }
                className="flex items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/5 px-2 py-3 text-xs font-semibold text-red-300 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <Trash2 size={15} />
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Status */}

        <div className="border-t border-white/10 px-4 py-3">
          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span>
              {strokes.length}{" "}
              {strokes.length === 1
                ? "stroke"
                : "strokes"}
            </span>

            <span>
              {mode === "pen"
                ? "Drawing"
                : "Erasing"}
            </span>
          </div>

          <p className="mt-1 text-center text-[11px] text-slate-500">
            Saved automatically for this lesson
          </p>
        </div>
      </div>
    </>
  );
}