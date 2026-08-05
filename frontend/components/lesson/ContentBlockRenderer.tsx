import Image from "next/image";

import { ContentBlockType } from "@/lib/generated/prisma/client";

type Props = {
  block: {
    id: string;
    type: ContentBlockType;
    titleEn: string;
    contentEn: string;
    imageUrl: string | null;
    videoUrl: string | null;
    code: string | null;
    formula: string | null;
  };
};

export default function ContentBlockRenderer({
  block,
}: Props) {
  switch (block.type) {
    case "HERO":
      return (
        <section className="space-y-4">
          <h2 className="text-4xl font-bold">
            {block.titleEn}
          </h2>

          <p className="text-lg text-slate-600">
            {block.contentEn}
          </p>
        </section>
      );

    case "OBJECTIVES":
      return (
        <section className="rounded-xl bg-blue-50 p-6">
          <h3 className="mb-3 text-2xl font-bold">
            🎯 {block.titleEn}
          </h3>

          <p>{block.contentEn}</p>
        </section>
      );

    case "THEORY":
      return (
        <section className="space-y-3">
          <h3 className="text-2xl font-bold">
            📖 {block.titleEn}
          </h3>

          <p className="leading-8 whitespace-pre-wrap">
            {block.contentEn}
          </p>
        </section>
      );

    case "DEFINITION":
      return (
        <section className="rounded-xl border-l-4 border-blue-600 bg-blue-50 p-6">
          <h3 className="font-bold text-xl">
            💡 {block.titleEn}
          </h3>

          <p className="mt-2">
            {block.contentEn}
          </p>
        </section>
      );

    case "EXAMPLE":
      return (
        <section className="rounded-xl bg-green-50 p-6">
          <h3 className="font-bold text-xl">
            ✅ {block.titleEn}
          </h3>

          <p className="mt-2 whitespace-pre-wrap">
            {block.contentEn}
          </p>
        </section>
      );

    case "FORMULA":
      return (
        <section className="rounded-xl bg-yellow-50 p-6">
          <h3 className="font-bold text-xl">
            🧮 {block.titleEn}
          </h3>

          <pre className="mt-4 overflow-auto rounded-lg bg-white p-4 text-lg">
            {block.formula}
          </pre>
        </section>
      );

    case "IMAGE":
      return (
        <section className="space-y-4">
          <h3 className="text-2xl font-bold">
            🖼 {block.titleEn}
          </h3>

          {block.imageUrl && (
            <Image
              src={block.imageUrl}
              alt={block.titleEn}
              width={1200}
              height={700}
              className="rounded-xl"
            />
          )}
        </section>
      );

    case "VIDEO":
      return (
        <section className="space-y-4">
          <h3 className="text-2xl font-bold">
            ▶ {block.titleEn}
          </h3>

          {block.videoUrl && (
            <iframe
              src={block.videoUrl}
              className="aspect-video w-full rounded-xl"
              allowFullScreen
            />
          )}
        </section>
      );

    case "CODE":
      return (
        <section className="space-y-4">
          <h3 className="text-2xl font-bold">
            💻 {block.titleEn}
          </h3>

          <pre className="overflow-auto rounded-xl bg-slate-900 p-6 text-green-400">
            <code>
              {block.code}
            </code>
          </pre>
        </section>
      );

    case "SUMMARY":
      return (
        <section className="rounded-xl bg-indigo-50 p-6">
          <h3 className="text-2xl font-bold">
            📌 {block.titleEn}
          </h3>

          <p className="mt-3 whitespace-pre-wrap">
            {block.contentEn}
          </p>
        </section>
      );

    case "HOMEWORK":
      return (
        <section className="rounded-xl bg-red-50 p-6">
          <h3 className="text-2xl font-bold">
            📝 {block.titleEn}
          </h3>

          <p className="mt-3 whitespace-pre-wrap">
            {block.contentEn}
          </p>
        </section>
      );

    default:
      return (
        <section className="rounded-xl border p-6">
          <h3 className="font-bold">
            {block.titleEn}
          </h3>

          <p className="mt-3">
            {block.contentEn}
          </p>
        </section>
      );
  }
}