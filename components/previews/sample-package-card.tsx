"use client";

import Image from "next/image";
import { ArrowUpRight, Heart } from "lucide-react";
import { useState } from "react";
import weddingImage from "@/app/public/assets/pkg_wedding_feast_1798204115816.jpg";

export default function SamplePackageCard() {
  const [saved, setSaved] = useState(false);

  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-sage-soft">
        <Image
          src={weddingImage}
          alt="A wedding catering table with rice, grilled food, and flowers"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          sizes="(min-width: 768px) 45vw, 100vw"
          fill
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-emerald-dark/80 to-transparent px-4 pb-4 pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-ivory">
            <span className="text-sm font-medium">Sample kitchen</span>
            <span className="font-mono text-sm font-medium tabular-nums text-saffron">৳1,250 / head</span>
          </div>
        </div>
        <button
          type="button"
          aria-label={saved ? "Remove sample from saved menus" : "Save sample menu"}
          aria-pressed={saved}
          onClick={() => setSaved(!saved)}
          className={`absolute right-3.5 top-3.5 grid h-9 w-9 place-items-center rounded-full backdrop-blur-sm transition-colors ${
            saved ? "bg-saffron text-ink" : "bg-emerald-dark/65 text-ivory hover:bg-ivory hover:text-emerald-deep"
          }`}
        >
          <Heart size={18} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
        </button>
      </div>
      <div className="flex flex-1 flex-col pt-4">
        <p className="text-xs text-ink-muted">Wedding · Min 30 guests · 3 courses</p>
        <h2 className="mt-2 text-[22px] font-medium leading-[1.2] text-emerald-deep">Wedding Feast</h2>
        <p className="mt-2 flex-1 text-sm leading-6 text-ink-secondary">
          A sample catering package for a wedding celebration.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-sage pt-3.5">
          <span className="text-xs text-ink-muted">Fixed BDT pricing · 0 upfront</span>
          <a href="#sample-estimate" className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-deep">
            Try estimate <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
