import React, { useState, useEffect } from 'react';
import { 
  motion, 
  AnimatePresence 
} from 'motion/react';
import { 
  Check, 
  Download, 
  HelpCircle, 
  Play, 
  Pause, 
  Calendar, 
  Phone, 
  FileText, 
  ChevronRight, 
  Activity, 
  Smartphone, 
  ShieldCheck, 
  Cpu, 
  Users, 
  Compass, 
  ArrowRight,
  Sparkles,
  Award,
  Eye,
  Settings,
  Shield,
  Wind,
  Sun,
  CloudRain,
  Layers,
  Palette,
  Milestone,
  Server,
  RefreshCw,
  Search
} from 'lucide-react';

interface ProductDetailViewProps {
  productId: string;
  onContactClick: (productType: string) => void;
  onBookCallClick: () => void;
}

export default function ProductDetailView({ productId, onContactClick, onBookCallClick }: ProductDetailViewProps) {
  // Common states
  const [showBrochureModal, setShowBrochureModal] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // States for specific product mockups:
  
  // LED SIGNAGE:
  const [ledTextIndex, setLedTextIndex] = useState(0);
  const announcements = [
    "WELCOME TO AUBURN NORTH PUBLIC SCHOOL",
    "ENROLMENTS ARE NOW OPEN FOR TERM 2",
    "COMMUNITY ASSEMBLY - FRIDAY 3:00 PM",
    "RESPECT • RESPONSIBILITY • RESILIENCE"
  ];
  useEffect(() => {
    if (productId !== 'led-signage') return;
    const interval = setInterval(() => {
      setLedTextIndex((prev) => (prev + 1) % announcements.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [productId]);

  // WAYFINDING:
  const [selectedWayfindingIndex, setSelectedWayfindingIndex] = useState(0);
  const wayfindingDestinations = [
    { label: "STATION BUILDING & RECEPTION", dir: "LEFT AREA (GROUND LEVEL)", flow: "⬅️ 15m" },
    { label: "LIBRARY & INNOVATION HUB", dir: "WEST CORRIDOR (LEVEL 1)", flow: "➡️ BUILDING B" },
    { label: "COMMUNITY ASSEMBLY QUAD", dir: "NORTH COURTYARD ENTRY", flow: "⬆️ MAIN OPEN STAGE" },
    { label: "SPORTS PAVILION & ENCLOSURES", dir: "REAR SERVICE DRIVEWAY", flow: "⬅️ 80m PAST OVAL" }
  ];

  // GATE SIGNAGE:
  const [isNightMode, setIsNightMode] = useState(false);

  // STRATEGY WORKSHOP SPEED SIGHTLINE CALCULATIONS:
  const [approachSpeed, setApproachSpeed] = useState(50); // km/h

  // CUSTOM MURALS TEXTURE CHOICES:
  const [muralPattern, setMuralPattern] = useState<'geometric' | 'waves' | 'forestry'>('geometric');

  // BUILDING SKYLINE WEATHER MODULATOR:
  const [skylineWeather, setSkylinesWeather] = useState<'day' | 'overcast' | 'night'>('night');

  // PYLON REGION STRUCTURAL CALCULATOR:
  const [windRegion, setWindRegion] = useState<'A' | 'B' | 'C'>('B');

  // DOOR SIGN_SLIDER STATE:
  const [doorStatus, setDoorStatus] = useState<'vacant' | 'occupied' | 'do-not-enter'>('occupied');

  // MAINTENANCE CLEAN INDEX LEVEL:
  const [cleanLustre, setCleanLustre] = useState(85); // %

  // Video simulated player states
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoProgress, setVideoProgress] = useState(15);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isVideoPlaying) {
      interval = setInterval(() => {
        setVideoProgress((prev) => {
          if (prev >= 59) return 0;
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isVideoPlaying]);

  const handleDownloadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDownloadSuccess(true);
    setTimeout(() => {
      setDownloadSuccess(false);
      setShowBrochureModal(false);
    }, 2000);
  };

  // Product profile metadata config based on selected product id
  const getProductConfig = () => {
    switch (productId) {
      case 'led-signage':
        return {
          title: "LED Digital Signs",
          series: "THE ELECTRA SERIES",
          subtitle: "Sleek, high-intensity responsive highlights",
          accentColor: "#D45D35", // terracotta
          accentBg: "bg-[#D45D35]",
          accentText: "text-[#D45D35]",
          borderAccent: "border-[#D45D35]",
          hoverBg: "hover:bg-[#b04522]",
          glowColor: "shadow-amber-500/10",
          descTitle: "Dynamic Ticker Announcement Panel",
          descContent: "At Corporate Sign Industries we have branded our digital LED signs as the Electra. Beautifully configured for active civic spaces, schools, and transportation gates.",
          videoLabel: "Active Laser Router Router & Hot Weather Thermal Box Testing Profile",
          installCrest: "Christ the Priest Catholic Primary School",
          installType: "Installed monolithic structural pylon with 3G remote client cloud support.",
          installImg: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800",
          promiseTitle: "COMMITTED TO AUSTRALIAN COMPLIANCE Standards",
          promiseDetail: "Every electronic matrix utilizes smart ambient temperature sensors and AS3000 wiring grid structures, ensuring trouble-free operational life.",
          choices: [
            { id: '1', title: 'Electra Vector 100', badge: 'STANDARD P3 MATRIX', desc: 'Complimentary school coats of arms integrated onto powdercoated panels.', metrics: 'Height: 2.2m | Width: 1.2m' },
            { id: '2', title: 'Electra 200 Series', badge: 'DOUBLE-SIDED P2.5', desc: 'Allows separation of dynamic screens and bottom metal plate directories.', metrics: 'Height: 2.8m | Width: 1.5m' },
            { id: '3', title: 'Electra Architecture Custom', badge: 'HERITAGE EMBEDDMENTS', desc: 'Bespoke masonry layers, sandstone pillars, and brass highlights.', metrics: 'Tailored dimensions' }
          ]
        };
      case 'wayfinding':
        return {
          title: "Wayfinding Systems",
          series: "THE VISTA MODULAR LINE",
          subtitle: "Universal navigation paths & tactile Braille guides",
          accentColor: "#2563EB", // blue
          accentBg: "bg-blue-600",
          accentText: "text-blue-600",
          borderAccent: "border-blue-600",
          hoverBg: "hover:bg-blue-750",
          glowColor: "shadow-blue-500/10",
          descTitle: "Intuitive Multi-tier Path Alignment",
          descContent: "Excellent wayfinding minimizes stress and establishes seamless spatial safety. Combining tactile AS1428.1 compliance Braille matrices and clear high-contrast visual sightlines.",
          videoLabel: "Modular Extrusion Slot Fitting, Bead-blasting, and Tactile Sphere Tooling",
          installCrest: "Aged Care and RMIT University Precinct",
          installType: "Coordinated campus multi-tier wayfinding slats, map panels and step indicators.",
          installImg: "https://images.unsplash.com/photo-1507208773393-40090754dd4b?auto=format&fit=crop&q=80&w=800",
          promiseTitle: "UNIVERSAL DESIGN & ACCESSIBILITY CERTIFIED",
          promiseDetail: "Vandal-resistant solid tactile pins and non-reflective acrylic profiles prevent readability glare under critical light fall.",
          choices: [
            { id: '1', title: 'Vista Slat Standard', badge: 'INTERCHANGEABLE SLIDERS', desc: 'Allows staff to replace individual department listings in seconds with no special tools.', metrics: 'Thickness: 15mm | Custom modular lengths' },
            { id: '2', title: 'Vista Monolith Totem', badge: 'TACTILE DIRECTORY PILLAR', desc: 'Stands at junctions displaying multi-directional vector pointers and embossed braille map legends.', metrics: 'Height: 1.8m | Width: 0.8m' },
            { id: '3', title: 'Vista Tactile Plate', badge: 'DOOR MOUNTED AS1428.1', desc: 'Indicates amenities, rooms, and emergencies with official raised graphics and raised lettering.', metrics: 'A4 or A5 sizing profiles' }
          ]
        };
      case 'gate-signage':
        return {
          title: "Gate Signage",
          series: "THE CITADEL ARCHITECTURAL SYSTEMS",
          subtitle: "Commanding road-front gates and corporate entrance anchors",
          accentColor: "#7C3AED", // violet
          accentBg: "bg-violet-600",
          accentText: "text-violet-600",
          borderAccent: "border-violet-600",
          hoverBg: "hover:bg-violet-750",
          glowColor: "shadow-violet-500/10",
          descTitle: "Prestige Gateway Engineering",
          descContent: "Your entrance is the absolute first physical statement of your brand's presence. Our Citadel series merges thick architectural sandstone, corten pre-weathered steel cladding, and edge-lit LED crown emblems.",
          videoLabel: "Sub-surface Concrete Pile Footing Alignment & Sandstone Masonry Work",
          installCrest: "Knox Grammar Secondary Gateway",
          installType: "Deep footings, heavy structural steel core, 3D raised bronze branding with uplighting fixtures.",
          installImg: "https://images.unsplash.com/photo-1508333706533-1ab43ecb1606?auto=format&fit=crop&q=80&w=800",
          promiseTitle: "CYCLONIC WIND & MASSIVE SEISMIC ENVELOPE STRUCTURAL APPROVAL",
          promiseDetail: "Every sign framework goes through structural physical stress blueprints validated by accredited Australian engineers (AS1170.2).",
          choices: [
            { id: '1', title: 'Citadel Steel Corten', badge: 'PRE-WEATHERED LUX', desc: 'Rustic copper texture with embedded laser-cut backlit stainless logos.', metrics: 'Height: 1.8m - 3.5m' },
            { id: '2', title: 'Citadel Sandstone Monument', badge: 'CLASSIC HERITAGE', desc: 'Elite Australian quarried sandstone pillars topped with casted metal crest shield plaques.', metrics: 'Custom geometric masonry profiles' },
            { id: '3', title: 'Citadel Ribbon Barrier', badge: 'SLIDED HORIZONTAL EXTRUSIONS', desc: 'Double-sided, low-slung alignment perfect for long landscaping planter beds.', metrics: 'Width: 2.4m - 4.8m' }
          ]
        };
      case 'strategy-workshop':
        return {
          title: "Strategy & Site Audits",
          series: "THE NEXUS PLANNING BLUEPRINTS",
          subtitle: "Precision engineering on-site, navigation flow and velocity metrics",
          accentColor: "#EA580C", // orange-600
          accentBg: "bg-orange-600",
          accentText: "text-orange-600",
          borderAccent: "border-orange-600",
          hoverBg: "hover:bg-orange-750",
          glowColor: "shadow-orange-500/10",
          descTitle: "Velocity & Human Sightline Calculations",
          descContent: "A sign's impact rests purely on human cognition limits. We audit approach velocities, visual obstructions, and lighting situations to calculate precise sign placement coordinates.",
          videoLabel: "Visual Sightline Audit Drone Mapping & Pedestrian Footpath Heat-map Tracking",
          installCrest: "City of Bayside Central Precinct Area-wide Audit",
          installType: "Full infrastructure spatial sweep analyzing 400+ visual waypoints and local safety signs.",
          installImg: "https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&q=80&w=800",
          promiseTitle: "STANDARDS COMPLIANT SIGHTLINE LEGIBILITY MATRICES",
          promiseDetail: "Our engineers provide complete interactive maps and draft planning application files ready to present to local councils.",
          choices: [
            { id: '1', title: 'Basic Spatial Audit', badge: 'SINGLE CAMPUS', desc: 'On-site walking audit mapping visual navigation gaps and safety marker updates.', metrics: 'Includes: 15-Page Blueprint Report' },
            { id: '2', title: 'Velocity Sightline Pack', badge: 'ROADSIDE PRECINCTS', desc: 'Calculates vehicle speed visual ranges and recommends heights and lettering scale.', metrics: 'Includes: Wind rating and CAD profiles' },
            { id: '3', title: 'Master Development Plan', badge: 'FULL ENTERPRISE GRID', desc: 'Interactive digital map plotting signage network expansions across multiple states.', metrics: 'Includes: DA Planning Documents and 3D Renders' }
          ]
        };
      case 'custom-murals':
        return {
          title: "Custom Acoustic Murals",
          series: "THE SONUS ARTISTIC CANVAS",
          subtitle: "Hand-crafted, textured acoustic panel systems",
          accentColor: "#059669", // emerald
          accentBg: "bg-emerald-600",
          accentText: "text-emerald-600",
          borderAccent: "border-emerald-600",
          hoverBg: "hover:bg-emerald-750",
          glowColor: "shadow-emerald-500/10",
          descTitle: "Artistic Lobby Storytelling Surfaces",
          descContent: "Elevate your internal boardrooms, lobbies, or learning zones with textured sensory branding. Combining beautiful pattern cuts and deep noise attenuation features.",
          videoLabel: "Acoustic Felt Water-jet Laser Routing and Microscopic 1440dpi Texture Application",
          installCrest: "St Catherine's Childcare Sensory Space",
          installType: "Completed sound absorption mural depicting community rivers and topography curves.",
          installImg: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=800",
          promiseTitle: "FIRE-TESTED GROUP 1 ACOUSTIC ABSORPTION INCLUSIONS",
          promiseDetail: "All mural elements carry AS5637, ensuring maximum indoor safety codes while dramatically lowering workspace echoes.",
          choices: [
            { id: '1', title: 'Sonus Geometric Relief', badge: 'MODERN MINIMAL', desc: 'Stacked interlocking hexagons with fine accent perimeter lighting slots.', metrics: 'NRC Performance: 0.85 sound absorption' },
            { id: '2', title: 'Sonus Topographic Map', badge: 'NARRATIVE NATURAL', desc: 'Multi-layer felt depiction of rivers, mountain elevations, or coastlines.', metrics: 'Custom-sized to fit entry lobbies' },
            { id: '3', title: 'Sonus Tech Matrix', badge: 'VANDALL-PROOF HYBRID', desc: 'Ultra-thin wood veneer panels micro-perforated over acoustic cores.', metrics: 'Group 1 Fire Rated' }
          ]
        };
      case 'building-signage':
        return {
          title: "Skyline Building Signs",
          series: "THE APEX HIGH-RISE SYSTEMS",
          subtitle: "Ultra-elevation structural signs built for extreme winds",
          accentColor: "#0284C7", // sky
          accentBg: "bg-sky-600",
          accentText: "text-sky-600",
          borderAccent: "border-sky-600",
          hoverBg: "hover:bg-sky-750",
          glowColor: "shadow-sky-500/10",
          descTitle: "Skyline Identity Integration",
          descContent: "Dominate the high-altitude skyline. We handle complex structural calculations, load-bearing blueprints, helicopter lift permits, and lightning safety grids.",
          videoLabel: "Skyline Helicopter Lifting Coordination & CNC Space Frame backing Installation",
          installCrest: "Collins Square Tower South Skyline Showcase",
          installType: "High-voltage high-brightness LED channel letters anchored to structural floor frame grids.",
          installImg: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
          promiseTitle: "CERTIFIED CYCLONIC STRUCTURAL RELIABILITY (AS1170.2-D)",
          promiseDetail: "Engineered space frames utilize lightweight aircraft-grade structural alloys which expand and flex during extreme heat shifts.",
          choices: [
            { id: '1', title: 'Apex LED Channels', badge: 'INDIVIDUAL FLOATING LETTERS', desc: 'Front-illuminated double-welded aluminum envelopes with premium Meanwell drivers.', metrics: 'Scaling up to 3.5m letter height' },
            { id: '2', title: 'Apex Matrix Box', badge: 'EDGE-GLOW TENSION FABRIC', desc: 'Continuous monolithic light-block diffuser utilizing high-intensity horizontal strip arrays.', metrics: 'Seabird-vandal resistant overlays' },
            { id: '3', title: 'Apex Crown Highlighters', badge: 'FACADE ARCHITECTURAL ACCENTS', desc: 'Linear structural glowing bands mapping the entire geometric edge profile of the skyscraper.', metrics: 'IP67 waterproof rating' }
          ]
        };
      case 'pylon-signage':
        return {
          title: "Pylon & Monoliths",
          series: "THE MONOLITH STRUCTURAL COLUMNS",
          subtitle: "Commanding roadside monuments and spatial landmarks",
          accentColor: "#4F46E5", // indigo
          accentBg: "bg-indigo-600",
          accentText: "text-indigo-600",
          borderAccent: "border-indigo-600",
          hoverBg: "hover:bg-indigo-750",
          glowColor: "shadow-indigo-500/10",
          descTitle: "Roadside Monolithic Landmark Pillars",
          descContent: "Capture attention from kilometers away. Engineered for maximum wind load compliance, we assemble commanding monolith pillars leveraging sandstone finishes and digital screens.",
          videoLabel: "Heavy Pile Drilling, Deep Steel Cage Grids, and Monument Faceplates Fitting",
          installCrest: "St Kevins College Entry Pillars",
          installType: "Freestanding high double-sided presentation pillars displaying real-time events.",
          installImg: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=800",
          promiseTitle: "STRESS CODE AS3600 DEEP REINFORCED CONCRETE FOOTINGS",
          promiseDetail: "Heavy steel cages are dropped deep into the local bedrock before concrete pouring, completely preventing roadside tilt issues.",
          choices: [
            { id: '1', title: 'Monolith Classic Totem', badge: 'FLAT BRUSHED PLATFORM', desc: 'Modern aluminum skin over massive structural posts. Ideal for business parks.', metrics: 'Height: 3.2m | Width: 1.2m' },
            { id: '2', title: 'Monolith Digital Hybrid', badge: 'INTEGRATED LED SCREENS', desc: 'Combines a static physical corporate head logo with an active, high-nit outdoor dynamic screen.', metrics: 'Height: 4.5m | Width: 1.6m' },
            { id: '3', title: 'Monolith Heritage Wedge', badge: 'STONE & Timbers MERGERS', desc: 'Features beautiful locally sourced stacked river stone structures surrounding double-sided panels.', metrics: 'Individually built architecture' }
          ]
        };
      case 'door-signage':
        return {
          title: "Internal Door Systems",
          series: "THE TACTILE INTERIORS PLATES",
          subtitle: "Luxury interior details, room schedules, and slide-indicators",
          accentColor: "#E11D48", // rose
          accentBg: "bg-rose-600",
          accentText: "text-rose-600",
          borderAccent: "border-rose-600",
          hoverBg: "hover:bg-rose-750",
          glowColor: "shadow-rose-500/10",
          descTitle: "Tactile Luxury Micro Details",
          descContent: "Small details form deep corporate expressions. Experience the luxury of our brushed champagne titan plates, interlocking slider mechanics, and clear tactile UV layouts.",
          videoLabel: "Raised Letter UV Curing & Micro Slider Interlock Alignments",
          installCrest: "Epworth Private Medical Hospital Suites",
          installType: "Consistent room indicators, tactile sliders, and luxury physician ward names.",
          installImg: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800",
          promiseTitle: "ANTI-REFLECTIVE SCRATCH-PROOF SURFACE TREATMENTS",
          promiseDetail: "Our premium acrylic panels are coated with dual non-glare micro-layers to maintain optimal legibility of room names in overhead corridor tubes.",
          choices: [
            { id: '1', title: 'Tactile Class Sliders', badge: 'VACANT / DETAILED INDICATOR', desc: 'Features smooth-gliding aluminum interlocks showing active occupancy state of boardrooms.', metrics: 'Sling-slot depth: 8mm | Standard lengths' },
            { id: '2', title: 'Magnetic Insert Plate', badge: 'RAPID NAME EXCHANGES', desc: 'Allows receptionist to print new paper sheets and safely slot them behind non-glare magnetic acrylic overlays.', metrics: 'A5 landscape slots' },
            { id: '3', title: 'Tactile Braille Panel', badge: 'OFFICIAL UBC COMPLIANT', desc: 'Combines physical contrasting visual graphics and official spherical Braille dots for ultimate spatial safety.', metrics: 'Standard AS1428 compliance sizes' }
          ]
        };
      case 'maintenance':
        default:
        return {
          title: "Signage Integrity Maintenance",
          series: "THE INTEGRITY ASSET LIFECYCLE",
          subtitle: "Ultrasonic polymer cleaning, structural diagnostics, and LED retrofits",
          accentColor: "#0D9488", // teal
          accentBg: "bg-teal-600",
          accentText: "text-teal-600",
          borderAccent: "border-teal-600",
          hoverBg: "hover:bg-teal-750",
          glowColor: "shadow-teal-500/10",
          descTitle: "Asset Security & Ultrasonic Restoration",
          descContent: "Ensure your brand assets look phenomenal year after year. Dirt, ocean road salt, and nesting birds compromise visual prestige. Our on-demand technicians clean, seal, and recertify signs safely.",
          videoLabel: "Ultrasonic Soap Treatment & Micro-level Structural Diagnostic Swing Tests",
          installCrest: "City of Port Phillip Promenade Sign Network",
          installType: "Comprehensive asset audit, rust prevention treatment, and structural realignment for coastal signage.",
          installImg: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800",
          promiseTitle: "QUALIFIED WORK AT HEIGHT & COMPLIANCE CLEARANCES",
          promiseDetail: "All sweep teams hold WHS white cards, elevated platform tags, and fully accredited rope rigging certifications.",
          choices: [
            { id: '1', title: 'Ultrasonic De-grease Clean', badge: 'BI-ANNUAL SHINE PRESET', desc: 'Specialized chemical wash which lifts dust particles and salt spray without degrading UV paints.', metrics: 'Formulated for acrylics and aluminum' },
            { id: '2', title: 'Power and LED Audit', badge: 'PREVENTATIVE DEPLOY', desc: 'Thermal scanner swept across driver transformer nodes to replace modules before failures happen.', metrics: 'Includes: Complete Digital Telemetry Logs' },
            { id: '3', title: 'Wind Structural Audit', badge: 'SAFETY SIGN-OFF', desc: 'Ultrasonic inspection of weld-plates and ground anchor bolt tensions, issuing official compliance tags.', metrics: 'AS3000 and AS1170 checksheets' }
          ]
        };
    }
  };

  const config = getProductConfig();

  // Selected sub design choices state
  const [selectedDesignId, setSelectedDesignId] = useState('1');

  // Interactive Mockup Rendering Column
  const renderInteractiveMockup = () => {
    switch (productId) {
      case 'led-signage':
        return (
          <div className="w-full max-w-sm bg-zinc-900 rounded-2xl overflow-hidden shadow-2xl border-4 border-zinc-950 p-2 relative font-sans">
            <div className="bg-zinc-850 p-3 pt-4 pb-2 border-b border-zinc-800 flex flex-col items-center text-center">
              <div className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center border border-white/20 mb-1.5 shadow-inner">
                <Compass className="h-5 w-5 text-amber-500" />
              </div>
              <span className="text-[10px] font-mono tracking-widest text-[#D45D35] font-bold">EST. 1952</span>
              <h4 className="text-zinc-100 font-display text-xs font-black uppercase tracking-wide">AUBURN NORTH</h4>
              <p className="text-[8px] tracking-wider text-zinc-400 uppercase font-bold">PUBLIC SCHOOL</p>
            </div>

            <div className="bg-black py-8 px-4 flex items-center justify-center border-y border-zinc-950 relative overflow-hidden min-h-[140px] text-center">
              <div className="absolute inset-0 bg-led-grid opacity-[0.22] pointer-events-none"></div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={ledTextIndex}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.4 }}
                  className="font-mono text-xs font-black text-amber-500 tracking-wider uppercase leading-snug drop-shadow-[0_0_8px_rgba(245,158,11,0.7)]"
                >
                  {announcements[ledTextIndex]}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="bg-zinc-850 p-3 text-center flex justify-between items-center text-zinc-400">
              <span className="text-[7.5px] font-mono text-[#D45D35] font-bold">ELECTRA VECTOR MODEL</span>
              <span className="text-[8px] font-mono tracking-widest uppercase text-zinc-200 font-semibold italic">INTELLIGENT</span>
            </div>
          </div>
        );

      case 'wayfinding':
        return (
          <div className="w-full max-w-sm bg-zinc-50 rounded-2xl overflow-hidden shadow-2xl border-2 border-zinc-250 p-4 relative font-sans text-left">
            <div className="flex items-center gap-2 mb-4 border-b border-zinc-200 pb-3">
              <div className="p-1.5 rounded-lg bg-blue-600 text-white shrink-0">
                <Compass className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-display text-[11px] font-black uppercase tracking-wide text-zinc-900 leading-none">OAKRIDGE SENIOR VILLAGE</h4>
                <span className="text-[8px] font-mono tracking-widest text-zinc-400 font-bold block mt-0.5">CAMPUS WAYFINDING MASTER DIRECTORY</span>
              </div>
            </div>

            <p className="text-[9px] text-zinc-500 font-mono uppercase tracking-wider mb-2">Hover or Select Target Junction Point:</p>

            <div className="space-y-2">
              {wayfindingDestinations.map((dest, i) => (
                <div 
                  key={i}
                  onMouseEnter={() => setSelectedWayfindingIndex(i)}
                  onClick={() => setSelectedWayfindingIndex(i)}
                  className={`p-2.5 rounded-xl border transition-all cursor-pointer ${selectedWayfindingIndex === i ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-white border-zinc-200 text-zinc-700 hover:border-zinc-350'}`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold uppercase">{dest.label}</span>
                    <span className={`text-[9.5px] font-mono font-bold ${selectedWayfindingIndex === i ? 'text-amber-300' : 'text-blue-600'}`}>
                      {dest.flow}
                    </span>
                  </div>
                  <div className={`text-[8.5px] mt-0.5 font-mono ${selectedWayfindingIndex === i ? 'text-blue-100' : 'text-zinc-400'}`}>
                    {dest.dir}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3.5 pt-3 border-t border-zinc-200 flex items-center justify-between text-[8px] font-mono text-zinc-400">
              <span className="font-bold text-blue-600 uppercase">AS1428.1 Compliance Grade</span>
              <span>Tactile Braille Spheres Embedded</span>
            </div>
          </div>
        );

      case 'gate-signage':
        return (
          <div className="w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl border-2 border-zinc-200 p-4 relative transition-all duration-500 text-left font-sans bg-zinc-100" style={{ backgroundColor: isNightMode ? '#18181B' : '#F4F4F5' }}>
            <div className="flex items-center justify-between border-b gap-3 pb-3 mb-4" style={{ borderColor: isNightMode ? '#27272A' : '#E4E4E7' }}>
              <div>
                <span className="text-[8.5px] font-mono uppercase font-bold text-zinc-400 block">REAL-TIME PREVIEW SYSTEM</span>
                <span className="text-[11.5px] font-display font-black uppercase text-zinc-900" style={{ color: isNightMode ? '#F4F4F5' : '#09090B' }}>
                  GATEWAY BRONZE ENAMELS
                </span>
              </div>
              <button 
                onClick={() => setIsNightMode(!isNightMode)}
                className={`px-3 py-1 rounded-full text-[9px] font-mono font-bold tracking-wider cursor-pointer border flex items-center gap-1.5 transition-all ${isNightMode ? 'bg-violet-700 text-white border-violet-605' : 'bg-white text-zinc-800 border-zinc-300'}`}
              >
                {isNightMode ? (
                  <>
                    <Sun className="h-3 w-3" />
                    SIMULATE DAY
                  </>
                ) : (
                  <>
                    <CloudRain className="h-3 w-3 text-violet-600" />
                    SIMULATE NIGHT LIGHT
                  </>
                )}
              </button>
            </div>

            {/* Simulated Heavy Gate Monument */}
            <div className="p-5 rounded-2xl border-0 relative flex flex-col items-center text-center transition-all duration-500 overflow-hidden" 
                 style={{ 
                   backgroundColor: isNightMode ? '#242427' : '#FFFFFF', 
                   boxShadow: isNightMode ? 'inset 0 0 15px rgba(0,0,0,0.6)' : 'none',
                   border: isNightMode ? '1px solid #3F3F46' : '1px solid #E4E4E7' 
                 }}>
              
              {/* Dynamic warm LED spots glow at night */}
              {isNightMode && (
                <div className="absolute top-0 inset-x-0 h-10 bg-radial-glow opacity-60 bg-gradient-to-b from-amber-300/35 to-transparent blur-md"></div>
              )}

              <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center border border-zinc-200 mb-2 shadow-sm shrink-0">
                <Shield className="h-5 w-5 text-violet-600" />
              </div>

              <span className="text-[8.5px] font-mono tracking-widest text-violet-600 font-bold block uppercase">TRINITY COLLINGWOOD</span>
              <h4 className="font-display text-base font-black uppercase tracking-tight leading-none mt-1" style={{ color: isNightMode ? '#FFFFFF' : '#09090B' }}>
                KNOX ACADEMY
              </h4>
              <p className="text-[8.5px] tracking-widest uppercase text-zinc-400 font-semibold mt-0.5">TERRACE EAST GATE</p>

              <div className="mt-4 pt-3 border-t w-full text-[8px] font-mono flex justify-between items-center" style={{ borderColor: isNightMode ? '#3F3F46' : '#F4F4F5' }}>
                <span className="text-zinc-400">AS3600 FOOTER POURS</span>
                <span className="text-violet-500 font-bold">1.5m SUB-CORE APPROVED</span>
              </div>
            </div>

            <p className="text-[9.5px] font-mono text-zinc-400 text-center mt-3">
              *Features floating 3D laser bronze lettering and rust-proof seal.
            </p>
          </div>
        );

      case 'strategy-workshop':
        // Calculate dynamic values
        const legibilityDistValue = approachSpeed * 1.6;
        const letterSizeValue = Math.round(legibilityDistValue * 3);
        const codeTextSize = Math.round(letterSizeValue * 1.35);

        return (
          <div className="w-full max-w-sm bg-zinc-950 text-zinc-200 rounded-2xl overflow-hidden shadow-2xl border border-zinc-800 p-4 relative font-sans text-left">
            <div className="border-b border-zinc-850 pb-3 mb-4">
              <span className="text-[8.5px] font-mono uppercase text-zinc-500 font-bold block">PRECENSION PARAMETRIC MATRIX</span>
              <h4 className="text-xs font-display font-black uppercase text-white">LEGIBILITY FLUIDITY CALCULATOR</h4>
            </div>

            <div className="bg-zinc-900 rounded-xl p-3 border border-zinc-850 space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-mono text-zinc-400 uppercase">Approach Vehicle Velocity Limit:</label>
                <span className="text-amber-500 font-mono font-bold text-xs">{approachSpeed} km/h</span>
              </div>

              <input 
                type="range" 
                min="30" 
                max="100" 
                step="10" 
                value={approachSpeed}
                onChange={(e) => setApproachSpeed(Number(e.target.value))}
                className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-orange-600"
              />

              <div className="grid grid-cols-2 gap-3.5 pt-2 border-t border-zinc-850">
                <div>
                  <span className="text-[8px] font-mono text-zinc-500 uppercase block">LEGIBILITY RANGE</span>
                  <span className="text-white font-display text-sm font-bold block">{legibilityDistValue.toFixed(1)} Metres</span>
                  <span className="text-[7.5px] text-zinc-400 block mt-0.5">Critical response window</span>
                </div>
                <div>
                  <span className="text-[8px] font-mono text-zinc-500 uppercase block">RECOMMENDED LETTER HEIGHT</span>
                  <span className="text-amber-500 font-display text-sm font-bold block">{letterSizeValue} mm</span>
                  <span className="text-[7.5px] text-zinc-400 block mt-0.5">Prevents driver deceleration</span>
                </div>
              </div>
            </div>

            <div className="mt-4 p-3 bg-zinc-900/40 rounded-xl border border-zinc-850 text-left text-[9px] font-mono space-y-1.5">
              <div className="flex justify-between">
                <span className="text-zinc-500">AS1742 CIVIC ALIGNMENT:</span>
                <span className="text-emerald-400 font-bold">APPROVED COMPLIANT</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">SUGGESTED ENVELOPE SCALE:</span>
                <span className="text-zinc-200">Min {codeTextSize}mm high structural frames</span>
              </div>
            </div>
          </div>
        );

      case 'custom-murals':
        return (
          <div className="w-full max-w-sm bg-zinc-50 rounded-2xl overflow-hidden shadow-2xl border border-zinc-200 p-4 relative font-sans text-left">
            <div className="flex justify-between items-center border-b border-zinc-250 pb-3 mb-3">
              <div>
                <span className="text-[8.5px] font-mono text-zinc-400 uppercase font-bold block">Acoustic Material Texture Map</span>
                <h4 className="text-xs font-display font-black text-zinc-950 uppercase">THE SONUS INTERACTIVE</h4>
              </div>
              <div className="p-1 px-2.5 rounded bg-emerald-100/60 font-mono text-[9px] text-emerald-800 font-semibold">NRC: 0.95</div>
            </div>

            {/* Pattern switch buttons */}
            <div className="flex gap-1.5 mb-4">
              {['geometric', 'waves', 'forestry'].map((p) => (
                <button
                  key={p}
                  onClick={() => setMuralPattern(p as any)}
                  className={`px-2 py-1 rounded text-[8.5px] font-mono font-bold uppercase cursor-pointer border transition-all ${muralPattern === p ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm' : 'bg-white text-zinc-650 border-zinc-250 hover:border-zinc-350'}`}
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Simulated Acrylic Mural canvas with dynamic design elements */}
            <div className="aspect-[16/10] bg-zinc-900 rounded-xl relative overflow-hidden flex items-center justify-center p-4 border border-zinc-800 shadow-inner">
              {muralPattern === 'geometric' && (
                <div className="absolute inset-0 opacity-[0.45] bg-led-grid" style={{ backgroundSize: '24px 24px', backgroundImage: 'radial-gradient(circle, #059669 1px, transparent 1px)' }}></div>
              )}
              {muralPattern === 'waves' && (
                <div className="absolute inset-0 opacity-[0.35]" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #059669, #059669 2px, transparent 2px, transparent 10px)' }}></div>
              )}
              {muralPattern === 'forestry' && (
                <div className="absolute inset-0 opacity-[0.4]" style={{ backgroundImage: 'repeating-radial-gradient(circle at 50% 50%, #059669, #059669 4px, transparent 4px, transparent 16px)' }}></div>
              )}

              <div className="z-10 bg-black/60 backdrop-blur-md border border-white/10 rounded-xl p-3 text-center text-white max-w-[220px]">
                <Palette className="h-6 w-6 text-emerald-400 mx-auto mb-1.5" />
                <span className="text-[8.5px] font-mono uppercase text-emerald-400 block font-bold">Class A Sound Absorption</span>
                <b className="text-[10.5px] uppercase font-display block tracking-wide font-black truncate">{muralPattern} Felt Panel</b>
                <span className="text-[7.5px] text-zinc-400 block mt-0.5">Recycled PET fiber backing</span>
              </div>
            </div>

            <p className="text-[9px] font-mono text-zinc-405 text-center mt-3">
              *Microscopic high-temperature laser cut. Group 1 fire safety approved.
            </p>
          </div>
        );

      case 'building-signage':
        return (
          <div className="w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl border border-zinc-800 p-4 font-sans text-left bg-zinc-950 text-zinc-250 relative">
            <div className="flex items-center justify-between border-b border-zinc-850 pb-3 mb-4">
              <div>
                <span className="text-[8.5px] font-mono text-zinc-500 uppercase block">High-elevation active light meter</span>
                <h4 className="text-xs font-display font-black text-white uppercase">SKYLINE AMBIENT SENSORS</h4>
              </div>
              <div className="flex gap-1">
                {(['day', 'overcast', 'night'] as const).map((w) => (
                  <button
                    key={w}
                    onClick={() => setSkylinesWeather(w)}
                    className={`p-1 px-1.5 rounded font-mono text-[8px] font-bold uppercase cursor-pointer border transition-all ${skylineWeather === w ? 'bg-sky-600 text-white border-sky-505' : 'bg-transparent text-zinc-500 border-zinc-800 hover:text-zinc-300'}`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            {/* Skyline visual silhouette with dynamic illuminating lighting dots */}
            <div className="bg-zinc-900 rounded-xl aspect-[16/10] relative overflow-hidden flex items-end justify-center p-4 border border-zinc-850">
              {/* Skyline graphic representation */}
              <div className="absolute inset-0 bg-gradient-to-t from-black to-zinc-850 transition-all duration-700" style={{ opacity: skylineWeather === 'day' ? 0.35 : skylineWeather === 'overcast' ? 0.65 : 1 }}></div>

              {/* Sky back glow lights */}
              {skylineWeather === 'night' && (
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-40 h-40 bg-sky-500/10 rounded-full blur-[40px]"></div>
              )}

              {/* Simulated tower */}
              <div className="z-10 w-28 bg-zinc-950 border border-zinc-800 h-28 rounded-t-lg relative flex flex-col justify-between p-2">
                {/* Simulated illuminated logos */}
                <div className="text-center mt-1">
                  <div className="inline-block p-1 bg-sky-650/15 border border-sky-500/20 rounded shadow-md animate-pulse">
                    <Milestone className="h-4 w-4 mx-auto text-sky-450" />
                  </div>
                  <b className="text-[9px] text-white block font-display tracking-wide uppercase mt-1 leading-none">ORION GROUP</b>
                </div>

                {/* Grid window elements */}
                <div className="grid grid-cols-4 gap-1 p-1 mt-auto">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div 
                      key={i} 
                      className="h-1 rounded-sm transition-all duration-1000" 
                      style={{ 
                        backgroundColor: skylineWeather === 'night' && i % 3 !== 0 
                          ? '#FCD34D' 
                          : skylineWeather === 'overcast' && i % 4 === 1 
                          ? '#FCD34D' 
                          : '#1F2937' 
                      }}
                    ></div>
                  ))}
                </div>
              </div>

              <div className="absolute bottom-2 right-2 text-[7.5px] font-mono text-zinc-500">
                {skylineWeather === 'day' ? 'SENSOR MODE: DIM (ENERGY SAVING)' : skylineWeather === 'overcast' ? 'SENSOR MODE: MEDIUM BOOST' : 'SENSOR MODE: ULTRA BOOST (NIGHT VISION)'}
              </div>
            </div>

            <p className="text-[9px] font-mono text-zinc-450 text-center mt-3">
              Certified cyclonic wind ratings (Region D) space framing backing.
            </p>
          </div>
        );

      case 'pylon-signage':
        return (
          <div className="w-full max-w-sm bg-zinc-50 rounded-2xl overflow-hidden shadow-2xl border border-zinc-200 p-4 font-sans text-left text-zinc-900 relative">
            <div className="border-b border-zinc-200 pb-3 mb-3 flex justify-between items-center">
              <div>
                <span className="text-[8.5px] font-mono text-zinc-400 uppercase font-bold block">Geotechnical Anchors Calculator</span>
                <h4 className="text-xs font-display font-black text-zinc-950 uppercase">FOOTING STRUCTURAL BLUEPRINT</h4>
              </div>
              <Compass className="h-5 w-5 text-indigo-600" />
            </div>

            {/* Select Wind Category */}
            <p className="text-[8.5px] font-mono uppercase text-zinc-500 mb-1.5">Select Wind / Geographic Region:</p>
            <div className="grid grid-cols-3 gap-1.5 mb-4">
              {(['A', 'B', 'C'] as const).map((reg) => (
                <button
                  key={reg}
                  onClick={() => setWindRegion(reg)}
                  className={`px-2 py-1.5 rounded text-[8.5px] font-mono font-bold uppercase cursor-pointer border transition-all ${windRegion === reg ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm' : 'bg-white text-zinc-650 border-zinc-200 hover:border-zinc-350'}`}
                >
                  {reg === 'A' ? 'Region A (Metro)' : reg === 'B' ? 'Region B (Coast)' : 'Region C (Severe)'}
                </button>
              ))}
            </div>

            {/* Footing detail schematic */}
            <div className="bg-zinc-900 text-zinc-300 rounded-xl p-3 border border-zinc-800 text-[10px] font-mono space-y-2.5">
              <span className="text-zinc-500 uppercase block text-[8px]">Footing Depth Requirements (AS3600 Concrete Core):</span>
              <div className="flex justify-between items-center bg-zinc-950 p-2 rounded">
                <span>Calculated Footing Deep:</span>
                <span className="text-emerald-400 font-bold font-display text-sm">{windRegion === 'A' ? '1.2 Metres' : windRegion === 'B' ? '1.8 Metres' : '2.5 Metres'}</span>
              </div>
              <div className="flex justify-between items-center bg-zinc-950 p-2 rounded">
                <span>Steel Cage Spec:</span>
                <span className="text-zinc-200">{windRegion === 'A' ? 'SL82 standard steel mesh' : windRegion === 'B' ? 'N12 reinforced steel bars flex' : 'N16 heavy reinforced tension cage'}</span>
              </div>
              <div className="flex justify-between items-center bg-zinc-950 p-2 rounded">
                <span>Concrete Grade:</span>
                <span className="text-zinc-200">{windRegion === 'A' ? '25 MPa basic concrete' : windRegion === 'B' ? '32 MPa high slump mix' : '40 MPa severe salt-resistant mix'}</span>
              </div>
            </div>

            <p className="text-[9px] font-mono text-zinc-405 text-center mt-3">
              Calculates structural loads to avoid any wind-induced ground slippage.
            </p>
          </div>
        );

      case 'door-signage':
        return (
          <div className="w-full max-w-sm bg-zinc-50 rounded-2xl overflow-hidden shadow-2xl border border-zinc-200 p-4 font-sans text-left text-zinc-905 relative">
            <div className="border-b border-zinc-200 pb-3 mb-4">
              <span className="text-[8.5px] font-mono text-zinc-400 uppercase font-bold block">Physical sliding interlock simulator</span>
              <h4 className="text-xs font-display font-black text-zinc-950 uppercase font-bold text-center">EXECUTIVE BOARDROOM 101</h4>
            </div>

            {/* Status toggle buttons */}
            <div className="grid grid-cols-3 gap-1 mb-4">
              {(['vacant', 'occupied', 'do-not-enter'] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setDoorStatus(st)}
                  className={`px-1 py-1 rounded text-[8.5px] font-mono font-bold uppercase cursor-pointer border transition-all ${doorStatus === st ? 'bg-rose-600 text-white border-rose-600' : 'bg-white text-zinc-650 border-zinc-200 hover:border-zinc-300'}`}
                >
                  {st === 'vacant' ? '🟢 Vacant' : st === 'occupied' ? '🟡 Occupied' : '🔴 Do Not Enter'}
                </button>
              ))}
            </div>

            {/* Virtual Doorplate */}
            <div className="bg-zinc-900 text-zinc-100 rounded-xl p-5 border border-zinc-800 text-center space-y-3 relative overflow-hidden shadow-inner">
              {/* LED occupancy slider strip */}
              <div className="h-2 rounded-full w-full transition-all duration-500" style={{ backgroundColor: doorStatus === 'vacant' ? '#10B981' : doorStatus === 'occupied' ? '#FBBF24' : '#EF4444' }}></div>

              <div>
                <b className="text-[12.5px] uppercase font-display tracking-widest text-zinc-100 block">EXECUTIVE SUITE IA</b>
                <span className="text-[8px] font-mono uppercase text-zinc-400 block tracking-wider mt-1">PRIMARY DECISION ASSEMBLY ROOM</span>
              </div>

              {/* Physical slider plate representation */}
              <div className="rounded-md bg-zinc-800 border border-zinc-700 py-1.5 px-3 flex justify-between items-center">
                <span className="text-[8px] font-mono text-zinc-500">TITANIUM PLATE SLIDER:</span>
                <span className="text-[9.5px] font-mono font-bold tracking-widest uppercase transition-all" style={{ color: doorStatus === 'vacant' ? '#10B981' : doorStatus === 'occupied' ? '#FBBF24' : '#EF4444' }}>
                  {doorStatus === 'vacant' ? 'VACANT ROOM' : doorStatus === 'occupied' ? 'MEETING IN PROG' : 'RESTRICTED ENTRY'}
                </span>
              </div>
            </div>

            <p className="text-[9px] font-mono text-zinc-405 text-center mt-3">
              *Features AS1428 spherical Braille markers for absolute facility safety.
            </p>
          </div>
        );

      case 'maintenance':
      default:
        return (
          <div className="w-full max-w-sm bg-zinc-50 rounded-2xl overflow-hidden shadow-2xl border border-zinc-200 p-4 font-sans text-left text-zinc-900 relative">
            <div className="border-b border-zinc-200 pb-3 mb-4">
              <span className="text-[8.5px] font-mono text-zinc-404 uppercase font-bold block">Signage Cleanliness & Asset integrity checker</span>
              <h4 className="text-xs font-display font-black text-zinc-950 uppercase">ULTRASONIC LUSTRE SCANNER</h4>
            </div>

            <div className="bg-zinc-900 text-zinc-300 rounded-xl p-3 border border-zinc-800 space-y-3">
              <div className="flex justify-between items-center text-[10px] font-mono">
                <span className="text-zinc-400">Sign Enamel cleanliness:</span>
                <span className="text-teal-400 font-bold font-display">{cleanLustre}% (Pristine)</span>
              </div>

              <input 
                type="range" 
                min="20" 
                max="100" 
                step="10" 
                value={cleanLustre}
                onChange={(e) => setCleanLustre(Number(e.target.value))}
                className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-teal-600"
              />

              <div className="border-t border-zinc-850 pt-2 grid grid-cols-2 gap-2 text-[8px] font-mono">
                <div className="bg-zinc-950 p-2 rounded">
                  <span className="text-zinc-500 block">LUMINOSITY BOOST:</span>
                  <span className="text-white font-bold block mt-0.5">{cleanLustre > 70 ? 'Optimal (No light fall)' : 'Lost (Up to -25% lux)'}</span>
                </div>
                <div className="bg-zinc-950 p-2 rounded">
                  <span className="text-zinc-500 block">SURFACE SEAL LAYER:</span>
                  <span className="text-white font-bold block mt-0.5">{cleanLustre > 50 ? 'Silicone Nano Coating' : 'Salt Spray Corrosion risk'}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 p-2.5 bg-zinc-900/40 border border-zinc-800 rounded-lg text-left text-[8.5px] font-mono space-y-1">
              <div className="flex justify-between text-zinc-400">
                <span>DIAGNOSTIC RIGGING:</span>
                <span className="text-teal-400 font-bold">AS3000 SAFETY CLEARED</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>SUPPORT WARRANTY EXTENDED:</span>
                <span className="text-white font-bold">+10 Years (Operational lifespan)</span>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="space-y-24 py-8 animate-fade-in text-zinc-900" id={`specialized-detail-root-${productId}`}>
      
      {/* SECTION 1: HERO PRODUCT SHOWCASE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white rounded-3xl border border-zinc-200 overflow-hidden shadow-sm" id={`hero-${productId}`}>
        {/* Left text column */}
        <div className="lg:col-span-7 p-8 sm:p-12 space-y-6 text-left">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="h-px w-8 bg-blue-600" style={{ backgroundColor: config.accentColor }}></span>
              <span className="text-xs uppercase font-mono tracking-wider font-bold" style={{ color: config.accentColor }}>SOLUTIONS CATALOGUE</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-zinc-950 leading-none">
              {config.title}
            </h2>
            <div className="mt-2 font-mono text-sm tracking-widest font-bold" style={{ color: config.accentColor }}>{config.series}</div>
          </div>

          <div className="space-y-4 text-zinc-700 text-sm leading-relaxed font-sans">
            <p className="font-medium text-base text-zinc-900">
              At Corporate Sign Industries we offer the premium <span className="font-bold underline decoration-2" style={{ textDecorationColor: config.accentColor }}>{config.series}</span>. 
              Engineering custom architectural solutions to secure visual dominance, wayfinding safety, and long compliance guarantees nationwide.
            </p>
            <p>
              Designed and assembled in Australia and constructed with weather-tested anodized alloys, architectural concretes, and dense acrylics.
              Every single product profile is repeatedly stress-tested throughout our local facilities to guarantee it stands over decades of relentless Australian sun, rain, and storms.
            </p>
            <p className="text-xs text-zinc-500 italic">
              Our standard selection line serves only as an illustrative guideline. Numerous tailored configurations can match your exact color codes (PMS/RAL), heritage stone masonry borders, or specific building setbacks.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap gap-4">
            <button 
              onClick={() => setShowBrochureModal(true)}
              className="inline-flex items-center gap-2 text-white px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
              style={{ backgroundColor: config.accentColor }}
            >
              <Download className="h-4 w-4" />
              Download Spec catalogue
            </button>
            <button 
              onClick={() => onContactClick(config.title)}
              className="inline-flex items-center gap-2 border border-zinc-300 hover:border-zinc-800 bg-white text-zinc-850 px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
            >
              Request Specs & Pricing
            </button>
          </div>
        </div>

        {/* Right graphic column with the signature color background and live interactive simulator block */}
        <div className="lg:col-span-5 h-full relative p-8 flex items-center justify-center min-h-[460px]" style={{ backgroundColor: `${config.accentColor}11` }}>
          <div className="absolute top-0 right-0 p-4 font-mono text-[9px] select-none tracking-widest text-zinc-400">
            NATIVE CNC AUSTRALIA WIDE
          </div>

          {/* Interactive Mockup Block Container */}
          <div className="w-full h-full flex items-center justify-center">
            {renderInteractiveMockup()}
          </div>
        </div>
      </div>

      {/* SECTION 2: WHY CHOOSE US? SERVICE REEL */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id={`video-section-${productId}`}>
        {/* Playback Container */}
        <div className="lg:col-span-7 flex flex-col space-y-3 order-2 lg:order-1">
          <div className="rounded-2xl overflow-hidden bg-zinc-950 relative aspect-[16/10] border border-zinc-800 shadow-xl group">
            {/* Real workshop backdrop preview */}
            <img 
              src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800" 
              alt="CSI fabrication workshop" 
              className={`h-full w-full object-cover transition-all duration-1000 ${isVideoPlaying ? 'scale-105 brightness-95' : 'blur-[2px] brightness-75'}`} 
            />

            {/* Play overlay / Video UI */}
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-between p-4 sm:p-6 transition-all">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-650 animate-pulse"></span>
                  <span className="text-[10px] font-mono text-zinc-200 uppercase tracking-widest font-bold">CSI Fabrication Reel</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-350 bg-black/65 px-2.5 py-1 rounded">1080p Ultra-HD</span>
              </div>

              {/* Play symbol button */}
              <div className="my-auto flex justify-center">
                <button 
                  onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                  className="w-14 h-14 rounded-full bg-white text-zinc-950 flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all outline-none border border-white/20 cursor-pointer"
                >
                  {isVideoPlaying ? (
                    <Pause className="h-6 w-6 text-zinc-900 fill-zinc-900 ml-0" />
                  ) : (
                    <Play className="h-6 w-6 text-zinc-900 fill-zinc-900 ml-1" />
                  )}
                </button>
              </div>

              {/* Bottom timeline controls */}
              <div className="space-y-2 bg-black/75 p-3 rounded-lg border border-white/10">
                <div className="w-full bg-zinc-700 h-1.5 rounded-full overflow-hidden cursor-pointer">
                  <div 
                    className="h-full transition-all duration-300"
                    style={{ width: `${(videoProgress / 59) * 100}%`, backgroundColor: config.accentColor }}
                  ></div>
                </div>
                
                <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300">
                  <div className="flex items-center gap-3">
                    <span>0:{videoProgress < 10 ? `0${videoProgress}` : videoProgress}</span>
                    <span>/</span>
                    <span>0:59</span>
                  </div>
                  <div className="font-bold animate-pulse" style={{ color: config.accentColor }}>
                    {isVideoPlaying ? "FABRICATOR PROCESS REEL PLAYING" : "PAUSED"}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="text-[10px] font-mono text-zinc-500 text-left pl-1">
            *Featuring: {config.videoLabel}.
          </p>
        </div>

        {/* Content list block */}
        <div className="lg:col-span-5 text-left space-y-6 order-1 lg:order-2">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest font-bold block" style={{ color: config.accentColor }}>AESTHETIC & CERTIFIED</span>
            <h3 className="font-display text-3xl font-black uppercase text-zinc-950 mt-1">
              PROUDLY HAND-CRAFTED LOCALLY
            </h3>
            <div className="w-12 h-1 mt-3" style={{ backgroundColor: config.accentColor }}></div>
          </div>

          <p className="text-xs text-zinc-650 font-sans leading-relaxed">
            Curious to see what separates CSI from other competitors? Play our 59-second process reel detailing laser routing, micro bead-blasting work, paint cures, and why we are Australia&apos;s leading local signature fabricator.
          </p>

          <div className="space-y-3.5">
            <div className="flex gap-3 items-start">
              <div className="p-1.5 rounded-lg bg-zinc-100 shrink-0" style={{ color: config.accentColor }}>
                <Activity className="h-4 w-4" />
              </div>
              <div>
                <b className="text-xs font-semibold text-zinc-900 block">Ultimate Wind Load Calculation</b>
                <span className="text-[11px] text-zinc-650 block leading-snug">Every structural layout aligns with AS1170.2-2021 codes, built safely to withstand regional coastal gusts.</span>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="p-1.5 rounded-lg bg-zinc-100 shrink-0" style={{ color: config.accentColor }}>
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <b className="text-xs font-semibold text-zinc-900 block">AS3000 Electrical Compliance</b>
                <span className="text-[11px] text-zinc-650 block leading-snug">Integrated safety nodes, overload switches, and certified surge suppressors safeguard continuous operations.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: FEATURED LOCAL PROJECT SCHEMATIC */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-zinc-50 rounded-3xl p-8 sm:p-12 border border-zinc-200" id={`pylon-detail-${productId}`}>
        {/* Left benefits block */}
        <div className="lg:col-span-7 text-left space-y-6">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest font-bold block" style={{ color: config.accentColor }}>PRESTIGE PRESENCE</span>
            <h3 className="font-display text-3xl sm:text-4xl font-black uppercase text-zinc-950 mt-1 leading-tight">
              LANDMARK INSTALLATIONS
            </h3>
            <p className="text-xs text-zinc-650 mt-3 font-sans">
              Deploying solid landmarks at gate arrivals or internal corridors serves as an elite civic beacon to instantly guide approaching visitors.
            </p>
          </div>

          <p className="text-xs text-zinc-700 leading-relaxed font-sans font-medium">
            Our custom architectural product portfolio features extreme material resilience. There are key core reasons why leading corporate organizations invest in CSI:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {[
              { title: "Increased Sightlines", desc: "Crafted layout widths ensure optimal legibility under overcast haze or blinding sun glare." },
              { title: "Vandal Proof Composites", desc: "Heavy mechanical scratchproofing coatings prevent graffiti adherence." },
              { title: "Civic Community Alignment", desc: "Integrates beautifully with structural masonry walls, landscape borders or heritage gates." },
              { title: "Environmental Proof Alloys", desc: "Anodized rust-preventative treatment secures alloy profiles against sea spray erosion." },
              { title: "Safety and Compliance", desc: "Braille details and high Contrast ratios prevent wayfinding layout errors." }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-2.5 items-start">
                <div className="w-5 h-5 rounded-full bg-zinc-200 flex items-center justify-center shrink-0 mt-0.5 text-zinc-805 font-mono text-[9px] font-bold">
                  {idx + 1}
                </div>
                <div>
                  <h5 className="text-xs font-bold text-zinc-900">{item.title}</h5>
                  <p className="text-[11px] text-zinc-650 leading-relaxed mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right pylon sign visual showcase */}
        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-2xl overflow-hidden border border-zinc-205 shadow-md relative bg-white">
            <img 
              src={config.installImg} 
              alt="CSI actual project site" 
              className="w-full aspect-[4/3] object-cover"
            />
            {/* Elegant overlay card detailing featured spot */}
            <div className="p-4 bg-zinc-900 border-t border-zinc-800 text-left flex justify-between items-center text-white">
              <div className="max-w-[80%]">
                <span className="text-[8px] font-mono uppercase block font-bold" style={{ color: config.accentColor }}>Featured Client Spot</span>
                <b className="text-xs font-display uppercase tracking-tight block text-zinc-100 font-bold mt-0.5">{config.installCrest}</b>
                <span className="text-[10px] text-zinc-400 block mt-0.5">{config.installType}</span>
              </div>
              <div className="rounded-full text-white p-2 shrink-0 bg-zinc-800" style={{ color: config.accentColor }}>
                <Award className="h-4 w-4" />
              </div>
            </div>
          </div>
          <p className="text-[10px] font-mono text-zinc-500 text-center">
            *Fully physical site survey, foundation design validation, and professional installation.
          </p>
        </div>
      </div>

      {/* SECTION 4: THE CSI SUPPORT AND WARRANTY PROMISE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id={`promise-section-${productId}`}>
        {/* Left Image column representing active on-site work */}
        <div className="lg:col-span-5 space-y-3 order-2 lg:order-1">
          <div className="rounded-2xl overflow-hidden border border-zinc-200 shadow-md relative bg-white">
            <img 
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800" 
              alt="Signage assembly work" 
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="p-4 bg-zinc-900 border-t border-zinc-800 text-left flex gap-3 items-center text-white">
              <div className="p-2.5 rounded-lg bg-emerald-600/30 text-emerald-500">
                <Check className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[8px] font-mono uppercase text-emerald-500 block font-semibold">Pre-stressed Footing Integrity</span>
                <b className="text-xs font-display uppercase tracking-tight block text-zinc-100 font-bold">Secure Structural Embedment</b>
                <span className="text-[10px] text-zinc-400 block">Poured concrete reinforcement frames</span>
              </div>
            </div>
          </div>
          <p className="text-[10px] font-mono text-zinc-500 text-center">
            *Engineered anchor bolting alignment under rigorous safety checks.
          </p>
        </div>

        {/* Right checklist explaining warranties */}
        <div className="lg:col-span-7 text-left space-y-6 order-1 lg:order-2">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest font-bold block" style={{ color: config.accentColor }}>FABRICATION GUARANTEES</span>
            <h3 className="font-display text-4xl font-black uppercase text-zinc-950 mt-1">
              THE CSI ASSURANCE
            </h3>
            <div className="w-12 h-1 mt-2" style={{ backgroundColor: config.accentColor }}></div>
          </div>

          <div className="space-y-4">
            <p className="text-xs text-zinc-650 leading-relaxed">
              We coordinate your entire project from audit diagrams to final assembly site cleanup. Each item carries our signature Australian support pledges.
            </p>

            <div className="space-y-3">
              {[
                {
                  title: "5 Year Onsite Warranty",
                  detail: "Includes replacement parts, physical technician transport, and scaffolding labor with absolutely no hidden service fees."
                },
                {
                  title: "7 Year Extended Structural Guarantee",
                  detail: "Upgrade options for extra peace of mind. Ensures zero structural anchor sag or frame splitting over coastal wind shifts."
                },
                {
                  title: config.promiseTitle,
                  detail: config.promiseDetail
                },
                {
                  title: "Ongoing Technical Support",
                  detail: "Unlimited telephone and on-demand email consultations for the operational life of your hardware. Expert teams stationed locally in Sydney, Melbourne, Brisbane and Perth."
                }
              ].map((item, i) => (
                <div key={i} className="p-4 bg-zinc-50 hover:bg-zinc-100/60 transition-colors border border-zinc-200 rounded-xl flex gap-3.5 items-start">
                  <div className="rounded-lg bg-emerald-100 p-2 text-emerald-600 shrink-0">
                    <Check className="h-4 w-4" />
                  </div>
                  <div className="space-y-0.5">
                    <h5 className="text-xs font-bold text-zinc-950 tracking-tight uppercase">{item.title}</h5>
                    <p className="text-[11px] text-zinc-650 leading-relaxed font-sans">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 5: DESIGN SOLUTIONS TAB SELECTOR */}
      <div className="bg-zinc-900 text-zinc-100 rounded-3xl p-8 sm:p-12 border border-zinc-800 space-y-8 text-left" id={`design-selector-${productId}`}>
        <div className="max-w-2xl">
          <span className="text-[10px] font-mono uppercase tracking-widest font-bold block" style={{ color: config.accentColor }}>TAILORED DIMENSIONS & MATRIX TIERS</span>
          <h3 className="font-display text-3xl sm:text-4xl font-black uppercase text-white mt-1">
            STANDARD SPECIFICATION CLASSES
          </h3>
          <p className="text-xs text-zinc-400 mt-3 font-sans leading-relaxed">
            Every building layout deserves bespoke visual pacing. Choose our standard dimensions below, or request custom-curved solutions to align with stone pillars, structural grid setbacks, or spatial sightlines.
          </p>
        </div>

        {/* Tab Cards row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {config.choices.map((item) => (
            <div 
              key={item.id}
              onClick={() => setSelectedDesignId(item.id)}
              className={`rounded-2xl p-6 border-2 transition-all cursor-pointer relative flex flex-col justify-between h-full ${selectedDesignId === item.id ? 'bg-zinc-800 border-amber-500 shadow-md' : 'bg-zinc-950/40 border-zinc-850 hover:border-zinc-800'}`}
              style={{ borderColor: selectedDesignId === item.id ? config.accentColor : undefined }}
            >
              {selectedDesignId === item.id && (
                <div className="absolute -top-2.5 left-6 text-zinc-950 text-[8px] font-mono py-0.5 px-3 rounded-full font-bold uppercase tracking-widest" style={{ backgroundColor: config.accentColor, color: '#ffffff' }}>
                  Selected Class
                </div>
              )}
              
              <div className="space-y-4">
                <div className="justify-between flex items-start">
                  <span className="text-[9px] font-mono text-zinc-500 tracking-wider uppercase font-bold">{item.badge}</span>
                  <div className="w-3.5 h-3.5 rounded-full border flex items-center justify-center border-zinc-700">
                    {selectedDesignId === item.id && <div className="w-2 h-2 rounded-full" style={{ backgroundColor: config.accentColor }}></div>}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-display text-base font-bold text-white uppercase">{item.title}</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed mt-2 font-sans font-light">{item.desc}</p>
                </div>
              </div>

              <div className="border-t border-zinc-805/80 pt-4 mt-6 space-y-2 text-[10px] font-mono">
                <div className="flex justify-between">
                  <span className="text-zinc-500">DIMENSIONS:</span>
                  <span className="text-zinc-300 font-semibold">{item.metrics}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">MANUFACTURE:</span>
                  <span className="font-semibold" style={{ color: config.accentColor }}>CNC LASER ALIGNED</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic spec box for selected design */}
        <div className="rounded-2xl bg-zinc-950 p-6 border border-zinc-855 mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h5 className="text-xs font-mono uppercase font-bold flex items-center gap-1.5" style={{ color: config.accentColor }}>
              <Sparkles className="h-4 w-4" />
              Complimentary Draft CAD Blueprints
            </h5>
            <p className="text-xs text-zinc-400 leading-relaxed">
              We provide complimentary scale 3D photo renders overlaid onto your actual facility streetscape photo before structural fabrication starts.
            </p>
          </div>
          <button 
            onClick={() => onContactClick(`${config.title} - ${config.choices.find(c => c.id === selectedDesignId)?.title || 'Custom Design'}`)}
            className="rounded text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer hover:brightness-110"
            style={{ backgroundColor: config.accentColor }}
          >
            Request proposal spec sheet
          </button>
        </div>
      </div>

      {/* SECTION 6: QUICK ACTION CARD GRID */}
      <div className="space-y-12" id={`action-grid-${productId}`}>
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-[10px] font-mono uppercase tracking-widest font-bold block" style={{ color: config.accentColor }}>TAKE ACTIONS NOW</span>
          <h4 className="font-display text-xl sm:text-2xl font-black uppercase text-zinc-900 leading-tight">
            CUSTOMIZABLE DESIGNS ARE AN ILLUSTRATIVE SAMPLE OF WHAT WE FABRICATE
          </h4>
          <p className="text-xs text-zinc-650 font-sans">
            Ready to secure compliant, pristine visual assets for your organization? Select from one of our consultation pathways below:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Enquire */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 hover:border-zinc-400 hover:shadow-lg transition-all flex flex-col justify-between text-left space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl text-zinc-800 flex items-center justify-center bg-zinc-100" style={{ color: config.accentColor }}>
                <FileText className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h5 className="font-display text-lg font-bold text-zinc-950 uppercase">Direct Enquiry</h5>
                <p className="text-xs text-zinc-650 font-sans leading-relaxed">
                  Send us your basic site map coordinates and text desires. We reply with certified wind maps and detailed cost estimation ranges in 24 hours.
                </p>
              </div>
            </div>
            <button 
              onClick={() => onContactClick(`${config.title} Catalogue Project Enquiry`)}
              className="w-full text-center bg-zinc-900 text-white hover:bg-zinc-800 font-display text-xs font-bold py-3.5 px-4 rounded-lg uppercase tracking-wider transition-all cursor-pointer"
            >
              CONTACT US NOW
            </button>
          </div>

          {/* Card 2: Discovery Call */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 hover:border-zinc-400 hover:shadow-lg transition-all flex flex-col justify-between text-left space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl text-blue-600 flex items-center justify-center bg-blue-50">
                <Phone className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h5 className="font-display text-lg font-bold text-zinc-950 uppercase">Book Planning Session</h5>
                <p className="text-xs text-zinc-650 font-sans leading-relaxed">
                  Arrange a brief 10-minute spatial planning screen session with our lead design planners to ensure AS-compliant sightlines.
                </p>
              </div>
            </div>
            <button 
              onClick={onBookCallClick}
              className="w-full text-center bg-zinc-900 text-white hover:bg-zinc-800 font-display text-xs font-bold py-3.5 px-4 rounded-lg uppercase tracking-wider transition-all cursor-pointer"
            >
              BOOK SECURE TIMENEWS
            </button>
          </div>

          {/* Card 3: Brochure */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 hover:border-zinc-400 hover:shadow-lg transition-all flex flex-col justify-between text-left space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl text-emerald-600 flex items-center justify-center bg-emerald-50">
                <Download className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h5 className="font-display text-lg font-bold text-zinc-950 uppercase">Read Product Catalogue</h5>
                <p className="text-xs text-zinc-650 font-sans leading-relaxed">
                  Unlock our complete digital technical spec sheets depicting raw materials testing certificates and soil base concrete anchor specifications.
                </p>
              </div>
            </div>
            <button 
              onClick={() => setShowBrochureModal(true)}
              className="w-full text-center bg-zinc-900 text-white hover:bg-zinc-800 font-display text-xs font-bold py-3.5 px-4 rounded-lg uppercase tracking-wider transition-all cursor-pointer"
            >
              DOWNLOAD SPECBOOK (PDF)
            </button>
          </div>
        </div>
      </div>

      {/* BROCHURE DOWNLOAD MODAL (SIMULATION) */}
      <AnimatePresence>
        {showBrochureModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl p-6 sm:p-8 max-w-md w-full border border-zinc-200 shadow-2xl space-y-6 relative text-left"
            >
              <div className="space-y-2">
                <h4 className="font-display text-xl font-black uppercase text-zinc-950">Receive {config.title} Spec Files</h4>
                <p className="text-xs text-zinc-650 font-sans">
                  Enter your details to instantly receive the high-fidelity 32-page PDF technical specifications and structural base foundation drawings.
                </p>
              </div>

              {downloadSuccess ? (
                <div className="p-8 bg-emerald-100 text-emerald-800 rounded-xl text-center space-y-2">
                  <Check className="h-8 w-8 text-emerald-600 mx-auto animate-bounce" />
                  <h5 className="text-sm font-bold uppercase">Spec Files Link Transferred</h5>
                  <p className="text-[11px] text-emerald-700">Check your email inbox for CSI-{productId}-specification-suite.pdf!</p>
                </div>
              ) : (
                <form onSubmit={handleDownloadSubmit} className="space-y-4">
                  <div>
                    <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block mb-1">Contact Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="e.g. Facilities Director"
                      className="w-full rounded-lg border border-zinc-200 px-3.5 py-2.5 text-xs focus:ring-2 focus:outline-none" 
                      style={{ focusRingColor: config.accentColor }}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block mb-1">Work Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="e.g. facilities@business-park.com.au"
                      className="w-full rounded-lg border border-zinc-250 px-3.5 py-2.5 text-xs focus:ring-2 focus:outline-none" 
                      style={{ focusRingColor: config.accentColor }}
                    />
                  </div>
                  <div className="flex gap-3 justify-end pt-2">
                    <button 
                      type="button"
                      onClick={() => setShowBrochureModal(false)}
                      className="rounded border border-zinc-200 px-4 py-2.5 text-xs font-semibold hover:bg-zinc-100 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className="rounded text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer hover:brightness-110"
                      style={{ backgroundColor: config.accentColor }}
                    >
                      ACCESS FILES DIRECTLY
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
