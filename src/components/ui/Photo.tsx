"use client";

import { useState } from "react";
import Image, { type ImageLoaderProps } from "next/image";
import { ImageOff } from "lucide-react";
import { images, type ImageKey } from "@/data/images";
import { cn } from "@/lib/utils";

const unsplashLoader = ({ src, width, quality }: ImageLoaderProps) =>
  `${src}${src.includes("?") ? "&" : "?"}auto=format&fit=crop&w=${width}&q=${quality ?? 72}`;

type Props = {
  /** Key from src/data/images.ts, or pass `src` directly */
  name?: ImageKey;
  src?: string;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  /** CSS object-position, e.g. "center 30%" */
  position?: string;
};

/**
 * Responsive photo that fills its parent box (give the parent an aspect ratio or height).
 * Remote Unsplash photos use a lightweight CDN loader; local files in /public use Next's optimizer.
 * Falls back to a soft brand-tinted block if an image fails to load.
 */
export function Photo({ name, src, alt, sizes = "(min-width:1024px) 50vw, 100vw", priority, className, imgClassName, position }: Props) {
  const [failed, setFailed] = useState(false);
  const entry = name ? images[name] : undefined;
  const finalSrc = src ?? entry?.src ?? "";
  const finalAlt = alt ?? entry?.alt ?? "";
  const remote = /^https?:/.test(finalSrc);

  return (
    <div className={cn(!/\b(absolute|fixed|sticky)\b/.test(className ?? "") && "relative", "overflow-hidden bg-tint", className)}>
      {failed ? (
        <div role="img" aria-label={finalAlt} className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-tint to-surface text-brand/40"><ImageOff aria-hidden className="size-10" /></div>
      ) : (
        <Image
          src={finalSrc} alt={finalAlt} fill sizes={sizes} priority={priority}
          loader={remote && finalSrc.includes("unsplash.com") ? unsplashLoader : undefined}
          unoptimized={remote && !finalSrc.includes("unsplash.com")}
          onError={() => setFailed(true)}
          className={cn("object-cover", imgClassName)}
          style={position ? { objectPosition: position } : undefined}
        />
      )}
    </div>
  );
}
