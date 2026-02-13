
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { SECTIONS, PROJECTS } from './constants';
import { Project, SectionData } from './types';
import { 
  ArrowRight, X, ArrowDown, MoveUpRight, Globe, Menu,
  ArrowUp, Sparkles, Zap
} from 'lucide-react';

const ScribbleEffect = ({ className }: { className?: string }) => (
  <svg className={`scribble ${className}`} width="200" height="150" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 50C30 20 80 10 120 40C160 70 180 120 150 140C120 160 50 130 30 100C10 70 40 30 90 20" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const ExperienceBlock = ({ year, title, company, desc, accentClass = "text-vibrant-cyan" }: { year: string, title: string, company: string, desc: string, accentClass?: string }) => (
  <div className={`group relative w-full border-b-2 border-white/10 flex flex-col md:flex-row p-8 md:p-16 gap-8 md:gap-24 transition-all hover:bg-white/5`}>
    <div className="md:w-1/6">
      <span className={`impact-font text-2xl md:text-4xl ${accentClass}`}>{year}</span>
    </div>
    <div className="flex-1 space-y-4">
      <h3 className="impact-font text-4xl md:text-8xl leading-none italic group-hover:translate-x-4 transition-transform">{title}</h3>
      <h4 className="text-xs md:text-sm font-bold uppercase tracking-[0.4em] text-white/40">{company}</h4>
      <p className="text-lg md:text-2xl font-medium leading-tight text-white/60 max-w-3xl">{desc}</p>
    </div>
    <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
       <MoveUpRight size={48} className={accentClass} />
    </div>
  </div>
);

const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isTransitioning = useRef(false);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.style.transform = `translateX(-${activeIndex * 100}vw)`;
    }
  }, [activeIndex]);

  const jumpTo = useCallback((index: number) => {
    if (isTransitioning.current) return;
    isTransitioning.current = true;
    const targetSection = sectionRefs.current[index];
    if (targetSection) targetSection.scrollTo({ top: 0, behavior: 'auto' });
    setActiveIndex(index);
    setTimeout(() => { isTransitioning.current = false; }, 1000);
  }, []);

  const navigate = useCallback((direction: number) => {
    if (isTransitioning.current) return;
    const nextIdx = activeIndex + direction;
    if (nextIdx >= 0 && nextIdx < SECTIONS.length) jumpTo(nextIdx);
  }, [activeIndex, jumpTo]);

  const handleWheel = useCallback((e: WheelEvent) => {
    if (selectedProject || isMenuOpen || isTransitioning.current) return;
    const section = sectionRefs.current[activeIndex];
    if (!section) return;
    const isAtBottom = Math.ceil(section.scrollTop + section.clientHeight) >= section.scrollHeight - 10;
    const isAtTop = section.scrollTop <= 10;
    if (e.deltaY > 0 && isAtBottom && activeIndex < SECTIONS.length - 1) {
      e.preventDefault();
      navigate(1);
    } else if (e.deltaY < 0 && isAtTop && activeIndex > 0) {
      e.preventDefault();
      navigate(-1);
    }
  }, [activeIndex, selectedProject, isMenuOpen, navigate]);

  useEffect(() => {
    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [handleWheel]);

  return (
    <div className="relative overflow-hidden bg-black h-screen w-screen selection:bg-electric-blue selection:text-white">
      
      {/* UI PERMANENTE */}
      <div className="fixed top-8 left-8 right-8 z-[100] flex justify-between items-start pointer-events-none">
        <button onClick={() => jumpTo(0)} className="pointer-events-auto impact-font text-3xl md:text-5xl mix-blend-difference hover:text-electric-blue transition-colors">
          FP.
        </button>
        <button 
          onClick={() => setIsMenuOpen(true)} 
          className="pointer-events-auto bg-white text-black px-6 py-2 impact-font text-xl shadow-[4px_4px_0px_0px_rgba(46,91,255,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
        >
          MENU
        </button>
      </div>

      {/* MODALE MENU */}
      <div className={`fixed inset-0 z-[110] transition-transform duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="absolute inset-0 bg-neutral-900 text-white p-8 md:p-24 flex flex-col justify-center">
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-12 right-12 impact-font text-4xl">CLOSE [X]</button>
          <nav className="space-y-4 md:space-y-8">
            {SECTIONS.map((s, idx) => {
               const colors = ['text-electric-blue', 'text-blaze-orange', 'text-hot-pink', 'text-acid-lime'];
               return (
                <button 
                  key={s.id} 
                  onClick={() => { jumpTo(idx); setIsMenuOpen(false); }}
                  className="block group text-left"
                >
                  <span className={`impact-font text-[10vw] leading-[0.85] italic group-hover:pl-12 transition-all duration-500 ${colors[idx]}`}>
                    {s.title}
                  </span>
                </button>
               );
            })}
          </nav>
        </div>
      </div>

      <div className="flex h-screen w-screen section-transition" ref={containerRef}>
        {SECTIONS.map((section, idx) => (
          <div 
            key={section.id} 
            ref={el => { sectionRefs.current[idx] = el; }} 
            className={`flex-shrink-0 w-screen h-screen overflow-y-auto hide-scrollbar scroll-smooth ${section.bgClass}`}
          >
            
            {/* 0: HOMEPAGE VERTICAL FLOW (BLUE/CYAN IDENTITY) */}
            {idx === 0 && (
              <div className="flex flex-col">
                
                {/* 1. HERO VIDEO */}
                <div className="h-screen w-full relative bg-neutral-900 overflow-hidden">
                  <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover grayscale opacity-60" src={section.heroVideos[0]} />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
                  <div className="absolute bottom-12 w-full flex justify-center animate-bounce">
                    <ArrowDown size={32} className="text-electric-blue" />
                  </div>
                </div>

                {/* 2. MOOD SECTION (ELECTRIC BLUE) */}
                <div className="min-h-screen w-full bg-electric-blue relative flex flex-col items-center justify-center p-8 md:p-24 text-center overflow-hidden">
                  <div className="max-w-6xl relative">
                    <span className="impact-font text-2xl md:text-4xl text-black mb-8 block bg-vibrant-cyan px-4 py-1 rotate-1 inline-block">MANIFESTO_01</span>
                    <h2 className="impact-font text-[12vw] md:text-[8vw] leading-[0.8] italic text-white drop-shadow-2xl">
                      "CHARTING NEW<br/>CREATIVE PATHS<br/>WHERE NONE<br/>EXIST YET."
                    </h2>
                  </div>

                  <div className="mt-32">
                    <button 
                      onClick={() => navigate(1)}
                      className="group flex flex-col items-center gap-6"
                    >
                      <span className="impact-font text-2xl md:text-4xl text-vibrant-cyan group-hover:scale-110 transition-transform">EXPLORE THE HUNT</span>
                      <div className="h-32 w-2 bg-vibrant-cyan group-hover:h-48 transition-all" />
                    </button>
                  </div>
                </div>

                {/* 4. BIO SECTION (VIBRANT CYAN) */}
                <div className="min-h-[80vh] w-full bg-vibrant-cyan text-black p-8 md:p-24 flex flex-col justify-center relative overflow-hidden">
                   <div className="max-w-7xl">
                     <h2 className="impact-font text-[15vw] leading-[0.75] mb-12">THE<br/>CREATOR</h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                       <p className="jungle-font text-3xl md:text-5xl font-black italic leading-tight">
                         Visual strategist bridging heritage design with AI frontiers. 
                       </p>
                       <p className="text-xl md:text-3xl font-bold leading-snug opacity-80">
                         Currently co-founding DeepCreator, leading 250+ vanguard artists. Formally Art Director at Arc's Design (2021-2024), shaping identities for global legacy brands.
                       </p>
                     </div>
                   </div>
                   <div className="absolute top-1/2 -right-20 -translate-y-1/2 impact-font text-[20vw] opacity-5 pointer-events-none">BIO</div>
                </div>

                {/* 5. EXPERIENCE TIMELINE */}
                <div className="bg-black text-white">
                  <div className="p-8 md:p-16 border-b-4 border-electric-blue flex justify-between items-end">
                    <h2 className="impact-font text-6xl md:text-[10vw]">LOGBOOK</h2>
                    <span className="text-xs font-bold tracking-[1em] text-electric-blue hidden md:block">VERIFIED_EXPEDITIONS</span>
                  </div>
                  
                  <ExperienceBlock 
                    year="NOW" 
                    title="DEEPCREATOR" 
                    company="CO-FOUNDER & TECH LEAD" 
                    desc="Forging high-impact creative solutions at the intersection of AI and traditional production."
                    accentClass="text-electric-blue"
                  />
                  <ExperienceBlock 
                    year="2024" 
                    title="THE MADS" 
                    company="CREATIVE STRATEGY" 
                    desc="Developing vanguard workflows for AI-driven cinematic production."
                  />
                  <ExperienceBlock 
                    year="2021" 
                    title="ARC'S DESIGN" 
                    company="ART DIRECTOR" 
                    desc="Shaping creative strategies and leading teams for global heritage brands. Legacy building at scale."
                    accentClass="text-electric-blue"
                  />
                  <ExperienceBlock 
                    year="2019" 
                    title="IED GRADUATED" 
                    company="VISUAL COMMUNICATION" 
                    desc="Bachelor of Arts in Visual Communication & Art Direction. Specialized in experimental brand systems, digital aesthetics, and the evolution of the graphic image."
                  />
                  <ExperienceBlock 
                    year="2016" 
                    title="DYSTOPIA" 
                    company="FOUNDER / CLOTHING 1984" 
                    desc="Building a cultural brand from zero. Fashion, urbanism, and digital entrepreneurship."
                  />
                </div>

                {/* FINAL SECTION (BRIDGE TO PROJECTS - ORANGE) */}
                <div className="h-screen w-full bg-blaze-orange flex items-center justify-center p-8 text-center group cursor-pointer" onClick={() => navigate(1)}>
                  <h2 className="impact-font text-[20vw] leading-[0.75] text-black group-hover:scale-95 transition-transform duration-1000">NEXT<br/>HUNT.</h2>
                  <ArrowRight size={120} className="absolute text-white group-hover:translate-x-12 transition-transform" />
                </div>

              </div>
            )}

            {/* OTHER MAIN SECTIONS */}
            {idx !== 0 && (
              <div className="min-h-screen flex flex-col">
                <div className={`h-[40vh] md:h-[60vh] relative flex items-center justify-center ${
                  idx === 1 ? 'bg-blaze-orange' : 
                  idx === 2 ? 'bg-hot-pink' : 
                  'bg-acid-lime'
                }`}>
                   <h1 className="impact-font text-[15vw] text-black leading-none drop-shadow-lg">{section.title}</h1>
                   <div className="absolute bottom-8 left-8 text-xs font-bold tracking-widest text-black/40">LOG_0{idx + 1} // {section.subtitle}</div>
                </div>

                <div className="p-4 md:p-12">
                   {/* PROJECTS GRID */}
                   {idx === 1 && (
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       {PROJECTS.map((p) => (
                         <div key={p.id} onClick={() => setSelectedProject(p)} className="group relative aspect-video overflow-hidden cursor-pointer border-4 border-black">
                            <img src={p.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" alt="" />
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors" />
                            <div className="absolute inset-0 p-8 flex flex-col justify-end">
                              <h3 className={`impact-font text-5xl md:text-8xl text-white group-hover:text-blaze-orange transition-colors`}>{p.title}</h3>
                              <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/60">{p.category}</span>
                            </div>
                         </div>
                       ))}
                     </div>
                   )}

                   {/* VISION / CONTACT CONTENT */}
                   {idx > 1 && (
                     <div className="p-8 md:p-24 bg-black border-4 border-white">
                        <h3 className={`impact-font text-4xl md:text-7xl ${idx === 2 ? 'text-hot-pink' : 'text-acid-lime'} mb-12`}>"WE DON'T FOLLOW MAPS.<br/>WE DRAW THEM."</h3>
                        <p className="jungle-font text-2xl md:text-5xl italic leading-tight text-white/80">
                           {idx === 2 ? "Merging the tactile legacy of Art Direction with the infinite potential of Generative AI." : "Ready to engage? Direct frequency open."}
                        </p>
                        {idx === 3 && (
                          <div className="mt-24 space-y-8">
                            <a href="mailto:hello@fp.digital" className="impact-font text-5xl md:text-[10vw] block hover:text-acid-lime transition-colors">HELLO@FP.DIGITAL</a>
                            <div className="flex gap-8 impact-font text-2xl md:text-4xl text-white/40">
                               <a href="#" className="hover:text-white transition-colors">LINKEDIN</a>
                               <a href="#" className="hover:text-white transition-colors">INSTAGRAM</a>
                               <a href="#" className="hover:text-white transition-colors">TWITTER</a>
                            </div>
                          </div>
                        )}
                     </div>
                   )}
                </div>

                {/* BOTTOM NAV */}
                <button 
                  onClick={() => navigate(idx < 3 ? 1 : -3)} 
                  className={`mt-auto w-full p-8 md:p-16 flex items-center justify-between border-t-4 border-white/10 group transition-colors ${
                    idx === 1 ? 'hover:bg-hot-pink' : 
                    idx === 2 ? 'hover:bg-acid-lime' : 
                    'hover:bg-electric-blue'
                  } hover:text-black`}
                >
                  <span className="impact-font text-6xl md:text-[10vw]">{idx < 3 ? 'NEXT' : 'TOP'}</span>
                  {idx < 3 ? <ArrowRight size={80} /> : <ArrowUp size={80} />}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* PROJECT LANDING OVERLAY */}
      {selectedProject && (
        <div className="fixed inset-0 z-[200] bg-black text-white overflow-y-auto">
          <div className="min-h-screen p-8 md:p-24 flex flex-col">
            <button onClick={() => setSelectedProject(null)} className="impact-font text-4xl mb-12 self-end hover:text-blaze-orange">CLOSE [X]</button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
               <div>
                 <span className="text-blaze-orange impact-font text-xl md:text-3xl mb-4 block">PROJECT_FILE_{selectedProject.id}</span>
                 <h1 className="impact-font text-[10vw] leading-none mb-12 italic">{selectedProject.title}</h1>
                 <p className="jungle-font text-2xl md:text-5xl italic leading-tight opacity-90 mb-12">{selectedProject.fullDescription}</p>
                 <div className="flex gap-4">
                    {selectedProject.tech.map(t => <span key={t} className="border-2 border-white px-4 py-1 text-xs font-bold">{t}</span>)}
                 </div>
               </div>
               <div className="space-y-12">
                 <div className="aspect-video bg-neutral-900 border-4 border-white shadow-2xl overflow-hidden">
                    <video src={selectedProject.video} autoPlay muted loop className="w-full h-full object-cover" />
                 </div>
                 <div className="grid grid-cols-2 gap-8 impact-font text-2xl">
                    <div><span className="block opacity-40 text-xs">CLIENT</span>{selectedProject.client}</div>
                    <div><span className="block opacity-40 text-xs">YEAR</span>{selectedProject.year}</div>
                 </div>
                 <button className="w-full bg-blaze-orange text-black py-8 impact-font text-4xl hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] transition-all">LAUNCH</button>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
