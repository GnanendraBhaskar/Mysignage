import { IndustryItem, ProductItem, ProjectItem, TestimonialItem, BlogPost, VideoItem, BrochureItem } from './types';

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'aged-care',
    title: 'Aged Care Signage',
    description: 'Safe, premium, high-visibility, and memory-assistive navigation systems crafted with dignity for senior living facilities.',
    iconName: 'Heart',
    image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=800',
    challenges: [
      'Cognitive visual decline',
      'Anxiety caused by complex spatial routing',
      'Adhering to strict disability access codes (AS1428.1)'
    ],
    solutions: [
      'High-contrast color-coded zone schemes',
      'Tactile Braille & Raised Text architectural panels',
      'Custom symbolic icons for immediate recognition'
    ],
    benefits: [
      'Reduces resident spatial anxiety by 42%',
      '100% compliance with Australian accessibility guidelines',
      'Elevated modern hospitality-like atmosphere'
    ]
  },
  {
    id: 'childcare',
    title: 'Childcare Signage',
    description: 'Vibrant, safe, engaging, and structurally robust signage designed for high-density modern childcare centers.',
    iconName: 'Smile',
    image: 'https://images.unsplash.com/photo-1540479859555-17af45c78602?auto=format&fit=crop&q=80&w=800',
    challenges: [
      'Child safety (sharp edges, toxic coatings)',
      'Highly active parents drop-off chaos',
      'Creating playful yet highly professional branding'
    ],
    solutions: [
      'Radiused corners and shatterproof acrylic composites',
      'Clear, bold directional lanes for morning check-ins',
      'Thematic, friendly bespoke character branding'
    ],
    benefits: [
      'Streamlines drop-off & pick-up flows by 30%',
      'Ultra-durable, easy-clean protective layers',
      'Warm and inviting first impression for new families'
    ]
  },
  {
    id: 'church',
    title: 'Church Signage',
    description: 'Elegant, spiritual, and welcoming signage solutions that seamlessly integrate with architectural heritage and sanctuary styling.',
    iconName: 'Sun',
    image: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=800',
    challenges: [
      'Preserving legacy brickwork and timber aesthetics',
      'Welcoming a wide spectrum of first-time visitors',
      'Highlighting multiple community hubs and offices'
    ],
    solutions: [
      'Brushed metal and natural timber core signage',
      'Low-impact external architectural LED pylons',
      'Polished multi-lingual message boards'
    ],
    benefits: [
      'Increases visitor integration and attendance',
      'Blends naturally with architectural historical constraints',
      'Provides flexible community news updates'
    ]
  },
  {
    id: 'corporate',
    title: 'Corporate Signage',
    description: 'Premium enterprise branding, bespoke reception statements, and clean, modern office styling.',
    iconName: 'Briefcase',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    challenges: [
      'Differentiating brand identity in high-rise environments',
      'Dynamic office desk and meeting directory updates',
      'Aligning signage with luxury premium architectural layouts'
    ],
    solutions: [
      'Halo-lit LED brushed stainless titanium custom lettering',
      'Smart digital glass dividers with clean interactive screens',
      'Laser-etched frosted safety graphics'
    ],
    benefits: [
      'Establishes an instantly authoritative enterprise brand',
      'Modernizes the corporate aesthetic for premium talent attraction',
      'Reduces ambient spatial clutter'
    ]
  },
  {
    id: 'education',
    title: 'Education Signage',
    description: 'Innovative wayfinding systems, digital informational hubs, and dynamic campus identities for schools and universities.',
    iconName: 'GraduationCap',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800',
    challenges: [
      'Sprawling campuses with multiple historical stages',
      'Safe pedestrian and rapid vehicle route separation',
      'Communicating daily student events and schedule changes'
    ],
    solutions: [
      'Monolithic double-sided directional pylon networks',
      'Ultra-bright weather-sealed digital LED bulletin screens',
      'Color-planned sports, science, and learning area flags'
    ],
    benefits: [
      'Dramatically reduces student and visitor late arrivals',
      'Ensures rapid emergency evacuation clearance speeds',
      'Enhances campus pride and unified academic spirit'
    ]
  },
  {
    id: 'hotel',
    title: 'Hotel Signage',
    description: 'Luxurious bespoke hotel and resort visual systems designed to embody premium comfort, hospitality, and privacy.',
    iconName: 'Hotel',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
    challenges: [
      'Preserving high-class guest privacy while guiding searchers',
      'Maintaining absolute consistency across thousands of assets',
      'Combining warm lighting with premium typography overlays'
    ],
    solutions: [
      'Hidden warm LED back-lit room plates and lift selectors',
      'Bespoke gold-ion, brass, or blackened steel finishes',
      'Illuminated directional directories detailing bar and spa areas'
    ],
    benefits: [
      'Elevates property value perception instantly',
      'Optimizes guest navigation without relying on staff assistance',
      'Creates beautiful, social-media worthy architectural focus spots'
    ]
  },
  {
    id: 'local-government',
    title: 'Local Government Signage',
    description: 'Civic signage, municipal information, public reserve maps, and community facilities wayfinding systems.',
    iconName: 'Building',
    image: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=800',
    challenges: [
      'Vandalism and extreme weather wear-and-tear',
      'Clear, objective layout standards with accessibility priority',
      'Complex local landscape and walking-trail routing'
    ],
    solutions: [
      'Anti-graffiti baked enamel coatings and heavy-gauge alloys',
      'Highly readable sans-serif layout matrices with audio/tactile options',
      'UV-stabilized digital print overlays of community boundaries'
    ],
    benefits: [
      'Reduces local council maintenance budget by up to 55%',
      'Boosts local tourism and highlights heritage landmarks',
      'Ensures civic pride with beautifully maintained community visual standards'
    ]
  }
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'led-signage',
    title: 'LED Signage',
    description: 'Sleek, high-brightness, kinetic digital visual panels and smart LED architectural highlight layouts.',
    detailedDescription: 'Our industrial-grade smart LED signage integrates seamlessly with building facades and lobbies. Supporting super-fine pixel pitches, remote cloud content dispatch, automated ambient dimming schedules, and solid IP67 weather-sealing for absolute 24/7/365 active operations.',
    iconName: 'Cpu',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800',
    features: [
      'Premium Custom Pixel Pitch ranges (1.2mm - 5.0mm)',
      'Automated smart ambient lighting sensor control',
      'Complete pre-installed control system via Orion Cloud+',
      'Solid-welded high-grade aluminum architectural chassis'
    ],
    specs: [
      { label: 'Brightness', value: 'Up to 6,500 nits' },
      { label: 'Lifespan', value: '100,000 operational hours' },
      { label: 'Compliance', value: 'CE, FCC, Australian Standards C-Tick' },
      { label: 'IP Panel Rating', value: 'IP65 front / IP54 rear' }
    ],
    useCases: [
      'Commercial tower entrance atrium showcases',
      'Aged Care high-contrast reception notification units',
      'Digital roadside pylons and information billboards'
    ],
    mockupInfo: 'An interactive aluminum extrusion profile showing high-density SMD LED matrix plates, heat-sink ventilation tubes, and structural mounting bars.',
    beforeImg: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800', // dull wall
    afterImg: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&q=80&w=800' // premium lit wall
  },
  {
    id: 'wayfinding',
    title: 'Wayfinding Signage',
    description: 'Precision-engineered directional, maps, and directional flow sign structures for large commercial precincts.',
    detailedDescription: 'Wayfinding is more than pointers; it is a communication discipline. Combining architectural layout insights and cognitive behavior strategies, we map a logical journey from property entrances to individual target rooms, styled in beautiful physical components.',
    iconName: 'Compass',
    image: 'https://images.unsplash.com/photo-1507208773393-40090754dd4b?auto=format&fit=crop&q=80&w=800',
    features: [
      'Interchangeable modern modular directory slats',
      'AS1428.1 Braille/Tactile premium composite material cards',
      'Corrosion-resistant marine anodized alloys',
      'Integrated solar accent lighting capabilities'
    ],
    specs: [
      { label: 'Profiles', value: 'Curved, Flat, Monolithic, Projecting' },
      { label: 'Interiors', value: 'Modular acrylic, brushed metals, timber' },
      { label: 'Braille Quality', value: 'Vandall-resistant solid sphere injection' },
      { label: 'Mounting', value: 'Concealed tamper-proof architectural key slots' }
    ],
    useCases: [
      'Multi-level campus hospitals and medical environments',
      'Multi-wing secondary colleges and vocational centers',
      'Premium mixed-use shopping and commercial strips'
    ],
    mockupInfo: 'Exploded blueprint drawing showcasing inner steel skeleton foundation, layered with custom brushed alloy plates and CNC timber framing elements.',
    beforeImg: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=800', // empty hospital corridor
    afterImg: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800' // modern sleek structured layout
  },
  {
    id: 'gate-signage',
    title: 'Gate Signage',
    description: 'Commanding brand statements deployed at vehicle entry gates and main street facade barriers.',
    detailedDescription: 'First contact points define visitor expectations. Our premium gate and entrance sign structures combine elegant, heavy architectural presence with solid impact-tested foundation designs that set an authoritative, premium standard for any business or school gateway.',
    iconName: 'Shield',
    image: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&q=80&w=800',
    features: [
      'Structural steel columns engineered for Australian wind standards (AS1170.2)',
      '3D precision CNC laser-cut premium raised letters',
      'Dual-coat anti-corrosion marine grade primers and powdering',
      'Low-voltage warm architectural top-track floodspotting'
    ],
    specs: [
      { label: 'Foundation Code', value: 'AS3600 Concrete compliance' },
      { label: 'Facing Finishes', value: 'Corten steel rust-lux, Blackened matte alloy, Sandstone' },
      { label: 'Height Range', value: '1.2m - 4.5m freestanding systems' },
      { label: 'Wind Category', value: 'Region A, B, C approved certifications' }
    ],
    useCases: [
      'Childcare entrance main barriers and safety instructions',
      'Premium industrial business park master gateways',
      'Private school main vehicle arrival arches'
    ],
    mockupInfo: 'Interactive model representing dual pillar sandstone and dark graphite alloy gates, featuring floating laser-engraved luxury metal signage.',
    beforeImg: 'https://images.unsplash.com/photo-1508333706533-1ab43ecb1606?auto=format&fit=crop&q=80&w=800', // broken dynamic fence
    afterImg: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&q=80&w=800' // vibrant neon dark stylish gates
  },
  {
    id: 'strategy-workshop',
    title: 'Visual Strategy Workshop',
    description: 'Expert, on-site audits, architectural reviews, and user-experience navigation blueprints.',
    detailedDescription: 'Before placing a single screw, we discover the layout bottlenecks. Our workshop matches your physical building blueprints to user journeys, ensuring optimal sign size calculations, font legibility formulas, and smart code-compliant safety mappings before fabrication.',
    iconName: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&q=80&w=800',
    features: [
      'Direct on-site master architect consult and site mapping',
      'Dynamic digital navigation flow mockup diagrams',
      'Complete legibility distance & font size audit reports',
      'Strict local council planning and DA submission assistance'
    ],
    specs: [
      { label: 'Audit Output', value: 'Interactive PDF blueprint & physical plan chart' },
      { label: 'Consultants', value: 'Senior Visual Strategy Planners & Signage Architects' },
      { label: 'Delivery Time', value: '7 to 10 days post workshop session' },
      { label: 'Inclusions', value: 'Bill of Materials, AS1428 compliance validation' }
    ],
    useCases: [
      'Heritage building retrofitting & modern navigation additions',
      'Local government facility upgrades and reserve planning',
      'Pre-construction planning stages for enterprise head offices'
    ],
    mockupInfo: 'Digital visualization representing heat maps of visitor pedestrian traffic pathways and optimal signage visual sightlines.',
    beforeImg: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800', // empty messy desk brainstorming
    afterImg: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800' // highly polished smart workshop diagram
  },
  {
    id: 'custom-murals',
    title: 'Custom Murals',
    description: 'Hand-painted, CNC-milled, or high-definition textured acoustic wall graphics representing narrative branding.',
    detailedDescription: 'Transform standard blank gypsum board into storytelling opportunities. We design and deliver textured, high-performance acoustic felt murals or high-grade vinyl paneling that speaks your brand vision directly to anyone entering your lobby or boardrooms.',
    iconName: 'Palette',
    image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=800',
    features: [
      'Eco-friendly UV-stabilized zero-VOC waterbase premium inks',
      'Sound dampening acoustic backing textures built-in (0.85 NRC)',
      'Deep custom textured canvas wrapping options',
      'Easily removable or permanently integrated installation layers'
    ],
    specs: [
      { label: 'Acoustic Class', value: 'Class A sound absorption panels' },
      { label: 'Print Detail', value: '1440dpi microscopic fine ink layers' },
      { label: 'Fire Rating', value: 'AS5637 Group 1 fire safety classification' },
      { label: 'Durability', value: 'Scuff and impact resistant polymer overlays' }
    ],
    useCases: [
      'Modern open-plan childcare feature play zones',
      'Premium corporate reception backdrops & luxury boardrooms',
      'High-traffic public university student lounges'
    ],
    mockupInfo: 'Layered rendering of acoustic felt boards with negative space lighting, forming a high-end geometric topography map.',
    beforeImg: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800', // blank gym wall
    afterImg: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800' // vibrant high tech setup
  },
  {
    id: 'building-signage',
    title: 'Building Signage',
    description: 'High-elevation external corporate brand statements engineered for high-altitude wind resistance.',
    detailedDescription: 'Make your mark on the skyline. We handle everything from engineered weight-load structural drawings and helicopter hoisting permits to ultra-bright LED illuminations that keep your corporate identity glowing across the city skyline night after night.',
    iconName: 'Milestone',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
    features: [
      'Lightweight high-rigidity structural space frame backing',
      'Premium Meanwell power supply transformers with surge protection',
      'Tension-fit design for seamless weather expansion states',
      'Fully certified structural engineer signoffs'
    ],
    specs: [
      { label: 'Max Altitude', value: '55+ Storey high-elevation custom installs' },
      { label: 'Chassis Alloys', value: 'Structural aircraft aluminium 6061-T6' },
      { label: 'Illumination', value: 'Edge-to-edge high-intensity 12V LED bars' },
      { label: 'Wind Load', value: 'AS1170.2 cyclonic wind rating' }
    ],
    useCases: [
      'Skyline branding on city center skyscrapers',
      'Sleek structural branding on hotel penthouse levels',
      'Broadside signage for high-velocity roadside factories'
    ],
    mockupInfo: 'Detailed architectural cross-section showing structural bolt patterns, sub-framing, power lines, and side-view weather seals.',
    beforeImg: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&q=80&w=800', // empty concrete exterior
    afterImg: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=800' // beautiful bright premium design
  },
  {
    id: 'pylon-signage',
    title: 'Pylon Signage',
    description: 'Bespoke freestanding roadside pillars, directional columns, and commanding streetscape entries.',
    detailedDescription: 'Capture high-speed traffic attention with a sculptural, monolithic masterpiece. Crafted in premium materials, our heavy-duty pylons represent key community hubs, industrial estates, parks, or retail strip headers, standing resilient over decades of harsh sun and storms.',
    iconName: 'Server',
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=800',
    features: [
      'Dual-post structural steel pile internal cages',
      'Integrated light boxes with quick-access maintenance doors',
      'Toughened modern safety glass or thick brushed composite skins',
      'Full custom architectural stone, timber, or tile bases cladding'
    ],
    specs: [
      { label: 'Foundations', value: 'Deep pier reinforced concrete footing grids' },
      { label: 'Skin Alloys', value: '3mm thick solid laser aluminum plates' },
      { label: 'Height Limit', value: 'Freestanding monoliths up to 12.0m tall' },
      { label: 'Integration', value: 'Can embed programmable electronic price / fuel charts' }
    ],
    useCases: [
      'Business parks tenant directory boards',
      'Elite hotel driveways entryway indicators',
      'Main-road school presentation monument panels'
    ],
    mockupInfo: 'A layered digital rendering showcasing Corten pre-aged steel panels, framing a bright custom 3D acrylic corporate emblem.',
    beforeImg: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=800', // empty field roadside
    afterImg: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&q=80&w=800' // gorgeous glowing modern sculpture landscape
  },
  {
    id: 'door-signage',
    title: 'Door Signage',
    description: 'Precision luxury interior details, room numbering, custom symbols, and office sliding state sliders.',
    detailedDescription: 'The micro details matters. Elevate individual rooms with our modern architectural interior plates, featuring slide-to-indicate "In Use" bars, blind tactile Braille markings, and beautiful magnetic interchangeable namecards suitable for clean premium offices.',
    iconName: 'Layers',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800',
    features: [
      'Sleek magnetic name changeable faceplates',
      'Engraved solid wood cores with brass inlay margins',
      'Anti-reflective, scratchproof matte finish lenses',
      'Rapid install ultra-bond custom adhesive strips backing'
    ],
    specs: [
      { label: 'Plate Sizes', value: 'A6 mini plates up to A4 master sheets' },
      { label: 'Braille Spec', value: 'Unified Braille Code (UBC) official formats' },
      { label: 'Slider slots', value: 'Vacant / Busy or In Meeting sliding states' },
      { label: 'Facing Finishes', value: 'Brushed gold, dark champagne, gunmetal grey' }
    ],
    useCases: [
      'Aged Care spatial navigation and room identification panels',
      'Luxury hotel private rooms door visual accents',
      'Corporate high-rise shared meeting room schedules indicators'
    ],
    mockupInfo: 'Front view rendering representing black-anodized alloy frames with floating champagne-gold titanium plates and clear white 3D raised numbers.',
    beforeImg: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=800', // empty metal door handle
    afterImg: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800' // luxury interior entry setup
  },
  {
    id: 'maintenance',
    title: 'Signage Maintenance',
    description: 'Strategic structural audits, professional ultrasonic cleanups, electrical checks, and LED retrofitting panels.',
    detailedDescription: 'Protect your brand investment. High sun, birds, and sea spray take standard signage lustre away rapidly. Our on-demand and scheduled maintenance programs keep your lights bright, structures certified, alloys clean, and safety standards pristine.',
    iconName: 'Activity',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800',
    features: [
      'Ultrasonic chemical cleaning formulated specifically for polymers',
      'Total electrical safety, insulation and power supply logs',
      'Detailed visual structurally certified audit checks for rust or sag',
      'On-demand responsive 24-hour storm cleanup crews'
    ],
    specs: [
      { label: 'Service intervals', value: 'Quarterly, Bi-annual, or On-Call scheduling' },
      { label: 'Certifications', value: 'WHS white cards, elevated platform licences, high rope access' },
      { label: 'Reporting', value: 'Comprehensive digital photo logs and safety clearances' },
      { label: 'Warranty coverage', value: 'Extends sign lifespan by up to an additional 10 years' }
    ],
    useCases: [
      'Local government coastal tourism shelter signage networks',
      'Shopping center external high-lumens LED structures',
      'University campuses quarterly sign cleanups and route updates'
    ],
    mockupInfo: 'A structured breakdown checklist of visual safety points, structural checks, LED output tests, and environmental wear metrics.',
    beforeImg: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800', // rusted old sign under dust
    afterImg: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800' // clean bright neon vector
  }
];

export { PROJECTS } from './projectsData';

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Eleanor Vance',
    role: 'Director of Facilities',
    company: 'Oakridge Retirement Group',
    rating: 5,
    reviewText: 'Corporate Sign Industries transformed our facility. Their patient cognitive pathway audit opened our eyes to why residents were getting lost. The color-coded zones and Braille tactile integration are flawless and look stunningly premium.',
    category: 'Aged Care & Healthcare',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 't2',
    name: 'Marcus Sterling',
    role: 'Chief Brand Architect',
    company: 'Horizon Apartments & Hotels Group',
    rating: 5,
    reviewText: 'Installing a brand-new sign 42 Storeys high is terrifying on a construction deadline. CSI handled everything with high-grade engineering, council permits, and helicopters. The resulting glowing titanium halo-lit brand represents the peak of luxury Melbourne development.',
    category: 'Commercial Hospitality',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 't3',
    name: 'Dr. Aland Davies',
    role: 'Principal Executive',
    company: 'St. Jude Academic Campus',
    rating: 5,
    reviewText: 'The electronic LED message boards the CSI team built blend beautifully with our 19th-century cathedral architecture. The concrete and bronze finishes look centuries old, yet the digital screens let us command campus bulletins in real-time. Simply amazing work.',
    category: 'Education Sectors',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200'
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: 'hotel-cost',
    title: 'HOW MUCH DOES HOTEL SIGNAGE COST IN AUSTRALIA? (2026 PRICING GUIDE)',
    excerpt: 'Planning a premium hospitality upgrade? Discover precise cost profiles, high-gauge structural specifications, custom metal finishes, and AS1428 compliance indicators.',
    content: 'Hotel branding relies on seamless material consistency and uncompromised quality. Across Australia, hotel and resort owners are upgrading to modern brushed gold, titanium alloys, and backlit LED panels to command premium booking rates. In this comprehensive budgeting guide, we break down standard pricing estimates for massive external entrance pylons, reception identification boards, custom laser-etched door sliders, and pathing systems that stand the test of time.',
    author: 'Tim Goodsell (Sales Director)',
    date: 'May 12, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800',
    category: 'Hotel Signage'
  },
  {
    id: 'hotel-welcome',
    title: "5 SIGNS YOUR HOTEL'S WELCOME IS COSTING YOU BOOKINGS",
    excerpt: 'First impressions are final impressions. From faded outer entrance barriers to poorly aligned pedestrian pillars, avoid these critical check-in visual friction points.',
    content: 'A guest\'s arrival begins far before they reach the reception desk. Faded entry pylons, poor pathway lighting, and confusing basement door directions create immediate subconscious frustration that dampens their overall lodging experience. We analyze five common signage mistakes and how to optimize them to guarantee unforgettable, five-star guest check-in journeys.',
    author: 'James Goodsell (Business Development Director)',
    date: 'May 15, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
    category: 'Hotel Signage'
  },
  {
    id: 'school-budget',
    title: "LEFTOVER SCHOOL BUDGET? HERE'S HOW MUCH NEW SIGNAGE IT COULD BUY",
    excerpt: 'Maximize your educational funding before the financial year ends. Evaluate weather-sealed electronic LEDs, school gate panels, and high-visibility pylon structures.',
    content: 'As the school year draws to its final terms, finance administrators look for high-value physical upgrades that improve pupil safety, boost community pride, and provide long-term visual utility. From robust, low-maintenance entry monuments to modern, programmable digital message boards, discover the exact signage assets you can implement with your remaining budget allocation.',
    author: 'Ben Lockhart (Business Development Manager)',
    date: 'May 19, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800',
    category: 'Education Signage'
  },
  {
    id: 'architect-practices',
    title: 'WHAT ARCHITECTS SHOULD KNOW ABOUT SCHOOL SIGNAGE: 10 BEST PRACTICES',
    excerpt: 'Integrating physical visual systems into early-stage campus plans ensures ultimate pathway compliance, structural durability, and flawless brand integrity.',
    content: 'When designing educational spaces, signage is frequently treated as a secondary priority. However, early visual integration reduces overall physical installation costs and secures 100% compliance with Australian safety standards. We catalog ten best practices for material selections, font legibility formulas, wind loads, and sensory wayfinding layouts.',
    author: 'Chad Edwards (Business Development Manager)',
    date: 'May 20, 2026',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800',
    category: 'Education Signage'
  },
  {
    id: 'signage-maintenance',
    title: 'SIGNAGE MAINTENANCE: HOW DO YOU KEEP YOUR SIGNS LOOKING GREAT?',
    excerpt: 'UV ray fading, bird deposits, and salt spray can easily degrade premium assets. Follow our strategic cleaning and structural inspection cycles.',
    content: 'Exposure to harsh Australian environments takes its toll on exterior physical assets. Regular chemical washdowns, electrical testing, and paint restorations extend monument and electronic LED life by more than ten years. Follow these simple steps and schedule strategic cleanings to keep your school or commercial facade looking pristine.',
    author: 'James Goodsell (Business Development Director)',
    date: 'May 21, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800',
    category: 'Signage Maintenance'
  },
  {
    id: 'wrong-wayfinding',
    title: '10 THINGS PEOPLE GET WRONG ABOUT WAYFINDING SIGNAGE',
    excerpt: 'Wayfinding is way more than simple arrow decals. Read why spatial cognitive maps, high-contrast ratios, and smart layout density are critical.',
    content: 'A common mistake when designing visual direction systems is over-cluttering corridors with too many directions. Professional cognitive design instead values high negative space, physical contrast, and simple zone markers. Learn how to prevent these ten navigation design mistakes.',
    author: 'Gavin Richardson (Head of Spatial Research)',
    date: 'May 22, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1507208773393-40090754dd4b?auto=format&fit=crop&q=80&w=800',
    category: 'Wayfinding Strategy'
  },
  {
    id: 'time-upgrade',
    title: 'TIME FOR AN UPGRADE? ASSESSING CAMPUS FENCE & PERIMETER WELLBEING',
    excerpt: 'Does your campus front look tired or outdated? Discover key physical indicators that it is time to upgrade to modern premium branding.',
    content: 'Your perimeter fencing is a physical barrier, but it also carries your school identity. Upgrading faded visual panels to premium anti-graffiti baked enamel graphics ensures positive local community impressions and high-visibility directions for parents and visitors.',
    author: 'Tim Goodsell (Sales Director)',
    date: 'May 23, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&q=80&w=800',
    category: 'Education Signage'
  },
  {
    id: 'led-p3-p4-p6',
    title: 'P3, P4 OR P6: WHICH LED DIGITAL SIGN IS BEST OUTDOORS?',
    excerpt: 'Selecting the correct pixel pitch is critical for readable messages. Compare pixel density, viewing distances, brightness specs, and weather protection.',
    content: 'Outdoor digital noticeboards require proper consideration of viewing distance and pixel resolution. A P3 sign has a 3mm pitch, best for close-range pedestrian paths, whereas a P6 is optimized for high-speed highway traffic where cars pass by at 80km/h. In this guide, we walk you through finding the perfect LED configuration to make sure you get clear, bright, high-resolution results for your facility layout.',
    author: 'Ben Lockhart (Business Development Manager)',
    date: 'May 24, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800',
    category: 'LED Signage'
  }
];

export const VIDEOS: VideoItem[] = [
  {
    id: 'v1',
    title: 'VISUAL STRATEGY WORKSHOPS',
    description: 'What is a visual strategy workshop? This video shares insights from the team and a testimonial from one of our happy customers.',
    duration: '1:15',
    category: 'Explore',
    thumbnail: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
  },
  {
    id: 'v2',
    title: 'WHY ARE OUR SIGNS MORE EXPENSIVE?',
    description: 'We focus more on what our customers need than what they want. It can be more expensive but it\'s without hidden costs.',
    duration: '1:01',
    category: 'Explore',
    thumbnail: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=600',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4'
  },
  {
    id: 'v3',
    title: 'WHY CHOOSE OUR LED SIGNS',
    description: 'Want to know what sets our digital signs apart from the rest? Watch this video to find out about our process, warranties, and more.',
    duration: '0:59',
    category: 'Explore',
    thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
  },
  {
    id: 'v4',
    title: 'ST PETER\'S COLLEGE, VIC',
    description: 'St Peter\'s College is a Catholic high school located in Cranbourne, Victoria.',
    duration: '4:16',
    category: 'Testimonial',
    thumbnail: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=600',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4'
  },
  {
    id: 'v5',
    title: 'MARNEBEK SCHOOL, VIC',
    description: 'Marnebek School is a specialist school located in Cranbourne, Victoria.',
    duration: '5:38',
    category: 'Testimonial',
    thumbnail: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=600',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
  },
  {
    id: 'v6',
    title: 'DOMREMY COLLEGE, NSW',
    description: 'Domremy College is a Catholic Secondary College in Five Dock, NSW.',
    duration: '3:19',
    category: 'Testimonial',
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4'
  }
];

export const BROCHURES: BrochureItem[] = [
  {
    id: 'br1',
    title: 'Education Project Lookbook',
    fileSize: '8.4 MB',
    pages: 24,
    description: 'Discover our visual representation of innovative signage solutions for the education industry across Australia.',
    category: 'Lookbook',
    downloadCount: 890,
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'br2',
    title: 'Corporate & Healthcare Project Lookbook',
    fileSize: '12.6 MB',
    pages: 32,
    description: 'Discover our visual representation of innovative signage solutions for the corporate and healthcare industries across Australia.',
    category: 'Lookbook',
    downloadCount: 1045,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'br3',
    title: 'Education Brochure',
    fileSize: '4.2 MB',
    pages: 16,
    description: "You may see it every day, but when was the last time you looked at your school's signage? How would people on the outside perceive it? Creative signage sends the right message to parents, staff, students.",
    category: 'Brochure',
    downloadCount: 1540,
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'br4',
    title: 'Corporate Brochure',
    fileSize: '5.1 MB',
    pages: 16,
    description: "Building signs allow your customers to locate you and reinforce your brand. When you invest in striking corporate signage, your location becomes part of the community's mental map of their neighbourhood.",
    category: 'Brochure',
    downloadCount: 1210,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'br5',
    title: 'Childcare Brochure',
    fileSize: '3.5 MB',
    pages: 12,
    description: 'Are you looking for ways to improve your childcare centre signs? We include what to consider when thinking about maintaining a consistent brand.',
    category: 'Brochure',
    downloadCount: 890,
    image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'br6',
    title: 'Hotel Brochure',
    fileSize: '6.8 MB',
    pages: 20,
    description: 'We provide hotel signs that make a welcoming first impression, reinforce brand identity, and guide your guests seamlessly while enhancing every interaction.',
    category: 'Brochure',
    downloadCount: 742,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'br7',
    title: 'Healthcare Brochure',
    fileSize: '4.9 MB',
    pages: 18,
    description: 'We provide clear, functional, and expertly designed signage solutions that cater to the unique needs of healthcare environments.',
    category: 'Brochure',
    downloadCount: 655,
    image: 'https://images.unsplash.com/photo-1507208773393-40090754dd4b?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'br8',
    title: 'Local Government Brochure',
    fileSize: '7.0 MB',
    pages: 22,
    description: 'We provide end-to-end signage solutions tailored for your Local Government or Council by creating accessible and engaging public spaces.',
    category: 'Brochure',
    downloadCount: 420,
    image: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'br9',
    title: 'VSW Brochure',
    fileSize: '3.2 MB',
    pages: 10,
    description: 'A discovery appointment will give you all the answers. We include questions to help you determine whether you need a Visual Strategy Workshop.',
    category: 'Strategy Guide',
    downloadCount: 512,
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'br10',
    title: 'VSW Checklist',
    fileSize: '1.8 MB',
    pages: 4,
    description: 'If you want to upgrade your school signage, this checklist determines the key areas of improvement. Based on your score, we\'ll recommend the best next step.',
    category: 'Checklist',
    downloadCount: 1980,
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'br11',
    title: 'Electra Brochure',
    fileSize: '5.5 MB',
    pages: 14,
    description: 'Electra digital signs are becoming increasingly popular, offering an excellent way to communicate messages, provide information, and promote a dynamic message.',
    category: 'Brochure',
    downloadCount: 1621,
    image: 'https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'br12',
    title: 'Hotel Signage Checklist',
    fileSize: '2.1 MB',
    pages: 6,
    description: 'It\'s easy to overlook signs you pass every day, but their impact can\'t be underestimated. Our hotel signage checklist will help you assess whether your signs are supporting your goals.',
    category: 'Checklist',
    downloadCount: 812,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'br13',
    title: 'Hotel Signage Pricing Guide 2026',
    fileSize: '3.7 MB',
    pages: 12,
    description: 'Indicative investment ranges, package inclusions, and the key factors that impact dynamic signage solutions cost in 2026.',
    category: 'Pricing Guide',
    downloadCount: 943,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=400'
  }
];
