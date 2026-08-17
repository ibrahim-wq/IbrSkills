"use client";

import { Plus, StickyNote, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";

type StickyNoteItem = {
  id: string;
  text: string;
  createdAt: string;
};

type Props = {
  lessonId: string;
  onClose: () => void;
};

export default function StickyNotes({
  lessonId,
  onClose,
}: Props) {
  const storageKey = `ibrskills-notes-${lessonId}`;

  const [notes, setNotes] = useState<StickyNoteItem[]>(() => {
    if (typeof window === "undefined") {
      return [];
    }

    try {
      const saved = localStorage.getItem(storageKey);

      if (!saved) {
        return [];
      }

      const parsed: unknown = JSON.parse(saved);

      if (!Array.isArray(parsed)) {
        return [];
      }

      return parsed.filter(
        (item): item is StickyNoteItem =>
          typeof item === "object" &&
          item !== null &&
          "id" in item &&
          "text" in item &&
          "createdAt" in item &&
          typeof item.id === "string" &&
          typeof item.text === "string" &&
          typeof item.createdAt === "string"
      );
    } catch (error) {
      console.error("Failed to load notes:", error);
      return [];
    }
  });

  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(
    null
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify(notes)
      );
    } catch (error) {
      console.error("Failed to save notes:", error);
    }
  }, [notes, storageKey]);

  function createNote() {
    const newNote: StickyNoteItem = {
      id: crypto.randomUUID(),
      text: "",
      createdAt: new Date().toISOString(),
    };

    setNotes((current) => [newNote, ...current]);
    setSelectedNoteId(newNote.id);
  }

  function updateNote(id: string, text: string) {
    setNotes((current) =>
      current.map((note) =>
        note.id === id
          ? {
            ...note,
            text,
          }
          : note
      )
    );
  }

  function deleteNote(id: string) {
    setNotes((current) =>
      current.filter((note) => note.id !== id)
    );

    setSelectedNoteId((current) =>
      current === id ? null : current
    );
  }

  const selectedNote = notes.find(
    (note) => note.id === selectedNoteId
  );

  return (
    <div className="fixed right-[320px] top-1/2 z-[120] w-[360px] -translate-y-1/2 overflow-hidden rounded-3xl border border-white/15 bg-slate-950 text-white shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-lime-400/10 p-2 text-lime-400">
            <StickyNote size={20} />
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-lime-400">
              IbrSkills
            </p>

            <h2 className="font-bold">
              Sticky Notes
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close sticky notes"
          className="rounded-xl p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
        >
          <X size={20} />
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-white/10 p-4">
        <p className="text-xs text-slate-400">
          {notes.length}{" "}
          {notes.length === 1 ? "note" : "notes"}
        </p>

        <button
          type="button"
          onClick={createNote}
          className="flex items-center gap-2 rounded-xl bg-lime-400 px-3 py-2 text-xs font-bold text-slate-950 transition hover:bg-lime-300 active:scale-95"
        >
          <Plus size={16} />
          New Note
        </button>
      </div>

      {/* Notes List */}
      <div className="max-h-[420px] overflow-y-auto p-4">
        {notes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 bg-white/5 p-6 text-center">
            <StickyNote
              size={28}
              className="mx-auto mb-3 text-slate-500"
            />

            <p className="text-sm font-semibold text-slate-300">
              No notes yet
            </p>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Create a note to save something important
              from this lesson.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {notes.map((note) => {
              const isSelected =
                selectedNoteId === note.id;

              return (
                <button
                  key={note.id}
                  type="button"
                  onClick={() =>
                    setSelectedNoteId(note.id)
                  }
                  className={`w-full rounded-2xl border p-3 text-left transition ${isSelected
                    ? "border-lime-400/50 bg-lime-400/10"
                    : "border-white/10 bg-white/5 hover:border-lime-400/30 hover:bg-white/10"
                    }`}
                >
                  <p className="line-clamp-3 whitespace-pre-wrap text-sm text-slate-200">
                    {note.text || "Empty note"}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Editor */}
      {selectedNote && (
        <div className="border-t border-white/10 p-4">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-lime-400">
              Edit Note
            </p>

            <button
              type="button"
              onClick={() =>
                deleteNote(selectedNote.id)
              }
              aria-label="Delete note"
              className="rounded-lg p-2 text-red-400 transition hover:bg-red-500/10"
            >
              <Trash2 size={16} />
            </button>
          </div>

          <textarea
            value={selectedNote.text}
            onChange={(event) =>
              updateNote(
                selectedNote.id,
                event.target.value
              )
            }
            autoFocus
            placeholder="Write your note..."
            className="min-h-[130px] w-full resize-none rounded-2xl border border-white/10 bg-white/5 p-3 text-sm leading-6 text-white outline-none placeholder:text-slate-500 focus:border-lime-400/50"
          />
        </div>
      )}

      {/* Footer */}
      <div className="border-t border-white/10 px-4 py-3 text-center text-[11px] text-slate-500">
        Notes are saved automatically for this lesson.
      </div>
    </div>
  );
}