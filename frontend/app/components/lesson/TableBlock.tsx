"use client";

import { useLanguage } from "@/app/LanguageProvider";
import type { LessonContentBlock } from "@/types/contentBlock";

interface TableBlockProps {
  block: LessonContentBlock;
}

type TableRow = Record<string, unknown>;

function normalizeTableData(
  data: unknown
): TableRow[] {
  if (!Array.isArray(data)) {
    return [];
  }

  return data.filter(
    (row): row is TableRow =>
      typeof row === "object" &&
      row !== null &&
      !Array.isArray(row)
  );
}

function displayValue(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }

  if (
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return String(value);
  }

  return JSON.stringify(value);
}

export default function TableBlock({
  block,
}: TableBlockProps) {
  const { language } = useLanguage();

  const rows = normalizeTableData(block.tableData);

  if (rows.length === 0) {
    return (
      <section
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        dir={language === "ur" ? "rtl" : "ltr"}
      >
        <h3 className="text-2xl font-bold text-slate-900">
          {block.title[language]}
        </h3>

        {block.content[language] && (
          <p className="mt-4 whitespace-pre-wrap text-base leading-8 text-slate-700">
            {block.content[language]}
          </p>
        )}

        <div className="mt-6 rounded-xl bg-slate-50 p-5 text-slate-500">
          No table data available.
        </div>
      </section>
    );
  }

  const columns = Array.from(
    new Set(rows.flatMap((row) => Object.keys(row)))
  );

  return (
    <section
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      dir={language === "ur" ? "rtl" : "ltr"}
    >
      <h3 className="text-2xl font-bold text-slate-900">
        {block.title[language]}
      </h3>

      {block.content[language] && (
        <p className="mt-4 whitespace-pre-wrap text-base leading-8 text-slate-700">
          {block.content[language]}
        </p>
      )}

      <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full min-w-[500px] border-collapse">
          <thead>
            <tr className="bg-slate-100">
              {columns.map((column) => (
                <th
                  key={column}
                  className="border-b border-slate-200 px-5 py-4 text-left text-sm font-bold text-slate-900"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="border-b border-slate-100 last:border-b-0"
              >
                {columns.map((column) => (
                  <td
                    key={column}
                    className="px-5 py-4 text-sm text-slate-700"
                  >
                    {displayValue(row[column])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}