import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, Cpu, Compass, Shield, Sparkles, Palette, Milestone, Server, Layers, Activity, Heart, Smile, Sun, Briefcase, GraduationCap, Hotel, Building, ArrowRight, Lock } from 'lucide-react';
import { ActivePage } from '../types';

interface NavbarProps {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  selectedSubId?: string;
  setSelectedSubId: (id: string | undefined) => void;
  openOrionLogin: () => void;
}

export default function Navbar({ activePage, setActivePage, selectedSubId, setSelectedSubId, openOrionLogin }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'industry' | 'products' | 'projects' | 'resources' | null>(null);

  const projectsDropdownList = [
    { id: 'gallery', title: 'Project Gallery', desc: 'Browse our complete catalog of signage installations and real-world compliance maps.' },
    { id: 'testimonials', title: 'Testimonials', desc: 'Read authentic peer feedback and reviews from regional hospital and school facility directors.' }
  ];

  const industriesList = [
    { id: 'aged-care', title: 'Aged Care Signage', icon: Heart, desc: 'High-contrast assistive directional mapping.' },
    { id: 'childcare', title: 'Childcare Signage', icon: Smile, desc: 'Engaging, child-friendly visual setups.' },
    { id: 'church', title: 'Church Signage', icon: Sun, desc: 'Heritage integration & sanctuary guides.' },
    { id: 'corporate', title: 'Corporate Signage', icon: Briefcase, desc: 'Elevated reception branding & office navigation.' },
    { id: 'education', title: 'Education Signage', icon: GraduationCap, desc: 'Unified direction boards for university grids.' },
    { id: 'hotel', title: 'Hotel Signage', icon: Hotel, desc: 'Luxury comfort plaques & private visual suites.' },
    { id: 'local-government', title: 'Local Government Signage', icon: Building, desc: 'Extreme durability civic guides and council reserves.' }
  ];

  const productsList = [
    { id: 'led-signage', title: 'LED Signage', icon: Cpu, desc: 'Kinetic digital visual walls.' },
    { id: 'wayfinding', title: 'Wayfinding Signage', icon: Compass, desc: 'Safe custom routing structures.' },
    { id: 'gate-signage', title: 'Gate Signage', icon: Shield, desc: 'Heavy-duty gateway monument branding.' },
    { id: 'strategy-workshop', title: 'Visual Strategy Workshop', icon: Sparkles, desc: 'Sightline auditing & layout blueprints.' },
    { id: 'custom-murals', title: 'Custom Murals', icon: Palette, desc: 'Sound dampening art acoustic wall coverings.' },
    { id: 'building-signage', title: 'Building Signage', icon: Milestone, desc: 'Skyline letters engineered under high winds.' },
    { id: 'pylon-signage', title: 'Pylon Signage', icon: Server, desc: 'Freestanding roadside entrance sculptures.' },
    { id: 'door-signage', title: 'Door Signage', icon: Layers, desc: 'Tactile Braille plates & magnetic office sliders.' },
    { id: 'maintenance', title: 'Signage Maintenance', icon: Activity, desc: 'Quarterly cleanups & LED efficiency calibrations.' }
  ];

  const resourcesList = [
    { id: 'blog', title: 'Blog', desc: 'Read cognitive wayfinding and LED engineering journals.' },
    { id: 'brochures', title: 'Brochures', desc: 'Download structural specifications and standard catalogs.' },
    { id: 'videos', title: 'Videos', desc: 'Drone flyovers of high-altitude penthouse rigger works.' },
    { id: 'quiz', title: 'Signage Assessment Quiz', desc: 'Tally spatial requirements and receive instant cost recommendations.' }
  ];

  const handleDropdownItemClick = (page: ActivePage, subId: string) => {
    if (page === 'projects') {
      if (subId === 'testimonials') {
        setActivePage('testimonials');
      } else {
        setActivePage('projects');
      }
      setSelectedSubId(undefined);
      setActiveDropdown(null);
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'resources') {
      if (subId === 'blog' || subId === 'brochures' || subId === 'videos' || subId === 'quiz') {
        setActivePage(subId as any);
        setSelectedSubId(undefined);
        setActiveDropdown(null);
        setMobileMenuOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }

    setActivePage(page);
    setSelectedSubId(subId);
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    
    // Smooth scroll to top when changing context
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (page: ActivePage) => {
    setActivePage(page);
    setSelectedSubId(undefined);
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300 border-b glass-panel border-stone-200/80" id="main-navigation-bar">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo Brand Title */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick('home')} id="navbar-brand-logo">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 font-display text-lg font-bold text-white shadow-lg shadow-blue-500/20">
              MS
              <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border border-white bg-emerald-500" title="All nodes operational"></span>
            </div>
            <div>
              <span className="font-display text-sm font-extrabold uppercase tracking-widest text-zinc-900 block">mySignage</span>
              <span className="font-sans text-xs font-semibold tracking-tight text-zinc-500 block -mt-1">INDUSTRIES</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1" id="navbar-links-desktop">
            
            <button
              id="nav-btn-about"
              onClick={() => handleNavClick('about')}
              className={`px-4 py-2 text-sm font-medium tracking-wide transition-colors ${activePage === 'about' ? 'text-blue-600 font-semibold' : 'text-zinc-650 hover:text-zinc-950'}`}
            >
              About Us
            </button>

            {/* Dynamic Industry Mega Menu Dropdown */}
            <div 
              className="relative" 
              onMouseEnter={() => setActiveDropdown('industry')}
              onMouseLeave={() => setActiveDropdown(null)}
              id="nav-dropdown-industry"
            >
              <button
                className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium tracking-wide transition-colors ${activePage === 'industry' ? 'text-blue-600 font-semibold' : 'text-zinc-650 hover:text-zinc-950'}`}
              >
                Industries
                <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${activeDropdown === 'industry' ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === 'industry' && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-1/2 -translate-x-1/2 top-11 w-[380px] rounded-xl border border-zinc-200 bg-white p-4 shadow-2xl ring-1 ring-black/5"
                  >
                    <div className="mb-2 px-2 pb-1 border-b border-zinc-100">
                      <span className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">Sector Applications</span>
                    </div>
                    <div className="grid gap-1">
                      {industriesList.map((ind) => {
                        const IconComponent = ind.icon;
                        return (
                          <div
                            key={ind.id}
                            id={`megamenu-ind-${ind.id}`}
                            onClick={() => handleDropdownItemClick('industry', ind.id)}
                            className="flex items-start gap-3 rounded-lg p-2 text-left transition-all hover:bg-zinc-50 cursor-pointer group"
                          >
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-zinc-100 text-zinc-500 group-hover:bg-blue-600/10 group-hover:text-blue-600 transition-colors">
                              <IconComponent className="h-4.5 w-4.5" />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-zinc-850 group-hover:text-blue-600 transition-colors">{ind.title}</p>
                              <p className="text-[10px] text-zinc-500 line-clamp-1">{ind.desc}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Dynamic Products Mega Menu Dropdown */}
            <div 
              className="relative" 
              onMouseEnter={() => setActiveDropdown('products')}
              onMouseLeave={() => setActiveDropdown(null)}
              id="nav-dropdown-products"
            >
              <button
                className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium tracking-wide transition-colors ${activePage === 'products' ? 'text-blue-600 font-semibold' : 'text-zinc-650 hover:text-zinc-950'}`}
              >
                Products
                <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${activeDropdown === 'products' ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === 'products' && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-1/2 -translate-x-1/2 top-11 w-[600px] rounded-xl border border-zinc-200 bg-white p-4 shadow-2xl grid grid-cols-2 gap-x-4 gap-y-1 ring-1 ring-black/5"
                  >
                    <div className="col-span-2 mb-2 px-2 pb-1 border-b border-zinc-100">
                      <span className="text-xs font-semibold tracking-wider text-zinc-400 uppercase font-display">Bespoke Fabrication Architectural Systems</span>
                    </div>
                    {productsList.map((prod) => {
                      const IconComponent = prod.icon;
                      return (
                        <div
                          key={prod.id}
                          id={`megamenu-prod-${prod.id}`}
                          onClick={() => handleDropdownItemClick('products', prod.id)}
                          className="flex items-start gap-3 rounded-lg p-2 text-left transition-all hover:bg-zinc-50 cursor-pointer group"
                        >
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-zinc-100 text-zinc-500 group-hover:bg-blue-600/10 group-hover:text-blue-600 transition-colors">
                            <IconComponent className="h-4.5 w-4.5" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-zinc-850 group-hover:text-blue-600 transition-colors">{prod.title}</p>
                            <p className="text-[10px] text-zinc-500 line-clamp-1">{prod.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Dynamic Projects Dropdown */}
            <div 
              className="relative" 
              onMouseEnter={() => setActiveDropdown('projects')}
              onMouseLeave={() => setActiveDropdown(null)}
              id="nav-dropdown-projects"
            >
              <button
                className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium tracking-wide transition-colors ${activePage === 'projects' || activePage === 'testimonials' ? 'text-blue-600 font-semibold' : 'text-zinc-650 hover:text-zinc-950'}`}
              >
                Projects
                <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${activeDropdown === 'projects' ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === 'projects' && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-1/2 -translate-x-1/2 top-11 w-[320px] rounded-xl border border-zinc-200 bg-white p-4 shadow-2xl ring-1 ring-black/5"
                  >
                    <div className="mb-2 px-2 pb-1 border-b border-zinc-100">
                      <span className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">Work & Reviews</span>
                    </div>
                    <div className="grid gap-1">
                      {projectsDropdownList.map((proj) => (
                        <div
                          key={proj.id}
                          id={`megamenu-projects-${proj.id}`}
                          onClick={() => handleDropdownItemClick('projects', proj.id)}
                          className="flex flex-col gap-0.5 rounded-lg p-2 text-left transition-all hover:bg-zinc-50 cursor-pointer group"
                        >
                          <p className="text-xs font-bold text-zinc-850 group-hover:text-blue-600 transition-colors">{proj.title}</p>
                          <p className="text-[10px] text-zinc-500 line-clamp-2 leading-relaxed">{proj.desc}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Resources Dropdown */}
            <div 
              className="relative" 
              onMouseEnter={() => setActiveDropdown('resources')}
              onMouseLeave={() => setActiveDropdown(null)}
              id="nav-dropdown-resources"
            >
              <button
                className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium tracking-wide transition-colors ${['resources', 'blog', 'brochures', 'videos', 'quiz'].includes(activePage) ? 'text-blue-600 font-semibold' : 'text-zinc-650 hover:text-zinc-950'}`}
              >
                Resources
                <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${activeDropdown === 'resources' ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === 'resources' && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-1/2 -translate-x-1/2 top-11 w-[320px] rounded-xl border border-zinc-200 bg-white p-4 shadow-2xl ring-1 ring-black/5"
                  >
                    <div className="mb-2 px-2 pb-1 border-b border-zinc-100">
                      <span className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">Insights & Tools</span>
                    </div>
                    <div className="grid gap-1">
                      {resourcesList.map((res) => (
                        <div
                          key={res.id}
                          id={`megamenu-res-${res.id}`}
                          onClick={() => handleDropdownItemClick('resources', res.id)}
                          className="flex flex-col gap-0.5 rounded-lg p-2 text-left transition-all hover:bg-zinc-50 cursor-pointer group"
                        >
                          <p className="text-xs font-bold text-zinc-850 group-hover:text-blue-600 transition-colors">{res.title}</p>
                          <p className="text-[10px] text-zinc-500 line-clamp-1">{res.desc}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              id="nav-btn-contact"
              onClick={() => handleNavClick('contact')}
              className={`px-4 py-2 text-sm font-medium tracking-wide transition-colors ${activePage === 'contact' ? 'text-blue-600 font-semibold' : 'text-zinc-650 hover:text-zinc-950'}`}
            >
              Contact Us
            </button>

          </nav>

          {/* Action Buttons: Orion login */}
          <div className="hidden lg:flex items-center gap-4" id="navbar-actions-desktop">
            <button
              id="nav-action-orion-login"
              onClick={openOrionLogin}
              className={`flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3.5 py-1.5 text-xs font-mono font-medium tracking-wider text-zinc-700 transition-all hover:border-zinc-300 hover:bg-black/5 uppercase ${activePage === 'orion-dash' ? 'bg-zinc-150 text-blue-600 border-blue-500/30 font-semibold' : ''}`}
            >
              <Lock className="h-3 w-3 text-blue-500" />
              Orion Cloud+ Login
            </button>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2" id="navbar-actions-mobile-trigger">
            <button
              onClick={openOrionLogin}
              className="flex items-center justify-center p-2 text-zinc-500 hover:text-zinc-900"
              title="Orion Signage Console Login"
            >
              <Lock className="h-4 w-4 text-blue-500" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 focus:outline-none"
              id="mobile-hamburger-btn"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-zinc-200 bg-white px-4 py-6 shadow-xl overflow-hidden"
            id="mobile-drawer-menu"
          >
            <div className="space-y-4">
              <div>
                <button
                  onClick={() => handleNavClick('about')}
                  className={`flex items-center justify-center w-full rounded-lg py-3 text-xs font-semibold ${activePage === 'about' ? 'bg-blue-50 text-blue-600 border border-blue-200' : 'bg-zinc-100 text-zinc-800 hover:bg-zinc-200'}`}
                >
                  About Us
                </button>
              </div>

              {/* Industries lists simplified for mobile */}
              <div className="space-y-1">
                <p className="text-xs font-mono tracking-widest text-zinc-450 uppercase px-1">Industries</p>
                <div className="grid grid-cols-1 gap-1 max-h-48 overflow-y-auto pr-1">
                  {industriesList.map((ind) => (
                    <button
                      key={ind.id}
                      onClick={() => handleDropdownItemClick('industry', ind.id)}
                      className="flex items-center gap-2 rounded-md p-2 text-left text-xs font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
                    >
                      <Heart className="h-3 w-3 text-blue-500" />
                      {ind.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Products list simplified for mobile */}
              <div className="space-y-1">
                <p className="text-xs font-mono tracking-widest text-zinc-450 uppercase px-1">Products</p>
                <div className="grid grid-cols-1 gap-1 max-h-48 overflow-y-auto pr-1">
                  {productsList.map((prod) => (
                    <button
                      key={prod.id}
                      onClick={() => handleDropdownItemClick('products', prod.id)}
                      className="flex items-center gap-2 rounded-md p-2 text-left text-xs font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
                    >
                      <Cpu className="h-3 w-3 text-blue-500" />
                      {prod.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Projects list simplified for mobile */}
              <div className="space-y-1">
                <p className="text-xs font-mono tracking-widest text-zinc-450 uppercase px-1">Projects</p>
                <div className="grid grid-cols-2 gap-2 pr-1">
                  {projectsDropdownList.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleDropdownItemClick('projects', item.id)}
                      className={`flex items-center justify-center rounded-lg p-3 text-center text-xs font-semibold ${
                        (item.id === 'gallery' && activePage === 'projects') || (item.id === 'testimonials' && activePage === 'testimonials')
                          ? 'bg-blue-50 text-blue-600 border border-blue-200'
                          : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                      }`}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Resources list simplified for mobile */}
              <div className="space-y-1">
                <p className="text-xs font-mono tracking-widest text-zinc-450 uppercase px-1">Resources</p>
                <div className="grid grid-cols-2 gap-1.5">
                  {resourcesList.map((res) => (
                    <button
                      key={res.id}
                      onClick={() => handleDropdownItemClick('resources', res.id)}
                      className="rounded-md bg-zinc-100 p-2 text-center text-[10px] sm:text-xs font-semibold text-zinc-700 hover:bg-zinc-200 hover:text-zinc-950 leading-tight"
                    >
                      {res.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-zinc-200 pt-4 flex flex-col gap-3">
                <button
                  onClick={openOrionLogin}
                  className="flex items-center justify-center gap-2 w-full rounded-lg border border-zinc-200 py-3 text-xs font-mono font-bold tracking-wider text-zinc-700 hover:bg-zinc-100"
                >
                  <Lock className="h-4 w-4 text-blue-500" />
                  ORION CLOUD+ PORTAL
                </button>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="flex items-center justify-center gap-2 w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-500 shadow-md"
                >
                  Request Consultation
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
