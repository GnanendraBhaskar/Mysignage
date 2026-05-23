export interface IndustryPageSection {
  title: string;
  desc: string;
  image: string;
  align: 'left' | 'right';
}

export interface IndustryPageProject {
  title: string;
  image: string;
}

export interface IndustryPageContent {
  id: string;
  title: string;
  subtitle: string;
  heroTitle: string;
  heroIntro: string[];
  heroImage: string;
  color: string;
  hoverColor: string;
  sections: IndustryPageSection[];
  projects: IndustryPageProject[];
}

export const INDUSTRY_PAGES_DATA: Record<string, IndustryPageContent> = {
  'aged-care': {
    id: 'aged-care',
    title: 'Aged Care Signage',
    subtitle: '— AGED CARE SIGNAGE',
    heroTitle: 'AGED CARE SIGNAGE',
    heroIntro: [
      'In your aged care facility, well-designed signage can be functional whilst also enhancing your overall brand image.',
      'At Corporate Sign Industries, we design and manufacture a wide range of signage tailored to your branding. We will show you how implementing a range of signage can help to remove confusion with visitors and residents, and still create a consistent and cohesive brand image.'
    ],
    heroImage: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=800',
    color: '#D46F3C',
    hoverColor: '#b85a2b',
    sections: [
      {
        title: 'IDENTITY SIGNAGE',
        desc: 'Identity signage features custom designs that align with your overall brand identity. While creating a unique identity and increasing brand recognition, identity signage ensures your brand is visible and prominent.',
        image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      },
      {
        title: 'DIRECTIONAL SIGNAGE',
        desc: "Directional signage is an effective signage solution and not only assists visitors in finding their way but can also help with creating brand consistency. It's essential to include directional signage to easily navigate visitors, carers, and residents to where they need to go and to minimise confusion.",
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
        align: 'right'
      },
      {
        title: 'MAP SIGNAGE',
        desc: 'Map signage can be used for sites where multiple directions are required. Using map signage clearly directs visitors, carers, and residents to find their way around without confusion. Our team at Corporate Sign Industries works with you to create location-specific maps that are clear, concise, and easy to read.',
        image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      },
      {
        title: 'DOOR SIGNAGE',
        desc: 'Well-positioned door signage directs visitors, carers, and residents where they need to go, including restrooms, common lounges, dining rooms, recreational areas, and more. It also contributes to your brand image, ensuring consistency in branding throughout your entire aged care facility.',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800',
        align: 'right'
      },
      {
        title: 'PYLON SIGNAGE',
        desc: 'A pylon sign creates a strong visual marker at your entrance or along main roads, establishing your presence and guiding people to your location. Positioned prominently, these freestanding structures are visible from a distance and work across all environments.',
        image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      }
    ],
    projects: [
      {
        title: 'Adventist Aged Care & Retirement Village',
        image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Royal Freemason Benevolent Society',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Whiddon Group',
        image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  'childcare': {
    id: 'childcare',
    title: 'Childcare Signage',
    subtitle: '— CHILDCARE SIGNAGE',
    heroTitle: 'CHILDCARE SIGNAGE',
    heroIntro: [
      'In modern childcare centres, bright, safe, and engaging signage guides children and provides reassurance to parents during high-traffic drop-off periods.',
      'At Corporate Sign Industries, we fabricate heavy-duty, impact-resistant signage solutions with rounded safety corners, low-VOC finishes, and friendly custom branding that stands out.'
    ],
    heroImage: 'https://images.unsplash.com/photo-1540479859555-17af45c78602?auto=format&fit=crop&q=80&w=800',
    color: '#0D9488',
    hoverColor: '#0f766e',
    sections: [
      {
        title: 'IDENTITY ENTRY PORTALS',
        desc: 'Establish an instant warm welcome with beautiful high-contrast logos on main entry walls. Crafted with kid-friendly themes that put young minds at ease whilst portraying absolute safety and childcare authority.',
        image: 'https://images.unsplash.com/photo-1540479859555-17af45c78602?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      },
      {
        title: 'SAFETY WAYFINDING',
        desc: 'Clear, sensory visual direction tracks specifically positioned at parental eye levels. Helps to streamline active early morning drop-offs and late afternoon checkouts with structured guidance.',
        image: 'https://images.unsplash.com/photo-1507208773393-40090754dd4b?auto=format&fit=crop&q=80&w=800',
        align: 'right'
      },
      {
        title: 'ACTIVITY & PLAY MAPS',
        desc: 'Playful, highly visual playground and classroom directories utilizing bright, recognizable, clean icons. Empowers children and guides external safety inspectors seamlessly.',
        image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      },
      {
        title: 'CLASSROOM DOOR MODULES',
        desc: 'Beautiful modular nursery and preschool door plates. Styled with slide-in acrylic slats, making it simple for educators to change room titles or tutor listings as classes regroup.',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800',
        align: 'right'
      },
      {
        title: 'ENTRANCE PYLON MARKERS',
        desc: 'High-visibility freestanding street pylons finished with scratch-resistant, UV-stabilized baked protective coatings. Delivers a professional external branding presence visible to nearby traffic.',
        image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      }
    ],
    projects: [
      {
        title: 'Green Hills Early Learning Academy',
        image: 'https://images.unsplash.com/photo-1540479859555-17af45c78602?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Little Sprouts Premium Childcare Hub',
        image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Milestones Montessori Centre',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  'church': {
    id: 'church',
    title: 'Church Signage',
    subtitle: '— CHURCH SIGNAGE',
    heroTitle: 'CHURCH SIGNAGE',
    heroIntro: [
      'A welcoming sacred space must guide and integrate first-time visitors with clarity, whilst remaining completely reverent to historical masonry and heritage styling.',
      'Our team crafts beautiful brushed metals, low-impact pylon systems, and premium timber core boards that convey deep warmth, clarity, and structural permanence.'
    ],
    heroImage: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=800',
    color: '#B45309',
    hoverColor: '#92400e',
    sections: [
      {
        title: 'SANCTUARY HERITAGE BRANDING',
        desc: 'Understated metal and natural timber emblem plaques that blend gracefully with legacy architecture, installing without structural compromise to heritage brickwork.',
        image: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      },
      {
        title: 'VISITOR INTEGRATION CHANNELS',
        desc: 'Reassuring external direction pointers which orient newcomers effortlessly toward main pews, Sunday classrooms, nursery halls, and fellowship spaces.',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
        align: 'right'
      },
      {
        title: 'CAMPUS DIRECTORY MAPS',
        desc: 'Highly legible topological site layouts detailing parish boundaries, parish school zones, administrative offices, and community hall accesses.',
        image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      },
      {
        title: 'SACRISTY & FELLOWSHIP DOORS',
        desc: 'Aesthetic, low-contrast modular door plates which maintain uniform, elegant serif or sans-serif typography across counselor rooms and liturgical rooms.',
        image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800',
        align: 'right'
      },
      {
        title: 'PARISH ENTRY MONUMENTS',
        desc: 'Freestanding limestone cores or modern low-profile aluminum monument frames. Engineered for rapid bulletin letters insertion to share sermon programs with neighbors.',
        image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      }
    ],
    projects: [
      {
        title: 'St. Andrews Protestant Sanctuary Heritage',
        image: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Holy Trinity Parish Council',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Grace Redeemer Community Centre',
        image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  'corporate': {
    id: 'corporate',
    title: 'Corporate Signage',
    subtitle: '— CORPORATE SIGNAGE',
    heroTitle: 'CORPORATE SIGNAGE',
    heroIntro: [
      'Establishing prestige and solid organizational authority. High-end corporate physical assets act as the definitive handshake for elite clients and prospective recruits entering your space.',
      'From massive halo-lit Reception LED branding boards to sleek, micro-thin anti-glare frosted safety graphics, Corporate Sign Industries designs, engineers, and deploys workspace statements.'
    ],
    heroImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    color: '#1E3A8A',
    hoverColor: '#1e40af',
    sections: [
      {
        title: 'RECEPTION HERO MONUMENTS',
        desc: 'Transform standard lobby elevator corridors into breathtaking moments. Precision halo-lit LED titanium structures floating off raw slate, stone, or timber wall layers.',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      },
      {
        title: 'EXECUTIVE DIRECTORIES',
        desc: 'Bespoke, multi-level magnetic directory frameworks. Engineered with clean layouts to orient corporate guests across departments while maintaining a clutter-free look.',
        image: 'https://images.unsplash.com/photo-1507208773393-40090754dd4b?auto=format&fit=crop&q=80&w=800',
        align: 'right'
      },
      {
        title: 'BOARDROOM IDENTIFIERS',
        desc: 'Elegant aluminum profile room headers featuring sliders showing if a room is Occupied or Rested, supporting active hot-desk office cultures.',
        image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      },
      {
        title: 'GLASS FROSTING & SAFETY LAWS',
        desc: 'Custom plotted, premium privacy films with bespoke geometric cuts. Ensures beautiful glass partition privacy while meeting statutory glass visibility guidelines.',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800',
        align: 'right'
      },
      {
        title: 'FACADE & SKYLINE LOGOS',
        desc: 'High-elevation external corporate titles. Engineered and tested under extreme storm simulation formulas, ensuring permanent, brilliant city skyline positioning.',
        image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      }
    ],
    projects: [
      {
        title: 'Sterling & Croft Commercial Towers',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Aegis Corporation HQ Reception',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Apex Ventures Tower Level 42',
        image: 'https://images.unsplash.com/photo-1512403754473-2785561399cf?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  'education': {
    id: 'education',
    title: 'Education Signage',
    subtitle: '— EDUCATION SIGNAGE',
    heroTitle: 'EDUCATION SIGNAGE',
    heroIntro: [
      'Guiding thousands of active students, staff, and campus visitors safely across sprawling, historic school grounds requires strategic and robust wayfinding networks.',
      'We excel at engineering monolithic entry monuments, weather-sealed digital LED notification centers, and vibrant color-planned flags that build deep institutional pride.'
    ],
    heroImage: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800',
    color: '#2563EB',
    hoverColor: '#1d4ed8',
    sections: [
      {
        title: 'CAMPUS GATEWAY MONUMENTS',
        desc: 'Heavy, structural steel-reinforced monument pylons projecting school crests, greeting vehicle lines with decades of academic prestige and architectural dominance.',
        image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      },
      {
        title: 'VEHICULAR ZONE FLOWS',
        desc: 'High-visibility external directional posts. Carefully structured to isolate energetic rapid-drop school lanes and bus docks from pedestrian walk-paths.',
        image: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&q=80&w=800',
        align: 'right'
      },
      {
        title: 'RESOURCE BLOCK DIRECTORIES',
        desc: 'Color-planned navigation signs with long-lasting UV-stabilized mappings of science hubs, gymnasiums, and parking rings.',
        image: 'https://images.unsplash.com/photo-1498243691581-b148c5c3ef44?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      },
      {
        title: 'LECTURE STAGE BRAILLE SIGNS',
        desc: 'Tactile and raised sphere room labels mapping to disability accessibility codes (AS1428.1). Built with anti-tamper concealed mechanical fasteners.',
        image: 'https://images.unsplash.com/photo-1527891751199-72252a1a68dd?auto=format&fit=crop&q=80&w=800',
        align: 'right'
      },
      {
        title: 'DIGITAL LED BULLETIN PYLONS',
        desc: 'Weather-hardened electronic message pylons. Integrated with cloud CMS platforms, allowing administrators to update assemblies reminders in real-time.',
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      }
    ],
    projects: [
      {
        title: 'St. Jude Academic Campus Redevelopment',
        image: 'https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Sydney Peninsula Grammar Masterpylon',
        image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Victoria Technical Institute Wayfinding',
        image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  'hotel': {
    id: 'hotel',
    title: 'Hotel Signage',
    subtitle: '— HOTEL SIGNAGE',
    heroTitle: 'HOTEL SIGNAGE',
    heroIntro: [
      'Creating a world-class guest hospitality check-in experience. Premium resort signage should blend as decorative architecture whilst serving as an intuitive guide for weary travelers.',
      'We manufacture premium physical guestroom numericals, boutique lobby scripts, and glowing spa directions using rich brass, copper, wood veneer, and titanium components.'
    ],
    heroImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
    color: '#D46F3C', // Warm clay fits prestige hotel
    hoverColor: '#b85a2b',
    sections: [
      {
        title: 'LOBBY BRAND SIGNATURES',
        desc: 'Sublime, amber halo-lit custom metal emblems floating off marble, concrete, or raw limestone hotel foyer backdrops.',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      },
      {
        title: 'LIFT & LEVEL DIRECTORIES',
        desc: 'Elite metallic slats mapping pool decks, restaurant areas, and lounges with elegant serif typography and micro-lighting enhancements.',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
        align: 'right'
      },
      {
        title: 'RESORT FACILITY MAPS',
        desc: 'Weather-tight architectural directory maps featuring subtle indirect lighting curves, allowing guests to find spa pavilions after twilight.',
        image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      },
      {
        title: 'GUESTROOM ENTRY PLATES',
        desc: 'Low-glare polished numeral plates optioned with back-lit LED indicators which coordinate with in-room "Private" or "Clean" service requests.',
        image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800',
        align: 'right'
      },
      {
        title: 'EXTERNAL SKYLINE ILLUMINATION',
        desc: 'Massive, roof-installed corporate titles serving as clean beacons, engineered to survive coastal wind speeds with high fatigue ratings.',
        image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      }
    ],
    projects: [
      {
        title: 'The Horizon Grand Resort Spa Wayfinding',
        image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Aman Plaza Boutique Hotel Entrance',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'The Peninsula Hotel & Suites Lobby',
        image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  'local-government': {
    id: 'local-government',
    title: 'Local Government Signage',
    subtitle: '— LOCAL GOVERNMENT SIGNAGE',
    heroTitle: 'LOCAL GOVERNMENT SIGNAGE',
    heroIntro: [
      'Providing local councils with weather-sealed municipal boundaries, beach recreation mappings, and playground direction networks designed to survive high-impact public use.',
      'Corporate Sign Industries is NSW & Victoria’s leading civic visual consultant, crafting with high-gauge recycled alloys and anti-graffiti baked enamel coatings.'
    ],
    heroImage: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=800',
    color: '#0284C7',
    hoverColor: '#0369a1',
    sections: [
      {
        title: 'TOWN ENTRY PYRAMIDS',
        desc: 'Corrosion-proof regional threshold pylons displaying council slogans, establishing architectural presence at urban fringes.',
        image: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      },
      {
        title: 'RESERVE & TRAIL NETWORKS',
        desc: 'Topological hiking path markers displaying high-contrast icons, distances, grades, and ecological details on fire-resistant paneling.',
        image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800',
        align: 'right'
      },
      {
        title: 'ACCESSIBLE PUBLIC MATRIX',
        desc: '100% disability compliant council directory boards matching AS1428 standards. Built with physically embossed letters and raised sphere Braille systems.',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      },
      {
        title: 'COMMUNITY CENTRE IDENTIFIERS',
        desc: 'Heavy-duty library and center room door nameplates optioned with modular panel updates, holding up to decades of massive foot traffic.',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800',
        align: 'right'
      },
      {
        title: 'ANTI-GRAFFITI SHIELD COATINGS',
        desc: 'Special high-density baked enamel surfaces. Enables maintenance crews to wash away spray chemicals using basic cold water jets without stripping paints.',
        image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=800',
        align: 'left'
      }
    ],
    projects: [
      {
        title: 'Northern Beaches Council National Walkway',
        image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Monash Shire Council Civic Centre',
        image: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Blacktown Precinct Public Playground Maps',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800'
      }
    ]
  }
};
