"use client";

import { useLanguage } from "@/app/LanguageProvider";
import type { LessonContentBlock } from "@/types/contentBlock";

interface SimulationBlockProps {
  block: LessonContentBlock;
}

export default function SimulationBlock({
  block,
}: SimulationBlockProps) {
  const { language } = useLanguage();

  const title = block.title[language];
  const content = block.content[language];

  const hasTableData =
    block.tableData !== null &&
    block.tableData !== undefined;

  return (
    <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
          Simulation
        </p>

        <h3 className="mt-1 text-2xl font-bold text-slate-900">
          {title}
        </h3>
      </div>

      {content && (
        <div className="mt-5 rounded-xl bg-white p-5 shadow-sm">
          <p className="whitespace-pre-wrap leading-8 text-slate-700">
            {content}
          </p>
        </div>
      )}

      {block.formula && (
        <div className="mt-5 rounded-xl border border-yellow-200 bg-yellow-50 p-5">
          <h4 className="font-semibold text-slate-900">
            Formula
          </h4>

          <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg bg-white p-4 text-slate-800">
            {block.formula}
          </pre>
        </div>
      )}

      {block.code && (
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-900 p-5">
          <h4 className="font-semibold text-white">
            Code
          </h4>

          <pre className="mt-3 overflow-x-auto whitespace-pre-wrap text-sm text-green-400">
            <code>{block.code}</code>
          </pre>
        </div>
      )}

      {block.videoUrl && (
        <div className="mt-5 overflow-hidden rounded-xl">
          <iframe
            src={block.videoUrl}
            title={title}
            className="aspect-video w-full"
            allowFullScreen
          />
        </div>
      )}

      {hasTableData && (
        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5">
          <h4 className="font-semibold text-slate-900">
            Simulation Data
          </h4>

          <pre className="mt-3 overflow-x-auto whitespace-pre-wrap text-sm text-slate-700">
            {JSON.stringify(
              block.tableData,
              null,
              2
            )}
          </pre>
        </div>
      )}
    </section>
  );
}
