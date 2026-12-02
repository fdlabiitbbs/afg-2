// --------------------------------------- OLD People Page ----------------------------------------
// "use client";
// import Image from "next/image";
// import { StudentNames } from "@/constants";
// import { AlumniNames } from "@/constants";

// const Team = () => {
//   return (
//     <section>
// {/* ----------------------------Research Scholars----------------------------- */}
//       <h1 className="mb-4 pt-12 text-3xl font-bold text-center">Research Scholars</h1>
//       {StudentNames.map((student, index) => {
//         return (
//           <div className="body-font border-2 border-black lg:mx-24 mx-2 my-4" key={student.id}>
//             <div className="container mx-auto flex px-2 py-2 md:flex-row flex-col items-center">
//               <div className="lg:max-w-lg lg:w-[150px] md:w-1/2 w-5/6 md:mb-0 mb-10">
//                 <Image className="object-cover object-center rounded border-2"  alt="hero"  src={student.image}/>
//               </div>
//               <div className="lg:flex-grow md:w-1/2 lg:pl-8 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center">
//                 <h1 className="title-font text-3xl font-medium">{student.name}</h1>
//                 <p className="leading-relaxed text-xl mb-2">{student.degree}</p>
//                 <p className="mb-4 leading-relaxed text-left">{student.description}</p>
//               </div>
//             </div>
//           </div>
//         );
//       })}


// {/* -----------------------------ALUMNI------------------------------ */}
// <h1 className="mb-4 pt-12 text-3xl font-bold text-center">Alumni</h1>
// {AlumniNames.map((alumni) => (
//   <div className="body-font border-2 border-black lg:mx-24 mx-2 my-4" key={alumni.id}>
//     <div className="container mx-auto flex px-6 py-5 flex-col items-start">
//       <h1 className="title-font text-3xl font-medium">{alumni.name}</h1>
//       <p className="leading-relaxed text-xl mb-2">{alumni.degree}</p>
//       <p className="mb-4 leading-relaxed text-left">{alumni.description}</p>
//       <p className="leading-relaxed text-left">
//         <span className="font-semibold text-blue-700">Current Position: </span>
//         {alumni.currentPosition}
//       </p>
//     </div>
//   </div>
// ))}
//     </section>
//   );
// };

// export default Team;


// // --------------------------------------- NEW People Page 1----------------------------------------
// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import { StudentNames, AlumniNames } from "@/constants";

// const categories = ["Postdoctoral Researchers", "Ph.D.", "Dual Degree", "M.Tech", "B.Tech"];

// const getCategory = (degree) => {
//   const d = degree.toLowerCase().trim();
//   if (d === "dual degree") return "Dual Degree";
//   if (d.includes("ph.d") || d.includes("phd")) return "Ph.D.";
//   if (d.includes("post doctorate")) return "Postdoctoral Researchers";
//   if (d.includes("m.tech") || d.includes("mtech")) return "M.Tech";
//   if (d.includes("b.tech") || d.includes("btech")) return "B.Tech";
//   return null;
// };

// const Team = () => {
//   const [activeTab, setActiveTab] = useState("Current People");

//   const people = activeTab === "Current People" ? StudentNames : AlumniNames;

//   return (
//     <section className="container mx-auto px-2 py-8">
//       <h1 className="text-4xl font-bold text-center mb-8">Our Team</h1>

//       {/* Main Tabs */}
//       <div className="flex justify-center border-b mb-8">
//         {["Current People", "Alumni"].map((tab) => (
//           <button key={tab} onClick={() => setActiveTab(tab)} className={`px-8 py-3 text-lg font-semibold border-b-4 transition-colors ${activeTab === tab ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-blue-600"}`}>
//             {tab}
//           </button>
//         ))}
//       </div>

//       {/* Degree Sections */}
//       {categories.map((category) => {
//         const filteredPeople = people.filter((person) => getCategory(person.degree) === category);

//         if (filteredPeople.length === 0) return null;

//         return (
//           <div key={category} className="mb-10">
//             <h2 className="text-2xl font-bold mb-4 border-l-4 border-blue-600 pl-3">{category}</h2>

//             {filteredPeople.map((person) => (
//               <div key={person.id} className="border border-gray-300 rounded-lg shadow-sm mx-2 lg:mx-12 my-4 p-5">
//                 {activeTab === "Current People" ? (
//                   <div className="flex flex-col md:flex-row items-center gap-6">
//                     <div className="w-[150px] shrink-0">
//                       <Image src={person.image} alt={person.name} width={150} height={150} className="object-cover rounded-lg" />
//                     </div>

//                     <div className="flex-1">
//                       <h3 className="text-2xl font-semibold">{person.name}</h3>
//                       <p className="text-lg text-gray-600 mb-2">{person.degree}</p>
//                       <p className="leading-relaxed">{person.description}</p>
//                     </div>
//                   </div>
//                 ) : (
//                   <div>
//                     <h3 className="text-2xl font-semibold">{person.name}</h3>
//                     <p className="text-lg text-gray-600 mb-2">{person.degree}</p>
//                     <p className="leading-relaxed mb-3">{person.description}</p>
//                     <p className="leading-relaxed">
//                       <span className="font-semibold text-blue-700">Current Position: </span>
//                       {person.currentPosition || "Not updated"}
//                     </p>
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         );
//       })}
//     </section>
//   );
// };

// export default Team;



// // --------------------------------------- NEW People Page 2----------------------------------------

"use client";

import { useState } from "react";
import Image from "next/image";
import { StudentNames, AlumniNames } from "@/constants";

const categories = ["Postdoctoral Researchers", "Ph.D.", "Dual Degree", "M.Tech", "B.Tech"];

const getCategory = (degree = "") => {
  const d = degree.toLowerCase().trim();
  if (d.includes("post doctorate")) return "Postdoctoral Researchers";
  if (d.includes("dual degree")) return "Dual Degree";
  if (d.includes("ph.d") || d.includes("phd")) return "Ph.D.";
  if (d.includes("m.tech") || d.includes("mtech")) return "M.Tech";
  if (d.includes("b.tech") || d.includes("btech")) return "B.Tech";
  return null;
};

const Team = () => {
  const [activeTab, setActiveTab] = useState("Current People");
  const [expandedPerson, setExpandedPerson] = useState(null);
  const people = activeTab === "Current People" ? StudentNames : AlumniNames;
  const toggleDescription = (id) => {
    setExpandedPerson(expandedPerson === id ? null : id);
  };

  return (
    <section className="container mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold text-center mb-8">Our Team</h1>

      {/* Main Tabs */}
      <div className="flex justify-center border-b border-gray-200 mb-10">
        {["Current People", "Alumni"].map((tab) => (
          <button key={tab} onClick={() => { setActiveTab(tab); setExpandedPerson(null); }} className={`px-8 py-3 text-lg font-semibold border-b-4 transition-colors ${activeTab === tab ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-blue-600"}`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Degree-wise Sections */}
      {categories.map((category) => {
        const filteredPeople = people.filter((person) => getCategory(person.degree) === category);

        if (filteredPeople.length === 0) return null;

        return (
          <div key={category} className="mb-12">
            <h2 className="text-2xl font-bold mb-5 border-l-4 border-blue-600 pl-3">{category}</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {filteredPeople.map((person) => {
                const personKey = `${category}-${person.id}`;
                const isExpanded = expandedPerson === personKey;

                return (
                  <div key={personKey} className={`rounded-lg border p-5 transition-all duration-300 ${isExpanded ? "border-blue-300 bg-white" : "border-transparent bg-gray-100 hover:bg-gray-50"}`}>
                    {/* Profile Details */}
                    <div className="flex flex-col sm:flex-row items-center gap-5">
                      {person.image && (
                        <div className="w-36 h-36 shrink-0">
                          <Image src={person.image} alt={person.name} width={144} height={144} className="w-full h-full object-cover rounded-full" />
                        </div>
                      )}

                      <div className="flex-1 min-w-0 w-full">
                        <h3 className="text-2xl font-medium uppercase tracking-wide text-gray-900">{person.name}</h3>
                        <p className="text-lg text-blue-700 mt-2">{person.degree}</p>

                        <div className="flex justify-end mt-4">
                          <button onClick={() => toggleDescription(personKey)} aria-expanded={isExpanded} className="flex items-center gap-2 text-blue-700 font-medium hover:text-blue-900 transition-colors">
                            {isExpanded ? "Description" : "Read description"}
                            <span className={`transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}>⌄</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Expandable Description */}
                    {isExpanded && (
                      <div className="mt-5 pt-4 border-t border-gray-300">
                        <p className="text-gray-700 leading-relaxed whitespace-pre-line">{person.description || "Description not available."}</p>

                        {activeTab === "Alumni" && (
                          <p className="mt-4 text-gray-700">
                            <span className="font-semibold text-blue-700">Current Position: </span>
                            {person.currentPosition || "Not updated"}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default Team;