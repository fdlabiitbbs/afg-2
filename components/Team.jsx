// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import { StudentNames, AlumniNames } from "@/constants";

// const categories = ["Postdoctoral Researchers", "Ph.D.", "Dual Degree", "M.Tech", "B.Tech"];

// const getCategory = (degree = "") => {
//   const d = degree.toLowerCase().trim();
//   if (d.includes("post doctorate")) return "Postdoctoral Researchers";
//   if (d.includes("dual degree")) return "Dual Degree";
//   if (d.includes("ph.d") || d.includes("phd")) return "Ph.D.";
//   if (d.includes("m.tech") || d.includes("mtech")) return "M.Tech";
//   if (d.includes("b.tech") || d.includes("btech")) return "B.Tech";
//   return null;
// };

// const Team = () => {
//   const [activeTab, setActiveTab] = useState("Current Researchers");
//   const [expandedPerson, setExpandedPerson] = useState(null);
//   const people = activeTab === "Current Researchers" ? StudentNames : AlumniNames;
//   const toggleDescription = (id) => {
//     setExpandedPerson(expandedPerson === id ? null : id);
//   };

//   return (
//     <section className="container mx-auto px-4 py-10">
//       <h1 className="text-4xl font-bold text-center mb-8">Our Team</h1>

//       {/* Main Tabs */}
//       <div className="flex justify-center border-b border-gray-200 mb-10">
//         {["Current Researchers", "Alumni"].map((tab) => (
//           <button key={tab} onClick={() => { setActiveTab(tab); setExpandedPerson(null); }} className={`px-8 py-3 text-lg font-semibold border-b-4 transition-colors ${activeTab === tab ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-blue-600"}`}>
//             {tab}
//           </button>
//         ))}
//       </div>

//       {/* Degree-wise Sections */}
//       {categories.map((category) => {
//         const filteredPeople = people.filter((person) => getCategory(person.degree) === category);

//         if (filteredPeople.length === 0) return null;

//         return (
//           <div key={category} className="mb-12">
//             <h2 className="text-2xl font-bold mb-5 border-l-4 border-blue-600 pl-3">{category}</h2>

//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
//               {filteredPeople.map((person) => {
//                 const personKey = `${category}-${person.id}`;
//                 const isExpanded = expandedPerson === personKey;

//                 return (
//                   <div key={personKey} className={`rounded-lg border p-5 transition-all duration-300 ${isExpanded ? "border-blue-300 bg-white" : "border-transparent bg-gray-100 hover:bg-gray-50"}`}>
//                     {/* Profile Details */}
//                     <div className="flex flex-col sm:flex-row items-center gap-5">
//                       {person.image && (
//                         <div className="w-36 h-36 shrink-0">
//                           <Image src={person.image} alt={person.name} width={144} height={144} className="w-full h-full object-cover rounded-full" />
//                         </div>
//                       )}

//                       <div className="flex-1 min-w-0 w-full">
//                         <h3 className="text-2xl font-medium uppercase tracking-wide text-gray-900">{person.name}</h3>
//                         <p className="text-lg text-blue-700 mt-2">{person.degree}</p>

//                         <div className="flex justify-end mt-4">
//                           <button onClick={() => toggleDescription(personKey)} aria-expanded={isExpanded} className="flex items-center gap-2 text-blue-700 font-medium hover:text-blue-900 transition-colors">
//                             {isExpanded ? "Description" : "Read description"}
//                             <span className={`transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}>⌄</span>
//                           </button>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Expandable Description */}
//                     {isExpanded && (
//                       <div className="mt-5 pt-4 border-t border-gray-300">
//                         <p className="text-gray-700 leading-relaxed whitespace-pre-line">{person.description || "Details Coming Soon."}</p>
//                         {activeTab === "Alumni" && (
//                           <p className="mt-4 text-gray-700">
//                             <span className="font-semibold text-blue-700">Current Position: </span>
//                             {person.currentPosition || "Not updated"}
//                           </p>
//                         )}
//                       </div>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         );
//       })}
//     </section>
//   );
// };

// export default Team;

"use client";

import { useState } from "react";
import Image from "next/image";
import { StudentNames, AlumniNames } from "@/constants";

const CATEGORIES = ["Postdoctoral Researchers", "Ph.D.", "Dual Degree", "M.Tech", "B.Tech"];

const getCategory = (degree = "") => {
  const d = degree.toLowerCase();
  if (d.includes("post doctorate")) return "Postdoctoral Researchers";
  if (d.includes("dual degree")) return "Dual Degree";
  if (d.includes("ph.d") || d.includes("phd")) return "Ph.D.";
  if (d.includes("m.tech") || d.includes("mtech")) return "M.Tech";
  if (d.includes("b.tech") || d.includes("btech")) return "B.Tech";
  return null;
};

const ScholarBadge = ({ url }) =>
  url && (
    <a href={url} target="_blank" rel="noopener noreferrer" aria-label="Google Scholar" title="Google Scholar" className="inline-flex items-center justify-center p-1.5 rounded-md bg-[#4285F4] text-white hover:bg-[#3367D6] transition-colors shrink-0">
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.838 3.94A8 8 0 0 1 12 9a8 8 0 0 1 7.162 4.44L24 9.5z" />
      </svg>
    </a>
  );

const LinkedInBadge = ({ url }) =>
  url && (
    <a href={url} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" className="inline-flex items-center justify-center p-1.5 rounded-md bg-[#0A66C2] text-white hover:bg-[#004182] transition-colors shrink-0">
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    </a>
  );

const Team = () => {
  const [activeTab, setActiveTab] = useState("Current Researchers");
  const [expandedPerson, setExpandedPerson] = useState(null);
  const people = activeTab === "Current Researchers" ? StudentNames : AlumniNames;

  return (
    <section className="container mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold text-center mb-8">Our Team</h1>

      <div className="flex justify-center border-b border-gray-200 mb-10">
        {["Current Researchers", "Alumni"].map((tab) => (
          <button key={tab} onClick={() => { setActiveTab(tab); setExpandedPerson(null); }} className={`px-8 py-3 text-lg font-semibold border-b-4 transition-colors ${activeTab === tab ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-blue-600"}`}>
            {tab}
          </button>
        ))}
      </div>

      {CATEGORIES.map((category) => {
        const list = people.filter((p) => getCategory(p.degree) === category);
        if (!list.length) return null;

        return (
          <div key={category} className="mb-12">
            <h2 className="text-2xl font-bold mb-5 border-l-4 border-blue-600 pl-3">{category}</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {list.map((person) => {
                const key = `${category}-${person.id}`;
                const isOpen = expandedPerson === key;

                return (
                  <div key={key} className={`rounded-lg border p-5 transition-all duration-300 ${isOpen ? "border-blue-300 bg-white" : "border-transparent bg-gray-100 hover:bg-gray-50"}`}>
                    <div className="flex flex-col sm:flex-row items-center gap-5">
                      {person.image && (
                        <Image src={person.image} alt={person.name} width={144} height={144} className="w-36 h-36 rounded-full object-cover shrink-0" />
                      )}

                      <div className="flex-1 min-w-0 w-full">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-2xl font-medium uppercase tracking-wide text-gray-900">{person.name}</h3>
                          <div className="flex items-center gap-2">
                            <ScholarBadge url={person.scholar} />
                            <LinkedInBadge url={person.linkedin} />
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
                          <p className="text-lg text-blue-700">{person.degree}</p>
                          <button onClick={() => setExpandedPerson(isOpen ? null : key)} aria-expanded={isOpen} className="flex items-center gap-1.5 text-blue-700 font-medium hover:text-blue-900 transition-colors shrink-0">
                            {isOpen ? "Hide description" : "Read description"}
                            <span className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>⌄</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {isOpen && (
                      <div className="mt-5 pt-4 border-t border-gray-300 text-gray-700">
                        <p className="leading-relaxed whitespace-pre-line">{person.description || "Details Coming Soon."}</p>
                        {activeTab === "Alumni" && (
                          <p className="mt-4">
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