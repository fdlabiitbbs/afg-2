// // Home Page
// import Image from "next/image";
// import Slider from "@/components/Slider";
// import News from "@/components/News";
// import MainPagePic from "../assets/MainPagePic.png"
// import { Journals, Conferences, innovations, consultancyProjects, sponsoredProjects} from "@/constants";

// const statistics = [{ number: Journals.length, label: "JOURNAL PUBLICATIONS" }, 
//                     { number: Conferences.length, label: "CONFERENCE PUBLICATIONS" }, 
//                     { number: innovations.length, label: "PATENTS" }, 
//                     { number: consultancyProjects.length+sponsoredProjects.length, label: "INDUSTRIAL COLLABORATIONS" }];

// export default function Home() {
//   return (
//     <div>
//       <div className="md:flex">
//         <Slider />
//         <News />
//       </div>

//     {/* Banner - Will update automatically */}
//     <section className="bg-[#F1F5F9] text-[#1E293B]">
//       <div className="mx-auto grid grid-cols-2 sm:grid-cols-4">
//         {statistics.map((stat, index) => (
//           <div key={index} className={`flex flex-col items-center justify-center text-center px-4 py-7 min-h-[130px] ${index !== statistics.length - 1 ? "border-r border-[#CBD5E1]" : ""}`}>
//             <h2 className="text-3xl md:text-4xl font-bold text-[#0F766E] mb-2">{stat.number}+</h2>
//             <p className="text-[13px] md:text-[15px] font-semibold tracking-[2px] leading-tight max-w-[180px] text-[#475569]">{stat.label}</p>
//           </div>
//         ))}
//       </div>
//     </section>

//       <section className="body-font">
//         <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
//           <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
//             <h1 className="title-font text-2xl sm:text-3xl mb-4 font-medium">
//               Welcome to Applied Fluids Group &nbsp;
//             </h1>
//             <p className="mb-8 leading-relaxed text-justify">
//               Our research explores fundamental and applied aspects of fluid 
//               mechanics and flow control, spanning applications from aerodynamics 
//               to microscale flows. We emphasize translating fundamental scientific 
//               understanding into practical engineering solutions through a 
//               combination of state-of-the-art experimental techniques and advanced
//               computational tools.

//               Our current research focuses on active and passive flow control 
//               strategies for a wide range of applications, including aerodynamic 
//               drag reduction, thermal management, micro air vehicles, underwater 
//               propulsion, industrial combustion, and microchannel flows.
//             </p>
//             <div className="flex justify-center"></div>
//           </div>
//           <div className="lg:max-w-2xl lg:w-full md:w-1/2 w-5/6">
//             <Image className="object-cover object-center rounded" alt="hero" src={MainPagePic} width={1000} height={1000} priority={true}/>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

// Home Page
import Image from "next/image";
import Slider from "@/components/Slider";
import News from "@/components/News";
import CountUp from "@/components/CountUp";
import MainPagePic from "../assets/MainPagePic.png";
import { Journals, Conferences, innovations, consultancyProjects, sponsoredProjects } from "@/constants";

const statistics = [
  { number: Journals.length, label: "JOURNAL PUBLICATIONS" },
  { number: Conferences.length, label: "CONFERENCE PUBLICATIONS" },
  { number: innovations.length, label: "PATENTS" },
  { number: consultancyProjects.length + sponsoredProjects.length, label: "INDUSTRIAL COLLABORATIONS" },
];

export default function Home() {
  return (
    <div>
      <div className="md:flex">
        <Slider />
        <News />
      </div>

      {/* Banner - Will update automatically */}
      <section className="bg-[#F1F5F9] text-[#1E293B]">
        <div className="mx-auto grid grid-cols-2 sm:grid-cols-4">
          {statistics.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center justify-center text-center px-4 py-7 min-h-[130px] border-[#CBD5E1] ${
                index % 2 === 0 ? "border-r" : ""
              } ${index < 2 ? "border-b sm:border-b-0" : ""} ${
                index !== statistics.length - 1 ? "sm:border-r" : ""
              }`}
            >
              <p className="text-3xl md:text-4xl font-bold text-[#0F766E] mb-2 tabular-nums">
                <CountUp end={stat.number} suffix="+" />
              </p>
              <p className="text-[13px] md:text-[15px] font-semibold tracking-[2px] leading-tight max-w-[180px] text-[#475569]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="body-font">
        <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
          <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
            <h1 className="title-font text-2xl sm:text-3xl mb-4 font-medium">
              Welcome to Applied Fluids Group &nbsp;
            </h1>
            <p className="mb-8 leading-relaxed text-justify">
              Our research explores fundamental and applied aspects of fluid mechanics 
              and flow control, spanning applications from aerodynamics to microscale 
              flows. We emphasize translating fundamental scientific understanding into
              practical engineering solutions through a combination of state-of-the-art
              experimental techniques and advanced computational tools.

              Our current research focuses on active and passive flow control strategies
              for a wide range of applications, including aerodynamic drag reduction, 
              thermal management, micro air vehicles, underwater propulsion, industrial
              combustion, and microchannel flows.
            </p>
            <div className="flex justify-center"></div>
          </div>
          <div className="lg:max-w-2xl lg:w-full md:w-1/2 w-5/6">
            <Image className="object-cover object-center rounded" alt="hero" src={MainPagePic} width={1000} height={1000} priority={true} />
          </div>
        </div>
      </section>
    </div>
  );
}