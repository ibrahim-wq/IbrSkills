"use client";

import {
  Atom,
  Calculator,
  ChevronLeft,
  Clapperboard,
  FunctionSquare,
  Highlighter,
  Menu,
  NotebookPen,
  Pencil,
  X,
} from "lucide-react";
import { useState } from "react";

import AnimationTool from "./animations/AnimationTool";
import ScientificCalculator from "./calculator/ScientificCalculator";
import GraphingCalculator from "./graph/GraphingCalculator";
import HighlighterTool from "./highlighter/HighlighterTool";
import StickyNotes from "./notes/StickyNotes";
import PenTool from "./pen/PenTool";
import SimulationTool from "./simulations/SimulationTool";

type StudyToolboxProps = {
  lessonId: string;
};

type ToolId =
  | "notes"
  | "pen"
  | "highlighter"
  | "calculator"
  | "graph"
  | "simulation"
  | "animation";

type Tool = {
  id: ToolId;
  label: string;
  icon: React.ReactNode;
};

const tools: Tool[] = [
  {
    id: "notes",
    label: "Sticky Notes",
    icon: <NotebookPen size={20} />,
  },
  {
    id: "pen",
    label: "Pen",
    icon: <Pencil size={20} />,
  },
  {
    id: "highlighter",
    label: "Highlighter",
    icon: <Highlighter size={20} />,
  },
  {
    id: "calculator",
    label: "Calculator",
    icon: <Calculator size={20} />,
  },
  {
    id: "graph",
    label: "Graphing",
    icon: <FunctionSquare size={20} />,
  },
  {
    id: "simulation",
    label: "Simulation",
    icon: <Atom size={20} />,
  },
  {
    id: "animation",
    label: "2D Animation",
    icon: <Clapperboard size={20} />,
  },
];

export default function StudyToolbox({
  lessonId,
}: StudyToolboxProps) {
  const [open, setOpen] = useState(false);

  const [selectedTool, setSelectedTool] =
    useState<ToolId | null>(null);

  function handleToolSelect(toolId: ToolId) {
    setSelectedTool(toolId);
  }

  function closeTool() {
    setSelectedTool(null);
  }

  function closeToolbox() {
    setSelectedTool(null);
    setOpen(false);
  }

  function openToolbox() {
    setOpen(true);
  }

  const selectedToolLabel =
    tools.find(
      (tool) => tool.id === selectedTool
    )?.label ?? "";

  return (
    <>
      {/* =====================================================
          FLOATING OPEN BUTTON
          ===================================================== */}

      {!open && (
        <button
          type="button"
          onClick={openToolbox}
          aria-label="Open IbrSkills Study Toolbox"
          aria-expanded={open}
          className="
            fixed
            right-4
            top-1/2
            z-[100]
            flex
            h-14
            w-14
            -translate-y-1/2
            items-center
            justify-center
            rounded-2xl
            border
            border-white/20
            bg-slate-950/95
            text-white
            shadow-2xl
            backdrop-blur-xl
            transition-all
            duration-300
            hover:scale-105
            hover:bg-slate-900
          "
        >
          <Menu
            size={24}
            className="text-lime-400"
          />
        </button>
      )}

      {/* =====================================================
          BACKGROUND DIM
          ===================================================== */}

      {open && (
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            fixed
            inset-0
            z-[90]
            bg-slate-950/10
          "
        />
      )}

      {/* =====================================================
          STUDY TOOLBOX
          ===================================================== */}

      <aside
        aria-label="IbrSkills Study Toolbox"
        className={`
          fixed
          right-0
          top-1/2
          z-[100]
          w-[300px]
          max-w-[90vw]
          -translate-y-1/2
          rounded-l-3xl
          border
          border-white/20
          bg-slate-950/95
          p-4
          text-white
          shadow-2xl
          backdrop-blur-2xl
          transition-transform
          duration-300
          ${open
            ? "translate-x-0"
            : "translate-x-full"
          }
        `}
      >
        {/* HEADER */}

        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-lime-400">
              IbrSkills
            </p>

            <h2 className="mt-1 text-xl font-bold">
              Study Toolbox
            </h2>
          </div>

          <button
            type="button"
            onClick={closeToolbox}
            aria-label="Close study tools"
            className="
              relative
              z-[110]
              rounded-xl
              p-2
              text-slate-400
              transition
              hover:bg-white/10
              hover:text-white
            "
          >
            <X size={20} />
          </button>
        </div>

        {/* TOOL GRID */}

        <div className="grid grid-cols-2 gap-3">
          {tools.map((tool) => {
            const active =
              selectedTool === tool.id;

            return (
              <button
                key={tool.id}
                type="button"
                onClick={() =>
                  handleToolSelect(tool.id)
                }
                className={`
                  group
                  relative
                  z-[110]
                  flex
                  min-h-[88px]
                  cursor-pointer
                  flex-col
                  items-center
                  justify-center
                  gap-2
                  rounded-2xl
                  border
                  p-3
                  text-center
                  transition-all
                  duration-200

                  ${active
                    ? `
                        border-lime-400
                        bg-lime-400/15
                        shadow-lg
                        shadow-lime-400/10
                      `
                    : `
                        border-white/10
                        bg-white/5
                        hover:-translate-y-1
                        hover:border-lime-400/40
                        hover:bg-lime-400/10
                      `
                  }
                `}
              >
                <span
                  className={`
                    transition

                    ${active
                      ? "text-lime-400"
                      : `
                          text-slate-300
                          group-hover:text-lime-400
                        `
                    }
                  `}
                >
                  {tool.icon}
                </span>

                <span className="text-xs font-medium text-slate-300 group-hover:text-white">
                  {tool.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* ACTIVE TOOL */}

        {selectedTool && (
          <div className="mt-4 rounded-2xl border border-lime-400/20 bg-lime-400/5 p-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-lime-400">
                  Active Tool
                </p>

                <p className="mt-1 text-sm font-semibold text-white">
                  {selectedToolLabel}
                </p>
              </div>

              <button
                type="button"
                onClick={closeTool}
                aria-label={`Close ${selectedToolLabel}`}
                className="
                  rounded-lg
                  p-1
                  text-slate-500
                  transition
                  hover:bg-white/10
                  hover:text-white
                "
              >
                <X size={15} />
              </button>
            </div>
          </div>
        )}

        {/* INFORMATION */}

        <div className="mt-5 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-3">
          <ChevronLeft
            size={16}
            className="shrink-0 text-lime-400"
          />

          <p className="text-xs leading-5 text-slate-400">
            Your study tools stay beside the lesson so you
            never have to leave your learning environment.
          </p>
        </div>
      </aside>

      {/* =====================================================
          REAL ACTIVE TOOLS
          ===================================================== */}

      {selectedTool === "notes" && (
        <StickyNotes
          lessonId={lessonId}
          onClose={closeTool}
        />
      )}

      {selectedTool === "pen" && (
        <PenTool
          lessonId={lessonId}
          onClose={closeTool}
        />
      )}

      {selectedTool === "highlighter" && (
        <HighlighterTool
          lessonId={lessonId}
          onClose={closeTool}
        />
      )}

      {selectedTool === "calculator" && (
        <ScientificCalculator
          onClose={closeTool}
        />
      )}

      {selectedTool === "graph" && (
        <GraphingCalculator
          onClose={closeTool}
        />
      )}

      {selectedTool === "simulation" && (
        <SimulationTool
          simulationId="number-line"
          lessonId={lessonId}
          onClose={closeTool}
        />
      )}

      {selectedTool === "animation" && (
        <AnimationTool
          animationId="number-line-movement"
          lessonId={lessonId}
          onClose={closeTool}
        />
      )}
    </>
  );
}