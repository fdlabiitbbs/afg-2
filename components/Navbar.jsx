"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import logo from "@/assets/afg_gif.gif";
import googleScholar from "@/assets/googleScholar.jpg";

function Navtwo() {
  const [navbar, setNavbar] = useState(false);
  const pathname = usePathname();

  const closeNavbar = () => setNavbar(false);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const linkClass = (href) => `relative block rounded-md px-4 py-2 text-base xl:text-lg font-medium transition-all duration-200 ${isActive(href) ? "text-cyan-400" : "text-white hover:text-cyan-400"}`;

  const dropdownClass = "block rounded-md px-4 py-2 text-base text-gray-200 transition-colors duration-200 hover:bg-slate-600 hover:text-cyan-300";

  return (
    <nav className="w-full bg-black"> 
      <div className="mx-auto flex w-full items-center justify-between px-4 lg:px-6">
        
        {/* LOGO */}
        <Link href="/" onClick={closeNavbar} className="shrink-0">
          <Image
            src={logo}
            width={450}
            height={300}
            alt="Applied Fluids Group"
            priority
            className="h-auto w-[240px] sm:w-[300px] lg:w-[360px]"
          />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="rounded-md p-2 text-white transition-colors hover:text-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 lg:hidden"
          onClick={() => setNavbar(!navbar)}
          aria-label={navbar ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={navbar}
        >
          {navbar ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-8 w-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-8 w-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          )}
        </button>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-1 lg:flex">
          <Link href="/" className={linkClass("/")}>Home</Link>

          <Link href="/people" className={linkClass("/people")}>People</Link>
          <Link href="/research" className={`rounded-md px-4 py-2 text-base font-medium transition-colors xl:text-lg ${isActive("/research") ? "text-cyan-400" : "text-white hover:text-cyan-400"}`}>Research</Link>
          <Link href="/research-facilities" className={`rounded-md px-4 py-2 text-base font-medium transition-colors xl:text-lg ${isActive("/research-facilities") ? "text-cyan-400" : "text-white hover:text-cyan-400"}`}>Facilities</Link>
          {/* RESEARCH DROPDOWN
          <div className="group relative">
            <button type="button" className={`flex items-center gap-1 rounded-md px-4 py-2 text-base font-medium transition-colors xl:text-lg ${isActive("/research") || isActive("/research-facilities") ? "text-cyan-400" : "text-white hover:text-cyan-400"}`}>
              Research
              <svg className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.22 7.22a.75.75 0 011.06 0L10 10.94l3.72-3.72a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.22 8.28a.75.75 0 010-1.06z" clipRule="evenodd" />
              </svg>
            </button>
            <div className="invisible absolute left-0 top-full z-50 w-52 translate-y-2 rounded-lg border border-slate-700 bg-slate-900 p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <Link href="/research" className={dropdownClass}>Research</Link>
              <Link href="/research-facilities" className={dropdownClass}>Facilities</Link>
            </div>
          </div> */}

          {/* PUBLICATIONS DROPDOWN */}
          <div className="group relative">
            <button type="button" className={`flex items-center gap-1 rounded-md px-4 py-2 text-base font-medium transition-colors xl:text-lg ${isActive("/journals") || isActive("/conferences") ? "text-cyan-400" : "text-white hover:text-cyan-400"}`}>
              Publications
              <svg className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.22 7.22a.75.75 0 011.06 0L10 10.94l3.72-3.72a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.22 8.28a.75.75 0 010-1.06z" clipRule="evenodd" />
              </svg>
            </button>
            <div className="invisible absolute left-0 top-full z-50 w-52 translate-y-2 rounded-lg border border-slate-700 bg-slate-900 p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <Link href="/journals" className={dropdownClass}>Journals</Link>
              <Link href="/conferences" className={dropdownClass}>Conferences</Link>
            </div>
          </div>

          <Link href="/projects" className={linkClass("/projects")}>Projects</Link>

          <Link href="/technologies-developed" className={linkClass("/technologies-developed")}>Technologies</Link>

          {/* GOOGLE SCHOLAR */}
          <Link href="https://scholar.google.co.in/citations?user=1N1daS8AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" className="ml-2 rounded-md p-2 transition-all duration-200 hover:bg-slate-700" aria-label="Google Scholar profile">
            <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none">
              <path d="M4 18L24 8L44 18L24 28L4 18Z" fill="#4285F4"/>
              <path d="M12 22V32C12 32 17 38 24 38C31 38 36 32 36 32V22L24 28L12 22Z" fill="#4285F4"/>
              <path d="M44 18V32" stroke="#4285F4" strokeWidth="2.5" strokeLinecap="round"/>
              <circle cx="44" cy="34" r="2" fill="#4285F4"/>
            </svg>
          </Link>
        </div>
      </div>

      {/* MOBILE NAVIGATION
      <div className={`${navbar ? "block" : "hidden"} border-t border-slate-800 bg-black px-4 pb-5 pt-3 lg:hidden`}>
        <div className="flex flex-col gap-1">
          <Link href="/" className={linkClass("/")} onClick={closeNavbar}>Home</Link>
          <Link href="/people" className={linkClass("/people")} onClick={closeNavbar}>People</Link>
          <Link href="/research" className={linkClass("/research")} onClick={closeNavbar}>Research</Link>
          <Link href="/research-facilities" className={linkClass("/research-facilities")} onClick={closeNavbar}>Facilities</Link>
          <Link href="/journals" className={linkClass("/journals")} onClick={closeNavbar}>Journals</Link>
          <Link href="/conferences" className={linkClass("/conferences")} onClick={closeNavbar}>Conferences</Link>
          <Link href="/projects" className={linkClass("/projects")} onClick={closeNavbar}>Projects</Link>
          <Link href="/technologies-developed" className={linkClass("/technologies-developed")} onClick={closeNavbar}>Technologies Developed</Link>

          <Link
            href="https://scholar.google.co.in/citations?user=1N1daS8AAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeNavbar}
            className="mt-2 inline-flex w-fit items-center rounded-md p-2 transition-colors hover:bg-slate-700"
            aria-label="Google Scholar profile"
          >
            <Image src={googleScholar} alt="Google Scholar" width={96} height={32} className="h-8 w-auto object-contain" />
          </Link>
        </div>
      </div> */}
      {/* MOBILE NAVIGATION */}
<div className={`${navbar ? "block" : "hidden"} border-t border-slate-800 bg-black px-4 pb-5 pt-3 lg:hidden`}>
  <div className="flex flex-col gap-1">
    <Link href="/" className={linkClass("/")} onClick={closeNavbar}>Home</Link>
    <Link href="/people" className={linkClass("/people")} onClick={closeNavbar}>People</Link>
    <Link href="/research" className={linkClass("/research")} onClick={closeNavbar}>Research</Link>
    <Link href="/research-facilities" className={linkClass("/research-facilities")} onClick={closeNavbar}>Facilities</Link>
    <details className="group">
      <summary className={`flex cursor-pointer list-none items-center justify-between rounded-md px-4 py-2 text-base font-medium transition-colors ${isActive("/journals") || isActive("/conferences") ? "text-cyan-400" : "text-white hover:text-cyan-400"}`}>Publications
        <svg className="h-4 w-4 transition-transform duration-200 group-open:rotate-180" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.22 7.22a.75.75 0 011.06 0L10 10.94l3.72-3.72a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.22 8.28a.75.75 0 010-1.06z" clipRule="evenodd" />
        </svg>
      </summary>
      <div className="ml-4 mt-1 flex flex-col gap-1 border-l border-slate-700 pl-3">
        <Link href="/journals" className={linkClass("/journals")} onClick={closeNavbar}>Journals</Link>
        <Link href="/conferences" className={linkClass("/conferences")} onClick={closeNavbar}>Conferences</Link>
      </div>
    </details>

    <Link href="/projects" className={linkClass("/projects")} onClick={closeNavbar}>Projects</Link>
    <Link href="/technologies-developed" className={linkClass("/technologies-developed")} onClick={closeNavbar}>Technologies Developed</Link>

    {/* GOOGLE SCHOLAR */}
    <Link href="https://scholar.google.co.in/citations?user=1N1daS8AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" onClick={closeNavbar} className="mt-2 inline-flex w-fit items-center rounded-md p-2 transition-colors hover:bg-slate-700" aria-label="Google Scholar profile">
      <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none">
        <path d="M4 18L24 8L44 18L24 28L4 18Z" fill="#4285F4"/>
        <path d="M12 22V32C12 32 17 38 24 38C31 38 36 32 36 32V22L24 28L12 22Z" fill="#4285F4"/>
        <path d="M44 18V32" stroke="#4285F4" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="44" cy="34" r="2" fill="#4285F4"/>
      </svg>
    </Link>
  </div>
</div>
    </nav>
  );
}

export default Navtwo;
