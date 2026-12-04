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
  return (
    <main className="bg-white">
      {/* INTRODUCTORY BANNER */}
      <section className="relative overflow-hidden bg-[#0B1D32]">
        {/* <Image src="/images/facilities-banner.jpg" alt="Applied Fluids Group research laboratory" fill priority className="object-cover opacity-30" /> */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1D32] via-[#0B1D32]/90 to-[#0B1D32]/60" />
        <div className="relative mx-auto flex min-h-[280px] max-w-7xl flex-col justify-center px-6 py-16 md:min-h-[320px] md:px-10">
          <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl">Research Facilities</h1>
          <div className="mb-5 h-1 w-20 rounded-full bg-cyan-400" />
          <p className="max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">Applied Fluids Group is equiped with advanced experimental and computational facilities supporting research in fluid mechanics and related areas.</p>
        </div>
      </section>

      {/* FACILITIES INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-5 pt-12 pb-6 md:px-10">
        <h2 className="mb-3 border-l-4 border-cyan-500 pl-3 text-2xl font-bold text-slate-900">Our Facilities</h2>
        </section>

      {/* ALL RESEARCH FACILITIES */}
      <div className="mx-auto max-w-7xl space-y-12 px-5 py-8 md:px-10">
        {ResearchFacilities.map((research, index) => (
          <section key={research.id} className="group grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
            <div className={`overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-sm transition-shadow duration-300 group-hover:shadow-lg md:col-span-5 ${index % 2 !== 0 ? "md:order-2" : ""}`}>
              <Image src={research.image} alt={research.title} width={1000} height={700} sizes="(max-width: 768px) 100vw, 42vw" className="h-auto max-h-[340px] w-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]" />
            </div>
            <div className={`md:col-span-7 ${index % 2 !== 0 ? "md:order-1" : ""}`}>
              <div className="mb-3 h-1 w-12 rounded-full bg-cyan-500 transition-all duration-300 group-hover:w-20" />
              <h2 className="mb-4 text-2xl font-bold text-slate-900 transition-colors group-hover:text-cyan-700">{research.title}</h2>
              <p className="text-justify text-base leading-8 text-slate-600">{research.content}</p>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
};

export default page;
