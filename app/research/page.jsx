"use client";

import { useState } from "react";
import { ResearchContent } from "@/constants";
import Image from "next/image";

const ResearchSection = ({ research, index }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className={`flex flex-col items-center gap-8 py-10 md:flex-row md:gap-12 ${index % 2 !== 0 ? "md:flex-row-reverse" : ""}`}>
      <div className="relative h-[260px] w-full shrink-0 md:h-[320px] md:w-[45%]">
        <Image src={research.image} alt={research.title} fill sizes="(max-width: 768px) 100vw, 45vw" className="object-contain" />
      </div>
      <div className="w-full md:w-[55%]">
        <h2 className="mb-4 text-2xl font-semibold text-slate-900 md:text-3xl">{research.title}</h2>
        <div className={`space-y-3 overflow-hidden text-justify leading-7 text-slate-600 ${expanded ? "" : "max-h-[210px]"}`}>
          {research.content.map((content, i) => <p key={i}>{content}</p>)}
        </div>
        <button onClick={() => setExpanded(!expanded)} className="mt-3 text-sm font-semibold text-cyan-700 hover:text-cyan-900">
          {expanded ? "Show less ↑" : "Expand ↓"}
        </button>
      </div>
    </section>
  );
};

const Page = () => {
  return (
    <main className="bg-white">
      <div className="container mx-auto px-5 py-10">
        <h1 className="mb-4 text-3xl font-bold text-slate-900 md:text-4xl">Research Areas</h1>
        <div>
          {ResearchContent.map((research, index) => <ResearchSection key={research.id} research={research} index={index} />)}
        </div>
      </div>
    </main>
  );
};

export default Page;
