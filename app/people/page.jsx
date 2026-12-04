// import Team from "@/components/Team";
// import { Education } from "@/constants";
// import { Awards } from "@/constants";
// import Image from "next/image";
// import profilePic from "@/assets/profilePic.jpg";

// const page = () => {
//   return (
//     <div>
//       <section className="body-font">
//         <div className="container mx-auto flex px-5 py-8 md:flex-row flex-col items-center">
//           <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 mb-10 md:mb-0">
//             <Image
//               className="object-cover object-center rounded mx-auto h-[350px] w-[350px] border-2 border-black"
//               alt="Dr Venugopal Arummuru"
//               src={profilePic}
//             />
//             <div className="text-center font-semibold mx-auto text-3xl mt-8">
//               Dr. Venugopal Arumuru
//             </div>
//           </div>

//           <div className="mx-auto">            
//             <h1 className="text-3xl mb-5">Experience</h1>
//             <div>
//               <ul className="flex flex-col gap-y-7">
//                 <li>
//                   <div className="flex items-center justify-between space-x-2 mb-1">
//                     <div className="font-bold text-slate-900">
//                       Oct 2023 - Present
//                     </div>
//                   </div>
//                   <div className="text-black">
//                     Associate Professor, IIT Bhubaneswar, India
//                   </div>
//                 </li>

//                 <li>
//                   <div className="flex items-center justify-between space-x-2 mb-1">
//                     <div className="font-bold text-slate-900">
//                       Mar 2016 - Sep 2023
//                     </div>
//                   </div>
//                   <div className="text-black">
//                     Assistant Professor, IIT Bhubaneswar, India
//                   </div>
//                 </li>

//                 <li>
//                   <div className="flex items-center justify-between space-x-2 mb-1">
//                     <div className="font-bold text-slate-900">
//                       Sep 2014 - Feb 2016
//                     </div>
//                   </div>
//                   <div className="text-black">
//                     Lead Engineer/Technologist, GE Measurement & Control, India
//                   </div>
//                 </li>

//                 <li>
//                   <div className="flex items-center justify-between space-x-2 mb-1">
//                     <div className="font-bold text-slate-900">
//                       Jun 2014 - Aug 2014
//                     </div>
//                   </div>
//                   <div className="text-black">
//                     Research Associate, National University of Singapore,
//                     Singapore
//                   </div>
//                 </li>

//                 <li>
//                   <div className="flex items-center justify-between space-x-2 mb-1">
//                     <div className="font-bold text-slate-900">
//                       Aug 2008 - Jun 2010
//                     </div>
//                   </div>
//                   <div className="text-black">
//                     Design and Development Engineer, Forbes Marshall Pvt. Ltd
//                     India
//                   </div>
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* -------------------------EDUCATION SECTION----------------------- */}
//       <div className="my-10">
//         <div className="md:ml-20 ml-5">
//           <h1 className="text-3xl mb-5">Education</h1>
//           <div className="">
//             <ul style={{ listStyle: "disc" }}>
//               {Education.map((item) => {
//                 return (
//                   <li key={item.id} className="my-2">
//                     {item.degree}
//                   </li>
//                 );
//               })}
//             </ul>
//           </div>
//         </div>
//       </div>

//       {/* -------------------------AWARDS SECTION----------------------- */}
//       <div className="my-10">
//         <div className="md:ml-20 ml-5">
//           <h1 className="text-3xl mb-5">Awards and Recognition</h1>
//           <div className="">
//             <ul style={{ listStyle: "disc" }}>
//               {Awards.map((prize) => {
//                 return (
//                   <li key={prize.id} className="my-2">
//                     {prize.award}
//                   </li>
//                 );
//               })}
//             </ul>
//           </div>
//         </div>
//       </div>

//       {/* -------------------------RESEARCH SCHOLARS SECTION----------------------- */}
//       <Team />
//     </div>
//   );
// };

// export default page;

import Team from "@/components/Team";
import { Education, Awards } from "@/constants";
import Image from "next/image";
import profilePic from "@/assets/profilePic.jpg";

const experience = [
  { period: "Oct 2023 - Present", role: "Associate Professor, IIT Bhubaneswar, India" },
  { period: "Mar 2016 - Sep 2023", role: "Assistant Professor, IIT Bhubaneswar, India" },
  { period: "Sep 2014 - Feb 2016", role: "Lead Engineer/Technologist, GE Measurement & Control, India" },
  { period: "Jun 2014 - Aug 2014", role: "Research Associate, National University of Singapore, Singapore" },
  { period: "Aug 2008 - Jun 2010", role: "Design and Development Engineer, Forbes Marshall Pvt. Ltd India" },
];

const page = () => (
  <div className="max-w-6xl mx-auto px-5 py-10">
    <div className="max-w-6xl mx-auto px-5 py-10">
      <section className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start mb-14">
        <div className="md:col-span-4 flex flex-col items-center md:items-start">
          <div className="w-[280px]">
            <h2 className="font-bold text-[25px] leading-tight mb-4 text-slate-900">Principal Investigator</h2>
            <Image className="object-cover object-center rounded h-[350px] w-[280px] border border-gray-300" alt="Dr. Venugopal Arumuru" src={profilePic} />
            <h2 className="font-bold text-[22px] leading-tight mt-4 text-slate-900">Dr. Venugopal Arumuru</h2>
          </div>
        </div>

        <div className="md:col-span-8 space-y-4 text-base text-slate-800 md:self-center">
          <h1 className="text-2xl font-bold text-slate-900">Contact Information</h1>
          <div>
            <p className="font-bold text-[#7a1c1c]">Room No. 318</p>
            <p className="font-bold text-[#7a1c1c]">School of Mechanical Sciences</p>
            <p>Indian Institute of Technology Bhubaneswar,</p>
            <p>Argul, Jatni, Khordha - 752050</p>
            <p>Odisha, India</p>
          </div>
          <div className="space-y-1">
            <p><span className="font-bold text-[#7a1c1c]">Phone:</span> +91 674-713-7146</p>
            <p><span className="font-bold text-[#7a1c1c]">Email:</span> venugopal@iitbbs.ac.in</p>
          </div>
          <a href="https://scholar.google.co.in/citations?user=1N1daS8AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" className="inline-block font-bold text-[#7a1c1c] underline underline-offset-4 hover:opacity-80">Google Scholar</a>
        </div>
      </section>
    </div>

    <section className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-14">
      <div className="space-y-10">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 pb-2 border-b border-gray-200 mb-5">Experience</h2>
          <ul className="space-y-6">
            {experience.map((exp, i) => (
              <li key={i}>
                <div className="font-bold text-[#7a1c1c] mb-1">{exp.period}</div>
                <div className="text-slate-900">{exp.role}</div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 pb-2 border-b border-gray-200 mb-5">Education</h2>
          <ul className="list-disc pl-5 space-y-3 text-slate-800">
            {Education.map((item) => <li key={item.id}>{item.degree}</li>)}
          </ul>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-slate-900 pb-2 border-b border-gray-200 mb-5">Awards and Recognition</h2>
        <ul className="list-disc pl-5 space-y-3 text-slate-800">
          {Awards.map((prize) => <li key={prize.id}>{prize.award}</li>)}
        </ul>
      </div>
    </section>

    <Team />
  </div>
);

export default page;