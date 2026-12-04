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
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("all");

  const years = useMemo(() => [...new Set(journals.map((j) => j.year))].sort((a, b) => b - a), [journals]);

  const isFiltered = search.trim() !== "" || year !== "all";

  const displayed = useMemo(() => {
    if (!isFiltered) return journals;
    const q = search.toLowerCase().trim();
    return journals.filter(
      (j) =>
        (year === "all" || String(j.year) === String(year)) &&
        (!q || [j.title, j.authors, j.journal, j.doi].some((f) => f?.toLowerCase().includes(q)))
    );
  }, [journals, search, year, isFiltered]);

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      <h1 className="text-3xl font-bold text-slate-900 pb-2 border-b border-gray-200 mb-6">Journal Publications</h1>

      <div className="flex flex-wrap items-center gap-3 mb-8">
        <div className="flex items-center gap-2 flex-1 min-w-[240px] max-w-md">
          <label htmlFor="journal-search" className="text-sm font-semibold text-slate-700 whitespace-nowrap">Search</label>
          <input id="journal-search" type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Title, author, journal, DOI..." className="w-full px-3 py-1.5 text-sm text-slate-900 bg-white border border-gray-300 rounded-md placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7a1c1c] focus:border-[#7a1c1c]" />
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="year-filter" className="text-sm font-semibold text-slate-700 whitespace-nowrap">Year</label>
          <select id="year-filter" value={year} onChange={(e) => setYear(e.target.value)} className="px-3 py-1.5 text-sm font-semibold text-slate-900 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#7a1c1c] focus:border-[#7a1c1c] cursor-pointer">
            <option value="all">All years</option>
            {years.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>

        <span className="text-sm text-gray-500 whitespace-nowrap">{displayed.length} {displayed.length === 1 ? "result" : "results"}</span>
      </div>

      {displayed.length === 0 ? (
        <p className="text-slate-600 text-sm">No publications match your search criteria.</p>
      ) : (
        <ol className="space-y-4 list-decimal pl-5 text-slate-800">
          {displayed.map((item, idx) => (
            <li key={item.id ?? idx} className="pl-1">
              <p className="font-semibold text-slate-900">{item.title}</p>
              <p className="text-sm text-slate-700">{item.authors}</p>
              <p className="text-sm text-slate-600">
                <span className="italic">{item.journal}</span>
                {item.volume && `, ${item.volume}`}
                {item.year && ` (${item.year})`}
                {item.doi && (
                  <> · <a href={item.doi.startsWith("http") ? item.doi : `https://doi.org/${item.doi}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#7a1c1c] underline underline-offset-2 hover:opacity-80">DOI</a></>
                )}
              </p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}