// "use client";
// import Image from "next/image";
// import Link from "next/link";
// import { useState } from "react";
// import logo from "@/assets/afg_gif.gif";
// import googleScholar from "@/assets/googleScholar.jpg"

// function Navtwo() {
//   const [navbar, setNavbar] = useState(false);
//   return (
//     <div>
//       <nav className="w-full bg-black">
//         <div className="justify-between pr-4 mx-auto  lg:items-center lg:flex">
//           <div>
//             <div className="flex items-center justify-between lg:block">
//               {/* LOGO */}
//               <Link href="/">
//                 <Image
//                   src={logo}
//                   width={300}
//                   height={300}
//                   alt="logoAFG"
//                   className="cursor-pointer text-xl w-[450px]"
//                   priority={true}
//                 />
//               </Link>
//               {/* HAMBURGER BUTTON FOR MOBILE */}
//               <div className="lg:hidden">
//                 <button
//                   className="p-2 text-gray-700 rounded-md outline-none focus:border-gray-400 focus:border"
//                   onClick={() => setNavbar(!navbar)}
//                 >
//                   {navbar ? (
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       strokeWidth={1.5}
//                       stroke="white"
//                       className="w-10 h-10"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         d="M6 18L18 6M6 6l12 12"
//                       />
//                     </svg>
//                   ) : (
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       strokeWidth="1.5"
//                       stroke="white"
//                       className="w-10 h-10"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
//                       />
//                     </svg>
//                   )}
//                 </button>
//               </div>
//             </div>
//           </div>
//           <div>
//             <div
//               className={`flex-1 justify-self-center pb-3 mt-8 lg:block lg:pb-0 lg:mt-0 ${
//                 navbar ? "p-4 lg:p-0 block" : "hidden"
//               }`}
//             >
//               <ul className="h-screen lg:h-auto items-center justify-center lg:flex ">

//                 <li className="mb-4">
//                   <Link
//                     href="/"
//                     className="text-xl text-white py-2 px-6 text-center lg:hover:bg-slate-600 rounded-md"
//                     onClick={() => setNavbar(!navbar)}
//                   >
//                     Home
//                   </Link>
//                 </li>

//                 <li className="mb-4">
//                   <Link
//                     href="/people"
//                     className="text-xl text-white py-2 px-6 text-center lg:hover:bg-slate-600 rounded-md"
//                     onClick={() => setNavbar(!navbar)}
//                   >
//                     People
//                   </Link>
//                 </li>

//                 <li className="mb-4 lg:block hidden">
//                   <div className="group relative cursor-pointer">
//                     <div>
//                       <a className="cursor-pointer text-xl menu-hover text-white py-2 px-6 text-center lg:hover:bg-slate-600 rounded-md">
//                         Research
//                       </a>
//                     </div>
//                     <div className="invisible absolute z-50 flex w-[200px] flex-col shadow-xl group-hover:visible rounded-lg bg-slate-700">
//                       <Link
//                         href="/research"
//                         className="mt-1 py-1 px-4 mx-1 rounded-md hover:bg-slate-500 text-xl text-white"
//                         onClick={() => setNavbar(!navbar)}
//                       >
//                         Research
//                       </Link>

//                       <Link
//                         href="/research-facilities"
//                         className="mb-1 py-1 px-4 mx-1 rounded-md hover:bg-slate-500 text-xl text-white"
//                         onClick={() => setNavbar(!navbar)}
//                       >
//                         Facilities
//                       </Link>
//                     </div>
//                   </div>
//                 </li>

//                 <li className="mb-4 lg:block hidden">
//                   <div className="group relative cursor-pointer">
//                     <div>
//                       <a className="cursor-pointer text-xl menu-hover text-white py-2 px-6 text-center lg:hover:bg-slate-600 rounded-md">
//                         Publications
//                       </a>
//                     </div>
//                     <div className="invisible absolute z-50 flex w-[200px] flex-col shadow-xl group-hover:visible rounded-lg bg-slate-700">
//                       <Link
//                         href="/journals"
//                         className="mt-1 py-1 px-4 mx-1 rounded-md hover:bg-slate-500 text-xl text-white"
//                         onClick={() => setNavbar(!navbar)}
//                       >
//                         Journals
//                       </Link>

//                       <Link
//                         href="/conferences"
//                         className="mb-1 py-1 px-4 mx-1 rounded-md hover:bg-slate-500 text-xl text-white"
//                         onClick={() => setNavbar(!navbar)}
//                       >
//                         Conferences
//                       </Link>
//                     </div>
//                   </div>
//                 </li>

//                 {/* -----------------MOBILE NAVIGATION---------------- */}

//                 <li className="mb-4 lg:hidden block">
//                   <Link
//                     href="/research"
//                     className="text-xl text-white py-2 px-6 text-center lg:hover:bg-slate-600 rounded-md"
//                     onClick={() => setNavbar(!navbar)}
//                   >
//                     Research
//                   </Link>
//                 </li>

//                 <li className="mb-4 lg:hidden block">
//                   <Link
//                     href="/research-facilities"
//                     className="text-xl text-white py-2 px-6 text-center lg:hover:bg-slate-600 rounded-md"
//                     onClick={() => setNavbar(!navbar)}
//                   >
//                     Research Facilities
//                   </Link>
//                 </li>

//                 <li className="mb-4 lg:hidden block">
//                   <Link
//                     href="/journals"
//                     className="text-xl text-white py-2 px-6 text-center lg:hover:bg-slate-600 rounded-md"
//                     onClick={() => setNavbar(!navbar)}
//                   >
//                     Journals
//                   </Link>
//                 </li>

//                 <li className="mb-4 lg:hidden block">
//                   <Link
//                     href="/conferences"
//                     className="text-xl text-white py-2 px-6 text-center lg:hover:bg-slate-600 rounded-md"
//                     onClick={() => setNavbar(!navbar)}
//                   >
//                     Conferences
//                   </Link>
//                 </li>

//                 {/* -----------------ENDED HERE----------------- */}

//                 <li className="mb-4">
//                   <Link
//                     href="/projects"
//                     className="text-xl text-white py-2 px-6 text-center lg:hover:bg-slate-600 rounded-md"
//                     onClick={() => setNavbar(!navbar)}
//                   >
//                     Projects
//                   </Link>
//                 </li>

//                 <li className="mb-4">
//                   <Link
//                     href="/technologies-developed"
//                     className="text-xl text-white py-2 px-6 text-center lg:hover:bg-slate-600 rounded-md"
//                     onClick={() => setNavbar(!navbar)}
//                   >
//                     Technologies Developed
//                   </Link>
//                 </li>

//                 <li className="mb-4">
//                   <Link
//                     className="py-2 px-6 cursor-pointer text-xl text-white lg:hover:bg-slate-600 rounded-md flex items-center"
//                     href="https://scholar.google.co.in/citations?user=1N1daS8AAAAJ&hl=en"
//                   >
//                     {/* <svg
//                       className="text-xl bi bi-google w-6 h-6"
//                       xmlns="http://www.w3.org/2000/svg"
//                       width="16"
//                       height="29"
//                       fill="currentColor"
//                       viewBox="0 0 16 16"
//                     >
//                       <path
//                         d="M15.545 6.558a9.42 9.42 0 0 1 .139 1.626c0 2.434-.87 4.492-2.384 5.885h.002C11.978 15.292 10.158 16 8 16A8 8 0 1 1 8 0a7.689 7.689 0 0 1 5.352 2.082l-2.284 2.284A4.347 4.347 0 0 0 8 3.166c-2.087 0-3.86 1.408-4.492 3.304a4.792 4.792 0 0 0 0 3.063h.003c.635 1.893 2.405 3.301 4.492 3.301 1.078 0 2.004-.276 2.722-.764h-.003a3.702 3.702 0 0 0 1.599-2.431H8v-3.08h7.545z"
//                         fill="white"
//                       ></path>
//                     </svg> */}
//                     <Image src={googleScholar} className="h-full w-24" />
//                   </Link>
//                 </li>

//               </ul>
//             </div>
//           </div>
//         </div>
//       </nav>
//     </div>
//   );
// }

// export default Navtwo;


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
    <nav className="sticky top-0 z-50 w-full border-b border-slate-800 bg-black shadow-lg">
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

          {/* RESEARCH DROPDOWN */}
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
          </div>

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
          <Link
            href="https://scholar.google.co.in/citations?user=1N1daS8AAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 rounded-md p-2 transition-all duration-200 hover:bg-slate-700"
            aria-label="Google Scholar profile"
          >
            <Image src={googleScholar} alt="Google Scholar" width={96} height={32} className="h-8 w-auto object-contain" />
          </Link>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      <div className={`${navbar ? "block" : "hidden"} border-t border-slate-800 bg-black px-4 pb-5 pt-3 lg:hidden`}>
        <div className="flex flex-col gap-1">
          <Link href="/" className={linkClass("/")} onClick={closeNavbar}>Home</Link>
          <Link href="/people" className={linkClass("/people")} onClick={closeNavbar}>People</Link>
          <Link href="/research" className={linkClass("/research")} onClick={closeNavbar}>Research</Link>
          <Link href="/research-facilities" className={linkClass("/research-facilities")} onClick={closeNavbar}>Research Facilities</Link>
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
      </div>
    </nav>
  );
}

export default Navtwo;
