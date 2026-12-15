// --------------------------------------- NEW People Page 2----------------------------------------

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
  const [activeTab, setActiveTab] = useState("Current Researchers");
  const [expandedPerson, setExpandedPerson] = useState(null);
  const people = activeTab === "Current Researchers" ? StudentNames : AlumniNames;
  const toggleDescription = (id) => {
    setExpandedPerson(expandedPerson === id ? null : id);
  };

  return (
    <section className="container mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold text-center mb-8">Our Team</h1>

      {/* Main Tabs */}
      <div className="flex justify-center border-b border-gray-200 mb-10">
        {["Current Researchers", "Alumni"].map((tab) => (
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
                        <p className="text-gray-700 leading-relaxed whitespace-pre-line">{person.description || "Details Coming Soon."}</p>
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