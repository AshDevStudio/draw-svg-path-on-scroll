"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Rive from "@rive-app/react-canvas";

if (typeof window !== "undefined") {
   gsap.registerPlugin(ScrollTrigger);
}

export default function TimelineSection() {
   const containerRef = useRef<HTMLDivElement>(null);
   const pathRef = useRef<SVGPathElement>(null);

   const desktopPathData = "M1085 250c-868 126.5-961 907-29.5 1453S1397 3353 733 3318s-606-718-53.6-808c552.3-90 1689.3 743.4 475.6 1689-985 767.5-234 1313-234 1702.5";

   useGSAP(() => {
      const path = pathRef.current;
      const container = containerRef.current;

      if (path && container) {
         const length = path.getTotalLength();

         gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

         gsap.to(path, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
               trigger: container,
               start: "top 75%", // Adjusted slightly for visibility
               end: "bottom 90%",
               scrub: 0.8,
            }
         });
      }
   }, { scope: containerRef });

   return (
      <div className="w-full bg-[#8ED462] min-h-screen font-sans">


         <div className="c-homepage-timeline w-full bg-[#f2f0e9] relative overflow-hidden rounded-t-[30px] z-10">

            {/* ==============================================
            1. INTRO SECTION
           ============================================== */}
            <div className="pt-24 pb-12 px-6 md:px-12 relative z-10">

               {/* Intro Background Illustration */}
               <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                  <img
                     src="/timeline/hero-background-illustration.svg"
                     alt=""
                     className="w-full max-w-[971px] mx-auto opacity-50 md:opacity-100"
                  />
               </div>

               <div className="container mx-auto max-w-7xl relative z-10">
                  <div className="grid grid-cols-6 md:grid-cols-12 gap-4">
                     <div className="col-span-full md:col-start-2 md:col-span-10">
                        <div className="grid md:grid-cols-12 gap-4">
                           <div className="flex flex-col gap-10 md:col-span-7 max-w-[600px]">
                              <p className="text-[22px] md:text-[28px] font-medium leading-[1.3] text-[#1a1a1a] tracking-tight">
                                 MindMarket delivers global qualitative market<br />research through real people who understand<br />local cultures. We connect you with the voices that<br />matter—wherever they are — to help you make<br />smarter, faster business decisions with confidence.
                              </p>
                              <div>
                                 <button type="button" className="group relative inline-flex items-center gap-2 h-[60px] pl-7 pr-2 cursor-pointer z-10" onClick={() => window.dispatchEvent(new CustomEvent('open-modal-contact-form'))}>
                                    <span className="absolute inset-0 bg-white rounded-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105 z-0 shadow-sm"></span>
                                    <span className="absolute left-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-[44px] h-[44px] bg-[#8ED462] text-black rounded-full z-20 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] scale-0 group-hover:scale-100">
                                       <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="transition-transform duration-300"><path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                    </span>
                                    <span className="relative z-10 text-lg font-medium text-black transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] px-1 group-hover:translate-x-12">Get a quote</span>
                                    <span className="relative z-10 flex items-center justify-center w-[44px] h-[44px] bg-[#8ED462] text-black rounded-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-0">
                                       <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                    </span>
                                 </button>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            {/* ==============================================
            2. MAIN TIMELINE (Green Line + Decorations)
           ============================================== */}
            <div
               ref={containerRef}
               className="w-full relative"
               style={{ aspectRatio: '1944.2 / 6151.5' }}
            >
               {/* --- THE GREEN PATH SVG --- */}
               <svg viewBox="0 0 1944.2 6151.5" className="absolute inset-0 w-full h-full pointer-events-none z-0" preserveAspectRatio="none">
                  <path ref={pathRef} fill="none" stroke="#8ED462" strokeLinecap="round" strokeWidth="500" d={desktopPathData} />
               </svg>

               {/* --- RIVE ANIMATIONS (Placeholders based on original positions) --- */}

               {/* Climber */}
               <div className="absolute z-10 aspect-[1000/1225] max-md:top-[2.8%] max-md:left-[-16%] max-md:w-[68%] md:top-[10%] md:left-[-3.2%] md:w-[43%] pointer-events-none">
                  <Rive src="/rive/climber.riv" />
               </div>

               {/* Shrug */}
               <div className="absolute z-10 aspect-[1153/1188] max-md:top-[20%] max-md:right-[-3%] max-md:w-[72%] max-sm:right-[-6.5%] md:top-[19%] md:right-[5%] md:w-[45%] pointer-events-none">
                  <Rive src="/rive/shrug.riv" />
               </div>

               {/* Composer */}
               <div className="absolute z-[3] aspect-[1000/1151] max-md:top-[35.5%] max-md:right-[-15.5%] max-md:w-[68%] md:top-[32%] md:right-[-5%] md:w-[40%] pointer-events-none">
                  <Rive src="/rive/composer.riv" />
               </div>

               {/* Trumpeter 1 */}
               <div className="pointer-events-none absolute z-10 aspect-[808/738] max-md:top-[38%] max-md:left-[-7%] max-md:w-[56%] md:top-[33.4%] md:left-[14%] md:w-[32%] xl:w-[29%]">
                  <Rive src="/rive/trumpeter_1.riv" />
               </div>

               {/* Trumpeter 2 */}
               <div className="absolute z-20 aspect-square max-md:top-[41.5%] max-md:left-[-4%] max-md:w-[54%] md:top-[35.5%] md:left-[-2%] md:w-[32%] xl:w-[29%] pointer-events-none">
                  <Rive src="/rive/trumpeter_2.riv" />
               </div>

               {/* Gamer */}
               <div className="absolute z-10 aspect-square max-md:top-[55.5%] max-md:left-[-3%] max-md:w-[72%] md:top-[45.35%] md:left-[11.5%] md:w-[31%] xl:top-[44.7%] xl:left-[10%] xl:w-[33.5%] pointer-events-none">
                  <Rive src="/rive/gamer.riv" />
               </div>

               {/* Scientist */}
               <div className="absolute right-[0] z-20 aspect-[1000/1271] max-md:top-[61%] max-md:w-[68%] md:top-[53%] md:w-[34%] pointer-events-none">
                  <Rive src="/rive/scientist.riv" />
               </div>

               {/* Soccer */}
               <div className="absolute z-20 aspect-[1789/1438] max-md:top-[81%] max-md:right-[-5%] max-md:w-[100%] md:top-[63%] md:left-[-3.5%] md:w-[56.5%] pointer-events-none">
                  <Rive src="/rive/soccer.riv" />
               </div>


               {/* --- DECORATION SVGs (From your provided list) --- */}

               {/* Clock Section */}
               <img src="/timeline/clock.svg" alt="" className="absolute z-20 max-md:top-[1.5%] max-md:left-[15%] max-md:hidden max-md:w-[16%] md:top-[5%] md:left-[13%] md:w-[10%]" />
               <img src="/timeline/clock-shape.svg" alt="" className="absolute top-[2%] left-[8%] z-10 w-[30%] max-md:hidden" />
               <img src="/timeline/clock-shape-mobile.svg" alt="" className="absolute top-[1%] left-[8%] z-10 hidden w-[40%]" />

               {/* Folder Section */}
               <img src="/timeline/folder.svg" alt="" className="absolute z-20 max-md:top-[20%] max-md:left-[16%] max-md:w-[20%] md:top-[22%] md:left-[40%] md:w-[12%]" />
               <img src="/timeline/folder-shape.svg" alt="" className="absolute z-20 max-md:top-[17%] max-md:left-[-18%] max-md:w-[42%] md:top-[15%] md:left-[19%] md:w-[25%]" />

               {/* Plane Section */}
               <img src="/timeline/plane-1.svg" alt="" className="absolute z-10 max-md:top-[4.5%] max-md:left-[50%] max-md:w-[12%] md:top-[11%] md:left-[31%] md:w-[6%]" />
               <img src="/timeline/plane-2.svg" alt="" className="absolute z-20 max-md:top-[8.5%] max-md:right-[1%] max-md:w-[16%] md:top-[19%] md:left-[46%] md:w-[8%]" />
               <img src="/timeline/plane-trace.svg" alt="" className="absolute z-10 max-md:top-[2.9%] max-md:left-[28%] max-md:w-[50%] md:top-[9%] md:left-[22%] md:w-[23%]" />

               {/* Sheet */}
               <img src="/timeline/sheet.svg" alt="" className="absolute z-20 max-md:top-[19%] max-md:left-[2%] max-md:w-[18%] md:top-[20%] md:left-[32%] md:w-[10%]" />

               {/* Composer / Music Section */}
               <img src="/timeline/composer-shape.svg" alt="" className="absolute top-[26%] right-[9%] z-10 w-[38%] max-md:hidden" />
               <img src="/timeline/composer-shape-2.svg" alt="" className="absolute top-[26%] right-[9%] z-20 w-[38%] max-md:hidden" />
               <img src="/timeline/music-note-1.svg" alt="" className="pointer-events-none absolute max-md:top-[36.5%] max-md:left-[16%] max-md:w-[12%] md:top-[34%] md:left-[9%] md:w-[5%] xl:w-[6.5%]" />
               <img src="/timeline/music-note-2.svg" alt="" className="absolute z-20 max-md:top-[40%] max-md:left-[46%] max-md:w-[14%] md:top-[38%] md:left-[48%] md:w-[6%] xl:w-[7%]" />
               <img src="/timeline/music-note-3.svg" alt="" className="absolute z-20 max-md:top-[43%] max-md:left-[52%] max-md:w-[13.5%] md:top-[42%] md:left-[52%] md:w-[6%] xl:w-[7.3%]" />
               <img src="/timeline/trumper-shape.svg" alt="" className="absolute z-20 max-md:top-[45%] max-md:right-[10%] max-md:w-[25%] md:top-[42%] md:left-[28%] md:w-[12%]" />

               {/* Gamer Section */}
               <img src="/timeline/gamer-shape.svg" alt="" className="absolute z-20 max-md:top-[57.5%] max-md:left-[-5%] max-md:w-[24%] md:top-[47%] md:left-[4%] md:w-[10%]" />
               <img src="/timeline/joystick.svg" alt="" className="pointer-events-none absolute z-10 max-md:top-[53%] max-md:right-[2%] max-md:w-[18%] md:top-[55.5%] md:left-[40%] md:w-[7%]" />
               <img src="/timeline/joystick-shape.svg" alt="" className="absolute z-20 max-md:top-[56%] max-md:right-[-2%] max-md:w-[26%] md:top-[55%] md:left-[53%] md:w-[11%]" />

               {/* Soccer Section */}
               <img src="/timeline/soccer-circle.svg" alt="" className="absolute z-20 max-md:top-[78%] max-md:right-[28%] max-md:w-[9%] md:top-[66%] md:right-[18%] md:w-[3%]" />
               <img src="/timeline/soccer-shape-1.svg" alt="" className="absolute z-20 max-md:top-[68%] max-md:right-[50%] max-md:w-[4%] md:top-[60%] md:right-[33%] md:w-[1.5%]" />
               <img src="/timeline/soccer-shape-2.svg" alt="" className="absolute z-20 max-md:hidden md:top-[64%] md:right-[44%] md:w-[8%]" />
               <img src="/timeline/soccer-shape-3.svg" alt="" className="absolute z-20 max-md:top-[78.5%] max-md:right-[51%] max-md:w-[16%] md:top-[66.5%] md:right-[41%] md:w-[7%]" />
               <img src="/timeline/soccer-shape-4.svg" alt="" className="absolute z-20 max-md:top-[87.75%] max-md:right-[18%] max-md:w-[27%] md:top-[76%] md:right-[62%] md:w-[12%]" />
               <img src="/timeline/soccer-trace.svg" alt="" className="absolute z-20 max-md:top-[83.5%] max-md:right-[-5%] max-md:w-[44%] md:top-[69%] md:right-[49%] md:w-[18%]" />
               <img src="/timeline/soccer-circle-2.svg" alt="" className="absolute z-20 max-md:top-[84%] max-md:left-[45%] max-md:w-[3%] md:top-[70%] md:left-[19%] md:w-[1%]" />

            </div>

            {/* ==============================================
            3. ENDING SECTION (With Clouds and Rive)
           ============================================== */}
            <div className="absolute bottom-0 left-0 w-full h-[60vh] md:h-[80vh] pointer-events-none z-20">
               {/* Wavy Background Layers */}
               <img src="/timeline/timeline-end-green-back.svg" alt="" className="absolute bottom-0 w-full h-auto z-0" />
               <img src="/timeline/timeline-end-green-middle.svg" alt="" className="absolute bottom-0 w-full h-auto z-20" />
               <img src="/timeline/timeline-end-green-front.svg" alt="" className="absolute bottom-0 w-full h-auto z-30" />

               {/* Cloud SVGs */}
               <img src="/timeline/timeline_end_cloud_1.svg" alt="" className="absolute z-10 w-[34%] top-[25%] left-[-2%]" />
               <img src="/timeline/timeline_end_cloud_2.svg" alt="" className="absolute z-10 w-[16%] top-[15%] right-[10%]" />
               <img src="/timeline/timeline_end_cloud_3.svg" alt="" className="absolute z-10 w-[24%] bottom-[35%] right-[2%]" />
               <img src="/timeline/timeline_end_cloud_4.svg" alt="" className="absolute z-10 w-[11%] bottom-[40%] left-[15%]" />
               <img src="/timeline/timeline_end_cloud_5.svg" alt="" className="absolute z-10 w-[7%] top-[30%] right-[35%]" />

               {/* Ending Rive Animations */}
               <div className="absolute z-10 aspect-[1789/1438] max-md:right-[-16%] max-md:bottom-[2%] max-md:w-[73%] md:right-[-8.5%] md:bottom-[2%] md:w-[60%]">
                  <Rive src="/rive/binoculars.riv" />
               </div>
               <div className="absolute z-10 aspect-[1694/1594] max-md:bottom-[8%] max-md:left-[16%] max-md:w-[70%] md:bottom-[5%] md:left-[22%] md:w-[54%]">
                  <Rive src="/rive/unicycle.riv" />
               </div>
               <div className="absolute z-10 aspect-[1608/1608] max-md:bottom-[4%] max-md:left-[-15%] max-md:w-[58%] md:bottom-[10%] md:left-[-5%] md:w-[44%]">
                  <Rive src="/rive/basketball_player.riv" />
               </div>
            </div>

         </div>
      </div>
   );
}
