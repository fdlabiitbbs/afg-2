// import React from "react";
// import { Journals } from "@/constants";

// const page = () => {
//   const reversedJournals = Journals.map(
//     (journal, index, array) => array[array.length - 1 - index]
//   );

//   return (
//     <div>
//       <h1 className="text-3xl font-bold lg:ml-20 md:ml-12 ml-8 mt-8">
//         Journals
//       </h1>

//       <ol style={{ listStyle: "decimal" }} reversed>
//         {reversedJournals.map((journal) => {
//           return (
//             <li
//               key={journal.ID}
//               className="md:pl-4 ml-8 md:mx-20 md:py-2 p-2 rounded-lg"
//             >
//               <h1>
//               {journal.Authors.map((author, index) => {
//                   return (
//                     <span key={index}>
//                       {author}
//                       {index === journal.Authors.length - 1 ? "" : ", "}
//                     </span>
//                   );
//                 })}.&nbsp;
//                 &ldquo;{journal.Title}.&ldquo; &nbsp;
//                 <span className="text-blue-700">{journal.Journal}</span>&nbsp;
//                 <span className="text-blue-500">{journal.impactFactor ? `(IF=${journal.impactFactor})`  : ""}</span>&nbsp;
//                 {journal.Volume_Issue_Year_Pages.map((volume, index) => {
//                   return (
//                     <span key={index} className="">
//                       {volume}
//                       {index === journal.Volume_Issue_Year_Pages.length - 1
//                         ? ""
//                         : ", "}
//                     </span>
//                   );
//                 })}&nbsp; 
//                 <span>
//                   <a href={journal.DOI} className="text-red-600">
//                     {journal.DOI ? "- DOI" : ""}
//                   </a>
//                 </span>
//               </h1>
//             </li>
//           );
//         })}
//       </ol>
//     </div>
//   );
// };

// export default page;

"use client";
import { useState, useMemo } from "react";

export default function JournalsPage({ journals = [] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState("all");

  const years = useMemo(
    () => [...new Set(journals.map((j) => j.year))].sort((a, b) => b - a),
    [journals]
  );

  const filteredJournals = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return journals.filter((item) => {
      const matchesYear = selectedYear === "all" || String(item.year) === String(selectedYear);
      const matchesSearch = !q || [item.title, item.authors, item.journal, item.doi].some((f) => f?.toLowerCase().includes(q));
      return matchesYear && matchesSearch;
    });
  }, [journals, searchQuery, selectedYear]);

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      <div className="flex flex-wrap items-center gap-3 mb-8">
        <div className="flex items-center gap-2 flex-1 min-w-[240px] max-w-md">
          <label htmlFor="journal-search" className="text-sm font-semibold text-slate-700 whitespace-nowrap">Search</label>
          <input id="journal-search" type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Title, author, journal, DOI..." className="w-full px-3 py-1.5 text-sm text-slate-900 bg-white border border-gray-300 rounded-md placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7a1c1c] focus:border-[#7a1c1c]" />
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="year-filter" className="text-sm font-semibold text-slate-700 whitespace-nowrap">Year</label>
          <select id="year-filter" value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)} className="px-3 py-1.5 text-sm font-semibold text-slate-900 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#7a1c1c] focus:border-[#7a1c1c] cursor-pointer">
            <option value="all">All years</option>
            {years.map((year) => <option key={year} value={year}>{year}</option>)}
          </select>
        </div>

        <span className="text-sm text-gray-500 whitespace-nowrap">
          {filteredJournals.length} {filteredJournals.length === 1 ? "result" : "results"}
        </span>
      </div>

      {/* Render filteredJournals below */}
    </div>
  );
}