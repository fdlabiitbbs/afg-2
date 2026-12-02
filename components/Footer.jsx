// import Image from "next/image";
// import IIT_logo from "../assets/IIT_logo.svg";

// const Footer = () => {
//   return (
//     <footer className="body-font mt-10">
//       <hr className="h-1 bg-black" />
//       <div className="px-5 py-8 mx-auto flex items-center sm:flex-row flex-col">
//         <a className="flex title-font font-medium items-center md:justify-start justify-center">
//           <Image
//             src={IIT_logo}
//             alt="IIT Bhubaneswar Logo"
//             width={50}
//             height={50}
//             className="w-[70px] h-[70px] md:w-[200px] md:h-[200px]"
//            />
//           <span className="ml-3 text-sm lg:text-lg">
//             School of Mechanical Sciences
//             <br />
//             Indian Institute of Technology Bhubaneswar
//           </span>
//         </a>
//         <p className="text-sm sm:ml-4 sm:pl-4 sm:border-l-2 sm:border-gray-200 sm:py-2 sm:mt-0 mt-4">
//           © 2023 — Applied Fluids Group
//           <br />
//         </p>
//         <p className="text-sm sm:ml-4 sm:pl-4 sm:border-l-2 sm:border-gray-200 sm:py-2 sm:mt-0 mt-4">
//           All Rights Reserved
//         </p>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


import Image from "next/image";
import Link from "next/link";
import IIT_logo from "../assets/IIT_logo.svg";

const Footer = () => {
  return (
    <footer className="mt-12 bg-[#0B1523] text-gray-300">
      <div className="h-[3px] w-full bg-cyan-400" />

      <div className="mx-auto max-w-7xl px-6 py-12 md:px-10 lg:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">

          {/* Column 1: IIT Logo */}
          <div className="flex items-center justify-center lg:col-span-2 lg:justify-start">
            <Image src={IIT_logo} alt="IIT Bhubaneswar Logo" width={150} height={150} className="h-auto w-[110px] object-contain sm:w-[130px]" />
          </div>

          {/* Column 2: Group Information */}
          <div className="flex flex-col justify-center text-center sm:text-left lg:col-span-4 lg:pr-8">
            <h2 className="mb-3 text-xl font-semibold tracking-wide text-white">Applied Fluids Group</h2>
            <p className="mb-2 text-sm leading-6 text-gray-300">School of Mechanical Sciences</p>
            <p className="text-sm leading-6 text-gray-300">Indian Institute of Technology Bhubaneswar</p>
            <a href="https://www.iitbbs.ac.in/" target="_blank" rel="noopener noreferrer" className="mt-3 w-fit self-center text-sm text-cyan-400 transition-colors hover:text-cyan-300 sm:self-start">IIT Bhubaneswar ↗</a>
          </div>

          {/* Column 3: Explore */}
          <div className="text-center sm:text-left lg:col-span-3">
            <h3 className="mb-5 text-base font-semibold tracking-wide text-cyan-400">Explore</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="transition-colors hover:text-cyan-400">Home</Link></li>
              <li><Link href="/research" className="transition-colors hover:text-cyan-400">Research</Link></li>
              <li><Link href="/people" className="transition-colors hover:text-cyan-400">People</Link></li>
              <li><Link href="/journals" className="transition-colors hover:text-cyan-400">Publications</Link></li>
              <li><Link href="/projects" className="transition-colors hover:text-cyan-400">Projects</Link></li>
              <li><Link href="/research-facilities" className="transition-colors hover:text-cyan-400">Facilities</Link></li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="text-center sm:text-left lg:col-span-3">
            <h3 className="mb-5 text-base font-semibold tracking-wide text-cyan-400">Connect</h3>
            <div className="flex flex-col items-center gap-4 sm:items-start">
              <a href="https://scholar.google.co.in/citations?user=1N1daS8AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-sm transition-colors hover:text-cyan-400">
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current text-cyan-400" aria-hidden="true"><path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zm-6 9.27V17c0 2.21 2.69 4 6 4s6-1.79 6-4v-4.73l-6 3.27-6-3.27z" /></svg>
                Google Scholar <span className="text-xs">↗</span>
              </a>
              <a href="https://www.iitbbs.ac.in/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-sm transition-colors hover:text-cyan-400">
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current text-cyan-400" strokeWidth="1.7" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V7l7-4 7 4v14M9 10h.01M15 10h.01M9 14h.01M15 14h.01M10 21v-4h4v4" /></svg>
                IIT Bhubaneswar Website <span className="text-xs">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-slate-700 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 text-center text-xs text-gray-400 sm:flex-row sm:text-left">
            <p>© 2023 Applied Fluids Group. All Rights Reserved.</p>
            <p>Indian Institute of Technology Bhubaneswar</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
