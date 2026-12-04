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

const ResearchCard = ({ research, index }: { research: any; index: number }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className={`flex flex-col items-stretch overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md md:flex-row ${index % 2 !== 0 ? "md:flex-row-reverse" : ""}`}>
      <div className="relative min-h-[280px] w-full md:min-h-[320px] md:w-1/2">
        <Image src={research.image} alt={research.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
      </div>
      <div className="flex w-full flex-col justify-center p-6 md:w-1/2 md:p-8">
        <h2 className="mb-4 text-2xl font-semibold text-slate-900">{research.title}</h2>
        <div className={`space-y-2 overflow-hidden text-justify leading-relaxed text-slate-600 ${expanded ? "" : "max-h-[180px]"}`}>
          {research.content.map((content: string, i: number) => <p key={i}>{content}</p>)}
        </div>
        <button onClick={() => setExpanded(!expanded)} className="mt-3 w-fit text-sm font-semibold text-cyan-700 transition-colors hover:text-cyan-900">
          {expanded ? "Show less ↑" : "Expand ↓"}
        </button>
      </div>
    </section>
  );
};

const page = () => {
  return (
    <main className="bg-white">
      <div className="container mx-auto px-5 py-12">
        <h1 className="mb-8 text-3xl font-bold text-slate-900 md:text-4xl">Research Areas</h1>
        <div className="space-y-8">
          {ResearchContent.map((research, index) => <ResearchCard key={research.id} research={research} index={index} />)}
        </div>
      </div>
    </main>
  );
};

export default page;
