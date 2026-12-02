"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CalendarCheck, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { heroMedia } from "@/data/images";
import { site } from "@/lib/site";

const words = ["QA/QC Inspection", "Non-Destructive Testing", "Compliance Verification", "Technical Training", "Skilled Staffing"];
const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

function LinkedInIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden className="size-[22px] fill-current"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>;
}

export function HomeHero() {
  const [text, setText] = useState(words[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Typewriter
  useEffect(() => {
    if (document.documentElement.classList.contains("reduce-motion")) return;
    let w = 0, c = words[0].length, del = true, t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[w];
      setText(word.slice(0, c));
      let speed = del ? 45 : 90;
      if (del) { c--; if (c < 0) { del = false; w = (w + 1) % words.length; c = 0; speed = 350; } }
      else { c++; if (c > word.length) { del = true; c = word.length; speed = 2200; } }
      t = setTimeout(tick, speed);
    };
    t = setTimeout(tick, 2400);
    return () => clearTimeout(t);
  }, []);

  // Video load & play
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData || document.documentElement.classList.contains("reduce-motion")) return;

    const start = () => { 
      v.src = heroMedia.video; 
      v.load(); 
      v.play()
        .then(() => setIsPlaying(true))
        .catch(() => {}); 
    };

    if (document.readyState === "complete") start(); 
    else window.addEventListener("load", start, { once: true });

    return () => window.removeEventListener("load", start);
  }, []);

  return (
    <section aria-label="Introduction" className="bg-white p-2.5 md:p-4">
      <div className="relative isolate flex min-h-[620px] flex-col justify-center overflow-hidden rounded-[20px] bg-black px-6 pt-16 pb-36 md:h-[calc(100svh-120px)] md:max-h-[860px] md:min-h-[640px] md:px-[6%] md:pb-24">
        
        {/* 1. Poster image: HIDES completely when video is playing so the building never bleeds through */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={heroMedia.poster} 
          alt="" 
          fetchPriority="high" 
          decoding="async" 
          className={`absolute inset-0 -z-30 size-full object-cover ${isPlaying ? "hidden" : "block"}`} 
        />

        {/* 2. Video: kept at opacity-90 with saturate-110 */}
        <video 
          ref={videoRef} 
          muted 
          loop 
          playsInline 
          preload="none" 
          aria-hidden 
          onPlaying={() => setIsPlaying(true)}
          className="absolute inset-0 -z-20 size-full object-cover opacity-90 saturate-110" 
        />

        {/* 3. Black overlay: soft dark tint across the video for text readability */}
        <div 
          aria-hidden 
          className="pointer-events-none absolute inset-0 -z-10 bg-black/40" 
        />

        {/* Text content */}
        <div className="relative z-10 max-w-5xl">
          <p className="hero-in text-sm font-semibold uppercase tracking-[0.18em] text-white md:text-lg" style={d(0)}>Engrity Guyana</p>
          <h1 className="hero-in mt-3 text-[clamp(2.1rem,1.2rem+3.6vw,4.4rem)] leading-[1.04] font-extrabold tracking-[-0.03em] !text-white" style={d(80)}>
            International and Canadian Standards. Local Expertise. Building Guyana’s Future.
          </h1>
          <p className="hero-in mt-5 min-h-[2.6em] text-lg font-extrabold uppercase tracking-wide text-white md:text-2xl" style={d(170)}>
            Trusted partner in <span className="whitespace-nowrap text-[#3d94ff]">{text}<span aria-hidden className="ml-1 animate-[blink_0.8s_infinite] font-light">|</span></span>
          </p>
          <p className="hero-in mt-4 max-w-2xl text-base text-white/85 md:text-[1.05rem]" style={d(250)}>
            Your trusted partner in inspection, compliance verification, technical training and skilled workforce solutions — backed by 15 years of Canadian industry experience.
          </p>
          <div className="hero-in mt-9 flex flex-wrap gap-3" style={d(330)}>
            <Button href="/book-inspection" size="lg" magnetic>Request a Service</Button>
            <Button href="/careers" size="lg" variant="glass" magnetic>Explore Careers</Button>
          </div>
          <p className="hero-in mt-4 text-sm text-white/60 italic" style={d(400)}>Inspection, Compliance, Training &amp; Staffing — International Expertise. Local Commitment.</p>
        </div>

        {/* Stat pills */}
        <ul className="hero-in absolute right-6 bottom-6 z-10 hidden gap-3 md:flex" style={d(450)}>
          {[["15+", "years of Canadian experience"], [String(site.foundedParent), "Engrity Group established"]].map(([n, l]) => (
            <li key={l} className="rounded-2xl border border-white/25 bg-white/10 px-5 py-3 text-white backdrop-blur-md">
              <span className="block text-2xl leading-none font-extrabold">{n}</span>
              <span className="mt-1 block text-xs text-white/80">{l}</span>
            </li>
          ))}
        </ul>

        {/* Corner notch */}
        <div className="hero-notch" aria-label="Quick links">
          <Link href="/contact" aria-label="Contact us" className="hero-notch-icon"><Mail aria-hidden className="size-[22px]" /></Link>
          <Link href="/book-consultation" aria-label="Book a consultation" className="hero-notch-icon"><CalendarCheck aria-hidden className="size-[22px]" /></Link>
          {site.social.linkedin && <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer me" aria-label="LinkedIn" className="hero-notch-icon"><LinkedInIcon /></a>}
        </div>
      </div>
    </section>
  );
}