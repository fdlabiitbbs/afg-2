// import React from "react";
// import { ResearchFacilities } from "@/constants";
// import Image from "next/image";

// const page = () => {
//   return (
//     <>
//       <div>
//         {ResearchFacilities.map((research) => {
//           return (
//             <section className="body-font" key={research.id}>
//               <div className="container mx-auto flex px-5 py-2 md:flex-row flex-col items-center">
//                 <div className="md:mb-0 mb-10 lg:w-[30%]">
//                   <Image
//                     className="h-full border-2"
//                     alt={research.title}
//                     src={research.image}
//                     width={1000}
//                   />
//                 </div>
//                 <div className="lg:flex-grow md:w-1/2 lg:pl-12 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center">
//                   <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium">
//                     {research.title}
//                   </h1>
//                   <p className="mb-3 leading-relaxed text-justify">
//                     {research.content}
//                   </p>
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


import React from "react";
import { ResearchFacilities } from "@/constants";
import Image from "next/image";

const page = () => {
  const experimental = ResearchFacilities.filter((r) => r.title !== "Computational Facility");
  const computational = ResearchFacilities.filter((r) => r.title === "Computational Facility");

  const renderFacilities = (items, alternate = true) => items.map((research, index) => (
    <section key={research.id} className="group grid grid-cols-1 md:grid-cols-12 items-center gap-8 md:gap-12">
      <div className={`md:col-span-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-sm ${alternate && index % 2 !== 0 ? "md:order-2" : ""}`}>
        <Image src={research.image} alt={research.title} width={1000} height={700} sizes="(max-width: 768px) 100vw, 42vw" className="h-auto max-h-[340px] w-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]" />
      </div>
      <div className={`md:col-span-7 ${alternate && index % 2 !== 0 ? "md:order-1" : ""}`}>
        <div className="mb-3 h-1 w-12 rounded-full bg-cyan-500 transition-all group-hover:w-20" />
        <h3 className="mb-4 text-2xl font-bold text-slate-900 group-hover:text-cyan-700">{research.title}</h3>
        <p className="text-justify text-base leading-8 text-slate-600">{research.content}</p>
      </div>
    </section>
  ));

  return (
    <main className="bg-white">
      {/* INTRODUCTORY BANNER IMAGE TO BE ADDED LATER */}
      <section className="relative overflow-hidden bg-[#0B1D32]">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1D32] via-[#0B1D32]/90 to-[#0B1D32]/60" />
        <div className="relative mx-auto flex min-h-[280px] max-w-7xl flex-col justify-center px-6 py-16 md:min-h-[320px] md:px-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">Applied Fluids Group | IIT Bhubaneswar</p>
          <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl">Research Facilities</h1>
          <div className="mb-5 h-1 w-20 rounded-full bg-cyan-400" />
          <p className="max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">Advanced experimental and computational facilities supporting research in fluid mechanics and related areas.</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-12 md:px-10">
        <h2 className="mb-3 border-l-4 border-cyan-500 pl-3 text-2xl font-bold text-slate-900">Our Facilities</h2>
        <p className="mb-10 max-w-3xl leading-relaxed text-slate-600">The Applied Fluids Group is equipped with experimental instrumentation and computational resources for conducting advanced research in fluid mechanics.</p>

        {experimental.length > 0 && (
          <section className="mb-14">
            <div className="mb-8 border-b border-slate-200 pb-4">
              <h2 className="text-2xl font-bold text-slate-900">Experimental Facilities</h2>
              <p className="mt-2 text-sm text-slate-500">Experimental setups and measurement instrumentation</p>
            </div>
            <div className="space-y-12">{renderFacilities(experimental)}</div>
          </section>
        )}
      </div>

      {computational.length > 0 && (
        <section className="bg-slate-50">
          <div className="mx-auto max-w-7xl px-5 py-12 md:px-10">
            <div className="mb-8 border-b border-slate-200 pb-4">
              <h2 className="text-2xl font-bold text-slate-900">Computational Facilities</h2>
              <p className="mt-2 text-sm text-slate-500">Computational resources supporting numerical research</p>
            </div>
            {renderFacilities(computational, false)}
          </div>
        </section>
      )}
    </main>
  );
};

export default page;
