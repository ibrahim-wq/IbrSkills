"use client";

import {
  Check,
  Highlighter,
  Trash2,
  X,
} from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
} from "react";

type HighlightColor =
  | "yellow"
  | "green"
  | "blue"
  | "pink";

type SavedHighlight = {
  id: string;
  text: string;
  color: HighlightColor;
};

type Props = {
  lessonId: string;
  onClose: () => void;
};

const COLORS: {
  id: HighlightColor;
  label: string;
  value: string;
}[] = [
    {
      id: "yellow",
      label: "Yellow",
      value: "#fde047",
    },
    {
      id: "green",
      label: "Green",
      value: "#86efac",
    },
    {
      id: "blue",
      label: "Blue",
      value: "#93c5fd",
    },
    {
      id: "pink",
      label: "Pink",
      value: "#f9a8d4",
    },
  ];

export default function HighlighterTool({
  lessonId,
  onClose,
}: Props) {
  const storageKey =
    `ibrskills-highlights-${lessonId}`;

  const [selectedColor, setSelectedColor] =
    useState<HighlightColor>("yellow");

  const [selectedText, setSelectedText] =
    useState("");

  const [highlights, setHighlights] =
    useState<SavedHighlight[]>([]);

  /*
   * Browser selection ki permanent copy.
   *
   * User lesson text select karta hai.
   * Phir jab user toolbox par click karta hai,
   * browser selection disappear ho sakti hai.
   *
   * Isliye Range ko clone karke yahan save karte hain.
   */
  const savedRangeRef =
    useRef<Range | null>(null);

  /*
   * ============================================================
   * LOAD SAVED HIGHLIGHTS
   * ============================================================
   */

  useEffect(() => {
    try {
      const saved =
        localStorage.getItem(storageKey);

      if (!saved) {
        return;
      }

      const parsed =
        JSON.parse(saved);

      if (!Array.isArray(parsed)) {
        return;
      }

      setHighlights(parsed);
    } catch (error) {
      console.error(
        "Failed to load highlights:",
        error
      );
    }
  }, [storageKey]);

  /*
   * ============================================================
   * SAVE HIGHLIGHTS
   * ============================================================
   */

  useEffect(() => {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify(highlights)
      );
    } catch (error) {
      console.error(
        "Failed to save highlights:",
        error
      );
    }
  }, [highlights, storageKey]);

  /*
   * ============================================================
   * CAPTURE TEXT SELECTION
   * ============================================================
   *
   * IMPORTANT:
   *
   * Yahan koi data-lesson-content restriction nahi hai.
   *
   * Browser already bata raha hai ke user ne kya text
   * select kiya. Hum usi selection ko capture karte hain.
   */

  useEffect(() => {
    function captureSelection() {
      const selection =
        window.getSelection();

      if (!selection) {
        return;
      }

      if (selection.rangeCount === 0) {
        return;
      }

      const text =
        selection.toString().trim();

      /*
       * Empty selection ignore.
       */
      if (!text) {
        return;
      }

      const range =
        selection.getRangeAt(0);

      /*
       * Save exact browser range.
       */
      savedRangeRef.current =
        range.cloneRange();

      /*
       * Show selected text in toolbox.
       */
      setSelectedText(text);
    }

    /*
     * Mouse selection.
     */
    function handleMouseUp() {
      /*
       * Browser ko selection complete karne ka
       * ek event-cycle dete hain.
       */
      setTimeout(() => {
        captureSelection();
      }, 0);
    }

    /*
     * Keyboard selection:
     *
     * Shift + Arrow
     * Ctrl + A etc.
     */
    function handleKeyUp() {
      setTimeout(() => {
        captureSelection();
      }, 0);
    }

    document.addEventListener(
      "mouseup",
      handleMouseUp
    );

    document.addEventListener(
      "keyup",
      handleKeyUp
    );

    /*
     * selectionchange bhi listen karte hain.
     *
     * Isse mobile / browser-specific selection
     * behavior bhi better handle hota hai.
     */
    document.addEventListener(
      "selectionchange",
      captureSelection
    );

    return () => {
      document.removeEventListener(
        "mouseup",
        handleMouseUp
      );

      document.removeEventListener(
        "keyup",
        handleKeyUp
      );

      document.removeEventListener(
        "selectionchange",
        captureSelection
      );
    };
  }, []);

  /*
   * ============================================================
   * APPLY HIGHLIGHT
   * ============================================================
   */

  function applyHighlight() {
    const range =
      savedRangeRef.current;

    if (!range) {
      return;
    }

    const text =
      range.toString().trim();

    if (!text) {
      return;
    }

    const highlight: SavedHighlight = {
      id: crypto.randomUUID(),
      text,
      color: selectedColor,
    };

    /*
     * Save highlight metadata.
     */
    setHighlights((current) => [
      ...current,
      highlight,
    ]);

    /*
     * Apply actual visual highlight.
     */
    applyVisualHighlight(
      range,
      highlight.id,
      selectedColor
    );

    /*
     * Remove browser's blue selection.
     */
    const selection =
      window.getSelection();

    selection?.removeAllRanges();

    /*
     * Clear temporary selection.
     */
    savedRangeRef.current = null;
    setSelectedText("");
  }

  /*
   * ============================================================
   * DELETE ONE HIGHLIGHT
   * ============================================================
   */

  function deleteHighlight(
    highlight: SavedHighlight
  ) {
    removeVisualHighlight(
      highlight.id
    );

    setHighlights((current) =>
      current.filter(
        (item) =>
          item.id !== highlight.id
      )
    );
  }

  /*
   * ============================================================
   * CLEAR ALL HIGHLIGHTS
   * ============================================================
   */

  function clearHighlights() {
    highlights.forEach((highlight) => {
      removeVisualHighlight(
        highlight.id
      );
    });

    setHighlights([]);
  }

  /*
   * ============================================================
   * COLOR VALUE
   * ============================================================
   */

  function getColorValue(
    color: HighlightColor
  ) {
    return (
      COLORS.find(
        (item) => item.id === color
      )?.value ?? "#fde047"
    );
  }

  return (
    <div
      className="
        fixed
        right-[320px]
        top-1/2
        z-[120]
        w-[360px]
        -translate-y-1/2
        overflow-hidden
        rounded-3xl
        border
        border-white/15
        bg-slate-950
        text-white
        shadow-2xl
      "
    >
      {/* =====================================================
          HEADER
      ===================================================== */}

      <div
        className="
          flex
          items-center
          justify-between
          border-b
          border-white/10
          px-5
          py-4
        "
      >
        <div className="flex items-center gap-3">
          <div
            className="
              rounded-xl
              bg-yellow-400/10
              p-2
              text-yellow-400
            "
          >
            <Highlighter size={20} />
          </div>

          <div>
            <p
              className="
                text-xs
                uppercase
                tracking-[0.18em]
                text-lime-400
              "
            >
              IbrSkills
            </p>

            <h2 className="font-bold">
              Highlighter
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close highlighter"
          className="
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

      {/* =====================================================
          COLOR SELECTOR
      ===================================================== */}

      <div
        className="
          border-b
          border-white/10
          p-4
        "
      >
        <p
          className="
            mb-3
            text-[11px]
            font-semibold
            uppercase
            tracking-wider
            text-slate-400
          "
        >
          Highlight Color
        </p>

        <div className="grid grid-cols-4 gap-2">
          {COLORS.map((color) => {
            const active =
              selectedColor === color.id;

            return (
              <button
                key={color.id}
                type="button"
                /*
                 * IMPORTANT:
                 *
                 * Prevent browser from removing
                 * the selected lesson text.
                 */
                onMouseDown={(event) => {
                  event.preventDefault();
                }}
                onClick={() => {
                  setSelectedColor(
                    color.id
                  );
                }}
                className={`
                  flex
                  items-center
                  justify-center
                  gap-1.5
                  rounded-xl
                  border
                  px-2
                  py-2
                  text-[11px]
                  font-semibold
                  transition
                  ${active
                    ? "border-lime-400 bg-white/10"
                    : "border-white/10 bg-white/5 hover:bg-white/10"
                  }
                `}
              >
                <span
                  className="
                    h-3
                    w-3
                    rounded-full
                  "
                  style={{
                    backgroundColor:
                      color.value,
                  }}
                />

                <span className="text-slate-300">
                  {color.label}
                </span>

                {active && (
                  <Check
                    size={12}
                    className="text-lime-400"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* =====================================================
          SELECTED TEXT
      ===================================================== */}

      <div className="p-4">
        <div
          className="
            rounded-2xl
            border
            border-white/10
            bg-white/5
            p-3
          "
        >
          <p
            className="
              mb-2
              text-[11px]
              font-semibold
              uppercase
              tracking-wider
              text-slate-500
            "
          >
            Selected Text
          </p>

          {selectedText ? (
            <p
              className="
                max-h-20
                overflow-y-auto
                whitespace-pre-wrap
                text-sm
                leading-6
                text-slate-200
              "
            >
              {selectedText}
            </p>
          ) : (
            <p className="text-xs text-slate-500">
              Select text from the lesson.
            </p>
          )}
        </div>

        {/* APPLY BUTTON */}

        <button
          type="button"
          disabled={!selectedText}
          /*
           * Very important:
           *
           * Without this, clicking the button can
           * destroy the browser selection before
           * applyHighlight() runs.
           */
          onMouseDown={(event) => {
            event.preventDefault();
          }}
          onClick={applyHighlight}
          className="
            mt-3
            flex
            w-full
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-lime-400
            px-4
            py-3
            text-sm
            font-bold
            text-slate-950
            transition
            hover:bg-lime-300
            active:scale-[0.98]
            disabled:cursor-not-allowed
            disabled:opacity-40
          "
        >
          <Highlighter size={16} />

          Highlight Selected Text
        </button>
      </div>

      {/* =====================================================
          SAVED HIGHLIGHTS
      ===================================================== */}

      <div
        className="
          border-t
          border-white/10
          p-4
        "
      >
        <div
          className="
            mb-3
            flex
            items-center
            justify-between
          "
        >
          <div className="flex items-center gap-2">
            <p
              className="
                text-[11px]
                font-semibold
                uppercase
                tracking-wider
                text-slate-400
              "
            >
              Saved Highlights
            </p>

            <span
              className="
                rounded-full
                bg-white/10
                px-2
                py-0.5
                text-[10px]
                text-slate-400
              "
            >
              {highlights.length}
            </span>
          </div>

          {highlights.length > 0 && (
            <button
              type="button"
              onClick={clearHighlights}
              className="
                text-[11px]
                font-semibold
                text-red-400
                transition
                hover:text-red-300
              "
            >
              Clear
            </button>
          )}
        </div>

        {highlights.length === 0 ? (
          <div
            className="
              rounded-2xl
              border
              border-dashed
              border-white/10
              bg-white/5
              p-4
              text-center
            "
          >
            <Highlighter
              size={22}
              className="
                mx-auto
                mb-2
                text-slate-600
              "
            />

            <p className="text-xs text-slate-500">
              No highlights yet.
            </p>
          </div>
        ) : (
          <div
            className="
              max-h-44
              space-y-2
              overflow-y-auto
            "
          >
            {highlights.map(
              (highlight) => (
                <div
                  key={highlight.id}
                  className="
                    group
                    flex
                    items-start
                    gap-2
                    rounded-xl
                    border
                    border-white/10
                    bg-white/5
                    p-3
                  "
                >
                  <span
                    className="
                      mt-1.5
                      h-2.5
                      w-2.5
                      shrink-0
                      rounded-full
                    "
                    style={{
                      backgroundColor:
                        getColorValue(
                          highlight.color
                        ),
                    }}
                  />

                  <p
                    className="
                      min-w-0
                      flex-1
                      text-xs
                      leading-5
                      text-slate-300
                    "
                  >
                    {highlight.text}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      deleteHighlight(
                        highlight
                      )
                    }
                    aria-label="Delete highlight"
                    className="
                      shrink-0
                      rounded-lg
                      p-1
                      text-slate-600
                      opacity-0
                      transition
                      group-hover:opacity-100
                      hover:bg-red-500/10
                      hover:text-red-400
                    "
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              )
            )}
          </div>
        )}
      </div>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <div
        className="
          border-t
          border-white/10
          px-4
          py-3
          text-center
          text-[11px]
          text-slate-500
        "
      >
        Highlights are saved for this lesson.
      </div>
    </div>
  );
}

/* ============================================================
   VISUAL HIGHLIGHT ENGINE
   ============================================================ */

function applyVisualHighlight(
  range: Range,
  id: string,
  color: HighlightColor
) {
  /*
   * ==========================================================
   * MODERN BROWSER
   * CSS Custom Highlight API
   * ==========================================================
   */

  if (
    typeof CSS !== "undefined" &&
    "highlights" in CSS &&
    typeof Highlight !== "undefined"
  ) {
    try {
      const cssHighlights =
        CSS.highlights as unknown as {
          set: (
            name: string,
            highlight: Highlight
          ) => void;
        };

      const highlight =
        new Highlight(range);

      cssHighlights.set(
        `ibr-${id}`,
        highlight
      );

      injectHighlightStyle(
        id,
        getHighlightColor(color)
      );

      return;
    } catch (error) {
      console.error(
        "CSS Highlight API failed:",
        error
      );
    }
  }

  /*
   * ==========================================================
   * FALLBACK
   * ==========================================================
   */

  try {
    const mark =
      document.createElement("mark");

    mark.setAttribute(
      "data-ibr-highlight",
      id
    );

    mark.style.backgroundColor =
      getHighlightColor(color);

    mark.style.color =
      "#111827";

    /*
     * surroundContents works for normal
     * text selections.
     */
    range.surroundContents(mark);
  } catch (error) {
    console.error(
      "Could not apply visual highlight:",
      error
    );
  }
}

/* ============================================================
   REMOVE VISUAL HIGHLIGHT
   ============================================================ */

function removeVisualHighlight(
  id: string
) {
  /*
   * CSS Custom Highlight API
   */

  if (
    typeof CSS !== "undefined" &&
    "highlights" in CSS
  ) {
    try {
      const cssHighlights =
        CSS.highlights as unknown as {
          delete: (
            name: string
          ) => void;
        };

      cssHighlights.delete(
        `ibr-${id}`
      );

      const style =
        document.querySelector(
          `[data-ibr-highlight-style="${id}"]`
        );

      style?.remove();
    } catch (error) {
      console.error(
        "Could not remove CSS highlight:",
        error
      );
    }
  }

  /*
   * Fallback <mark>
   */

  const marks =
    document.querySelectorAll(
      `[data-ibr-highlight="${id}"]`
    );

  marks.forEach((mark) => {
    const parent =
      mark.parentNode;

    if (!parent) {
      return;
    }

    while (mark.firstChild) {
      parent.insertBefore(
        mark.firstChild,
        mark
      );
    }

    parent.removeChild(mark);

    parent.normalize();
  });
}

/* ============================================================
   COLOR
   ============================================================ */

function getHighlightColor(
  color: HighlightColor
) {
  switch (color) {
    case "green":
      return "rgba(134, 239, 172, 0.65)";

    case "blue":
      return "rgba(147, 197, 253, 0.65)";

    case "pink":
      return "rgba(249, 168, 212, 0.65)";

    case "yellow":
    default:
      return "rgba(253, 224, 71, 0.65)";
  }
}

/* ============================================================
   CSS HIGHLIGHT STYLE
   ============================================================ */

function injectHighlightStyle(
  id: string,
  color: string
) {
  const existing =
    document.querySelector(
      `[data-ibr-highlight-style="${id}"]`
    );

  if (existing) {
    return;
  }

  const style =
    document.createElement("style");

  style.setAttribute(
    "data-ibr-highlight-style",
    id
  );

  style.textContent = `
    ::highlight(ibr-${id}) {
      background-color: ${color};
      color: inherit;
      border-radius: 3px;
    }
  `;

  document.head.appendChild(style);
}