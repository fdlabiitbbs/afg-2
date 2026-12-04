// import { ResearchContent } from "@/constants";
// import Image from "next/image";

// const page = () => {
//   return (
//     <>
//       <div className="">
//         {ResearchContent.map((research, index) => {
//           return (
//             <section className="body-font" key={research.id}>
//               <div className="container mx-auto flex px-5 py-8 md:flex-row flex-col items-center">
//                 <div className="lg:max-w-lg lg:w-full md:w-1/2 w-full md:mb-0 mb-10 flex items-center justify-center">
//                   <Image
//                     className="w-full border-2"
//                     alt="hero"
//                     src={research.image}
//                     width={1000}
//                     height={1000}
//                   />
//                 </div>
//                 <div
//                   className="lg:flex-grow md:w-1/2 lg:pl-12 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center"
//                   key={research.id}
//                 >
//                   <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium">
//                     {research.title}
//                   </h1>
//                   <div className="mb-3 leading-relaxed text-justify">
//                     {research.content.map((content, index) => {
//                       return (
//                         <p className="mb-1" key={content}>
//                           {content}
//                         </p>
//                       );
//                     })}
//                   </div>
//                 </div>
//               </div>
//             </section>
//           );
//         })}
//       </div>
//     </>
//   );
// };

// export default page;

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
        <div className="divide-y divide-slate-200">
          {ResearchContent.map((research, index) => <ResearchSection key={research.id} research={research} index={index} />)}
        </div>
      </div>
    </main>
  );
};

export default Page;
