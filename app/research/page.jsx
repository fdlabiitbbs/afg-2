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

import { ResearchContent } from "@/constants";
import Image from "next/image";

const page = () => {
  return (
    <main className="bg-white">
      <div className="container mx-auto px-5 py-12">
        <h1 className="mb-8 text-3xl font-bold text-slate-900 md:text-4xl">Research Areas</h1>
        <div className="space-y-8">
          {ResearchContent.map((research, index) => (
            <section key={research.id} className={`flex flex-col items-center overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md md:flex-row ${index % 2 !== 0 ? "md:flex-row-reverse" : ""}`}>
              <div className="w-full md:w-1/2">
                <Image src={research.image} alt={research.title} width={1000} height={1000} className="h-64 w-full object-contain bg-slate-50" />
              </div>
              <div className="flex h-64 w-full flex-col p-6 md:w-1/2 md:p-8">
                <h2 className="mb-3 text-2xl font-semibold text-slate-900">{research.title}</h2>
                <details className="group flex min-h-0 flex-1 flex-col">
                  <div className="min-h-0 flex-1 overflow-hidden group-open:overflow-visible">
                    {research.content.map((content, i) => <p key={i} className="mb-2 text-justify leading-relaxed text-slate-600">{content}</p>)}
                  </div>
                  <summary className="mt-2 w-fit cursor-pointer list-none text-sm font-semibold text-cyan-700 hover:text-cyan-900 [&::-webkit-details-marker]:hidden">
                    <span className="group-open:hidden">Expand ↓</span>
                    <span className="hidden group-open:inline">Show less ↑</span>
                  </summary>
                </details>
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
};

export default page;
