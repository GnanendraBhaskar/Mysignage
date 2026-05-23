import React, { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart, Smile, Sun, Briefcase, GraduationCap, Hotel, Building,
  ArrowRight, Check, CheckCircle, Calendar, DollarSign, MapPin,
  Clock, Download, Search, Video, BookOpen, Terminal, ChevronRight,
  Play, Sliders, Plus, RefreshCw, AlertTriangle, Shield, Cpu,
  Compass, Palette, Milestone, Server, Layers, Activity, Sparkles,
  Flag, Puzzle, Wrench
} from 'lucide-react';
import Navbar from './components/Navbar';
import OrionDashboard from './components/OrionDashboard';
import SignageQuiz from './components/SignageQuiz';
import ProductDetailView from './components/ProductDetailView';
import { ActivePage } from './types';
import { INDUSTRIES, PRODUCTS, PROJECTS, TESTIMONIALS, BLOGS, VIDEOS, BROCHURES } from './data';
import { INDUSTRY_PAGES_DATA } from './industryData';
import { VIDEO_TESTIMONIALS, ACCORDION_REVIEWS } from './testimonialsData';

const getColorClasses = (id: string | undefined) => {
  const colors: Record<string, {
    text: string;
    bg: string;
    hoverBg: string;
    border: string;
    bannerBg: string;
    hoverText: string;
  }> = {
    'aged-care': {
      text: 'text-[#D46F3C]',
      bg: 'bg-[#D46F3C]',
      hoverBg: 'hover:bg-[#b85a2b]',
      border: 'border-[#D46F3C]',
      bannerBg: 'bg-[#D46F3C]',
      hoverText: 'group-hover:text-[#D46F3C]',
    },
    'childcare': {
      text: 'text-[#0D9488]',
      bg: 'bg-[#0D9488]',
      hoverBg: 'hover:bg-[#0f766e]',
      border: 'border-[#0D9488]',
      bannerBg: 'bg-[#0D9488]',
      hoverText: 'group-hover:text-[#0D9488]',
    },
    'church': {
      text: 'text-[#B45309]',
      bg: 'bg-[#B45309]',
      hoverBg: 'hover:bg-[#92400e]',
      border: 'border-[#B45309]',
      bannerBg: 'bg-[#B45309]',
      hoverText: 'group-hover:text-[#B45309]',
    },
    'corporate': {
      text: 'text-[#1E3A8A]',
      bg: 'bg-[#1E3A8A]',
      hoverBg: 'hover:bg-[#1e40af]',
      border: 'border-[#1E3A8A]',
      bannerBg: 'bg-[#1E3A8A]',
      hoverText: 'group-hover:text-[#1E3A8A]',
    },
    'education': {
      text: 'text-[#2563EB]',
      bg: 'bg-[#2563EB]',
      hoverBg: 'hover:bg-[#1d4ed8]',
      border: 'border-[#2563EB]',
      bannerBg: 'bg-[#2563EB]',
      hoverText: 'group-hover:text-[#2563EB]',
    },
    'hotel': {
      text: 'text-[#D46F3C]',
      bg: 'bg-[#D46F3C]',
      hoverBg: 'hover:bg-[#b85a2b]',
      border: 'border-[#D46F3C]',
      bannerBg: 'bg-[#D46F3C]',
      hoverText: 'group-hover:text-[#D46F3C]',
    },
    'local-government': {
      text: 'text-[#0284C7]',
      bg: 'bg-[#0284C7]',
      hoverBg: 'hover:bg-[#0369a1]',
      border: 'border-[#0284C7]',
      bannerBg: 'bg-[#0284C7]',
      hoverText: 'group-hover:text-[#0284C7]',
    }
  };
  return colors[id || ''] || colors['aged-care'];
};

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [homeVideoPlaying, setHomeVideoPlaying] = useState<boolean>(false);
  const [testimonialSlideIndex, setTestimonialSlideIndex] = useState<number>(0);
  const [selectedSubId, setSelectedSubId] = useState<string | undefined>(undefined);
  const [showOrionPanel, setShowOrionPanel] = useState<boolean>(false);
  const [projectFilter, setProjectFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  
  // Testimonials interactive pages state
  const [testimonialsList, setTestimonialsList] = useState<any[]>(TESTIMONIALS);
  const [testimonialCategoryFilter, setTestimonialCategoryFilter] = useState<string>('all');
  const [testimonialSearchQuery, setTestimonialSearchQuery] = useState<string>('');
  const [showAddReviewModal, setShowAddReviewModal] = useState<boolean>(false);
  const [activeReviewId, setActiveReviewId] = useState<string | null>(null);
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);
  const [activeVideoTitle, setActiveVideoTitle] = useState<string>('');

  // Submit test review states
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRole, setNewReviewRole] = useState('');
  const [newReviewCompany, setNewReviewCompany] = useState('');
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewCategory, setNewReviewCategory] = useState('Aged Care & Healthcare');
  const [newReviewSuccess, setNewReviewSuccess] = useState(false);
  
  // Products interactive before/after toggle
  const [beforeAfterStates, setBeforeAfterStates] = useState<{ [key: string]: 'before' | 'after' }>({
    'led-signage': 'after',
    'wayfinding': 'after',
    'gate-signage': 'after',
    'strategy-workshop': 'after',
    'custom-murals': 'after',
    'building-signage': 'after',
    'pylon-signage': 'after',
    'door-signage': 'after',
    'maintenance': 'after'
  });

  // Resources search & read blog states
  const [resourceSearch, setResourceSearch] = useState<string>('');
  const exploreVideoScrollRef = React.useRef<HTMLDivElement>(null);
  const testimonialVideoScrollRef = React.useRef<HTMLDivElement>(null);

  const scrollVideoSection = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      ref.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };
  const [selectedBlog, setSelectedBlog] = useState<any | null>(null);
  const [showBlogNewsletterModal, setShowBlogNewsletterModal] = useState(false);
  const [blogNewsletterEmail, setBlogNewsletterEmail] = useState('');
  const [blogNewsletterName, setBlogNewsletterName] = useState('');
  const [blogNewsletterSuccess, setBlogNewsletterSuccess] = useState(false);

  // Quote Calculator dynamic budget metrics
  const [calcPylons, setCalcPylons] = useState<number>(1);
  const [calcDoorSigns, setCalcDoorSigns] = useState<number>(20);
  const [calcLED, setCalcLED] = useState<boolean>(false);
  const [calcMaintenancePlan, setCalcMaintenancePlan] = useState<boolean>(true);
  const [estimatedBudget, setEstimatedBudget] = useState<number>(18500);

  // Form states and submission feedback UI
  const [contactName, setContactName] = useState('');
  const [contactCompany, setContactCompany] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactType, setContactType] = useState('Wayfinding Signage');
  const [contactMessage, setContactMessage] = useState('');
  const [contactIndustry, setContactIndustry] = useState('School');
  const [bookingExpert, setBookingExpert] = useState<any | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [contactScheduleDate, setContactScheduleDate] = useState('25 May, 2026');
  const [contactScheduleTime, setContactScheduleTime] = useState('10:00 AM');
  
  // Newsletter subscription list
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubbed, setNewsletterSubbed] = useState(false);
  const [agedCareProjectIndex, setAgedCareProjectIndex] = useState(0);

  // Counting dynamic metrics animation setup
  const [yearsCount, setYearsCount] = useState<number>(5);
  const [projectsCount, setProjectsCount] = useState<number>(100);
  const [satisfactionRate, setSatisfactionRate] = useState<number>(80);

  useEffect(() => {
    if (activePage === 'home') {
      const timerY = setInterval(() => {
        setYearsCount(prev => (prev < 35 ? prev + 1 : 35));
      }, 50);
      const timerP = setInterval(() => {
        setProjectsCount(prev => (prev < 1420 ? prev + 40 : 1420));
      }, 40);
      const timerS = setInterval(() => {
        setSatisfactionRate(prev => (prev < 99 ? prev + 1 : 99));
      }, 30);
      return () => {
        clearInterval(timerY);
        clearInterval(timerP);
        clearInterval(timerS);
      };
    }
  }, [activePage]);

  // Recalculating quote estimation
  useEffect(() => {
    let base = 0;
    base += calcPylons * 8500;
    base += calcDoorSigns * 220;
    if (calcLED) base += 12000;
    if (calcMaintenancePlan) base += 2400; // annual maintenance price estimate
    setEstimatedBudget(base);
  }, [calcPylons, calcDoorSigns, calcLED, calcMaintenancePlan]);

  useEffect(() => {
    if (activePage === 'resources' && selectedSubId) {
      let targetId = '';
      if (selectedSubId === 'blog') targetId = 'resources-blog-section';
      else if (selectedSubId === 'brochures') targetId = 'resources-brochures-section';
      else if (selectedSubId === 'videos') targetId = 'resources-videos-section';
      else if (selectedSubId === 'quiz') targetId = 'resources-quiz-spot';

      if (targetId) {
        setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 150);
      }
    }
  }, [activePage, selectedSubId]);

  const toggleBeforeAfter = (id: string) => {
    setBeforeAfterStates(prev => ({
      ...prev,
      [id]: prev[id] === 'before' ? 'after' : 'before'
    }));
  };

  const activeDocSearchFilter = (item: any) => {
    if (!resourceSearch) return true;
    const query = resourceSearch.toLowerCase();
    return (
      (item.title && item.title.toLowerCase().includes(query)) ||
      (item.description && item.description.toLowerCase().includes(query)) ||
      (item.category && item.category.toLowerCase().includes(query))
    );
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      // Clear form inputs
      setContactName('');
      setContactCompany('');
      setContactEmail('');
      setContactPhone('');
      setContactMessage('');
    }, 100);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-zinc-900 antialiased selection:bg-blue-600 selection:text-white" id="main-application-wrapper">
      
      {/* Decorative ambient background glows */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-600/5 animate-ambient-glow blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-zinc-700/5 animate-ambient-glow blur-[120px]" style={{ animationDelay: '-5s' }}></div>
      </div>

      {/* Primary Sticky Header */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        selectedSubId={selectedSubId}
        setSelectedSubId={setSelectedSubId}
        openOrionLogin={() => {
          if (activePage === 'orion-dash') {
            setActivePage('home');
          } else {
            setActivePage('orion-dash');
          }
        }}
      />

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          
          {/* ORION DASHBOARD CONSOLE WORKSPACE */}
          {activePage === 'orion-dash' && (
            <motion.div
              key="orion"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <OrionDashboard onClose={() => setActivePage('home')} />
            </motion.div>
          )}

          {/* HOME PAGE ENTRY SCREEN */}
          {activePage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-20 pb-20"
            >
              
              {/* Cinematic Industrial Video Hero Section */}
              <section className="relative w-full overflow-hidden border-b border-zinc-200" id="home-hero-section">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#131b1e] rounded-3xl overflow-hidden shadow-2xl">
                    
                    {/* Left Side: Video container */}
                    <div className="lg:col-span-7 bg-zinc-950 min-h-[300px] sm:min-h-[440px] relative group flex flex-col justify-end">
                      {homeVideoPlaying ? (
                        <video 
                          src="https://www.w3schools.com/html/movie.mp4" 
                          controls 
                          autoPlay 
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      ) : (
                        <>
                          {/* Thumbnail Image: speaking teacher/principal in front of a school sign */}
                          <img 
                            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200" 
                            alt="St Peter's College Cranbourne sign presentation video thumbnail" 
                            className="absolute inset-0 w-full h-full object-cover opacity-85 hover:scale-[1.01] transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-zinc-950/20 group-hover:bg-zinc-950/10 transition-colors duration-300"></div>
                          
                          {/* Big custom play button overlay */}
                          <button 
                            onClick={() => setHomeVideoPlaying(true)}
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-20 w-20 rounded-full bg-blue-900/40 hover:bg-blue-600/90 hover:scale-110 text-white flex items-center justify-center border border-white/20 hover:border-white shadow-2xl transition-all duration-300 backdrop-blur-sm cursor-pointer z-10"
                            aria-label="Play testimonial video"
                          >
                            <Play className="h-8 w-8 fill-current ml-1" />
                          </button>

                          {/* St Peter's tag name */}
                          <div className="absolute top-4 left-4 z-10 bg-black/65 backdrop-blur-md text-white font-mono text-[10px] tracking-wider uppercase px-2.5 py-1 rounded">
                            Case Study: St Peter&apos;s College, VIC
                          </div>

                          {/* Video control bar replica exactly like Screenshot 2 */}
                          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 flex flex-col gap-2 pointer-events-none select-none">
                            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-350">
                              <div className="flex items-center gap-1.5">
                                <Play className="h-3 w-3 text-white fill-current" />
                                <span>0:20 / 4:16</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="border border-zinc-500 rounded px-1 py-[0.5px] text-[8px] tracking-tight uppercase leading-none text-zinc-350 font-bold">CC</span>
                                <Sliders className="h-3.5 w-3.5 text-zinc-350" />
                              </div>
                            </div>
                            <div className="w-full h-1 bg-zinc-700 rounded-full overflow-hidden relative">
                              <div className="absolute top-0 left-0 bg-orange-600 h-full w-[8%] rounded-full"></div>
                            </div>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Right Side: Slogan info box */}
                    <div className="lg:col-span-12 xl:col-span-5 lg:order-last bg-[#121E21] text-white p-8 sm:p-12 flex flex-col justify-center text-left relative overflow-hidden">
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none"></div>

                      <h1 className="font-display text-2.5xl sm:text-3.5xl lg:text-3xl font-black uppercase tracking-tight text-white leading-tight mb-6" id="creative-slogan-title">
                        CREATIVE <br />COMMUNICATION <br />THROUGH SIGNAGE
                      </h1>

                      <button
                        onClick={() => {
                          setActivePage('projects');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="self-start rounded bg-[#E05A2B] hover:bg-[#c64d22] px-8 py-3.5 text-xs tracking-wider uppercase font-bold text-white transition-all shadow-lg shadow-orange-950/30 flex items-center justify-center gap-2 group cursor-pointer mb-8"
                      >
                        VIEW PROJECTS
                        <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                      </button>

                      <p className="text-xs sm:text-sm text-zinc-350 leading-relaxed font-sans max-w-sm">
                        CSI is a leading provider of quality and cost-effective signage solutions. We service all industries Australia-wide with a special focus on signage tailored to your specific needs.
                      </p>

                      <div className="absolute bottom-4 right-4 text-zinc-500/35 hover:text-[#E05A2B]/40 transition-colors pointer-events-none">
                        <BookOpen className="h-10 w-10" />
                      </div>
                    </div>

                  </div>
                </div>
              </section>

              {/* Industries We Serve Section */}
              <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4" id="industries-we-serve-section">
                <div className="text-center mb-10">
                  <h2 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-wide text-[#E05A2B]">
                    INDUSTRIES WE SERVE
                  </h2>
                </div>

                {(() => {
                  const homeGridSectors = [
                    {
                      id: 'aged-care',
                      title: 'Aged Care',
                      image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=800'
                    },
                    {
                      id: 'childcare',
                      title: 'Childcare',
                      image: 'https://images.unsplash.com/photo-1540479859555-17af45c78602?auto=format&fit=crop&q=80&w=800'
                    },
                    {
                      id: 'church',
                      title: 'Church',
                      image: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=800'
                    },
                    {
                      id: 'corporate',
                      title: 'Corporate',
                      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800'
                    },
                    {
                      id: 'education',
                      title: 'Education',
                      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800'
                    },
                    {
                      id: 'hotel',
                      title: 'Hotel',
                      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800'
                    },
                    {
                      id: 'local-government',
                      title: 'Local Government',
                      image: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=800'
                    },
                    {
                      id: 'all',
                      title: 'View All',
                      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800'
                    }
                  ];

                  return (
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-1.5 bg-zinc-200/50 p-1.5 rounded-2xl overflow-hidden shadow-inner font-sans">
                      {homeGridSectors.map((sector) => (
                        <div
                          key={sector.id}
                          onClick={() => {
                            if (sector.id === 'all') {
                              setActivePage('industry');
                              setSelectedSubId(undefined);
                            } else {
                              setActivePage('industry');
                              setSelectedSubId(sector.id);
                            }
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="relative group flex flex-col overflow-hidden bg-white cursor-pointer transition-all duration-300 select-none aspect-[4/3] sm:aspect-[1.3] border border-zinc-150 rounded-lg hover:shadow-lg hover:z-10 animate-fade-in"
                        >
                          {/* Image container: 65% of card height */}
                          <div className="relative flex-[13] overflow-hidden w-full h-[65%]">
                            <img
                              src={sector.image}
                              alt={sector.title}
                              className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-zinc-950/25 group-hover:bg-transparent transition-colors duration-300"></div>
                          </div>

                          {/* Solid grey label footer: 35% of card height */}
                          <div className="bg-[#b3b7b8] group-hover:bg-zinc-400 py-3 px-3 text-center flex flex-col justify-center items-center transition-colors duration-300 h-[35%] select-none">
                            <h3 className="font-display text-sm sm:text-base md:text-lg lg:text-xl font-black text-white tracking-widest uppercase drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.45)]">
                              {sector.title}
                            </h3>
                            <span className="text-[9px] sm:text-[10px] font-sans font-extrabold text-white tracking-[0.25em] uppercase mt-0.5 opacity-90 drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]">
                              Learn More
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </section>

              {/* Custom High-Contrast Premium Client/Partner Logo Row */}
              <section className="py-12 bg-white" id="home-partners-branding-row">
                <div className="mx-auto max-w-7xl px-4 text-center">
                  <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-10 opacity-80" id="logos-aligner">
                    
                    {/* ELYSIUM NOOSA logo */}
                    <div className="flex flex-col items-center justify-center select-none" id="logo-elysium">
                      <span className="font-sans font-thin text-[20px] text-zinc-400 tracking-widest leading-none">Y</span>
                      <span className="font-display font-medium text-sm sm:text-base text-zinc-700 tracking-[0.3em] uppercase leading-tight mt-1">ELYSIUM</span>
                      <span className="font-mono text-[7px] text-zinc-400 tracking-[0.45em] uppercase mt-0.5 block leading-tight">NOOSA</span>
                    </div>

                    {/* Marnebek School logo style */}
                    <div className="flex items-center gap-3 select-none" id="logo-marnebek">
                      <div className="h-9 w-9 bg-[#1E3A8A] rounded-md flex flex-col items-center justify-center p-1 border border-blue-900 shadow-sm relative overflow-hidden">
                        <span className="text-amber-400 text-[10px] font-black leading-none -mt-0.5">⭐</span>
                        <span className="text-white text-[9px] font-serif font-extrabold tracking-widest leading-none">M</span>
                      </div>
                      <div className="text-left font-sans">
                        <span className="text-[#1E3A8A] font-black uppercase text-xs sm:text-sm tracking-widest block leading-tight">Marnebek</span>
                        <span className="text-[#1E3A8A] font-medium text-[10px] uppercase tracking-[0.2em] block -mt-0.5 leading-tight">School</span>
                        <span className="text-zinc-400 text-[6px] uppercase tracking-[0.1em] block font-semibold">Resilience • Respect • Responsibility</span>
                      </div>
                    </div>

                    {/* PEPPERS THE HILL LODGE logo */}
                    <div className="flex flex-col items-center justify-center text-center select-none font-serif" id="logo-peppers">
                      <span className="font-serif font-medium text-base sm:text-xl text-zinc-850 tracking-[0.35em] uppercase leading-none">PEPPERS</span>
                      <span className="font-sans font-semibold text-[7px] text-zinc-500 tracking-[0.45em] uppercase block leading-tight mt-1">THE HILL LODGE</span>
                    </div>

                    {/* ARKADIA logo */}
                    <div className="flex items-center justify-center select-none" id="logo-arkadia">
                      <span className="font-display font-black text-sm sm:text-lg text-zinc-750 tracking-[0.35em] uppercase">ARKADIA</span>
                    </div>

                    {/* Aliro logo layout */}
                    <div className="flex items-center gap-2 select-none" id="logo-aliro">
                      <div className="flex flex-col leading-none -space-y-1">
                        <span className="text-[#0D9488] text-sm sm:text-base font-black tracking-tighter">/\</span>
                        <span className="text-[#0D9488] text-sm sm:text-base font-black tracking-tighter">\/</span>
                      </div>
                      <span className="font-sans text-lg sm:text-xl font-black text-zinc-800 tracking-tight leading-none">Aliro</span>
                    </div>

                  </div>
                </div>
              </section>

              {/* Slogan Rich Client Review Section */}
              <section className="bg-[#121B1E] py-16 text-white text-left relative overflow-hidden rounded-3xl mx-4 sm:mx-6 lg:mx-8 shadow-xl" id="home-testimonials-section-charcoal">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_90%,rgba(224,90,43,0.04),transparent_50%)]"></div>

                <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12 relative z-10">
                  
                  {/* Testimonial header banner */}
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-zinc-800/60 pb-8">
                    <div className="max-w-xl">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#E05A2B] font-extrabold block mb-2">TESTIMONIALS</span>
                      <h2 className="font-display text-2xl sm:text-3.5xl font-black uppercase tracking-tight text-white leading-tight">
                        Hear why our clients choose <br className="hidden sm:inline" />
                        Corporate Sign Industries.
                      </h2>
                    </div>
                    
                    <button
                      onClick={() => {
                        setActivePage('testimonials');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="rounded bg-[#E05A2B] hover:bg-[#c74d22] py-3.5 px-6 text-xs uppercase font-extrabold tracking-widest text-white transition-colors cursor-pointer flex items-center gap-1.5 self-start md:self-auto shadow-md"
                    >
                      VIEW ALL TESTIMONIALS
                    </button>
                  </div>

                  {/* Interactive Testimonial Cards Slider */}
                  {(() => {
                    const sliderTestimonials = [
                      {
                        quote: "We thought we knew what we needed, but it wasn't until we had a good walk around with Tim, James and Andrew that we were able to establish what it was that we actually needed - AND they didn't do the hard sell on us. They came up with two different ideas and then showed us what each idea would look like in each location.",
                        author: "Anna Gayner",
                        role: "The Armidale School (TAS)"
                      },
                      {
                        quote: "As all our signage needed to be changed within days, it was very hard to find a company that could help. Corporate Sign Industries were recommended to us after several other companies failed to help. When we mentioned that the signs needed to be changed over on a Monday (it was very late on Thursday afternoon) they did not hesitate. The process was very simple and they were installed in a timely and professional manner. We can definitely recommend Corporate Sign Industries",
                        author: "Alexa Norton",
                        role: "Adina Apartment Hotel Sydney"
                      },
                      {
                        quote: "The on-site audits and sub-structural compliance drawings CSI drafts for us is unlike anything else in Australia. Zero issues passing local council approvals, extreme material resistance and superb, beautiful finishes that elevate the physical stature of our school gateways.",
                        author: "Robert Sterling",
                        role: "Facilities Development lead, ActronAir"
                      }
                    ];

                    // Grid offset slides
                    const firstIdx = testimonialSlideIndex % sliderTestimonials.length;
                    const secondIdx = (testimonialSlideIndex + 1) % sliderTestimonials.length;

                    return (
                      <div className="relative font-sans">
                        
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
                          
                          {/* Testimonial Card 1 */}
                          <div className="space-y-6 flex flex-col justify-between group animate-fade-in relative min-h-[220px]">
                            <span className="font-serif text-6xl text-[#E05A2B]/45 select-none leading-none block -mb-4 tracking-tighter">“</span>
                            <p className="text-zinc-350 text-xs sm:text-sm leading-relaxed tracking-wide italic font-medium">
                              &quot;{sliderTestimonials[firstIdx].quote}&quot;
                            </p>
                            <div className="pt-4 mt-auto">
                              <span className="text-xs sm:text-sm font-bold text-white block uppercase tracking-wide">{sliderTestimonials[firstIdx].author}</span>
                              <span className="text-[10px] text-zinc-500 block uppercase font-mono tracking-wider mt-0.5">{sliderTestimonials[firstIdx].role}</span>
                            </div>
                          </div>

                          {/* Testimonial Card 2 */}
                          <div className="space-y-6 flex flex-col justify-between group animate-fade-in relative min-h-[220px] border-t lg:border-t-0 lg:border-l border-zinc-800/50 pt-8 lg:pt-0 lg:pl-10">
                            <span className="font-serif text-6xl text-[#E05A2B]/45 select-none leading-none block -mb-4 tracking-tighter">“</span>
                            <p className="text-zinc-350 text-xs sm:text-sm leading-relaxed tracking-wide italic font-medium">
                              &quot;{sliderTestimonials[secondIdx].quote}&quot;
                            </p>
                            <div className="pt-4 mt-auto">
                              <span className="text-xs sm:text-sm font-bold text-white block uppercase tracking-wide">{sliderTestimonials[secondIdx].author}</span>
                              <span className="text-[10px] text-zinc-500 block uppercase font-mono tracking-wider mt-0.5">{sliderTestimonials[secondIdx].role}</span>
                            </div>
                          </div>

                        </div>

                        {/* Chevrons left & right on container edges */}
                        <div className="flex items-center gap-3.5 mt-10" id="slider-arrow-controls">
                          <button
                            onClick={() => {
                              setTestimonialSlideIndex(prev => (prev === 0 ? sliderTestimonials.length - 1 : prev - 1));
                            }}
                            className="bg-transparent hover:bg-zinc-800/40 text-[#E05A2B] hover:text-white border border-zinc-800 h-10 w-10 rounded-full flex items-center justify-center transition-all cursor-pointer shadow"
                            aria-label="Previous testimonials"
                          >
                            <span>←</span>
                          </button>
                          
                          {/* Progress Line bar indicator */}
                          <div className="flex-1 max-w-[120px] h-0.5 bg-zinc-800 rounded-full overflow-hidden">
                            <div 
                              className="bg-[#E05A2B] h-full rounded-full transition-all duration-300" 
                              style={{ width: `${((testimonialSlideIndex % sliderTestimonials.length) + 1) * (100 / sliderTestimonials.length)}%` }}
                            ></div>
                          </div>

                          <button
                            onClick={() => {
                              setTestimonialSlideIndex(prev => (prev + 1) % sliderTestimonials.length);
                            }}
                            className="bg-transparent hover:bg-zinc-800/40 text-[#E05A2B] hover:text-white border border-zinc-800 h-10 w-10 rounded-full flex items-center justify-center transition-all cursor-pointer shadow"
                            aria-label="Next testimonials"
                          >
                            <span>→</span>
                          </button>
                        </div>

                      </div>
                    );
                  })()}

                </div>
              </section>

              {/* Our Solutions segment section */}
              <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 text-center" id="our-solutions-home-spot">
                
                <h2 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-wide text-[#E05A2B] mb-12">
                  OUR SOLUTIONS
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
                  
                  {/* Card 1: Visual Strategy Workshop */}
                  <div 
                    onClick={() => {
                      setActivePage('products');
                      setSelectedSubId('strategy-workshop');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group bg-white rounded-2xl border border-zinc-150 shadow-[0_4px_25px_rgba(0,0,0,0.02)] hover:shadow-xl hover:border-orange-500/20 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-44 w-full bg-zinc-100 overflow-hidden relative">
                        <img 
                          src="https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&q=80&w=400" 
                          alt="Visual Strategy Workshop csi" 
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="font-display text-base font-bold uppercase text-zinc-900 leading-tight">Visual Strategy Workshop</h3>
                      </div>
                    </div>
                    <div className="px-5 pb-5 pt-2">
                      <span className="text-[10px] font-mono font-black text-[#E05A2B] group-hover:text-amber-600 transition-colors uppercase flex items-center gap-1">
                        LEARN MORE <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>

                  {/* Card 2: Wayfinding Signage */}
                  <div 
                    onClick={() => {
                      setActivePage('products');
                      setSelectedSubId('wayfinding');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group bg-white rounded-2xl border border-zinc-150 shadow-[0_4px_25px_rgba(0,0,0,0.02)] hover:shadow-xl hover:border-orange-500/20 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-44 w-full bg-zinc-100 overflow-hidden relative">
                        <img 
                          src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=400" 
                          alt="Wayfinding Signage csi" 
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="font-display text-base font-bold uppercase text-zinc-900 leading-tight">Wayfinding Signage</h3>
                      </div>
                    </div>
                    <div className="px-5 pb-5 pt-2">
                      <span className="text-[10px] font-mono font-black text-[#E05A2B] group-hover:text-amber-600 transition-colors uppercase flex items-center gap-1">
                        LEARN MORE <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>

                  {/* Card 3: LED Digital Sign */}
                  <div 
                    onClick={() => {
                      setActivePage('products');
                      setSelectedSubId('led-signage');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group bg-white rounded-2xl border border-zinc-150 shadow-[0_4px_25px_rgba(0,0,0,0.02)] hover:shadow-xl hover:border-orange-500/20 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-44 w-full bg-zinc-100 overflow-hidden relative">
                        <img 
                          src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=400" 
                          alt="LED Digital Sign csi" 
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="font-display text-base font-bold uppercase text-zinc-900 leading-tight">LED Digital Sign</h3>
                      </div>
                    </div>
                    <div className="px-5 pb-5 pt-2">
                      <span className="text-[10px] font-mono font-black text-[#E05A2B] group-hover:text-amber-600 transition-colors uppercase flex items-center gap-1">
                        LEARN MORE <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>

                  {/* Card 4: Gate Signage */}
                  <div 
                    onClick={() => {
                      setActivePage('products');
                      setSelectedSubId('gate-signage');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group bg-white rounded-2xl border border-zinc-150 shadow-[0_4px_25px_rgba(0,0,0,0.02)] hover:shadow-xl hover:border-orange-500/20 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-44 w-full bg-zinc-100 overflow-hidden relative">
                        <img 
                          src="https://images.unsplash.com/photo-1505843513577-22bb7d21b455?auto=format&fit=crop&q=80&w=400" 
                          alt="Gate Signage csi" 
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="font-display text-base font-bold uppercase text-zinc-900 leading-tight">Gate Signage</h3>
                      </div>
                    </div>
                    <div className="px-5 pb-5 pt-2">
                      <span className="text-[10px] font-mono font-black text-[#E05A2B] group-hover:text-amber-600 transition-colors uppercase flex items-center gap-1">
                        LEARN MORE <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>

                </div>
              </section>

              {/* RECENT ARTICLES Blog Section layout */}
              <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 text-center border-t border-zinc-100" id="recent-articles-home-segment animate-fade-in">
                
                <h2 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-wide text-[#E05A2B] mb-12">
                  RECENT ARTICLES
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
                  
                  {/* Article 1 */}
                  {(() => {
                    const art1 = BLOGS.find(b => b.id === 'hotel-cost') || BLOGS[0];
                    return (
                      <div 
                        onClick={() => {
                          setSelectedBlog(art1);
                          setActivePage('blog');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="group bg-white rounded-2xl border border-zinc-150 shadow-[0_3px_15px_rgba(0,0,0,0.01)] hover:shadow-lg transition-all duration-350 cursor-pointer overflow-hidden flex flex-col justify-between"
                      >
                        <div>
                          <div className="h-40 w-full overflow-hidden bg-zinc-100 relative">
                            <img 
                              src={art1.image} 
                              alt={art1.title} 
                              className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-300"
                            />
                          </div>
                          <div className="p-4 space-y-2">
                            <span className="text-[9px] text-zinc-400 font-bold uppercase font-mono">{art1.date}</span>
                            <h3 className="font-sans text-xs sm:text-sm font-bold uppercase text-zinc-900 tracking-tight leading-snug line-clamp-2">
                              {art1.title}
                            </h3>
                          </div>
                        </div>
                        <div className="p-4 pt-1">
                          <span className="text-[10px] font-mono font-bold text-[#E05A2B] group-hover:text-amber-600 transition-colors flex items-center gap-1 uppercase">
                            LEARN MORE <ArrowRight className="h-3 w-3" />
                          </span>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Article 2 */}
                  {(() => {
                    const art2 = BLOGS.find(b => b.id === 'hotel-welcome') || BLOGS[1];
                    return (
                      <div 
                        onClick={() => {
                          setSelectedBlog(art2);
                          setActivePage('blog');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="group bg-white rounded-2xl border border-zinc-150 shadow-[0_3px_15px_rgba(0,0,0,0.01)] hover:shadow-lg transition-all duration-350 cursor-pointer overflow-hidden flex flex-col justify-between"
                      >
                        <div>
                          <div className="h-40 w-full overflow-hidden bg-zinc-100 relative">
                            <img 
                              src={art2.image} 
                              alt={art2.title} 
                              className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-300"
                            />
                          </div>
                          <div className="p-4 space-y-2">
                            <span className="text-[9px] text-zinc-400 font-bold uppercase font-mono">{art2.date}</span>
                            <h3 className="font-sans text-xs sm:text-sm font-bold uppercase text-zinc-900 tracking-tight leading-snug line-clamp-2">
                              {art2.title}
                            </h3>
                          </div>
                        </div>
                        <div className="p-4 pt-1">
                          <span className="text-[10px] font-mono font-bold text-[#E05A2B] group-hover:text-amber-600 transition-colors flex items-center gap-1 uppercase">
                            LEARN MORE <ArrowRight className="h-3 w-3" />
                          </span>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Article 3 */}
                  {(() => {
                    const art3 = BLOGS.find(b => b.id === 'school-budget') || BLOGS[2];
                    return (
                      <div 
                        onClick={() => {
                          setSelectedBlog(art3);
                          setActivePage('blog');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="group bg-white rounded-2xl border border-zinc-150 shadow-[0_3px_15px_rgba(0,0,0,0.01)] hover:shadow-lg transition-all duration-350 cursor-pointer overflow-hidden flex flex-col justify-between"
                      >
                        <div>
                          <div className="h-40 w-full overflow-hidden bg-zinc-100 relative">
                            <img 
                              src={art3.image} 
                              alt={art3.title} 
                              className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-300"
                            />
                          </div>
                          <div className="p-4 space-y-2">
                            <span className="text-[9px] text-zinc-400 font-bold uppercase font-mono">{art3.date}</span>
                            <h3 className="font-sans text-xs sm:text-sm font-bold uppercase text-zinc-900 tracking-tight leading-snug line-clamp-2">
                              {art3.title}
                            </h3>
                          </div>
                        </div>
                        <div className="p-4 pt-1">
                          <span className="text-[10px] font-mono font-bold text-[#E05A2B] group-hover:text-amber-600 transition-colors flex items-center gap-1 uppercase">
                            LEARN MORE <ArrowRight className="h-3 w-3" />
                          </span>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Article 4 */}
                  {(() => {
                    const art4 = BLOGS.find(b => b.id === 'led-p3-p4-p6') || BLOGS[3];
                    return (
                      <div 
                        onClick={() => {
                          setSelectedBlog(art4);
                          setActivePage('blog');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="group bg-white rounded-2xl border border-zinc-150 shadow-[0_3px_15px_rgba(0,0,0,0.01)] hover:shadow-lg transition-all duration-350 cursor-pointer overflow-hidden flex flex-col justify-between"
                      >
                        <div>
                          <div className="h-40 w-full overflow-hidden bg-zinc-100 relative">
                            <img 
                              src={art4.image} 
                              alt={art4.title} 
                              className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-300"
                            />
                          </div>
                          <div className="p-4 space-y-2">
                            <span className="text-[9px] text-zinc-400 font-bold uppercase font-mono">{art4.date}</span>
                            <h3 className="font-sans text-xs sm:text-sm font-bold uppercase text-zinc-900 tracking-tight leading-snug line-clamp-2">
                              {art4.title}
                            </h3>
                          </div>
                        </div>
                        <div className="p-4 pt-1">
                          <span className="text-[10px] font-mono font-bold text-[#E05A2B] group-hover:text-amber-600 transition-colors flex items-center gap-1 uppercase">
                            LEARN MORE <ArrowRight className="h-3 w-3" />
                          </span>
                        </div>
                      </div>
                    );
                  })()}

                </div>
              </section>

              {/* Signage Quiz Callout section */}
              <section className="mx-auto max-w-4xl px-4 py-8" id="home-signage-quiz-callout">
                <SignageQuiz />
              </section>

              {/* Reference Manuals & Brochure Downloads Desk Section */}
              <section className="bg-zinc-100/40 py-16 border-t border-zinc-200" id="home-brochures-section">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="text-center mb-12">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-blue-600 font-bold bg-blue-50 border border-blue-105/60 px-3 py-1 rounded-full">Product Literature</span>
                    <h2 className="font-display text-3xl font-black uppercase tracking-tight text-zinc-900 mt-3">Compliance Brochures & Spec sheets</h2>
                    <p className="mx-auto max-w-xl text-xs sm:text-sm text-zinc-500 mt-2">Instant download access to legal Braille guidelines (AS1428.1), structural engineering certificates, and catalogs.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {BROCHURES.map((bro) => (
                      <div key={bro.id} className="rounded-2xl bg-white p-6 border border-zinc-200 flex flex-col justify-between shadow-sm hover:border-blue-405 hover:shadow-md transition-all text-left">
                        <div className="space-y-4 font-sans">
                          <div className="flex items-center justify-between">
                            <span className="rounded bg-blue-50 border border-blue-100 px-2 py-0.5 text-[9px] font-mono font-bold text-blue-600">{bro.category}</span>
                            <span className="text-[10px] text-zinc-400 font-mono font-bold">{bro.fileSize} / {bro.pages} pages</span>
                          </div>
                          <h3 className="font-display text-sm font-bold uppercase text-zinc-900 tracking-tight leading-snug">{bro.title}</h3>
                          <p className="text-[11px] text-zinc-500 leading-relaxed">{bro.description}</p>
                        </div>

                        <div className="mt-6 flex items-center justify-between text-[10px] font-mono text-zinc-400 border-t border-zinc-100 pt-4">
                          <span>Downloads: {bro.downloadCount + 75}</span>
                          <button
                            onClick={() => {
                              alert(`Core secure dispatch token established. Commencing file stream for ${bro.title} (PDF representation). Finished downloading.`);
                            }}
                            className="bg-zinc-950 text-white hover:bg-zinc-900 border border-zinc-950 font-mono text-[9px] uppercase tracking-widest py-2 px-3.5 font-bold rounded shadow transition-all duration-300 cursor-pointer"
                          >
                            Download PDF
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Final CTA Strip */}
              <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10" id="home-final-cta-strip">
                <div className="rounded-2xl bg-gradient-to-r from-zinc-50 via-zinc-100 to-zinc-50 border border-zinc-200 p-8 md:p-12 text-center relative overflow-hidden shadow-md">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(0,102,255,0.04),transparent_60%)]"></div>
                  
                  <span className="text-[10px] font-mono uppercase tracking-widest text-blue-600 font-bold">Connect with local experts</span>
                  <h3 className="font-display text-2xl sm:text-4xl font-black uppercase tracking-tight text-zinc-900 mt-1 leading-tight">
                    Bring Timeless Prestige to Your Property Layout
                  </h3>
                  <p className="mx-auto max-w-lg text-xs sm:text-sm text-zinc-650 mt-4 leading-relaxed">
                    Book an on-site audit with our Australian wayfinding consultants to verify compliance and plan your sign structure elements.
                  </p>

                  <div className="mt-8 flex justify-center">
                    <button
                      onClick={() => { setActivePage('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className="rounded-lg bg-blue-600 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-blue-500/10 hover:bg-blue-500 transition-all flex items-center gap-2 cursor-pointer"
                    >
                      Book Free Consultation
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </section>

            </motion.div>
          )}
          {/* ABOUT US PAGE SCREEN */}
          {activePage === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-16"
              id="about-us-page-section"
            >
              
              {/* SECTION 1: WHO WE ARE */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
                <div className="lg:col-span-7 space-y-6">
                  {/* Who We Are Title with thick terracotta accent line on the left */}
                  <div className="border-l-[6px] border-[#D45D35] pl-6 py-1">
                    <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-zinc-900 leading-none">
                      Who We Are
                    </h1>
                  </div>
                  
                  <div className="space-y-4 text-xs sm:text-sm text-zinc-700 leading-relaxed font-sans pr-4 font-medium">
                    <p>
                      Corporate Sign Industries, or CSI, is a family-owned signage company in Australia. For over 30 years, we’ve been designing and creating innovative sign solutions for Australian schools and businesses.
                    </p>
                    <p>
                      In 2008, we updated our name from Changeable Signs to Corporate Sign Industries and began offering a wider range of signage solutions. Now, our extensive range includes wayfinding signs, corporate hero signage, digital LED signs, and more.
                    </p>
                    <p>
                      At Corporate Sign Industries, we design, manufacture, and install high-quality, cost-effective signage solutions that stand the test of time.
                    </p>
                    <p>
                      Our enthusiastic team is devoted to providing you with personal, honest service and demonstrating our core values of integrity and commitment. If you want to discuss your signage, we’re here to help.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5 relative">
                  <div className="rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] bg-zinc-100 border border-zinc-200 shadow-md">
                    <img
                      src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200"
                      alt="Corporate Sign Industries Team"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 2: OUR APPROACH */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8">
                {/* Desktop: Image left (col-span-5), Text right (col-span-7) */}
                <div className="lg:col-span-5 order-2 lg:order-1 relative">
                  <div className="rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] bg-zinc-100 border border-zinc-200 shadow-md">
                    <img
                      src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800"
                      alt="CSI Sign Installation & Production"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 order-1 lg:order-2 space-y-6 lg:pl-6">
                  {/* Our Approach Title with thick terracotta accent line on the left */}
                  <div className="border-l-[6px] border-[#D45D35] pl-6 py-1">
                    <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-zinc-900 leading-none">
                      Our Approach
                    </h2>
                  </div>
                  
                  <div className="space-y-4 text-xs sm:text-sm text-zinc-700 leading-relaxed font-sans font-medium">
                    <p>
                      At CSI, we’re proud of our personalised service and attention to detail. We work with you every step of the way to provide you with the optimum solution.
                    </p>
                    <p>
                      This means that we can confidently and consistently deliver signage or site access solutions that suit each organisation’s individual needs.
                    </p>
                    <p>
                      As part of the service, our team at CSI will always provide up front and transparent pricing on your choice of product. We work with you to ensure you are completely satisfied with the final design.
                    </p>
                    <p>
                      For any organisation to be successful, it is essential to have skilled and passionate staff. Our team at CSI are not only talented; they are also enthusiastic about what they do.
                    </p>
                  </div>
                </div>
              </div>

              {/* SECTION 3: MEET THE TEAM */}
              <div className="space-y-8 pt-8">
                <div className="border-l-[6px] border-[#D45D35] pl-6 py-1">
                  <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-zinc-900 leading-none">
                    Meet The Team
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    {
                      name: "Tim Goodsell",
                      role: "Sales Director",
                      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
                    },
                    {
                      name: "James Goodsell",
                      role: "Business Development Director",
                      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400"
                    },
                    {
                      name: "Ben Lockhart",
                      role: "Business Development Manager",
                      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
                    },
                    {
                      name: "Chad Edwards",
                      role: "Business Development Manager",
                      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400"
                    },
                    {
                      name: "Greg Mainstone",
                      role: "Business Development Manager",
                      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400"
                    },
                    {
                      name: "Tiarna Goodsell",
                      role: "Business Development Manager",
                      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
                    },
                    {
                      name: "Mya Chippindall",
                      role: "Sales & Marketing Coordinator",
                      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400"
                    },
                    {
                      name: "Leila Green",
                      role: "Executive Assistant",
                      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400"
                    }
                  ].map((member, i) => (
                    <div key={i} className="flex flex-col items-center text-center space-y-3 group">
                      <div className="w-full aspect-[3/4] rounded-xl overflow-hidden bg-zinc-105 border border-zinc-200 shadow-sm relative transition-all duration-300 group-hover:shadow-md">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover transition-all duration-500"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="font-display font-bold text-zinc-950 text-base uppercase leading-tight tracking-tight mt-1">
                          {member.name}
                        </h4>
                        <p className="font-mono text-[10px] font-extrabold tracking-wider text-[#D45D35] uppercase">
                          {member.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 4: WHY LEADING SCHOOLS CHOOSE TO WORK WITH US */}
              <div className="pt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 min-h-[460px] shadow-lg rounded-2xl overflow-hidden border border-zinc-200">
                  
                  {/* Card 1: Main callout block with custom styled headers */}
                  <div className="bg-[#111111] p-8 flex flex-col justify-between text-left h-full">
                    <div className="space-y-4">
                      <span className="text-xs font-mono font-bold tracking-widest text-[#D45D35] uppercase block">— WHY US</span>
                      <h3 className="font-display text-2xl sm:text-3xl font-black text-white uppercase leading-tight tracking-tight">
                        WHY LEADING <span className="text-zinc-400">SCHOOLS CHOOSE TO</span> <span className="text-[#D45D35]">WORK WITH US</span>
                      </h3>
                    </div>
                    <button
                      onClick={() => { setActivePage('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className="mt-8 bg-[#D45D35] hover:bg-[#b84e2a] text-white font-mono text-xs font-bold tracking-widest uppercase px-6 py-4.5 transition-all duration-300 flex items-center justify-between gap-2 shadow-sm shrink-0 cursor-pointer text-left w-full rounded"
                    >
                      START A PROJECT
                      <span>➔</span>
                    </button>
                  </div>

                  {/* Card 2: Mission */}
                  <div className="bg-[#2B2B1E] p-8 flex flex-col items-center justify-center text-center text-white h-full border-r border-b border-zinc-900 lg:border-r-0">
                    <div className="flex flex-col items-center space-y-6 max-w-[220px]">
                      <div className="p-3 bg-zinc-805/50 rounded-full text-[#D45D35]">
                        <Flag className="h-6 w-6" />
                      </div>
                      <h4 className="font-display font-black text-lg tracking-wider uppercase text-white">
                        MISSION
                      </h4>
                      <p className="text-xs leading-relaxed text-zinc-250">
                        Our goal is to be recognised as Australia's premier signage and brand identity solution provider, through our commitment to the latest design and technology.
                      </p>
                    </div>
                  </div>

                  {/* Card 3: Vision */}
                  <div className="bg-white p-8 flex flex-col items-center justify-center text-center text-zinc-900 h-full border-r border-b border-zinc-100 lg:border-r-0">
                    <div className="flex flex-col items-center space-y-6 max-w-[220px]">
                      <div className="p-3 bg-zinc-50 rounded-full text-[#D45D35]">
                        <Compass className="h-6 w-6" />
                      </div>
                      <h4 className="font-display font-black text-lg tracking-wider uppercase text-zinc-900">
                        VISION
                      </h4>
                      <p className="text-xs leading-relaxed text-zinc-600">
                        As a trusted and innovative business, we are committed to grow on a solid foundation of complete integrity and exceptional products & services.
                      </p>
                    </div>
                  </div>

                  {/* Card 4: Company */}
                  <div className="bg-white p-8 flex flex-col items-center justify-center text-center text-zinc-900 h-full border-r border-b border-zinc-200 lg:border-r-0">
                    <div className="flex flex-col items-center space-y-6 max-w-[220px]">
                      <div className="p-3 bg-zinc-50 rounded-full text-[#D45D35]">
                        <Puzzle className="h-6 w-6" />
                      </div>
                      <h4 className="font-display font-black text-lg tracking-wider uppercase text-zinc-900">
                        COMPANY
                      </h4>
                      <p className="text-xs leading-relaxed text-zinc-600">
                        With over 35 years experience in creating innovative signage solutions, Corporate Sign Industries (CSI) are committed to delivering tailored solutions to Australian schools and organisations.
                      </p>
                    </div>
                  </div>

                  {/* Card 5: Customer Service */}
                  <div className="bg-[#2B2B1E] p-8 flex flex-col items-center justify-center text-center text-white h-full">
                    <div className="flex flex-col items-center space-y-6 max-w-[220px]">
                      <div className="p-3 bg-zinc-805/50 rounded-full text-[#D45D35]">
                        <Wrench className="h-6 w-6" />
                      </div>
                      <h4 className="font-display font-black text-lg tracking-wider uppercase text-white">
                        CUSTOMER SERVICE
                      </h4>
                      <p className="text-xs leading-relaxed text-zinc-250">
                        We visit your site and help you choose the best sign to suit your needs. It allows us to provide you with concepts that we believe suit your requirements.
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* SECTION 5: MASSIVE METRICS STATS BAR */}
              <div className="pt-6">
                <div className="bg-[#D45D35] text-black rounded-2xl py-12 px-8 sm:px-12 md:px-16 shadow-lg">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-center text-center md:text-left">
                    <div>
                      <h3 className="font-display text-5xl sm:text-6xl font-black uppercase tracking-tight text-black leading-none">
                        12652
                      </h3>
                      <p className="font-sans font-extrabold text-xs uppercase tracking-wider text-black mt-2 leading-tight">
                        PROJECTS COMPLETED
                      </p>
                    </div>
                    <div>
                      <h3 className="font-display text-5xl sm:text-6xl font-black uppercase tracking-tight text-black leading-none">
                        3492
                      </h3>
                      <p className="font-sans font-extrabold text-xs uppercase tracking-wider text-black mt-2 leading-tight">
                        SITES SERVICED
                      </p>
                    </div>
                    <div>
                      <h3 className="font-display text-5xl sm:text-6xl font-black uppercase tracking-tight text-black leading-none">
                        35+
                      </h3>
                      <p className="font-sans font-extrabold text-xs uppercase tracking-wider text-black mt-2 leading-tight">
                        YEARS OF EXPERIENCE
                      </p>
                    </div>
                    <div className="flex justify-center md:justify-end">
                      <button
                        onClick={() => { setActivePage('industry'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                        className="bg-zinc-950 hover:bg-zinc-850 text-white font-mono text-[10px] sm:text-xs font-bold tracking-widest uppercase px-6 py-4.5 rounded shadow transition-all duration-300 flex items-center gap-2 cursor-pointer w-full md:w-auto justify-center"
                      >
                        SEE OUR PROJECTS
                        <span>➔</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

            </motion.div>
          )}

          {/* INDUSTRIES TAB SCREEN */}
          {activePage === 'industry' && selectedSubId && INDUSTRY_PAGES_DATA[selectedSubId] && (() => {
            const industryData = INDUSTRY_PAGES_DATA[selectedSubId];
            const colors = getColorClasses(selectedSubId);
            return (
              <motion.div
                key={`${selectedSubId}-industry-page`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-16 pb-16 font-sans"
                id="custom-sectors-detail-page"
              >
                {/* Top selector/breadcrumb to keep navigation fluid */}
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-150 pb-4">
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-550">
                      <button onClick={() => { setSelectedSubId(undefined); }} className="hover:text-blue-600 font-bold uppercase cursor-pointer">Sectors</button>
                      <span>/</span>
                      <span className={`${colors.text} font-black uppercase`}>{industryData.title}</span>
                    </div>
                    <div className="flex gap-1.5 overflow-x-auto py-1">
                      {INDUSTRIES.map(ind => {
                        const indColors = getColorClasses(ind.id);
                        return (
                          <button
                            key={ind.id}
                            onClick={() => setSelectedSubId(ind.id)}
                            className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${selectedSubId === ind.id ? `${indColors.bg} text-white shadow-sm` : 'border border-zinc-200 bg-white text-zinc-650 hover:text-zinc-900'}`}
                          >
                            {ind.title.replace(' Signage', '')}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* HERO BLOCK */}
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
                    <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                      <div>
                        <span className={`${colors.text} text-[11px] font-mono tracking-widest uppercase font-bold block mb-1`}>
                          {industryData.subtitle}
                        </span>
                        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-zinc-900 leading-[1.05] tracking-tight uppercase">
                          {industryData.heroTitle}
                        </h1>
                      </div>
                      
                      <div className="space-y-4 text-xs sm:text-sm text-zinc-650 leading-relaxed font-sans font-medium">
                        {industryData.heroIntro.map((pText, i) => (
                          <p key={i}>{pText}</p>
                        ))}
                        <p>
                          <span className={`${colors.text} font-bold cursor-pointer hover:underline`} onClick={() => {
                            setActivePage('contact');
                            setContactType(`${industryData.title} - Free Consultation`);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}>Call us</span> today to discuss your signage requirements.
                        </p>
                      </div>

                      <div className="pt-2">
                        <button 
                          onClick={() => {
                            setActivePage('contact');
                            setContactType(`${industryData.title} - Discovery Appointment`);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`${colors.bg} ${colors.hoverBg} text-white text-[11px] sm:text-xs font-black tracking-widest px-8 py-4.5 uppercase transition-all duration-300 shadow-md flex items-center gap-2 cursor-pointer rounded-sm`}
                        >
                          BOOK A DISCOVERY APPOINTMENT
                        </button>
                      </div>
                    </div>

                    {/* Terracotta solid background with overlapping photo */}
                    <div className="lg:col-span-6 relative flex items-center justify-center py-6 min-h-[380px] sm:min-h-[460px]">
                      <div className={`absolute right-0 top-0 bottom-0 w-[90%] ${colors.bg} rounded-3xl z-0`}></div>
                      
                      <div className="relative z-10 w-full h-[320px] sm:h-[400px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white translate-x-3 translate-y-3 lg:-translate-x-6 lg:translate-y-4 transition-transform duration-500 hover:scale-[1.02]">
                        <img 
                          src={industryData.heroImage}
                          alt={`${industryData.title} Entrance`}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* FIVE ALTERNATING SECTIONS (Identity, Directional, Map, Door, Pylon) */}
                <div className="space-y-24 py-16 bg-zinc-50/50">
                  {industryData.sections.map((sec, idx) => (
                    <div key={idx} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
                        
                        {/* Left align: Text left, Image right. Right align: Image left, Text right */}
                        <div className={`lg:col-span-6 space-y-5 ${sec.align === 'right' ? 'lg:order-2' : ''}`}>
                          <h2 className="font-display text-2xl sm:text-3xl font-black text-zinc-900 tracking-tight uppercase leading-none">
                            {sec.title}
                          </h2>
                          <p className="text-xs sm:text-sm text-zinc-650 leading-relaxed font-sans font-medium">
                            {sec.desc}
                          </p>
                          <div>
                            <button
                              onClick={() => {
                                setActivePage('contact');
                                setContactType(`${industryData.title} - ${sec.title}`);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                              className={`${colors.bg} ${colors.hoverBg} text-white text-[10px] font-black tracking-widest px-6 py-3 uppercase transition-all duration-300 shadow-sm cursor-pointer rounded-sm`}
                            >
                              LEARN MORE
                            </button>
                          </div>
                        </div>

                        <div className={`lg:col-span-6 relative rounded-2xl overflow-hidden aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10] bg-zinc-150 border border-zinc-200/80 shadow-md group ${sec.align === 'right' ? 'lg:order-1' : ''}`}>
                          <img 
                            src={sec.image} 
                            alt={sec.title} 
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                        </div>

                      </div>
                    </div>
                  ))}
                </div>

                {/* VIEW PROJECTS CAROUSEL SLIDER */}
                <div className="py-16 bg-white overflow-hidden">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center space-y-3 mb-12">
                      <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight uppercase">
                        View Projects
                      </h2>
                      <div className={`h-0.5 w-12 ${colors.bg} mx-auto`}></div>
                    </div>

                    <div className="relative flex items-center justify-between" id="aged-care-projects-slider">
                      
                      {/* Left arrow trigger */}
                      <button 
                        onClick={() => {
                          setAgedCareProjectIndex(prev => (prev === 0 ? 2 : prev - 1));
                        }}
                        className={`hidden sm:flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400 hover:${colors.text} transition-all cursor-pointer shadow-md z-10 shrink-0 select-none`}
                      >
                        <span className="font-bold text-lg">←</span>
                      </button>

                      {/* Sliding projects cards layout */}
                      <div className="w-full mx-2 sm:mx-8">
                        {/* Desktop Grid shows all 3 to match screenshot, mobile shows 1 with arrows */}
                        <div className="hidden md:grid grid-cols-3 gap-6">
                          {industryData.projects.map((proj, idx) => (
                            <div key={idx} className="flex flex-col space-y-4 group cursor-pointer" onClick={() => {
                              setActivePage('projects');
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}>
                              <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-zinc-100 border border-zinc-200 shadow-sm transition-transform duration-500 group-hover:scale-[1.01] group-hover:shadow-md">
                                <img 
                                  src={proj.image} 
                                  alt={proj.title} 
                                  className="w-full h-full object-cover grayscale opacity-95 group-hover:grayscale-0 transition-all duration-500"
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                              <h3 className={`text-xs font-bold text-zinc-800 uppercase tracking-wide leading-snug ${colors.hoverText} transition-colors font-sans`}>
                                {proj.title}
                              </h3>
                            </div>
                          ))}
                        </div>

                        {/* Mobile version showing 1 card based on index */}
                        <div className="md:hidden flex flex-col space-y-4 items-center">
                          {industryData.projects.filter((_, i) => i === agedCareProjectIndex).map((proj, idx) => (
                            <div key={idx} className="w-full max-w-sm flex flex-col space-y-3 px-4">
                              <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-zinc-100 border border-zinc-200 shadow-md">
                                <img 
                                  src={proj.image} 
                                  alt={proj.title} 
                                  className="w-full h-full object-cover"
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                              <div className="flex items-center justify-between mt-2">
                                <button 
                                  onClick={() => setAgedCareProjectIndex(prev => (prev === 0 ? 2 : prev - 1))}
                                  className="h-8 w-8 rounded-full bg-zinc-100 text-zinc-700 flex items-center justify-center font-bold"
                                >
                                  ←
                                </button>
                                <h3 className="text-xs font-bold text-zinc-800 uppercase text-center flex-1 px-3">
                                  {proj.title}
                                </h3>
                                <button 
                                  onClick={() => setAgedCareProjectIndex(prev => (prev === 2 ? 0 : prev + 1))}
                                  className="h-8 w-8 rounded-full bg-zinc-100 text-zinc-700 flex items-center justify-center font-bold"
                                >
                                  →
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>

                      </div>

                      {/* Right arrow trigger */}
                      <button 
                        onClick={() => {
                          setAgedCareProjectIndex(prev => (prev === 2 ? 0 : prev + 1));
                        }}
                        className={`hidden sm:flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400 hover:${colors.text} transition-all cursor-pointer shadow-md z-10 shrink-0 select-none`}
                      >
                        <span className="font-bold text-lg text-stone-700">→</span>
                      </button>

                    </div>
                  </div>
                </div>

                {/* ENQUIRE / BOOK / CATALOGUES TERRACOTTA BOTTOM CTA */}
                <div className={`${colors.bg} py-16 text-white text-center`}>
                  <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 items-center divide-y md:divide-y-0 md:divide-x divide-white/20">
                      
                      {/* Item 1 */}
                      <div className="flex flex-col items-center justify-center space-y-4 pb-8 md:pb-0">
                        <div className="h-16 w-16 flex items-center justify-center rounded-full bg-white/10 text-white shadow-inner">
                          <Calendar className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="font-display text-xl font-bold uppercase tracking-wider">Enquire Now</h3>
                        <p className="text-xs text-stone-100 max-w-xs leading-relaxed">Speak directly with our heavy project estimators regarding pricing guidelines.</p>
                        <div className="w-full max-w-xs pt-2">
                          <a 
                            href="tel:1300762764"
                            className="bg-zinc-950 text-white hover:bg-zinc-900 border border-zinc-950 font-mono text-[11px] uppercase tracking-widest py-3.5 px-6 font-bold rounded-none block w-full text-center shadow transition-all duration-300 transform hover:translate-y-[-1px]"
                          >
                            CALL 1300 762 764
                          </a>
                        </div>
                      </div>

                      {/* Item 2 */}
                      <div className="flex flex-col items-center justify-center space-y-4 pt-8 md:pt-0 pb-8 md:pb-0 md:px-4">
                        <div className="h-16 w-16 flex items-center justify-center rounded-full bg-white/10 text-white shadow-inner">
                          <Clock className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="font-display text-xl font-bold uppercase tracking-wider">Book a Call</h3>
                        <p className="text-xs text-stone-100 max-w-xs leading-relaxed">Select a high-yield visual audit walkthrough appointment with senior engineers.</p>
                        <div className="w-full max-w-xs pt-2">
                          <button 
                            onClick={() => {
                              setActivePage('contact');
                              setContactType(`Book a Discovery Call (${industryData.title})`);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="bg-zinc-950 text-white hover:bg-zinc-900 border border-zinc-950 font-mono text-[11px] uppercase tracking-widest py-3.5 px-6 font-bold rounded-none block w-full text-center shadow transition-all duration-300 transform hover:translate-y-[-1px] cursor-pointer"
                          >
                            BOOK NOW
                          </button>
                        </div>
                      </div>

                      {/* Item 3 */}
                      <div className="flex flex-col items-center justify-center space-y-4 pt-8 md:pt-0 md:pl-4">
                        <div className="h-16 w-16 flex items-center justify-center rounded-full bg-white/10 text-white shadow-inner">
                          <BookOpen className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="font-display text-xl font-bold uppercase tracking-wider">Signage Catalogues</h3>
                        <p className="text-xs text-stone-100 max-w-xs leading-relaxed">Download complete physical dimension portfolios & legal guidelines.</p>
                        <div className="w-full max-w-xs pt-2">
                          <button 
                            onClick={() => {
                              setActivePage('brochures');
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="bg-[#18181b] text-white hover:bg-zinc-900 border border-zinc-950 font-mono text-[11px] uppercase tracking-widest py-3.5 px-6 font-bold rounded-none block w-full text-center shadow transition-all duration-300 transform hover:translate-y-[-1px] cursor-pointer"
                          >
                            DOWNLOAD CATALOGUE
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })()}

          {/* INDUSTRIES TAB SCREEN */}
          {activePage === 'industry' && (!selectedSubId || !INDUSTRY_PAGES_DATA[selectedSubId]) && (
            <motion.div
              key="industry"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-12"
              id="industry-solutions-directory"
            >
              
              {/* Heading */}
              <div className="text-center max-w-3xl mx-auto">
                <span className="text-[10px] font-mono uppercase tracking-widest text-blue-600 font-bold block">Sectors & Settings</span>
                <h1 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-zinc-900 mt-2 leading-none">
                  Sector-Specific Visual Architectures
                </h1>
                <p className="text-xs text-zinc-600 mt-3 font-sans">
                  Choose your vertical class below to explore common navigation challenges, compliance hurdles, and engineered visual solutions.
                </p>
              </div>

              {/* Filtering / selectors row */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-4">
                <button
                  onClick={() => setSelectedSubId(undefined)}
                  className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${!selectedSubId ? 'bg-blue-600 text-white' : 'border border-zinc-200 bg-white text-zinc-650 hover:text-zinc-900 hover:border-zinc-300'}`}
                >
                  All Sectors Info ({INDUSTRIES.length})
                </button>
                {INDUSTRIES.map(ind => (
                  <button
                    key={ind.id}
                    onClick={() => setSelectedSubId(ind.id)}
                    className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${selectedSubId === ind.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/10' : 'border border-zinc-200 bg-white text-zinc-650 hover:text-zinc-900 hover:border-zinc-300'}`}
                  >
                    {ind.title.replace(' Signage', '')}
                  </button>
                ))}
              </div>

              {/* Dynamic Sectors content block displays */}
              <div className="grid grid-cols-1 gap-12 pt-8">
                {INDUSTRIES.filter(item => !selectedSubId || item.id === selectedSubId).map((ind) => (
                  <div
                    key={ind.id}
                    id={`industry-block-${ind.id}`}
                    className="rounded-2xl border border-zinc-200 bg-white p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative overflow-hidden shadow-sm"
                  >
                    {selectedSubId === ind.id && (
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-600"></div>
                    )}

                    {/* Image space column */}
                    <div className="lg:col-span-5 relative rounded-xl overflow-hidden aspect-[4/3] bg-zinc-100 border border-zinc-200">
                      <img src={ind.image} alt={ind.title} className="h-full w-full object-cover grayscale opacity-60" />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-200 via-zinc-100/10 to-transparent"></div>
                    </div>

                    {/* Technical stats lists */}
                    <div className="lg:col-span-7 space-y-6">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-widest text-blue-600 font-bold">Class Target Sector</span>
                        <h2 className="font-display text-2xl md:text-3xl font-black uppercase text-zinc-900 tracking-tight mt-1">{ind.title}</h2>
                        <p className="text-xs text-zinc-650 leading-relaxed mt-2.5">{ind.description}</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        
                        <div className="space-y-2">
                          <span className="text-[10px] font-mono uppercase text-red-650 font-bold block">Critical spatial challenges:</span>
                          <ul className="space-y-1 text-xs text-zinc-600">
                            {ind.challenges.map((c, i) => (
                              <li key={i} className="flex gap-1.5 items-start">
                                <span className="text-red-500 font-bold mt-0.5">•</span>
                                <span>{c}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-2">
                          <span className="text-[10px] font-mono uppercase text-emerald-650 font-bold block">Engineered visual solutions:</span>
                          <ul className="space-y-1 text-xs text-zinc-650">
                            {ind.solutions.map((s, i) => (
                              <li key={i} className="flex gap-1.5 items-start">
                                <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                                <span>{s}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                      </div>

                      {/* Benefits banner */}
                      <div className="rounded-xl bg-zinc-50 p-4 border border-zinc-200">
                        <span className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">Measurable operation benefits:</span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          {ind.benefits.map((b, i) => (
                            <div key={i} className="flex items-center gap-2 text-zinc-650">
                              <Check className="h-4 w-4 text-blue-600 shrink-0" />
                              <span>{b}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Connect CTA element */}
                      <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-zinc-100">
                        <span className="text-xs text-zinc-500">Request sectoral compliance whitepapers?</span>
                        <button
                          onClick={() => {
                            setActivePage('contact');
                            setContactType(ind.title);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="rounded bg-blue-650 hover:bg-blue-600 text-white px-4 py-2 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                        >
                          Request quote for {ind.title.split(' ')[0]}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>

                    </div>
                  </div>
                ))}
              </div>

            </motion.div>
          )}

          {/* PRODUCTS TAB SCREEN */}
          {activePage === 'products' && (
            <motion.div
              key="products"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-12"
              id="architectural-products-catalog"
            >
              
              {/* Heading */}
              <div className="text-center max-w-3xl mx-auto">
                <span className="text-[10px] font-mono uppercase tracking-widest text-blue-600 font-bold block">Premium Signage Line</span>
                <h1 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-zinc-900 mt-2 leading-none">
                  Bespoke Architectural Fabrications
                </h1>
                <p className="text-xs text-zinc-600 mt-3 font-sans">
                  Constructing robust structural pylons, vandal-proof wayfinding slats, and responsive cloud LED highlights tailored for Australian wind zones.
                </p>
              </div>

              {/* Filtering / selectors row */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-4">
                <button
                  onClick={() => setSelectedSubId(undefined)}
                  className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${!selectedSubId ? 'bg-blue-600 text-white' : 'border border-zinc-200 bg-white text-zinc-650 hover:text-zinc-900 hover:border-zinc-300'}`}
                >
                  All Products ({PRODUCTS.length})
                </button>
                {PRODUCTS.map(prod => (
                  <button
                    key={prod.id}
                    onClick={() => setSelectedSubId(prod.id)}
                    className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${selectedSubId === prod.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/10' : 'border border-zinc-200 bg-white text-zinc-650 hover:text-zinc-900 hover:border-zinc-300'}`}
                  >
                    {prod.title.split(' & ')[0]}
                  </button>
                ))}
              </div>

              {/* Products Directory Grid */}
              <div className="grid grid-cols-1 gap-14 pt-8">
                {PRODUCTS.filter(item => !selectedSubId || item.id === selectedSubId).map((prod) => (
                  <div key={prod.id} id={`product-item-block-${prod.id}`}>
                    <ProductDetailView 
                      productId={prod.id}
                      onContactClick={(type) => {
                        setActivePage('contact');
                        setContactType(type);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      onBookCallClick={() => {
                        setActivePage('contact');
                        setContactType(`${prod.title} Discovery Consultation`);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        setTimeout(() => {
                          const sch = document.getElementById("schedule-date-btn") || document.getElementById("contact-section-form");
                          if (sch) sch.scrollIntoView({ behavior: 'smooth' });
                        }, 500);
                      }}
                    />
                  </div>
                ))}
              </div>

            </motion.div>
          )}

          {/* PROJECTS TAB SCREEN */}
          {activePage === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-12"
              id="projects-gallery-page"
            >
              
              {/* Heading */}
              <div className="text-center max-w-3xl mx-auto">
                <span className="text-[10px] font-mono uppercase tracking-widest text-blue-600 font-bold block">Historic rollouts</span>
                <h1 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-zinc-900 mt-2 leading-none">
                  Featured Project & Gallery
                </h1>
                <p className="text-xs text-zinc-600 mt-3 font-sans">
                  A curated collection of wayfinding networks, skyline brands, and institutional monuments deployed recently across Australia.
                </p>
              </div>

              {/* Filtering row selectors */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-4">
                {['all', 'LED Signage', 'Wayfinding Signage', 'Building Signage'].map(filter => (
                  <button
                    key={filter}
                    onClick={() => setProjectFilter(filter)}
                    className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${projectFilter === filter ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10' : 'border border-zinc-200 bg-white text-zinc-650 hover:text-zinc-900 hover:border-zinc-350'}`}
                  >
                    {filter === 'all' ? 'All case studies' : filter}
                  </button>
                ))}
              </div>

              {/* Interactive masonry category grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
                {PROJECTS.filter(item => projectFilter === 'all' || item.category === projectFilter).map((proj) => (
                  <div
                    key={proj.id}
                    id={`project-card-grid-${proj.id}`}
                    className="group rounded-2xl border border-zinc-200 bg-white p-5 space-y-4 hover:border-blue-400 hover:shadow-lg hover:shadow-zinc-150/50 transition-all text-left flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      {/* Image section */}
                      <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-zinc-100 border border-zinc-200">
                        <img src={proj.image} alt={proj.title} className="h-full w-full object-cover grayscale opacity-55 group-hover:scale-102 group-hover:grayscale-0 group-hover:opacity-85 transition-all duration-300" />
                        <span className="absolute bottom-3 left-3 rounded bg-white/95 px-2.5 py-1 text-[10px] font-mono uppercase text-blue-600 shadow-sm font-semibold">
                          {proj.category}
                        </span>
                      </div>

                      {/* Decors details */}
                      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                        <span>L: {proj.location}</span>
                        <span>Year: {proj.year}</span>
                      </div>

                      <div className="space-y-1">
                        <h3 className="font-display text-lg font-bold uppercase text-zinc-900 tracking-tight">{proj.title}</h3>
                        <span className="text-[10px] text-zinc-400 uppercase block">Client: {proj.client}</span>
                        <p className="text-xs text-zinc-650 mt-2 leading-relaxed">{proj.description}</p>
                      </div>
                    </div>

                    <div className="border-t border-zinc-100 pt-4 flex items-center justify-between">
                      <div className="rounded bg-zinc-50 px-3 py-1 text-[11px] font-mono text-emerald-600 border border-zinc-200">
                        {proj.metrics}
                      </div>

                      <button
                        onClick={() => setSelectedProject(proj)}
                        className="text-xs font-semibold font-mono text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
                      >
                        View blueprints →
                      </button>
                    </div>

                  </div>
                ))}
              </div>

              {/* Dynamic Blueprint Project Details popup overlay */}
              <AnimatePresence>
                {selectedProject && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 p-4 backdrop-blur-sm"
                    id="project-blueprint-overlay-dialog"
                  >
                    <motion.div
                      initial={{ scale: 0.95 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0.95 }}
                      className="w-full max-w-2xl rounded-2xl border border-zinc-200 bg-white p-6 md:p-8 space-y-6 text-left relative overflow-hidden shadow-2xl"
                    >
                      {/* background detail */}
                      <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-blue-600/5 blur-[60px] pointer-events-none"></div>

                      <div className="flex justify-between items-start border-b border-zinc-100 pb-4">
                        <div>
                          <span className="text-[9px] font-mono uppercase text-blue-600 font-bold">Project Blueprint Specifications</span>
                          <h4 className="font-display text-xl font-bold uppercase text-zinc-900 tracking-tight mt-0.5">{selectedProject.title}</h4>
                        </div>
                        <button
                          onClick={() => setSelectedProject(null)}
                          className="rounded-lg border border-zinc-205 p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900"
                        >
                          ✕
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div className="rounded-lg bg-zinc-50 p-3 border border-zinc-200">
                          <span className="text-[10px] text-zinc-500 font-mono uppercase">DEPLOYED YEAR</span>
                          <span className="text-zinc-900 font-bold block mt-0.5">{selectedProject.year}</span>
                        </div>
                        <div className="rounded-lg bg-zinc-50 p-3 border border-zinc-200">
                          <span className="text-[10px] text-zinc-500 font-mono uppercase">ORGANIZATION SECTOR</span>
                          <span className="text-zinc-900 font-bold block mt-0.5">{selectedProject.industry}</span>
                        </div>
                      </div>

                      <div className="space-y-2 text-xs">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold block">Scope of work implemented</span>
                        <div className="space-y-1.5">
                          {selectedProject.scope.map((scp: string, i: number) => (
                            <div key={i} className="flex items-center gap-2 text-zinc-650">
                              <Check className="h-4 w-4 text-blue-600 shrink-0" />
                              <span>{scp}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-xl bg-zinc-50 p-4 border border-zinc-200">
                        <span className="text-[10px] font-mono text-zinc-500 uppercase block">MEASURABLE OUTCOME INDEX</span>
                        <p className="text-xs text-emerald-600 mt-1 font-mono font-bold">{selectedProject.metrics}</p>
                      </div>

                      <div className="flex pt-2 gap-3 justify-end border-t border-zinc-100 pt-4">
                        <button
                          onClick={() => setSelectedProject(null)}
                          className="rounded border border-zinc-200 p-2.5 px-5 text-xs font-semibold text-zinc-500 hover:bg-zinc-50 transition-all uppercase font-mono cursor-pointer"
                        >
                          Close Detail
                        </button>
                        <button
                          onClick={() => {
                            setSelectedProject(null);
                            setActivePage('contact');
                            setContactType(selectedProject.category);
                          }}
                          className="rounded bg-blue-650 hover:bg-blue-600 py-2.5 px-5 text-xs font-semibold text-white transition-all uppercase cursor-pointer"
                        >
                          Request callback on this setup
                        </button>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          )}

          {/* TESTIMONIALS TAB SCREEN */}
          {activePage === 'testimonials' && (
            <motion.div
              key="testimonials"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-0 animate-fade-in"
              id="testimonials-standalone-page"
            >
              {/* Full-bleed Orange Header precisely matching the live site */}
              <div className="w-full bg-[#E05A2B] text-white py-12 md:py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
                  <div className="md:col-span-5 text-left">
                    <h1 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
                      TESTIMONIALS
                    </h1>
                  </div>
                  <div className="md:col-span-1 hidden md:block border-l border-[#FFF0EA]/25 h-16"></div>
                  <div className="md:col-span-6 text-left text-sm sm:text-base text-zinc-100 font-sans tracking-wide leading-relaxed">
                    Hear directly from organisations we&apos;ve worked with. Watch video testimonials and explore real project feedback from schools, commercial sites, and more.
                  </div>
                </div>
              </div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
                
                {/* VIDEO TESTIMONIALS SECTION */}
                <div className="space-y-8" id="video-testimonials-grid">
                  <div className="border-b border-zinc-200 pb-4 text-left">
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-zinc-900">
                      VIDEO TESTIMONIALS & CASE STUDIES
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {VIDEO_TESTIMONIALS.map((video) => (
                      <div
                        key={video.id}
                        onClick={() => {
                          if (video.actionType === 'video' && video.videoUrl) {
                            setActiveVideoUrl(video.videoUrl);
                            setActiveVideoTitle(video.title);
                          } else {
                            // Navigate to projects screen or show educational alert
                            setTestimonialSearchQuery(video.title);
                            const element = document.getElementById('browse-reviews-header');
                            if (element) {
                              element.scrollIntoView({ behavior: 'smooth' });
                            }
                          }
                        }}
                        className="group flex flex-col justify-between bg-white border border-zinc-150 rounded-2xl overflow-hidden shadow-sm hover:border-[#E05A2B] hover:shadow-lg transition-all duration-300 cursor-pointer text-left"
                      >
                        <div>
                          {/* Card Thumbnail */}
                          <div className="relative aspect-[3/2] overflow-hidden bg-zinc-200">
                            <img
                              src={video.image}
                              alt={video.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-105 duration-500 transition-all"
                            />
                            {/* Overlay play button icon if video */}
                            {video.actionType === 'video' && (
                              <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/35 transition-all">
                                <div className="p-3.5 bg-white/95 rounded-full shadow-lg text-[#E05A2B] transform group-hover:scale-110 transition-transform">
                                  <Play className="h-5 w-5 fill-current" />
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Details */}
                          <div className="p-5 space-y-2">
                            <span className="text-[9px] font-mono text-[#E05A2B] font-extrabold uppercase tracking-widest block">
                              {video.location || 'AUSTRALIAN CAMPUS'}
                            </span>
                            <h3 className="font-display text-base font-bold text-zinc-900 line-clamp-1 group-hover:text-[#E05A2B] transition-colors leading-tight">
                              {video.title}
                            </h3>
                          </div>
                        </div>

                        {/* Link Text */}
                        <div className="px-5 pb-5 pt-0">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E05A2B] group-hover:translate-x-1 duration-200 transition-transform">
                            {video.actionText}
                            <ArrowRight className="h-3 w-3" />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2-COLUMN MAIN FEEDBACK & INSIGHT CONTAINER */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-4">
                  
                  {/* LEFT COLUMN: BROWSE OUR REVIEWS ACCORDION */}
                  <div className="lg:col-span-2 space-y-8" id="browse-reviews-header">
                    <div className="border-b border-zinc-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
                      <h2 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-zinc-900">
                        BROWSE OUR REVIEWS
                      </h2>
                      
                      {/* Interactive Add Feedback Action */}
                      <button
                        onClick={() => {
                          setNewReviewSuccess(false);
                          setShowAddReviewModal(true);
                        }}
                        className="inline-flex items-center self-start sm:self-auto gap-2 rounded-xl bg-[#E05A2B] hover:bg-[#c94b21] hover:shadow-md text-white px-4 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer"
                      >
                        <Plus className="h-4 w-4" />
                        SUBMIT REVIEWS
                      </button>
                    </div>

                    {/* Filter and Search controls */}
                    <div className="bg-stone-50/70 border border-zinc-200 rounded-2xl p-5 space-y-4 text-left">
                      {/* Search */}
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-455" />
                        <input
                          type="text"
                          placeholder="Search 45+ verified institutional reviews..."
                          value={testimonialSearchQuery}
                          onChange={(e) => setTestimonialSearchQuery(e.target.value)}
                          className="w-full text-xs sm:text-sm rounded-xl border border-zinc-200 bg-white pl-9 pr-4 py-2.5 text-zinc-850 placeholder-zinc-400 focus:border-[#E05A2B] focus:ring-1 focus:ring-[#E05A2B]/20 focus:outline-none shadow-sm"
                        />
                      </div>
                    </div>

                    {/* Accordions review table */}
                    <div className="space-y-3">
                      {ACCORDION_REVIEWS.filter((item) => {
                        const query = testimonialSearchQuery.toLowerCase();
                        return (
                          !testimonialSearchQuery ||
                          item.title.toLowerCase().includes(query) ||
                          item.reviewText.toLowerCase().includes(query) ||
                          item.author.toLowerCase().includes(query) ||
                          item.role.toLowerCase().includes(query)
                        );
                      }).map((item) => {
                        const isOpen = activeReviewId === item.id;
                        return (
                          <div
                            key={item.id}
                            className={`border rounded-xl transition-all duration-300 ${isOpen ? 'border-[#E05A2B] bg-stone-50/30 shadow-sm' : 'border-zinc-200 bg-white hover:border-zinc-350 hover:bg-zinc-50/20'}`}
                          >
                            {/* Headers line bar */}
                            <button
                              id={`accordion-reviews-${item.id}`}
                              onClick={() => setActiveReviewId(isOpen ? null : item.id)}
                              className="w-full flex items-center justify-between p-4 text-left select-none cursor-pointer"
                            >
                              <div className="space-y-1 pr-4">
                                <span className={`text-xs sm:text-sm md:text-base font-bold transition-all ${isOpen ? 'text-[#E05A2B]' : 'text-zinc-850'}`}>
                                  {item.title}
                                </span>
                              </div>
                              <div className="flex items-center gap-4 shrink-0">
                                {/* Stars indicators (desktop or wide only) */}
                                <div className="hidden sm:flex items-center gap-0.5 text-amber-500 text-xs">
                                  {[...Array(item.rating)].map((_, i) => (
                                    <span key={i}>★</span>
                                  ))}
                                </div>
                                <div className={`h-6 w-6 rounded-full flex items-center justify-center transition-all ${isOpen ? 'bg-[#E05A2B]/10 text-[#E05A2B]' : 'bg-zinc-100 text-zinc-600'}`}>
                                  <span className="text-base font-medium font-mono leading-none">{isOpen ? '−' : '+'}</span>
                                </div>
                              </div>
                            </button>

                            {/* Dropdown open container */}
                            {isOpen && (
                              <div className="px-5 pb-5 pt-1 border-t border-zinc-100 space-y-4 text-left">
                                <div className="text-xs sm:text-sm text-zinc-700 leading-relaxed font-sans font-medium italic pt-2">
                                  &quot;{item.reviewText}&quot;
                                </div>
                                <div className="flex items-center gap-3 pt-3 border-t border-zinc-100/70">
                                  <div className="h-8 w-8 rounded-full bg-[#E05A2B]/10 text-[#E05A2B] font-mono font-bold text-xs flex items-center justify-center">
                                    {item.author[0]}
                                  </div>
                                  <div>
                                    <span className="text-xs font-bold text-zinc-900 block leading-tight">{item.author}</span>
                                    <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-tight block">
                                      {item.role}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}

                      {ACCORDION_REVIEWS.filter((item) => {
                        const query = testimonialSearchQuery.toLowerCase();
                        return (
                          !testimonialSearchQuery ||
                          item.title.toLowerCase().includes(query) ||
                          item.reviewText.toLowerCase().includes(query) ||
                          item.author.toLowerCase().includes(query) ||
                          item.role.toLowerCase().includes(query)
                        );
                      }).length === 0 && (
                        <div className="border border-dashed border-zinc-200 rounded-2xl py-12 text-center bg-stone-50">
                          <div className="text-zinc-400 font-mono text-xs font-semibold">No matching peer-reviewed deployment reviews found</div>
                          <button
                            onClick={() => {
                              setTestimonialSearchQuery('');
                            }}
                            className="mt-3 text-xs text-[#E05A2B] font-bold underline hover:text-[#c94b21] cursor-pointer"
                          >
                            Reset filters and view all reviews
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* RIGHT COLUMN: RELATED SIDEBAR INSIGHTS */}
                  <div className="lg:col-span-1 space-y-8 text-left">
                    <div className="border-b border-zinc-200 pb-4">
                      <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-zinc-900">
                        RELATED INSIGHTS
                      </h2>
                    </div>

                    <div className="space-y-6">
                      {/* Blog 1 Card */}
                      <div
                        onClick={() => {
                          setActivePage('blog');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="group border border-zinc-200 rounded-2xl overflow-hidden bg-white shadow-sm hover:border-[#E05A2B] hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="h-40 overflow-hidden bg-zinc-200">
                          <img
                            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=400"
                            alt="Hotel pricing model"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 duration-300 transition-all"
                          />
                        </div>
                        <div className="p-4 space-y-2">
                          <span className="text-[9px] font-mono text-[#E05A2B] font-bold uppercase tracking-widest block">COSTING ANALYSIS</span>
                          <h4 className="text-sm font-extrabold text-zinc-800 group-hover:text-[#E05A2B] transition-all line-clamp-2 leading-snug">
                            How Much Does Hotel Signage Cost in Australia? (2026 Pricing Guide)
                          </h4>
                          <p className="text-[11px] text-zinc-500 line-clamp-2">
                            Planning a premium hospitality upgrade? Discover precise cost profiles, high-gauge structural specifications, custom metal finishes...
                          </p>
                        </div>
                      </div>

                      {/* Blog 2 Card */}
                      <div
                        onClick={() => {
                          setActivePage('blog');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="group border border-zinc-200 rounded-2xl overflow-hidden bg-white shadow-sm hover:border-[#E05A2B] hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="h-40 overflow-hidden bg-zinc-200">
                          <img
                            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=400"
                            referrerPolicy="no-referrer"
                            alt="Sign check in warning"
                            className="w-full h-full object-cover group-hover:scale-105 duration-300 transition-all"
                          />
                        </div>
                        <div className="p-4 space-y-2">
                          <span className="text-[9px] font-mono text-[#E05A2B] font-bold uppercase tracking-widest block">HOSPITALITY TIPS</span>
                          <h4 className="text-sm font-extrabold text-zinc-800 group-hover:text-[#E05A2B] transition-all line-clamp-2 leading-snug" id="right-side-blog-hotel-welcome">
                            5 Signs Your Hotel&apos;s Welcome is Costing You Bookings
                          </h4>
                          <p className="text-[11px] text-zinc-500 line-clamp-2">
                            First impressions are final impressions. From faded outer entrance barriers to poorly aligned pedestrian pillars, avoid these critical check-in visual highlights...
                          </p>
                        </div>
                      </div>

                      {/* View All Blogs trigger button */}
                      <button
                        onClick={() => {
                          setActivePage('blog');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white hover:border-[#E05A2B] text-zinc-700 hover:text-[#E05A2B] font-mono font-bold py-3 text-xs uppercase tracking-wide transition-all shadow-sm cursor-pointer"
                      >
                        VIEW ALL BLOGS
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Quick Call Out Section */}
                    <div className="rounded-2xl bg-zinc-900 text-white p-6 justify-between space-y-4">
                      <span className="text-[9px] font-mono tracking-widest text-zinc-400 font-extrabold uppercase block">COMPLIANCE ADVISORS</span>
                      <h4 className="font-display text-base font-bold uppercase tracking-tight text-white leading-snug">
                        Need Custom Wayfinding?
                      </h4>
                      <p className="text-xs text-zinc-400 leading-normal">
                        Our regional experts conduct comprehensive sightline and compliance audits against AS1428.1 parameters.
                      </p>
                      <button
                        onClick={() => {
                          setActivePage('contact');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#E05A2B] hover:underline cursor-pointer"
                      >
                        Request Proposal
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                </div>
              </div>

              {/* VIDEO PLAYER MODAL */}
              <AnimatePresence>
                {activeVideoUrl && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm shadow-2xl"
                    id="video-player-modal-mask"
                  >
                    <motion.div
                      initial={{ scale: 0.95 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0.95 }}
                      className="w-full max-w-3xl rounded-2xl border border-zinc-800 bg-zinc-950 p-4 md:p-6 space-y-4 text-left relative overflow-hidden"
                    >
                      <div className="flex items-center justify-between text-white border-b border-zinc-800 pb-3">
                        <h3 className="text-sm sm:text-base font-bold uppercase tracking-wide font-display">
                          {activeVideoTitle || 'Testimonial Video'}
                        </h3>
                        <button
                          onClick={() => {
                            setActiveVideoUrl(null);
                            setActiveVideoTitle('');
                          }}
                          className="h-8 w-8 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-450 hover:text-white flex items-center justify-center cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>

                      <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-zinc-800 shadow-inner">
                        <video
                          src={activeVideoUrl}
                          controls
                          autoPlay
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>


              {/* Submit Review modal overlay */}
              <AnimatePresence>
                {showAddReviewModal && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 p-4 backdrop-blur-sm shadow-2xl"
                    id="submit-review-modal-mask"
                  >
                    <motion.div
                      initial={{ scale: 0.95 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0.95 }}
                      className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-6 md:p-8 space-y-4 text-left relative overflow-hidden"
                    >
                      <div className="flex justify-between items-start border-b border-zinc-100 pb-3">
                        <div>
                          <span className="text-[9px] font-mono text-blue-600 font-bold uppercase tracking-widest">Share feedback</span>
                          <h4 className="font-display text-lg font-bold uppercase text-zinc-900 tracking-tight">Submit Client Review</h4>
                        </div>
                        <button
                          onClick={() => setShowAddReviewModal(false)}
                          className="rounded-lg border border-zinc-150 p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900"
                        >
                          ✕
                        </button>
                      </div>

                      {newReviewSuccess ? (
                        <div className="text-center py-6 space-y-3">
                          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                            <Check className="h-6 w-6" />
                          </div>
                          <h5 className="font-display font-black text-sm text-zinc-900 uppercase">Review Posted Successfully</h5>
                          <p className="text-xs text-zinc-650 px-4 leading-normal">
                            Thank you! Your feedback has been simulated live on this page. Our team reviews all compliance feedback prior to publication.
                          </p>
                          <button
                            onClick={() => setShowAddReviewModal(false)}
                            className="mt-4 rounded-xl bg-blue-650 hover:bg-blue-600 text-white font-semibold text-xs py-2.5 px-6 uppercase shadow-sm cursor-pointer"
                          >
                            Close Overlay
                          </button>
                        </div>
                      ) : (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            if (!newReviewName || !newReviewText) return;
                            const newTestItem = {
                              id: `t-user-${Date.now()}`,
                              name: newReviewName,
                              role: newReviewRole || 'Facility Executive',
                              company: newReviewCompany || 'Local Institution',
                              rating: newReviewRating,
                              reviewText: newReviewText,
                              category: newReviewCategory,
                              image: '' // Will use first initial Avatar automatically
                            };
                            setTestimonialsList([newTestItem, ...testimonialsList]);
                            setNewReviewSuccess(true);
                          }}
                          className="space-y-4 text-xs"
                        >
                          {/* Name Input */}
                          <div className="space-y-1">
                            <label className="text-[10px] font-mono text-zinc-500 uppercase font-bold block">Your Name *</label>
                            <input
                              type="text"
                              required
                              value={newReviewName}
                              onChange={(e) => setNewReviewName(e.target.value)}
                              placeholder="Eleanor Vance"
                              className="w-full text-xs rounded-lg border border-zinc-200 bg-white px-3 py-2 text-zinc-800 placeholder-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/20"
                            />
                          </div>

                          {/* Role and Company in 2 cols */}
                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <label className="text-[10px] font-mono text-zinc-500 uppercase font-bold block">Your Role</label>
                              <input
                                type="text"
                                value={newReviewRole}
                                onChange={(e) => setNewReviewRole(e.target.value)}
                                placeholder="Facilities Manager"
                                className="w-full text-xs rounded-lg border border-zinc-200 bg-white px-3 py-2 text-zinc-800 placeholder-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/20"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] font-mono text-zinc-500 uppercase font-bold block">Organization Name</label>
                              <input
                                type="text"
                                value={newReviewCompany}
                                onChange={(e) => setNewReviewCompany(e.target.value)}
                                placeholder="Municipal Health Clinic"
                                className="w-full text-xs rounded-lg border border-zinc-200 bg-white px-3 py-2 text-zinc-800 placeholder-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/20"
                              />
                            </div>
                          </div>

                          {/* Category and Rating in 2 cols */}
                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <label className="text-[10px] font-mono text-zinc-500 uppercase font-bold block">Organization Sector</label>
                              <select
                                value={newReviewCategory}
                                onChange={(e) => setNewReviewCategory(e.target.value)}
                                className="w-full text-xs rounded-lg border border-zinc-200 bg-white px-3 py-2 text-zinc-800 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/20"
                              >
                                <option value="Aged Care & Healthcare">Aged Care & Healthcare</option>
                                <option value="Commercial Hospitality">Commercial Hospitality</option>
                                <option value="Education Sectors">Education Sectors</option>
                              </select>
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] font-mono text-zinc-500 uppercase font-bold block">Rating Score</label>
                              <select
                                value={newReviewRating}
                                onChange={(e) => setNewReviewRating(Number(e.target.value))}
                                className="w-full text-xs rounded-lg border border-zinc-200 bg-white px-3 py-2 text-zinc-800 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/20 text-amber-500 font-bold"
                              >
                                <option value="5">★★★★★ (5 Stars)</option>
                                <option value="4">★★★★ (4 Stars)</option>
                                <option value="3">★★★ (3 Stars)</option>
                              </select>
                            </div>
                          </div>

                          {/* Review Text Area */}
                          <div className="space-y-1">
                            <label className="text-[10px] font-mono text-zinc-500 uppercase font-bold block">Your Review *</label>
                            <textarea
                              required
                              rows={4}
                              value={newReviewText}
                              onChange={(e) => setNewReviewText(e.target.value)}
                              placeholder="Describe your design and signage installation experience with Corporate Sign Industries..."
                              className="w-full text-xs rounded-lg border border-zinc-200 bg-white p-3 text-zinc-800 placeholder-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/20"
                            />
                          </div>

                          {/* Save & Close buttons */}
                          <div className="flex gap-2 justify-end border-t border-zinc-100 pt-3">
                            <button
                              type="button"
                              onClick={() => setShowAddReviewModal(false)}
                              className="rounded border border-zinc-205 py-2 px-4 font-semibold text-zinc-500 hover:bg-zinc-50 uppercase font-mono cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="rounded bg-blue-650 hover:bg-blue-600 py-2 px-5 font-bold text-white uppercase tracking-wider cursor-pointer"
                            >
                              Post Simulated Review
                            </button>
                          </div>
                        </form>
                      )}
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          )}

          {/* BLOG TAB SCREEN */}
          {activePage === 'blog' && (
            <motion.div
              key="blog"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-12"
              id="resources-knowledge-vault-blog"
            >
              {/* Heading */}
              <div className="text-center max-w-3xl mx-auto">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#E05A2B] font-bold block">Insights & Compliance</span>
                <h1 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-zinc-900 mt-2 leading-none">
                  Technical Strategy Journals
                </h1>
                <p className="text-xs text-zinc-650 mt-3 font-sans">
                  Read cognitive wayfinding methodologies, school perimeter engineering studies, AS1428 compliance codes, and hospitality design guides.
                </p>
              </div>

              {/* Search bar */}
              <div className="mx-auto max-w-md relative" id="blog-search-bar">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Search articles by title, category, or content..."
                  value={resourceSearch}
                  onChange={(e) => setResourceSearch(e.target.value)}
                  className="w-full text-xs sm:text-sm rounded-xl border border-zinc-200 bg-white pl-10 pr-4 py-3.5 text-zinc-800 placeholder-zinc-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 focus:outline-none shadow-sm"
                />
              </div>

              {/* Join the List Hero block */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-zinc-50 border border-zinc-150 p-6 sm:p-10 rounded-2xl mb-12 text-left">
                <div className="space-y-4">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-black uppercase tracking-widest text-[#E05A2B]">
                    <span>—</span>
                    <span>BLOG MAILING LIST</span>
                  </div>
                  <h2 className="font-display text-4xl sm:text-5xl font-black uppercase tracking-tight text-zinc-900 leading-none">
                    JOIN THE <span className="text-[#E05A2B]">LIST</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-650 max-w-sm font-sans leading-relaxed">
                    Download our physical dimensional signage catalogue and join our mailing list.
                  </p>
                  <button
                    onClick={() => {
                      setBlogNewsletterSuccess(false);
                      setBlogNewsletterEmail('');
                      setBlogNewsletterName('');
                      setShowBlogNewsletterModal(true);
                    }}
                    className="mt-2 bg-[#E05A2B] hover:bg-[#c94b20] text-white px-6 py-3.5 rounded-md text-xs font-bold tracking-wider uppercase flex items-center gap-2 transition-all shadow-md hover:shadow-lg hover:translate-y-[-1px] active:scale-98 cursor-pointer w-fit"
                  >
                    SIGN UP NOW →
                  </button>
                </div>
                <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-zinc-100 border border-zinc-200 shadow-sm">
                  <img 
                    src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200" 
                    alt="Australian school signage environment" 
                    className="h-full w-full object-cover" 
                  />
                </div>
              </div>

              {/* Blog articles grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {BLOGS.filter(activeDocSearchFilter).map((blog) => (
                  <div
                    key={blog.id}
                    id={`blog-card-${blog.id}`}
                    onClick={() => setSelectedBlog(blog)}
                    className="group bg-white rounded-xl border border-zinc-200 overflow-hidden shadow-sm hover:shadow-md hover:border-blue-400 transition-all text-left flex flex-col justify-between cursor-pointer"
                  >
                    <div className="space-y-4">
                      <div className="relative overflow-hidden aspect-[16/10] bg-zinc-50 border-b border-zinc-100">
                        <img 
                          src={blog.image} 
                          alt={blog.title} 
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" 
                        />
                      </div>
                      <div className="p-6 pt-1 pb-6 space-y-3">
                        <span className="text-[9px] font-mono text-[#E05A2B] uppercase tracking-wider font-extrabold block">
                          {blog.category}
                        </span>
                        <h4 className="font-display text-xs sm:text-[13px] font-bold uppercase text-zinc-900 tracking-tight leading-snug line-clamp-3">
                          {blog.title}
                        </h4>
                        <p className="text-[11px] text-zinc-650 leading-relaxed line-clamp-3 font-sans">
                          {blog.excerpt}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 pb-6 pt-0 flex justify-between items-center text-[10px] font-mono text-zinc-400 border-t border-zinc-50 pt-3 mx-6">
                      <span>{blog.date}</span>
                      <span className="text-blue-600 font-bold group-hover:underline">Read Article →</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* BROCHURES TAB SCREEN */}
          {activePage === 'brochures' && (
            <motion.div
              key="brochures"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-12"
              id="resources-knowledge-vault-brochures"
            >
              {/* Top Dark Banner */}
              <div className="bg-[#111e21] rounded-3xl overflow-hidden relative border border-zinc-800 text-left p-8 sm:p-14 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
                <div className="space-y-3 max-w-lg z-10">
                  <span className="text-[#E05A2B] font-mono text-[10px] uppercase tracking-widest font-bold">CSI Assets Portal</span>
                  <h1 className="font-display text-4xl sm:text-6xl font-black uppercase text-white tracking-tight leading-none">
                    BROCHURES
                  </h1>
                  <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed">
                    Unlock our premium design assets, structural engineering lookbooks, compliance blueprints, and material pricing matrices.
                  </p>
                </div>
                <div className="relative w-72 h-52 shrink-0 select-none z-10 hidden md:block">
                  {/* Floating layered brochures mockup */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#E05A2B]/10 to-transparent rounded-2xl blur-xl"></div>
                  <img
                    src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=600"
                    alt="Education Brochure Layer"
                    className="absolute right-0 top-0 w-36 h-48 object-cover rounded-xl shadow-2xl border border-zinc-700/50 transform rotate-12 hover:rotate-6 transition-transform duration-500"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600"
                    className="absolute right-12 top-4 w-36 h-48 object-cover rounded-xl shadow-2xl border border-zinc-700/50 transform -rotate-12 hover:-rotate-6 transition-transform duration-500"
                    alt="Corporate Brochure Layer"
                  />
                </div>
              </div>

              {/* SECTION SUBHEAD BARS */}
              <div className="text-center py-6 border-t border-zinc-100 max-w-5xl mx-auto" id="creative-comms-bar">
                <h2 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-normal text-zinc-900 leading-tight">
                  CREATIVE COMMUNICATION THROUGH SIGNAGE
                </h2>
              </div>

              {/* Search bar */}
              <div className="mx-auto max-w-md relative" id="brochures-search-bar">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Search catalogue specs and PDF titles..."
                  value={resourceSearch}
                  onChange={(e) => setResourceSearch(e.target.value)}
                  className="w-full text-xs sm:text-sm rounded-xl border border-zinc-200 bg-white pl-10 pr-4 py-3.5 text-zinc-800 placeholder-zinc-400 focus:border-[#E05A2B] focus:ring-1 focus:ring-[#E05A2B]/20 focus:outline-none shadow-sm"
                />
              </div>

              {/* Grid Layout of Beautiful Brochures */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-left max-w-6xl mx-auto">
                {BROCHURES.filter(activeDocSearchFilter).map((bro) => (
                  <div key={bro.id} className="bg-white rounded-3xl border border-zinc-150 p-6 flex flex-col sm:flex-row gap-6 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:translate-y-[-1px]">
                    
                    {/* Cover image wrap */}
                    <div className="relative w-full sm:w-44 h-56 shrink-0 rounded-2xl overflow-hidden bg-zinc-50 border border-zinc-200 shadow-sm flex items-center justify-center group self-center sm:self-auto">
                      {bro.image ? (
                        <img 
                          src={bro.image} 
                          alt={bro.title} 
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" 
                        />
                      ) : (
                        <div className="w-full h-full bg-zinc-100 flex items-center justify-center text-zinc-300">
                          <BookOpen className="h-10 w-10" />
                        </div>
                      )}
                      
                      {/* Floating Category tag inside image */}
                      <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm border border-zinc-150 rounded px-2.5 py-0.5 text-[8px] font-mono font-bold text-[#E05A2B] uppercase tracking-wider shadow-sm">
                        {bro.category}
                      </div>

                      {/* Floating size/pages tag */}
                      <div className="absolute bottom-3 right-3 bg-zinc-950/75 backdrop-blur-sm text-white rounded-md px-2 py-0.5 text-[8px] font-mono font-semibold">
                        {bro.fileSize} / {bro.pages}P
                      </div>
                    </div>

                    {/* Details section */}
                    <div className="flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <span className="text-[10px] text-zinc-400 font-mono tracking-wider block">
                          PDF SPEC SHEET & DRAWINGS
                        </span>
                        <h4 className="font-display text-base font-extrabold uppercase text-zinc-900 tracking-tight leading-tight">
                          {bro.title}
                        </h4>
                        <p className="text-xs text-zinc-650 leading-relaxed font-sans line-clamp-3">
                          {bro.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-3">
                        <span className="text-[9px] font-mono text-zinc-400 font-bold">
                          Downloads: {bro.downloadCount + 45}
                        </span>

                        <button
                          onClick={() => {
                            alert(`Acquiring Resource: ${bro.title}\nYour corporate brochure or pricing sheet will download immediately in the background.`);
                          }}
                          className="bg-[#E05A2B] hover:bg-[#c94b20] text-white py-2.5 px-4 rounded text-[10px] font-mono font-bold tracking-wider uppercase flex items-center gap-1.5 transition-all shadow-sm hover:shadow-md cursor-pointer active:scale-98"
                        >
                          DOWNLOAD
                          <Download className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* VIDEOS TAB SCREEN */}
          {activePage === 'videos' && (
            <motion.div
              key="videos"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-16"
              id="resources-knowledge-vault-videos"
            >
              {/* Header and Intro as requested */}
              <div className="text-left space-y-4 max-w-4xl">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-[2px] bg-[#E05A2B]"></div>
                  <span className="text-[#E05A2B] font-mono text-xs uppercase tracking-widest font-black">Videos</span>
                </div>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase text-zinc-900 tracking-tight leading-none">
                  BROWSE OUR VIDEOS
                </h1>
                <p className="text-xs sm:text-sm text-zinc-650 font-sans leading-relaxed max-w-3xl">
                  Explore our videos and tutorials to find out more about our signs and services. Packed with information and technical support, these videos are a quick and easy way to find the answers you're looking for.
                </p>
              </div>

              {/* Videos Search bar */}
              <div className="max-w-md relative text-left" id="videos-search-bar">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Search videos by title or description..."
                  value={resourceSearch}
                  onChange={(e) => setResourceSearch(e.target.value)}
                  className="w-full text-xs sm:text-sm rounded-xl border border-zinc-200 bg-white pl-10 pr-4 py-3.5 text-zinc-800 placeholder-zinc-400 focus:border-[#E05A2B] focus:ring-1 focus:ring-[#E05A2B]/20 focus:outline-none shadow-sm"
                />
              </div>

              {/* SECTION: Explore */}
              <div className="space-y-6 pt-6 border-t border-zinc-100">
                <h2 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-zinc-900">
                  Explore
                </h2>

                {/* Grid row with slider arrows */}
                <div className="relative">
                  {/* Left Navigation Arrow */}
                  <button 
                    onClick={() => scrollVideoSection(exploreVideoScrollRef, 'left')}
                    className="absolute -left-4 sm:-left-8 top-[35%] -translate-y-1/2 z-20 text-[#E05A2B] hover:text-[#c94b20] transition-colors p-2 text-2xl font-bold font-mono focus:outline-none select-none cursor-pointer hidden sm:block"
                    aria-label="Previous Video"
                  >
                    &larr;
                  </button>

                  <div 
                    ref={exploreVideoScrollRef}
                    className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 scrollbar-none"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                  >
                    {VIDEOS.filter(v => v.category === 'Explore').filter(activeDocSearchFilter).map((vid) => (
                      <div 
                        key={vid.id} 
                        className="min-w-[280px] sm:min-w-[340px] flex-1 snap-start bg-white rounded-3xl border border-zinc-100 p-4 space-y-4 shadow-sm hover:shadow-md transition-all duration-300"
                      >
                        {/* Interactive HTML5 Video Player */}
                        <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-zinc-200 shadow-inner">
                          <video 
                            controls 
                            preload="none"
                            poster={vid.thumbnail}
                            src={vid.videoUrl}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Text details */}
                        <div className="space-y-2 text-left pt-2">
                          <h4 className="font-display text-sm sm:text-base font-extrabold uppercase text-zinc-900 tracking-tight leading-snug">
                            {vid.title}
                          </h4>
                          <p className="text-xs text-zinc-600 font-sans leading-relaxed min-h-[3rem] line-clamp-3">
                            {vid.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Right Navigation Arrow */}
                  <button 
                    onClick={() => scrollVideoSection(exploreVideoScrollRef, 'right')}
                    className="absolute -right-4 sm:-right-8 top-[35%] -translate-y-1/2 z-20 text-[#E05A2B] hover:text-[#c94b20] transition-colors p-2 text-2xl font-bold font-mono focus:outline-none select-none cursor-pointer hidden sm:block"
                    aria-label="Next Video"
                  >
                    &rarr;
                  </button>
                </div>
              </div>

              {/* SECTION: Testimonials */}
              <div className="space-y-6 pt-10 border-t border-zinc-100">
                <h2 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-zinc-900">
                  Testimonials
                </h2>

                {/* Grid row with slider arrows */}
                <div className="relative">
                  {/* Left Navigation Arrow */}
                  <button 
                    onClick={() => scrollVideoSection(testimonialVideoScrollRef, 'left')}
                    className="absolute -left-4 sm:-left-8 top-[35%] -translate-y-1/2 z-20 text-[#E05A2B] hover:text-[#c94b20] transition-colors p-2 text-2xl font-bold font-mono focus:outline-none select-none cursor-pointer hidden sm:block"
                    aria-label="Previous Testimonial"
                  >
                    &larr;
                  </button>

                  <div 
                    ref={testimonialVideoScrollRef}
                    className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 scrollbar-none"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                  >
                    {VIDEOS.filter(v => v.category === 'Testimonial').filter(activeDocSearchFilter).map((vid) => (
                      <div 
// Releasing precise, interactive, and beautiful cards
                        key={vid.id} 
                        className="min-w-[280px] sm:min-w-[340px] flex-1 snap-start bg-white rounded-3xl border border-zinc-100 p-4 space-y-4 shadow-sm hover:shadow-md transition-all duration-300"
                      >
                        {/* Interactive HTML5 Video Player */}
                        <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-zinc-200 shadow-inner">
                          <video 
                            controls 
                            preload="none"
                            poster={vid.thumbnail}
                            src={vid.videoUrl}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Text details */}
                        <div className="space-y-2 text-left pt-2">
                          <h4 className="font-display text-sm sm:text-base font-extrabold uppercase text-zinc-900 tracking-tight leading-snug">
                            {vid.title}
                          </h4>
                          <p className="text-xs text-zinc-650 font-sans leading-relaxed min-h-[3rem] line-clamp-3">
                            {vid.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Right Navigation Arrow */}
                  <button 
                    onClick={() => scrollVideoSection(testimonialVideoScrollRef, 'right')}
                    className="absolute -right-4 sm:-right-8 top-[35%] -translate-y-1/2 z-20 text-[#E05A2B] hover:text-[#c94b20] transition-colors p-2 text-2xl font-bold font-mono focus:outline-none select-none cursor-pointer hidden sm:block"
                    aria-label="Next Testimonial"
                  >
                    &rarr;
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* QUIZ TAB SCREEN */}
          {activePage === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12"
              id="resources-knowledge-vault-quiz"
            >
              <section className="w-full py-4" id="resources-quiz-spot">
                <SignageQuiz />
              </section>
            </motion.div>
          )}

          {/* GLOBAL OVERLAYS & MODALS FOR BLOGS / MARKETING */}
          <AnimatePresence>
            {selectedBlog && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 p-4 backdrop-blur-sm"
                id="blog-reader-dialog"
              >
                <motion.div
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0.95 }}
                  className="w-full max-w-2xl rounded-2xl border border-zinc-200 bg-white p-6 md:p-8 space-y-6 text-left max-h-[90vh] overflow-y-auto shadow-2xl"
                >
                  <div className="flex justify-between items-start border-b border-zinc-100 pb-4">
                    <div>
                      <span className="text-[9px] font-mono uppercase text-blue-600 font-bold">{selectedBlog.category} — Journal Entry</span>
                      <h4 className="font-display text-xl font-bold uppercase text-zinc-900 tracking-tight mt-0.5">{selectedBlog.title}</h4>
                    </div>
                    <button
                      onClick={() => setSelectedBlog(null)}
                      className="rounded-lg border border-zinc-205 p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900"
                    >
                      ✕
                    </button>
                  </div>

                  <span className="text-xs text-zinc-500 block font-mono italic">By {selectedBlog.author}</span>
                  
                  <div className="text-xs text-zinc-650 leading-relaxed space-y-4">
                    <p>{selectedBlog.content}</p>
                    <p>Our research and engineering divisions continuously audit our structural material coatings, ensuring they offer optimal performance indicators in high coastal salinity environments. By incorporating solar cells directly into the top track of custom architectural monoliths, we have mitigated the need for complex, messy cable trenches.</p>
                  </div>

                  <div className="flex pt-4 justify-end gap-3 border-t border-zinc-150">
                    <button
                      onClick={() => setSelectedBlog(null)}
                      className="rounded border border-zinc-200 p-2.5 px-5 text-xs font-semibold text-zinc-500 hover:bg-zinc-50 uppercase font-mono cursor-pointer"
                    >
                      Close Article
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {showBlogNewsletterModal && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 p-4 backdrop-blur-sm"
                id="newsletter-subscription-dialog"
              >
                <motion.div
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0.95 }}
                  className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 md:p-8 space-y-6 text-left shadow-2xl"
                >
                  <div className="flex justify-between items-start border-b border-zinc-100 pb-4">
                    <div>
                      <span className="text-[9px] font-mono uppercase text-[#E05A2B] font-bold">CSI Mailing List</span>
                      <h4 className="font-display text-xl font-black uppercase text-zinc-900 tracking-tight mt-0.5">EXCLUSIVE INSIGHTS</h4>
                    </div>
                    <button
                      onClick={() => setShowBlogNewsletterModal(false)}
                      className="rounded-lg border border-zinc-200 p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>

                  {!blogNewsletterSuccess ? (
                    <form 
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!blogNewsletterEmail) return;
                        setBlogNewsletterSuccess(true);
                      }}
                      className="space-y-4"
                    >
                      <p className="text-xs text-zinc-650 leading-relaxed font-sans">
                        Subscribe to receive the latest wayfinding codes, AS1428 compliance whitepapers, and our complete 48-page corporate catalog directly to your email.
                      </p>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase text-zinc-400 font-bold">Your Name</label>
                        <input 
                          type="text" 
                          required
                          placeholder="e.g. Timothy Vance"
                          value={blogNewsletterName}
                          onChange={(e) => setBlogNewsletterName(e.target.value)}
                          className="w-full text-xs rounded-lg border border-zinc-200 bg-white p-3 outline-none focus:border-[#E05A2B] focus:ring-1 focus:ring-[#E05A2B]/20"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase text-zinc-400 font-bold">Email Address</label>
                        <input 
                          type="email" 
                          required
                          placeholder="you@company.com.au"
                          value={blogNewsletterEmail}
                          onChange={(e) => setBlogNewsletterEmail(e.target.value)}
                          className="w-full text-xs rounded-lg border border-zinc-200 bg-white p-3 outline-none focus:border-[#E05A2B] focus:ring-1 focus:ring-[#E05A2B]/20"
                        />
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          className="w-full bg-[#E05A2B] hover:bg-[#c94b20] text-white p-3.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-all shadow-md active:scale-98 cursor-pointer text-center block"
                        >
                          GET ACCESS NOW
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="text-center py-6 space-y-4 font-sans">
                      <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto text-xl font-bold">
                        ✓
                      </div>
                      <div className="space-y-2">
                        <h5 className="font-bold text-zinc-900 text-sm uppercase">CONGRATULATIONS {blogNewsletterName}!</h5>
                        <p className="text-xs text-zinc-500 leading-relaxed max-w-xs mx-auto">
                          You have successfully joined our exclusive mailing list. 
                          We have dispatched the <strong>Corporate Sign Industries Master Catalog</strong> to <strong>{blogNewsletterEmail}</strong>.
                        </p>
                      </div>
                      <div className="pt-4 flex justify-center">
                        <button
                          type="button"
                          onClick={() => setShowBlogNewsletterModal(false)}
                          className="border border-zinc-200 hover:bg-zinc-50 p-2.5 px-6 rounded text-xs font-bold uppercase tracking-wider text-zinc-700 font-mono cursor-pointer"
                        >
                          Awesome, Thank You
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* CONTACT TAB SCREEN */}
          {activePage === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-16"
              id="contact-us-page-workspace"
            >
              
              {/* Heading */}
              <div className="text-center max-w-4xl mx-auto space-y-4 mb-12">
                <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-[#E05A2B] leading-none">
                  CALL US ON 1300 762 764
                </h1>
                <p className="text-sm sm:text-base text-zinc-700 font-sans max-w-3xl mx-auto leading-relaxed">
                  Book an online discovery call with one of our signage experts to discuss your signage requirements. If you prefer a face-to-face meeting or have an enquiry, please give us a call or submit enquiry form below.
                </p>
                <div className="flex items-center justify-center gap-1.5 text-[#E05A2B] font-bold text-xs uppercase tracking-widest font-mono">
                  <span>Start here</span>
                  <span className="animate-bounce">⤳</span>
                </div>
              </div>

              {/* Signage Experts Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  {
                    name: 'Tim Goodsell',
                    role: 'Sales Director',
                    territory: 'WA, NSW',
                    image: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=400'
                  },
                  {
                    name: 'James Goodsell',
                    role: 'Business Development Director',
                    territory: 'NSW, ACT, QLD, NT',
                    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400'
                  },
                  {
                    name: 'Ben Lockhart',
                    role: 'Business Development Manager',
                    territory: 'VIC, TAS, SA',
                    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400'
                  },
                  {
                    name: 'Chad Edwards',
                    role: 'Business Development Manager',
                    territory: 'NSW, QLD',
                    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400'
                  }
                ].map((expert, idx) => (
                  <div key={idx} className="flex flex-col items-center bg-white rounded-xl shadow-sm border border-zinc-200 overflow-hidden text-center group hover:border-[#E05A2B] hover:shadow-lg transition-all duration-300">
                    <div className="w-full aspect-[4/5] bg-zinc-100 relative overflow-hidden border-b border-zinc-200">
                      <img 
                        src={expert.image} 
                        alt={expert.name} 
                        className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between w-full space-y-4">
                      <div className="space-y-1 text-left">
                        <h3 className="font-display text-sm font-extrabold text-zinc-900 uppercase tracking-tight">{expert.name}</h3>
                        <p className="text-[11px] text-zinc-500 uppercase font-mono font-medium">{expert.role}</p>
                        <span className="text-[10px] text-[#E05A2B] bg-slate-50 border border-zinc-150 px-2.5 py-0.5 rounded-full inline-block font-mono font-bold mt-2">
                          {expert.territory}
                        </span>
                      </div>
                      
                      <button
                        onClick={() => {
                          setBookingExpert(expert);
                          setContactMessage(`Hi ${expert.name},\n\nI would love to book an online discovery call with you regarding our properties and visual architectures in ${expert.territory}. Please let me know what slots work best.`);
                          setContactType('Visual Strategy Workshop');
                          setContactIndustry(expert.territory.includes('NSW') ? 'Corporate' : 'Aged Care');
                          setShowBookingModal(true);
                        }}
                        className="w-full bg-[#E05A2B] hover:bg-[#c94b20] text-white font-mono font-extrabold tracking-wider text-[10px] py-3.5 uppercase transition-all duration-300 rounded shadow-sm hover:shadow cursor-pointer select-none"
                      >
                        Book Online Discovery Appointment
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Dynamic Booking Modal/Drawer Scheduler */}
              {showBookingModal && bookingExpert && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm" id="booking-scheduler-modal">
                  <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 space-y-6 shadow-2xl relative text-left font-sans">
                    <button 
                      onClick={() => setShowBookingModal(false)}
                      className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-900 rounded-lg border border-zinc-150 p-1 bg-zinc-50 transition-colors"
                    >
                      ✕
                    </button>
                    <div>
                      <span className="text-[9px] font-mono uppercase bg-[#E05A2B]/10 text-[#E05A2B] px-2.5 py-1 rounded font-extrabold">Secure Booking Terminal</span>
                      <h4 className="font-display text-lg font-black uppercase text-zinc-950 mt-2">Book with {bookingExpert.name}</h4>
                      <p className="text-xs text-zinc-500 mt-1">{bookingExpert.role} — Territory: {bookingExpert.territory}</p>
                    </div>

                    <div className="space-y-4">
                      {/* Step 1 Date Selection */}
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1.5 font-bold">1. Select Appointment Date</label>
                        <div className="grid grid-cols-4 gap-2">
                          {['25 May 2026', '26 May 2026', '27 May 2026', '28 May 2026'].map((dateString, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => setContactScheduleDate(dateString)}
                              className={`p-2 rounded-lg text-center text-[11px] font-semibold cursor-pointer border transition-all ${contactScheduleDate === dateString ? 'border-[#E05A2B] bg-orange-50 text-[#E05A2B] font-bold' : 'border-zinc-200 hover:border-zinc-300 bg-zinc-50 text-zinc-700'}`}
                            >
                              {dateString}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Step 2 Time Selection Slots */}
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1.5 font-bold">2. Choose Available Time Slot</label>
                        <div className="grid grid-cols-3 gap-2">
                          {['09:30 AM', '11:00 AM', '02:00 PM', '03:30 PM', '04:30 PM'].map((timeString, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => setContactScheduleTime(timeString)}
                              className={`p-2 rounded-lg text-center text-[11px] font-mono transition-all cursor-pointer border ${contactScheduleTime === timeString ? 'border-[#E05A2B] bg-orange-50 text-[#E05A2B] font-bold' : 'border-zinc-200 hover:border-zinc-300 bg-zinc-50 text-zinc-650'}`}
                            >
                              {timeString}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Quick Fill Confirmation */}
                      <div className="rounded-xl border border-dashed border-zinc-200 bg-zinc-50/50 p-4 space-y-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-zinc-500">Scheduled Date:</span>
                          <span className="font-bold text-zinc-900">{contactScheduleDate}</span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-zinc-500">Scheduled Time Slot:</span>
                          <span className="font-bold text-zinc-900">{contactScheduleTime} (AEST)</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 flex gap-3">
                      <button
                        onClick={() => setShowBookingModal(false)}
                        className="flex-1 rounded border border-zinc-200 text-xs font-mono py-3 font-semibold text-zinc-500 hover:bg-zinc-50 uppercase text-center cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => {
                          setShowBookingModal(false);
                          setContactMessage(`Hello ${bookingExpert.name},\n\nI would like to lock an online discovery call with you on ${contactScheduleDate} at ${contactScheduleTime} regarding signage compliance and strategy layouts in ${bookingExpert.territory}.`);
                          const frm = document.getElementById('quotes-inquiry-submittal-form');
                          if (frm) frm.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="flex-1 rounded bg-[#E05A2B] hover:bg-[#c94b20] text-white font-mono text-xs py-3 uppercase font-extrabold text-center cursor-pointer shadow-md"
                      >
                        Lock Time Window
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Dual Column Contact Pane Container */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-zinc-200 rounded-3xl overflow-hidden bg-white shadow-sm mt-12 items-stretch">
                
                {/* Left Column: General Enquiries */}
                <div className="lg:col-span-5 bg-zinc-50 p-8 md:p-12 text-left flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-200" id="general-enquiries-panel">
                  <div className="space-y-8 font-sans">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">🏁</span>
                      <h3 className="font-display text-lg font-black uppercase text-zinc-900 tracking-tight">
                        General Enquiries
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-650 leading-relaxed font-sans font-medium">
                      Have a question or need more information? We’re here to help with quotes, product information, and any general questions about our signage solutions. Complete the form and one of our friendly team members will be in touch shortly.
                    </p>

                    <div className="space-y-6 pt-4">
                      <div>
                        <h4 className="font-extrabold text-[#E05A2B] text-[13px] uppercase tracking-wider">Customer Support</h4>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] text-zinc-400 uppercase font-mono tracking-widest font-bold">Support Hotline</span>
                        <a href="tel:1300762764" className="text-xl font-black text-zinc-900 hover:text-[#E05A2B] transition-colors leading-none">
                          1300 762 764
                        </a>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] text-zinc-400 uppercase font-mono tracking-widest font-bold">Support Hours</span>
                        <span className="text-xs text-zinc-700 font-bold block">
                          08:30 16:00 AEST, Monday to Friday
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-zinc-205 mt-12 space-y-6">
                    <div>
                      <h4 className="font-extrabold text-[#E05A2B] text-[13px] uppercase tracking-wider">Office locations</h4>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-sans">
                      <div className="space-y-1">
                        <span className="font-black text-zinc-900 block uppercase">Sydney</span>
                        <p className="text-zinc-500 leading-relaxed">
                          31 Prince William Drive,<br />
                          Seven Hills, NSW 2147
                        </p>
                      </div>

                      <div className="space-y-1">
                        <span className="font-black text-zinc-900 block uppercase">Melbourne</span>
                        <p className="text-zinc-500 leading-relaxed">
                          22 Rocco Drive,<br />
                          Scoresby, VIC 3179
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Technical Support */}
                <div className="lg:col-span-7 p-8 md:p-12 text-left bg-zinc-50/30 flex flex-col justify-between" id="technical-support-panel">
                  <div>
                    <div className="flex items-center gap-3 mb-8">
                      <span className="text-xl">🛠️</span>
                      <h3 className="font-display text-lg font-black uppercase text-zinc-900 tracking-tight font-sans">
                        Technical Support
                      </h3>
                    </div>

                    <AnimatePresence mode="wait">
                      {formSubmitted ? (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="py-12 text-center space-y-4"
                        >
                          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
                            <CheckCircle className="h-6 w-6" />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold uppercase text-zinc-900 tracking-tight">Inquiry Logged successfully</h4>
                            <p className="text-xs text-zinc-500 mt-1">CSI dispatch engineers will connect with you under token validation shortly.</p>
                          </div>
                          <button
                            onClick={() => setFormSubmitted(false)}
                            className="mt-6 text-xs font-mono text-zinc-500 hover:text-zinc-700 uppercase tracking-widest border border-dashed border-zinc-300 hover:border-zinc-400 rounded px-4 py-1.5 bg-zinc-50 transition-all cursor-pointer"
                          >
                            Send another inquiry
                          </button>
                        </motion.div>
                      ) : (
                        <form onSubmit={handleContactSubmit} className="space-y-6 text-left font-sans text-xs">
                          
                          <div>
                            <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wider mb-2">Name*</label>
                            <input
                              type="text"
                              required
                              value={contactName}
                              onChange={(e) => setContactName(e.target.value)}
                              className="w-full text-xs sm:text-sm rounded border border-zinc-300 bg-white px-4 py-3 text-zinc-900 focus:border-[#E05A2B] focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wider mb-2">Business/School Name*</label>
                            <input
                              type="text"
                              required
                              value={contactCompany}
                              onChange={(e) => setContactCompany(e.target.value)}
                              className="w-full text-xs sm:text-sm rounded border border-zinc-300 bg-white px-4 py-3 text-zinc-900 focus:border-[#E05A2B] focus:outline-none"
                            />
                          </div>

                          {/* Industry Choose radio buttons */}
                          <div>
                            <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wider mb-2">Industry</label>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-1">
                              {['School', 'Childcare', 'Aged Care', 'Corporate'].map((ind) => (
                                <label key={ind} className="flex items-center gap-2.5 cursor-pointer text-xs text-zinc-700 select-none font-semibold">
                                  <input
                                    type="radio"
                                    name="industry"
                                    value={ind}
                                    checked={contactIndustry === ind}
                                    onChange={(e) => setContactIndustry(e.target.value)}
                                    className="h-4 w-4 text-[#E05A2B] border-zinc-300 focus:ring-[#E05A2B] accent-[#E05A2B]"
                                  />
                                  <span>{ind}</span>
                                </label>
                              ))}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wider mb-2">Phone*</label>
                              <input
                                type="text"
                                required
                                value={contactPhone}
                                onChange={(e) => setContactPhone(e.target.value)}
                                className="w-full text-xs sm:text-sm rounded border border-zinc-300 bg-white px-4 py-3 text-zinc-900 focus:border-[#E05A2B] focus:outline-none"
                              />
                            </div>

                            <div>
                              <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wider mb-2">Email*</label>
                              <input
                                type="email"
                                required
                                value={contactEmail}
                                onChange={(e) => setContactEmail(e.target.value)}
                                className="w-full text-xs sm:text-sm rounded border border-zinc-300 bg-white px-4 py-3 text-zinc-900 focus:border-[#E05A2B] focus:outline-none"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wider mb-2">Message*</label>
                            <textarea
                              rows={5}
                              required
                              value={contactMessage}
                              onChange={(e) => setContactMessage(e.target.value)}
                              className="w-full text-xs sm:text-sm rounded border border-zinc-300 bg-white px-4 py-3 text-zinc-900 focus:border-[#E05A2B] focus:outline-none"
                              placeholder="Describe your requirements and property layout..."
                            />
                          </div>

                          {/* Subscription option */}
                          <div className="flex items-start gap-2.5 pt-2">
                            <input
                              type="checkbox"
                              id="subscribe-newsletter-form"
                              className="h-4 w-4 mt-0.5 border-zinc-300 text-[#E05A2B] focus:ring-[#E05A2B] accent-[#E05A2B] rounded"
                            />
                            <label htmlFor="subscribe-newsletter-form" className="text-[11px] text-zinc-500 leading-relaxed cursor-pointer select-none">
                              Yes, I would like to subscribe to CSI mailing list and receive marketing updates and communication.
                            </label>
                          </div>

                          {/* Compliance and sensitive data notices strictly from layout */}
                          <div className="space-y-3 pt-6 border-t border-zinc-200 text-[10px] font-mono tracking-wider text-zinc-400 uppercase leading-relaxed block">
                            <p className="font-extrabold text-zinc-700">
                              NEVER SHARE SENSITIVE INFORMATION (CREDIT CARD NUMBERS, SOCIAL SECURITY NUMBERS, PASSWORDS) THROUGH THIS FORM.
                            </p>
                            <p className="text-zinc-500">
                              THIS SITE IS PROTECTED BY RECAPTCHA AND THE GOOGLE PRIVACY POLICY AND TERMS OF SERVICE APPLY.
                            </p>
                          </div>

                          <div className="pt-2">
                            <button
                              type="submit"
                              className="w-32 sm:w-40 bg-[#E05A2B] hover:bg-[#c94b20] text-white font-mono font-bold tracking-widest text-xs py-3.5 uppercase transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer block text-center"
                            >
                              Submit
                            </button>
                          </div>

                        </form>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Modern, high-end Corporate Footer */}
      <footer className="border-t border-zinc-200 bg-zinc-50 pt-16 pb-8" id="corporate-sign-industries-footer">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-zinc-200 text-left">
            
            {/* Branding Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded bg-blue-600 font-display text-sm font-bold text-white shadow-md">
                  MS
                </div>
                <div>
                  <span className="font-display text-sm font-black uppercase tracking-widest text-zinc-900 block leading-none">mySignage</span>
                  <span className="font-sans text-[10px] font-bold tracking-widest text-zinc-400 block mt-0.5">INDUSTRIES</span>
                </div>
              </div>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                Premium corporate signage fabrication, modern LED digital installations, and dementia-friendly assistive wayfinding layouts.
              </p>
              <span className="text-[10px] font-mono text-zinc-400 block">Established 1991. Family owned.</span>
            </div>

            {/* Sitemap Column info */}
            <div>
              <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase block mb-4 font-bold">Sitemap Links</span>
              <ul className="space-y-2 text-[11px] text-zinc-600">
                <li><button onClick={() => { setActivePage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-600 transition-colors cursor-pointer">Home Page</button></li>
                <li><button onClick={() => { setActivePage('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-650 transition-colors cursor-pointer">About Corporate CSI</button></li>
                <li><button onClick={() => { setActivePage('industry'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-650 transition-colors cursor-pointer">Industries & Sectors</button></li>
                <li><button onClick={() => { setActivePage('products'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-650 transition-colors cursor-pointer">Products & Solutions</button></li>
                <li><button onClick={() => { setActivePage('projects'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-650 transition-colors cursor-pointer">Project & Gallery</button></li>
                <li><button onClick={() => { setActivePage('blog'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-650 transition-colors cursor-pointer">CSI Blog</button></li>
                <li><button onClick={() => { setActivePage('brochures'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-650 transition-colors cursor-pointer">Brochures Vault</button></li>
                <li><button onClick={() => { setActivePage('videos'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-650 transition-colors cursor-pointer">Video Archives</button></li>
                <li><button onClick={() => { setActivePage('quiz'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-650 transition-colors cursor-pointer">Signage Assessment Quiz</button></li>
              </ul>
            </div>

            {/* Products Column Quick navigation link maps */}
            <div>
              <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase block mb-4 font-bold font-sans">Slight Selection products & solutions</span>
              <ul className="space-y-2 text-[11px] text-zinc-650">
                <li><button id="foot-prod-led" onClick={() => { setActivePage('products'); setSelectedSubId('led-signage'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-650 transition-colors uppercase cursor-pointer">LED Signage</button></li>
                <li><button id="foot-prod-way" onClick={() => { setActivePage('products'); setSelectedSubId('wayfinding'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-650 transition-colors uppercase cursor-pointer">Wayfinding Signage</button></li>
                <li><button id="foot-prod-gate" onClick={() => { setActivePage('products'); setSelectedSubId('gate-signage'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-650 transition-colors uppercase cursor-pointer font-bold">Gate Signage</button></li>
                <li><button id="foot-prod-strategy" onClick={() => { setActivePage('products'); setSelectedSubId('strategy-workshop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-650 transition-colors uppercase cursor-pointer">Visual Strategy Workshop</button></li>
                <li><button id="foot-prod-mural" onClick={() => { setActivePage('products'); setSelectedSubId('custom-murals'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-650 transition-colors uppercase cursor-pointer">Custom Murals</button></li>
                <li><button id="foot-prod-sky" onClick={() => { setActivePage('products'); setSelectedSubId('building-signage'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-650 transition-colors uppercase cursor-pointer">Building Signage</button></li>
                <li><button id="foot-prod-cyl" onClick={() => { setActivePage('products'); setSelectedSubId('pylon-signage'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-650 transition-colors uppercase cursor-pointer">Pylon Signage</button></li>
                <li><button id="foot-prod-door" onClick={() => { setActivePage('products'); setSelectedSubId('door-signage'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-650 transition-colors uppercase cursor-pointer">Door Signage</button></li>
                <li><button id="foot-prod-maint" onClick={() => { setActivePage('products'); setSelectedSubId('maintenance'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-650 transition-colors uppercase cursor-pointer">Signage Maintenance</button></li>
              </ul>
            </div>

            {/* Newsletter sub */}
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase block font-bold">Blueprints newsletter</span>
                <p className="text-[11px] text-zinc-500 mt-2 leading-relaxed">Receive quarterly legibility updates and smart low-watt LED architectural tips.</p>
              </div>

              {newsletterSubbed ? (
                <div className="rounded bg-blue-50 p-3 border border-blue-200 text-[10px] font-semibold text-blue-600">
                  Subscribed successfully to CSI Journals.
                </div>
              ) : (
                <div className="flex gap-1 font-sans">
                  <input
                    type="email"
                    placeholder="name@email.com"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="rounded bg-white border border-zinc-200 text-[11px] px-3 py-2 text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-blue-500 shrink-0 w-32 sm:w-auto shadow-sm"
                  />
                  <button
                    onClick={() => {
                      if (newsletterEmail) {
                        setNewsletterSubbed(true);
                      }
                    }}
                    className="rounded bg-blue-600 hover:bg-blue-550 text-white font-mono text-[10px] px-3.5 py-2 uppercase font-bold shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* Legal bottom credits block */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] font-mono text-zinc-400 tracking-wider">
            <span>© 2026 Corporate Sign Industries. All Rights Reserved.</span>
            <div className="flex gap-4 mt-4 sm:mt-0 font-sans">
              <span className="hover:text-zinc-600 cursor-pointer">AS1428 COMPLIANCE PROTOCOLS</span>
              <span className="hover:text-zinc-600 cursor-pointer">AS1170.2 CIVIL STRUCTURAL ENGINEERING</span>
              <span className="text-blue-600 hover:underline cursor-pointer font-bold" onClick={() => { setActivePage('orion-dash'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>ORION SERVER DISPATCH NODE STATUS</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
