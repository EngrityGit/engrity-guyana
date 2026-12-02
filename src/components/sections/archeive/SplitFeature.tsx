"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { ImageKey } from "@/data/images";

type Props = {
  label: string;
  title: string;
  lead: string;
  checks: string[];
  rows: { title: string; href: string }[];
  image: ImageKey;
  cta: { label: string; href: string };
};

/**
 * SplitFeature with iPhone Duo 3D fold scroll animation.
 * Features progressively stagger in on the left while the iPhone Duo unfolds on the right.
 */
export function SplitFeature({
  label,
  title,
  lead,
  checks,
  rows,
  image,
  cta,
}: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate scroll progress through the section (0 = entering, 1 = fully scrolled)
      const totalScrollable = rect.height - windowHeight;
      const currentScroll = -rect.top;

      let progress = 0;
      if (totalScrollable > 0) {
        progress = Math.min(Math.max(currentScroll / totalScrollable, 0), 1);
      } else {
        // Fallback for smaller viewports
        progress = Math.min(
          Math.max((windowHeight - rect.top) / (windowHeight + rect.height), 0),
          1
        );
      }
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 3D Fold angles & progressive optical effects (chuspeeism technique)
  // Fold starts at ~135 degrees (partially closed) and unfolds to 0 (flat open)
  const foldAngle = (1 - scrollProgress) * 135; 
  const hingeShadow = (1 - scrollProgress) * 0.65;
  const progressiveBlur = (1 - scrollProgress) * 16; // Blur fades as glass flattens
  const specularOpacity = Math.sin(scrollProgress * Math.PI) * 0.45; // Glint sweep during unfold

  return (
    <section ref={sectionRef} className="relative bg-white min-h-[175vh] w-full">
      {/* Sticky viewport frame */}
      <div className="sticky top-0 flex min-h-screen items-center py-12 md:py-20 overflow-hidden">
        <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16 w-full">
          
          {/* LEFT COLUMN: Features with staggered scroll reveal */}
          <div className="flex flex-col justify-center">
            {/* Label */}
            <p
              className="border-b border-line pb-4 text-xs font-mono uppercase tracking-widest text-ink/70 transition-all duration-700"
              style={{
                opacity: Math.min(scrollProgress * 2.5, 1),
                transform: `translateY(${(1 - Math.min(scrollProgress * 2.5, 1)) * 14}px)`,
              }}
            >
              <span className="inline-flex items-center gap-2">
                <Sparkles className="size-3.5 text-brand animate-pulse" />
                {label}
              </span>
            </p>

            {/* Title */}
            <h2
              className="text-h2 border-b border-line py-7 font-extrabold tracking-tight text-ink transition-all duration-700"
              style={{
                opacity: Math.min(Math.max((scrollProgress - 0.1) * 2.5, 0), 1),
                transform: `translateY(${(1 - Math.min(Math.max((scrollProgress - 0.1) * 2.5, 0), 1)) * 18}px)`,
              }}
            >
              {title}
            </h2>

            {/* Lead */}
            <p
              className="pt-7 text-lead text-ink/80 transition-all duration-700"
              style={{
                opacity: Math.min(Math.max((scrollProgress - 0.2) * 2.5, 0), 1),
                transform: `translateY(${(1 - Math.min(Math.max((scrollProgress - 0.2) * 2.5, 0), 1)) * 18}px)`,
              }}
            >
              {lead}
            </p>

            {/* Checkpoints */}
            <ul className="grid gap-x-8 gap-y-3 py-7 sm:grid-cols-2">
              {checks.map((c, i) => {
                const itemThreshold = 0.25 + i * 0.08;
                const itemOpacity = Math.min(Math.max((scrollProgress - itemThreshold) * 3, 0), 1);
                return (
                  <li
                    key={c}
                    className="flex items-start gap-3 font-medium text-ink transition-all duration-500"
                    style={{
                      opacity: itemOpacity,
                      transform: `translateY(${(1 - itemOpacity) * 12}px)`,
                    }}
                  >
                    <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-tint text-brand shadow-sm">
                      <Check aria-hidden className="size-3.5" strokeWidth={3} />
                    </span>
                    {c}
                  </li>
                );
              })}
            </ul>

            {/* Link Rows */}
            <ul className="border-t border-line">
              {rows.map((r, i) => {
                const rowThreshold = 0.5 + i * 0.1;
                const rowOpacity = Math.min(Math.max((scrollProgress - rowThreshold) * 3, 0), 1);
                return (
                  <li
                    key={r.href}
                    className="border-b border-line transition-all duration-500"
                    style={{
                      opacity: rowOpacity,
                      transform: `translateY(${(1 - rowOpacity) * 12}px)`,
                    }}
                  >
                    <Link
                      href={r.href}
                      className="group flex items-center justify-between py-4 text-lg font-bold text-ink transition-colors hover:text-brand-ink"
                    >
                      {r.title}
                      <ArrowUpRight
                        aria-hidden
                        className="size-5 text-brand transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* CTA Button */}
            <div
              className="pt-8 transition-all duration-700"
              style={{
                opacity: Math.min(Math.max((scrollProgress - 0.75) * 3, 0), 1),
                transform: `translateY(${(1 - Math.min(Math.max((scrollProgress - 0.75) * 3, 0), 1)) * 14}px)`,
              }}
            >
              <Button href={cta.href} variant="outline" magnetic>
                {cta.label}
              </Button>
            </div>
          </div>

          {/* RIGHT COLUMN: iPhone Duo 3D Unfolding Hardware */}
          <div className="relative flex items-center justify-center py-6 [perspective:1800px] select-none">
            {/* Ambient Shadow cast under the phone */}
            <div
              className="absolute -bottom-8 h-10 w-[80%] rounded-[100%] bg-black/25 blur-2xl transition-transform duration-100"
              style={{
                transform: `scale(${0.75 + scrollProgress * 0.35})`,
                opacity: 0.3 + scrollProgress * 0.4,
              }}
            />

            {/* Duo Dual-Chassis Wrapper */}
            <div
              className="relative flex aspect-[1.32/1] w-full max-w-[580px] items-stretch justify-center [transform-style:preserve-3d] transition-transform duration-75"
              style={{
                // Subtle dynamic isometric tilt that flattens out as user completes the scroll
                transform: `rotateX(${(1 - scrollProgress) * 12}deg) rotateZ(${(1 - scrollProgress) * -4}deg)`,
              }}
            >
              {/* LEFT HALF (Hinged Cover screen that swings open) */}
              <div
                className="relative w-1/2 h-full [transform-style:preserve-3d] origin-right will-change-transform"
                style={{
                  transform: `rotateY(${foldAngle}deg)`,
                }}
              >
                {/* Outer Hardware Edge (Titanium Bezel & Chamfer) */}
                <div className="absolute inset-0 rounded-l-[2.4rem] rounded-r-md border-[5px] border-r-0 border-neutral-900 bg-neutral-950 p-[3px] shadow-[-18px_20px_35px_rgba(0,0,0,0.4)]">
                  {/* Left Inner OLED Display */}
                  <div className="relative h-full w-full overflow-hidden rounded-l-[2rem] rounded-r-sm bg-neutral-900">
                    {/* Synchronized Projected Left Half of Photo */}
                    <div className="absolute inset-0 w-[200%] h-full left-0">
                      <Photo
                        name={image}
                        sizes="(min-width:1024px) 600px, 100vw"
                        className="size-full object-cover"
                      />
                    </div>

                    {/* Progressive Depth Blur layer (optical fold dispersion) */}
                    <div
                      className="pointer-events-none absolute inset-0 backdrop-blur-[20px] transition-opacity"
                      style={{
                        backdropFilter: `blur(${progressiveBlur}px)`,
                        opacity: 1 - scrollProgress,
                      }}
                    />

                    {/* Dynamic Hinge Shadow / Crease gradient */}
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black"
                      style={{ opacity: hingeShadow }}
                    />

                    {/* Specular glass reflection sweep during motion */}
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white to-transparent"
                      style={{ opacity: specularOpacity }}
                    />
                  </div>
                </div>

                {/* Spine Hinge Joint Accents */}
                <div className="absolute -right-[1.5px] top-4 bottom-4 w-[3px] rounded-full bg-gradient-to-b from-neutral-700 via-neutral-500 to-neutral-700 opacity-80" />
              </div>

              {/* RIGHT HALF (Stationary camera chassis) */}
              <div className="relative w-1/2 h-full [transform-style:preserve-3d]">
                {/* Outer Hardware Edge */}
                <div className="absolute inset-0 rounded-r-[2.4rem] rounded-l-md border-[5px] border-l-0 border-neutral-900 bg-neutral-950 p-[3px] shadow-[18px_20px_35px_rgba(0,0,0,0.35)]">
                  {/* Right Inner OLED Display */}
                  <div className="relative h-full w-full overflow-hidden rounded-r-[2rem] rounded-l-sm bg-neutral-900">
                    {/* Synchronized Projected Right Half of Photo */}
                    <div className="absolute inset-0 w-[200%] h-full -left-[100%]">
                      <Photo
                        name={image}
                        sizes="(min-width:1024px) 600px, 100vw"
                        className="size-full object-cover"
                      />
                    </div>

                    {/* Subtle crease shadow originating from spine */}
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent to-black"
                      style={{ opacity: hingeShadow * 0.7 }}
                    />

                    {/* Status Pill / Camera Sensor Notch */}
                    <div className="absolute right-5 top-4 flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 backdrop-blur-md">
                      <div className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                      <div className="size-2.5 rounded-full bg-neutral-800 border border-neutral-700" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Central Spine Micro-Gap & Crease */}
              <div
                className="pointer-events-none absolute left-1/2 top-2 bottom-2 w-[1px] -translate-x-1/2 bg-black/40 blur-[0.5px] z-20 transition-opacity"
                style={{ opacity: 0.4 + (1 - scrollProgress) * 0.5 }}
              />
            </div>
          </div>

        </Container>
      </div>
    </section>
  );
}