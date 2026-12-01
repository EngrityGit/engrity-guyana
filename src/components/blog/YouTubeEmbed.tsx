"use client";

import { useState } from "react";
import { Play } from "lucide-react";

/** Privacy-friendly click-to-load YouTube player: nothing is requested from YouTube until the visitor presses play. */
export function YouTubeEmbed({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="relative aspect-video w-full bg-tint">
      {on ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button type="button" onClick={() => setOn(true)} aria-label={`Play video: ${title}`} className="group absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <span className="inline-flex size-20 items-center justify-center rounded-full bg-brand-strong text-white shadow-lift transition-transform duration-300 group-hover:scale-110"><Play aria-hidden className="ml-1 size-9 fill-current" /></span>
          <span className="max-w-md text-lg font-bold text-ink">{title}</span>
          <span className="text-sm text-ink/80">Plays from YouTube (privacy-enhanced mode) when you press play.</span>
        </button>
      )}
    </div>
  );
}
