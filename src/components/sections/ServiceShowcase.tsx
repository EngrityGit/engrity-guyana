"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import type { ImageKey } from "@/data/images";
import { cn } from "@/lib/utils";

type Item = { number: string; title: string; short: string; href: string; image: ImageKey };

/** Dark "featured work"-style showcase: big service names on the left, photo swaps on hover/focus. */
export function ServiceShowcase({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="rounded-[20px] bg-[#111517] p-6 text-white md:p-10 lg:p-12">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div className="flex flex-col">
          <p className="text-lg font-bold">Our services</p>
          <ul className="mt-10 flex flex-1 flex-col justify-center gap-1 lg:mt-0" onMouseLeave={() => setActive(0)}>
            {items.map((s, i) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
                  className={cn("group flex items-baseline gap-4 py-2.5 text-[clamp(1.9rem,1.1rem+2.6vw,3.6rem)] leading-[1.05] font-extrabold tracking-[-0.03em] transition-[color,translate] duration-500", i === active ? "translate-x-2 text-white" : "text-white/35 hover:text-white/70")}
                >
                  <sup className="text-xs font-bold tracking-normal text-white/50">({s.number})</sup>
                  <span>{s.title}</span>
                  <ArrowUpRight aria-hidden className={cn("size-7 shrink-0 self-center text-brand transition-all duration-500", i === active ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0")} />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-md text-white/70">{items[active].short}</p>
        </div>

        <div aria-hidden className="relative aspect-[4/3.3] overflow-hidden rounded-[18px] bg-white/5">
          {items.map((s, i) => (
            <Photo key={s.href} name={s.image} sizes="(min-width:1024px) 540px, 100vw" className={cn("absolute inset-0 transition-[opacity,scale] duration-700 ease-out", i === active ? "scale-100 opacity-100" : "scale-105 opacity-0")} />
          ))}
          <span className="absolute right-4 bottom-4 rounded-full bg-black/45 px-4 py-2 text-sm font-semibold backdrop-blur-md">{items[active].title}</span>
        </div>
      </div>
    </div>
  );
}
