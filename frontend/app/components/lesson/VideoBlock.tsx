"use client";

import type { LessonContentBlock } from "@/types/contentBlock";
import BaseBlock from "./BaseBlock";

interface VideoBlockProps {
  block: LessonContentBlock;
}

function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);

    if (parsed.hostname.includes("youtube.com")) {
      const videoId = parsed.searchParams.get("v");

      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`;
      }

      if (parsed.pathname.startsWith("/embed/")) {
        return url;
      }
    }

    if (parsed.hostname === "youtu.be") {
      const videoId = parsed.pathname.replace("/", "");

      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`;
      }
    }

    return null;
  } catch {
    return null;
  }
}

export default function VideoBlock({
  block,
}: VideoBlockProps) {
  if (!block.videoUrl) {
    return <BaseBlock block={block} />;
  }

  const embedUrl = getYouTubeEmbedUrl(block.videoUrl);

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="p-6">
        <h3 className="text-2xl font-bold text-slate-900">
          {block.title.en}
        </h3>

        {block.content.en && (
          <p className="mt-4 whitespace-pre-wrap text-base leading-8 text-slate-700">
            {block.content.en}
          </p>
        )}
      </div>

      <div className="aspect-video w-full bg-slate-950">
        {embedUrl ? (
          <iframe
            src={embedUrl}
            title={block.title.en || "Lesson video"}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <video
            src={block.videoUrl}
            controls
            className="h-full w-full object-contain"
          >
            Your browser does not support video playback.
          </video>
        )}
      </div>
    </section>
  );
}