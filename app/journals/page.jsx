// "use client";
// import React, { useState, useMemo } from "react";
// import { Journals, JournalImpactFactors } from "@/constants";

// const getText = (node) => {
//   if (typeof node === "string" || typeof node === "number") return String(node);
//   if (Array.isArray(node)) return node.map(getText).join(" ");
//   if (node?.props?.children) return getText(node.props.children);
//   return "";
// };

// const Page = () => {
//   const [search, setSearch] = useState("");
//   const [year, setYear] = useState("all");

//   const reversedJournals = useMemo(() => [...Journals].reverse(), []);
//   const years = useMemo(() => [...new Set(reversedJournals.flatMap(j => (j.Volume_Issue_Year_Pages || []).map(v => String(v).match(/\b(19|20)\d{2}\b/)?.[0]).filter(Boolean)))].sort((a, b) => b - a), [reversedJournals]);

//   const displayedJournals = useMemo(() => {
//     const q = search.toLowerCase().trim();
//     return reversedJournals.filter(j => {
//       const matchesYear = year === "all" || j.Volume_Issue_Year_Pages?.some(v => String(v).includes(year));
//       const matchesSearch = !q || [j.Title, j.Journal, j.DOI, ...(j.Authors || []), ...(j.Volume_Issue_Year_Pages || [])].some(field => getText(field).toLowerCase().includes(q));
//       return matchesYear && matchesSearch;
//     });
//   }, [reversedJournals, search, year]);

//   return (
//     <div>
//       <h1 className="text-3xl font-bold lg:ml-20 md:ml-12 ml-8 mt-8">Journals</h1>

//       <div className="flex flex-wrap items-center gap-3 lg:ml-20 md:ml-12 ml-8 mt-4 mb-4">
//         <div className="flex items-center gap-2 flex-1 min-w-[240px] max-w-md">
//           <label htmlFor="journal-search" className="text-sm font-semibold whitespace-nowrap">Search</label>
//           <input id="journal-search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Title, author, journal, DOI..." className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#7a1c1c] focus:border-[#7a1c1c]" />
//         </div>

//         <div className="flex items-center gap-2">
//           <label htmlFor="year-filter" className="text-sm font-semibold whitespace-nowrap">Year</label>
//           <select id="year-filter" value={year} onChange={e => setYear(e.target.value)} className="px-3 py-1.5 text-sm font-semibold border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#7a1c1c] focus:border-[#7a1c1c] cursor-pointer">
//             <option value="all">All years</option>
//             {years.map(y => <option key={y} value={y}>{y}</option>)}
//           </select>
//         </div>

//         <span className="text-sm text-gray-500 whitespace-nowrap">{displayedJournals.length} {displayedJournals.length === 1 ? "result" : "results"}</span>
//       </div>

//       <ol style={{ listStyle: "decimal" }} reversed>
//         {displayedJournals.map(j => (
//           <li key={j.ID} className="md:pl-4 ml-8 md:mx-20 md:py-2 p-2 rounded-lg">
//             <h1>
//               {j.Authors.map((a, i) => <span key={i}>{a}{i === j.Authors.length - 1 ? "" : ", "}</span>)}.&nbsp;
//               &ldquo;{j.Title}.&rdquo; &nbsp;
//               <span className="text-blue-700">{j.Journal}</span>&nbsp;
//               <span className="text-blue-500">{JournalImpactFactors[j.Journal] != null ? `(IF=${JournalImpactFactors[j.Journal]})` : ""}</span>&nbsp;
//               {j.Volume_Issue_Year_Pages.map((v, i) => <span key={i}>{v}{i === j.Volume_Issue_Year_Pages.length - 1 ? "" : ", "}</span>)}&nbsp;
//               {j.DOI && <a href={j.DOI} className="text-red-600">- DOI</a>}
//             </h1>
//           </li>
//         ))}
//       </ol>
//     </div>
//   );
// };

// export default Page;

"use client";
import React, { useState, useMemo } from "react";
import { Journals, JournalImpactFactors } from "@/constants";

const getText = (n) =>
  typeof n === "string" || typeof n === "number" ? String(n) : Array.isArray(n) ? n.map(getText).join(" ") : n?.props?.children ? getText(n.props.children) : "";

const Page = () => {
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("all");
  const [copiedId, setCopiedId] = useState(null);

  const reversed = useMemo(() => [...Journals].reverse(), []);
  const years = useMemo(
    () => [...new Set(reversed.flatMap((j) => (j.Volume_Issue_Year_Pages || []).map((v) => String(v).match(/\b(19|20)\d{2}\b/)?.[0]).filter(Boolean)))].sort((a, b) => b - a),
    [reversed]
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return reversed.filter((j) => {
      const okYear = year === "all" || j.Volume_Issue_Year_Pages?.some((v) => String(v).includes(year));
      const okQuery = !q || [j.Title, j.Journal, j.DOI, ...(j.Authors || []), ...(j.Volume_Issue_Year_Pages || [])].some((f) => getText(f).toLowerCase().includes(q));
      return okYear && okQuery;
    });
  }, [reversed, search, year]);

  const copyBibtex = (j) => {
    const vol = (j.Volume_Issue_Year_Pages || []).map(getText).join(", ");
    const yr = vol.match(/\b(19|20)\d{2}\b/)?.[0] || "";
    const key = `${(getText(j.Authors?.[0]) || "ref").trim().split(/\s+/).pop().toLowerCase().replace(/[^a-z]/g, "")}${yr}_${j.ID}`;
    navigator.clipboard.writeText(`@article{${key},\n  title={${getText(j.Title).replace(/\.+$/, "").trim()}},\n  author={${(j.Authors || []).map(getText).join(" and ")}},\n  journal={${getText(j.Journal).trim()}},\n  note={${vol}},\n  year={${yr}}${j.DOI ? `,\n  url={${j.DOI}}` : ""}\n}`);
    setCopiedId(j.ID);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-12 py-8">
      <h1 className="text-3xl font-bold text-slate-900">Journals</h1>

      <div className="flex flex-wrap items-center gap-3 py-4 border-b border-slate-200">
        <div className="flex items-center gap-2 flex-1 min-w-[240px] max-w-md">
          <label htmlFor="journal-search" className="text-sm font-semibold">Search</label>
          <input id="journal-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Title, author, journal, DOI..." className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F2942]" />
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="year-filter" className="text-sm font-semibold">Year</label>
          <select id="year-filter" value={year} onChange={(e) => setYear(e.target.value)} className="px-3 py-1.5 text-sm font-semibold border border-gray-300 rounded-md bg-white cursor-pointer">
            <option value="all">All years</option>
            {years.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
        <span className="text-sm text-slate-500 ml-auto">{filtered.length} {filtered.length === 1 ? "result" : "results"}</span>
      </div>

      <div className="pt-2">
        {filtered.map((j, idx) => {
          const impact = JournalImpactFactors[j.Journal] ?? JournalImpactFactors[getText(j.Journal).trim()];
          return (
            <div key={j.ID} className="py-3 px-2 hover:bg-slate-50/70 rounded-md flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="text-sm font-semibold text-slate-500 tabular-nums w-8 shrink-0 pt-0.5 text-right">{filtered.length - idx}.</span>
                <div className="space-y-0.5">
                  <h2 className="text-[15px] font-semibold text-slate-900">{typeof j.Title === "string" ? j.Title.replace(/\.+$/, "") : j.Title}</h2>
                  <p className="text-sm text-slate-600">{j.Authors.map((a, i) => <React.Fragment key={i}>{a}{i < j.Authors.length - 1 ? ", " : ""}</React.Fragment>)}</p>
                  <p className="text-sm text-slate-500">
                    <span className="font-medium text-blue-700">{j.Journal}</span>
                    {impact != null && <span className="text-red-600"> (IF={impact})</span>}
                    {j.Volume_Issue_Year_Pages?.length > 0 && <> • {j.Volume_Issue_Year_Pages.map((v, i) => <React.Fragment key={i}>{v}{i < j.Volume_Issue_Year_Pages.length - 1 ? ", " : ""}</React.Fragment>)}</>}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 pl-11 md:pl-0 shrink-0">
                {j.DOI && <a href={j.DOI} target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 text-xs font-medium text-red-600 bg-white border border-slate-300 rounded hover:border-red-600">DOI</a>}
                <button type="button" onClick={() => copyBibtex(j)} className="px-2.5 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded hover:border-[#0F2942] hover:text-[#0F2942] cursor-pointer">{copiedId === j.ID ? "Copied" : "BibTeX"}</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Page;