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
import React, { useState, useMemo } from "react";
import { Journals } from "@/constants";

const getText = (node) => {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(getText).join(" ");
  if (node?.props?.children) return getText(node.props.children);
  return "";
};

const Page = () => {
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("all");

  const reversedJournals = useMemo(
    () => Journals.map((_, i, arr) => arr[arr.length - 1 - i]),
    []
  );

  const years = useMemo(() => {
    const found = new Set();
    reversedJournals.forEach((j) => {
      j.Volume_Issue_Year_Pages?.forEach((v) => {
        const match = String(v).match(/\b(19|20)\d{2}\b/);
        if (match) found.add(match[0]);
      });
    });
    return [...found].sort((a, b) => b - a);
  }, [reversedJournals]);

  const isFiltered = search.trim() !== "" || year !== "all";

  const displayedJournals = useMemo(() => {
    if (!isFiltered) return reversedJournals;
    const q = search.toLowerCase().trim();
    return reversedJournals.filter((j) => {
      const matchesYear =
        year === "all" ||
        j.Volume_Issue_Year_Pages?.some((v) => String(v).includes(year));
      const matchesSearch =
        !q ||
        [
          j.Title,
          j.Journal,
          j.DOI,
          ...(j.Authors || []),
          ...(j.Volume_Issue_Year_Pages || []),
        ].some((field) => getText(field).toLowerCase().includes(q));
      return matchesYear && matchesSearch;
    });
  }, [reversedJournals, search, year, isFiltered]);

  return (
    <div>
      <h1 className="text-3xl font-bold lg:ml-20 md:ml-12 ml-8 mt-8">
        Journals
      </h1>

      <div className="flex flex-wrap items-center gap-3 lg:ml-20 md:ml-12 ml-8 mt-4 mb-4">
        <div className="flex items-center gap-2 flex-1 min-w-[240px] max-w-md">
          <label htmlFor="journal-search" className="text-sm font-semibold whitespace-nowrap">Search</label>
          <input id="journal-search" type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Title, author, journal, DOI..." className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#7a1c1c] focus:border-[#7a1c1c]" />
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="year-filter" className="text-sm font-semibold whitespace-nowrap">Year</label>
          <select id="year-filter" value={year} onChange={(e) => setYear(e.target.value)} className="px-3 py-1.5 text-sm font-semibold border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#7a1c1c] focus:border-[#7a1c1c] cursor-pointer">
            <option value="all">All years</option>
            {years.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>

        <span className="text-sm text-gray-500 whitespace-nowrap">{displayedJournals.length} {displayedJournals.length === 1 ? "result" : "results"}</span>
      </div>

      <ol style={{ listStyle: "decimal" }} reversed>
        {displayedJournals.map((journal) => (
          <li key={journal.ID} className="md:pl-4 ml-8 md:mx-20 md:py-2 p-2 rounded-lg">
            <h1>
              {journal.Authors.map((author, index) => (
                <span key={index}>
                  {author}
                  {index === journal.Authors.length - 1 ? "" : ", "}
                </span>
              ))}.&nbsp;
              &ldquo;{journal.Title}.&rdquo; &nbsp;
              <span className="text-blue-700">{journal.Journal}</span>&nbsp;
              <span className="text-blue-500">{journal.impactFactor ? `(IF=${journal.impactFactor})` : ""}</span>&nbsp;
              {journal.Volume_Issue_Year_Pages.map((volume, index) => (
                <span key={index}>
                  {volume}
                  {index === journal.Volume_Issue_Year_Pages.length - 1 ? "" : ", "}
                </span>
              ))}&nbsp;
              <span>
                <a href={journal.DOI} className="text-red-600">
                  {journal.DOI ? "- DOI" : ""}
                </a>
              </span>
            </h1>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Page;