export interface VideoTestimonial {
  id: string;
  title: string;
  actionText: string;
  actionType: 'video' | 'link';
  image: string;
  videoUrl?: string;
  location?: string;
}

export interface AccordionReview {
  id: string;
  title: string;
  rating: number;
  author: string;
  role: string;
  reviewText: string;
}

export const VIDEO_TESTIMONIALS: VideoTestimonial[] = [
  {
    id: 'vt-cbhs',
    title: "Christian Brothers' High School",
    actionText: 'Learn more',
    actionType: 'link',
    location: 'Lewisham, NSW',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800',
    videoUrl: ''
  },
  {
    id: 'vt-clancy',
    title: 'Clancy Catholic College',
    actionText: 'Watch video',
    actionType: 'video',
    location: 'West Hoxton, NSW',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4'
  },
  {
    id: 'vt-copperfield',
    title: 'Copperfield College',
    actionText: 'Watch video',
    actionType: 'video',
    location: 'Kings Park, VIC',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
  },
  {
    id: 'vt-domremy',
    title: 'Domremy College',
    actionText: 'Watch video',
    actionType: 'video',
    location: 'Five Dock, NSW',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4'
  },
  {
    id: 'vt-sunshine',
    title: 'Sunshine College',
    actionText: 'Learn more',
    actionType: 'link',
    location: 'Sunshine, VIC',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    videoUrl: ''
  }
];

export const ACCORDION_REVIEWS: AccordionReview[] = [
  {
    id: 'ar-actron',
    title: 'ActronAir, Bella Vista NSW',
    rating: 5,
    author: 'Robert Sterling',
    role: 'Facilities Manager',
    reviewText: 'The custom corporate branding pylons CSI designed and installed at our Bella Vista headquarters perfectly match our brand guidelines. Outstanding engineering, zero-fuss council approval process, and extremely durable weather-resistant materials.'
  },
  {
    id: 'ar-adina',
    title: 'Adina Apartment Hotel Sydney, Darling Harbour NSW',
    rating: 5,
    author: 'Clara Edwards',
    role: 'General Manager',
    reviewText: 'Our hotel lobby and external entryways required high-end, elegant finishes. CSI delivered beautiful brushed brass and halo-lighted backlit LED signage that immediately elevates our guest check-in experience and visual prestige.'
  },
  {
    id: 'ar-albion',
    title: 'Albion North Primary School',
    rating: 5,
    author: 'Margaret Vance',
    role: 'School Principal',
    reviewText: 'CSI transformed our campus with highly-visible entrance pylons and color-coded kid-friendly wayfinding directional posts. The staff, students, and parents absolutely love the modern clear-out aesthetic of our administrative pathway.'
  },
  {
    id: 'ar-astris',
    title: 'Astris PME',
    rating: 5,
    author: 'Tim Lockhart',
    role: 'Operations Lead',
    reviewText: 'Extremely professional industrial fabrication. The heavy-gauge exterior corporate branding CSI produced for our facilities is robust, compliant with regional codes, and highly visible to main-road transit routes.'
  },
  {
    id: 'ar-acc-marsden',
    title: 'Australian Christian College, Marsden Park NSW',
    rating: 5,
    author: 'David Davies',
    role: 'Lead Administrator',
    reviewText: 'Fantastic work on our entrance pylons and digital LED notice boards. Updating campus announcements has never been easier, and the design blends beautifully with our historic stone architecture.'
  },
  {
    id: 'ar-acn-parramatta',
    title: 'Australian College of Nursing, Parramatta NSW',
    rating: 5,
    author: 'Helen O\'Connor',
    role: 'Director of Education',
    reviewText: 'Clear, professional wayfinding was paramount for our complex multi-level clinical training facility. The custom metallic directory boards CSI mapped out are highly intuitive, tactile, and aesthetically elegant.'
  },
  {
    id: 'ar-bombala',
    title: 'Bombala High School, Bombala NSW',
    rating: 5,
    author: 'James Wood',
    role: 'Principal Executive',
    reviewText: 'We are delighted with our new electronic noticeboard monument. It provides instantaneous communication for our regional parents and pupils and holds up incredibly well against rural NSW winter extremes.'
  },
  {
    id: 'ar-bruce',
    title: 'Bruce Webster',
    rating: 5,
    author: 'Bruce Webster',
    role: 'Project Controller',
    reviewText: 'Outstanding project management from early sightline design drafts to site crane installation. The building signage solutions CSI provided are built to absolute precision and structural excellence.'
  },
  {
    id: 'ar-calare',
    title: 'Calare Public School, Calare NSW',
    rating: 5,
    author: 'Alistair Miller',
    role: 'Facilities Coordinator',
    reviewText: 'CSI delivered exceptional school directional signs and pedestrian gates boundary badges that have significantly improved safe morning drop-off flows for parents, buses, and children.'
  },
  {
    id: 'ar-cambridge',
    title: 'Cambridge Primary School, Hoppers Crossing VIC',
    rating: 5,
    author: 'Janice Croft',
    role: 'Assistant Principal',
    reviewText: 'The team is highly professional, fast, and extremely responsive. Our school directory sign boards and modular administrative placards look pristine and require zero maintenance.'
  },
  {
    id: 'ar-cherrybrook',
    title: 'Cherrybrook Public School, Cherrybrook NSW',
    rating: 5,
    author: 'Gregory Shaw',
    role: 'Parent Committee Delegate',
    reviewText: 'The high-contrast administrative pathway signs and gorgeous primary entry columns have modernised our historic campus entry points beautifully. It looks fantastic.'
  },
  {
    id: 'ar-concep',
    title: 'Concep, Wetherill Park NSW',
    rating: 5,
    author: 'Marcus Vance',
    role: 'Warehouse Operations Manager',
    reviewText: 'Professional and highly skilled fabrication. They crafted durable warehouse warning guides and front-office signs that withstand heavy commercial environments with ease.'
  },
  {
    id: 'ar-darcy',
    title: 'Darcy Road Public School, Wentworthville NSW',
    rating: 5,
    author: 'Sarah Jenkins',
    role: 'Administrative Director',
    reviewText: 'Outstanding entry monument statement and 100% compliant wayfinding! The custom laser-profiled graphics are visually striking and highly visible from busy roadway paths.'
  },
  {
    id: 'ar-davidson',
    title: 'Davidson High School, Frenchs Forest NSW',
    rating: 5,
    author: 'Peter Sterling',
    role: 'Principal',
    reviewText: 'Our regional parents and students are thrilled with the digital LED message kiosk. It is an amazing way to highlight student sporting and educational achievements in real time.'
  },
  {
    id: 'ar-freshwater',
    title: 'Freshwater State School, Freshwater Cairns QLD',
    rating: 5,
    author: 'Brenda O\'Neill',
    role: 'Campus Caretaker',
    reviewText: 'Even in the intense tropical North Queensland sun and high humidity, the weather-sealed UV-resistant school signs CSI installed look as vibrant and clean as day one.'
  },
  {
    id: 'ar-glen-iris',
    title: 'Glen Iris Primary School',
    rating: 5,
    author: 'Sandra Hughes',
    role: 'Business Manager',
    reviewText: 'High-quality, eye-catching, and incredibly durable signage. The design consultants were amazing to work with throughout the initial visual drafting and 3D modeling.'
  },
  {
    id: 'ar-glenroy',
    title: 'Glenroy College',
    rating: 5,
    author: 'Arthur Pendelton',
    role: 'Principal',
    reviewText: 'Beautiful custom metallic entrance lettering that forms a stunning first impression at our main driveway. Outstanding craftsmanship, highly recommended.'
  },
  {
    id: 'ar-glenwood',
    title: 'Glenwood High School, Glenwood NSW',
    rating: 5,
    author: 'Douglas McInerny',
    role: 'Senior Registrar',
    reviewText: 'Our new wayfinding signage and noticeboards have streamlined school informational nights and parent tours incredibly well. Highly intuitive.'
  },
  {
    id: 'ar-kegworth',
    title: 'Kegworth Public School, Leichhardt NSW',
    rating: 5,
    author: 'Leanne Morris',
    role: 'Primary Principal',
    reviewText: 'We love our new custom-designed school crest and entrance signs. They celebrate our heritage while looking modern, clean, and inviting for young families.'
  },
  {
    id: 'ar-lalor',
    title: 'Lalor Park Public School, Lalor Park NSW',
    rating: 5,
    author: 'Richard Gable',
    role: 'Head of Maintenance',
    reviewText: 'Terrific collaboration. The double-sided path pillars they integrated are robustly anchored, have anti-graffiti finishes, and show high legibility for safety.'
  },
  {
    id: 'ar-landscape',
    title: 'Landscape Solutions, Seven Hills NSW',
    rating: 5,
    author: 'Philip Sterling',
    role: 'Chief Brand Architect',
    reviewText: 'Excellent corporate office sign board. The metallic finishes and crisp laser details represent our professional nature perfectly on the main street facade.'
  },
  {
    id: 'ar-macleod',
    title: 'Macleod College',
    rating: 5,
    author: 'Linda Watson',
    role: 'Principal Board Chair',
    reviewText: 'We commissioned a massive multi-level indoor wayfinding grid. CSI delivered on schedule, with a modular format that lets our facility management adjust slats dynamically.'
  },
  {
    id: 'ar-mentone',
    title: 'Mentone Girls\' Secondary College, Mentone VIC',
    rating: 5,
    author: 'Catherine Sterling',
    role: 'Registrar & Archivist',
    reviewText: 'Outstanding attention to detail on our historic main estate plaques. The solid bronze look is elegant and complements our heritage gardens beautifully. Top class.'
  },
  {
    id: 'ar-milperra',
    title: 'Milperra Public School, Milperra NSW',
    rating: 5,
    author: 'Evelyn Carter',
    role: 'Administrative Manager',
    reviewText: 'Highly recommend the CSI team. Our modular electronic message boards and direction pylons are exactly what our campus needed to modernise our local branding.'
  },
  {
    id: 'ar-mlc',
    title: 'MLC School, Burwood NSW',
    rating: 5,
    author: 'Beatrice Vance',
    role: 'VP School Infrastructure',
    reviewText: 'Fabulous execution on our large performing arts block lettering. The sophisticated halo lighting effect looks stunning during evening music events and open nights.'
  },
  {
    id: 'ar-northern',
    title: 'Northern Sydney Scholastic & Sports Academy, North Narrabeen NSW',
    rating: 5,
    author: 'Jonathan Swift',
    role: 'Sports Director',
    reviewText: 'Rugged outdoor pathway posts that stand up perfectly to coastal winds and salty sea air. Durable, high legibility wayfinding at its absolute finest.'
  },
  {
    id: 'ar-oxley',
    title: 'Oxley High School, Tamworth North NSW',
    rating: 5,
    author: 'Gavin Lockhart',
    role: 'Boarding Administrator',
    reviewText: 'Our regional boarding community enjoys the bright, robust LED notice block at our drop-off roundabout. Exceptional work that serves as a community beacon.'
  },
  {
    id: 'ar-penshurt',
    title: 'Penshurst Presbyterian Church, Penshurst NSW',
    rating: 5,
    author: 'Reverend Thomas Miller',
    role: 'Parish Leader',
    reviewText: 'The quiet, dignified bronze metal plaques we ordered are beautiful and perfectly suited for our quiet community worship entrance. Thank you for the care.'
  },
  {
    id: 'ar-premier',
    title: 'Premier Strata Management, Northmead NSW',
    rating: 5,
    author: 'Donald Vance',
    role: 'Strata Director',
    reviewText: 'CSI has fabricated several building directory signage networks for our high-density sites. They are consistently accurate, professional, and compliant.'
  },
  {
    id: 'ar-queechy',
    title: 'Queechy High School, Nowood TAS',
    rating: 5,
    author: 'Fiona Gallagher',
    role: 'Vice Principal',
    reviewText: 'Outstanding communication and superb interstate delivery. The new campus pathways maps have dramatically simplified orientation for new year-groups.'
  },
  {
    id: 'ar-questas',
    title: 'Questas Corporate, Seven Hills NSW',
    rating: 5,
    author: 'Arthur Dent',
    role: 'Asset Coordinator',
    reviewText: 'Minimalist chrome exterior dimensional lettering that highlights our corporate headquarters entrance beautifully. Extreme precise edges and fantastic quality.'
  },
  {
    id: 'ar-randwick',
    title: 'Randwick Boys\' High School, Randwick NSW',
    rating: 5,
    author: 'Kenneth Clark',
    role: 'Principal Executive',
    reviewText: 'CSI was highly responsive, reliable, and exceeded our school board\'s expectations. The administrative block wayfinding is exceptionally clean, bold, and clear.'
  },
  {
    id: 'ar-richard',
    title: 'Richard Crookes Constructions',
    rating: 5,
    author: 'Jeremy Stone',
    role: 'Project Manager',
    reviewText: 'As a leading commercial builder, we require sign contractors who adhere strictly to strict safety, wind structural codes, and tight deadlines. CSI is our trusted partner.'
  },
  {
    id: 'ar-sans-souci',
    title: 'Sans Souci Public School, San Souci NSW',
    rating: 5,
    author: 'Patricia Miller',
    role: 'Auxiliary President',
    reviewText: 'The colorful, warm entry pillars have added tremendous school spirit and safe routing to our primary front gates. Exceptional school sign service.'
  },
  {
    id: 'ar-shailer',
    title: 'Shailer Park State High School, Shailer Park QLD',
    rating: 5,
    author: 'Victoria Vance',
    role: 'Deputy Principal',
    reviewText: 'We are highly satisfied with our digital message pylon. It streamlines school sports highlights and academic alerts centrally with zero paper or manual effort.'
  },
  {
    id: 'ar-sherbrooke',
    title: 'Sherbrooke Community School, Sassafras VIC',
    rating: 5,
    author: 'Keith Thompson',
    role: 'Caretaker',
    reviewText: 'Beautiful custom timber-framed directional signs that suit our natural leafy environment perfectly. Excellent design eye matching forest regulations.'
  },
  {
    id: 'ar-st-michaels',
    title: 'St Michael\'s Catholic Parish Primary School, Thirroul NSW',
    rating: 5,
    author: 'Deacon John Cole',
    role: 'Facilities Director',
    reviewText: 'Highly legible, elegant signage that helps families navigate parish halls and school classrooms easily. Beautiful finish and very welcoming to visitors.'
  },
  {
    id: 'ar-st-patricks',
    title: 'St Patrick\'s School - Wangaratta VIC',
    rating: 5,
    author: 'Eileen O\'Connor',
    role: 'Office Registrar',
    reviewText: 'Superb service throughout. The pre-draft wayfinding layout audit helped our board optimize student traffic routing before any materials were fabricated.'
  },
  {
    id: 'ar-st-pauls',
    title: 'St Paul\'s Catholic Secondary College, Kempsey, West Kempsey NSW',
    rating: 5,
    author: 'Andrew Sterling',
    role: 'Business Manager',
    reviewText: 'A flawless transition to electronic notice screens. The weather-sealed, vandal-proof casing is incredibly sturdy, dealing easily with high coastal humidity.'
  },
  {
    id: 'ar-sydney-trucks',
    title: 'Sydney Trucks & Machinery Centre, Smeaton Grange NSW',
    rating: 5,
    author: 'Frank Miller',
    role: 'General Manager',
    reviewText: 'Huge, highly visible roadside showroom signs that withstand extreme wind loads. Solid structural engineering and magnificent paint finish quality.'
  },
  {
    id: 'ar-armidale',
    title: 'The Armidale School (TAS)',
    rating: 5,
    author: 'Robert Lockhart',
    role: 'Campus Warden',
    reviewText: 'Our large boarding campus requires highly intuitive navigation. CSI designed a modular, high-contrast pathway plan that is exceptionally clear and AS1428 compliant.'
  },
  {
    id: 'ar-tigerpak',
    title: 'TigerPak Packaging, Marsden Park NSW',
    rating: 5,
    author: 'Winston Reynolds',
    role: 'Safety Manager',
    reviewText: 'Our warehouse dispatch and loading docks are much safer now, thanks to the high-visibility warning and parking bay guides CSI structured and installed.'
  },
  {
    id: 'ar-truganina',
    title: 'Truganina South Primary School',
    rating: 5,
    author: 'Emily Watson',
    role: 'Early Learning Director',
    reviewText: 'The bright, engaging signs for our child-care and reception foyers are absolutely marvelous. Highly visible, friendly, and robustly built against bumps.'
  },
  {
    id: 'ar-turramurra',
    title: 'Turramurra High School, Turramurra NSW',
    rating: 5,
    author: 'Benjamin Scoles',
    role: 'Administrative Deputy',
    reviewText: 'Stunning 3D dimensional lettering on our main administrative block facade. It looks extremely professional, premium and gives high stature to school grounds.'
  },
  {
    id: 'ar-valvoline',
    title: 'Valvoline (Australia) Pty Ltd, Wetherill Park NSW',
    rating: 5,
    author: 'Steven Vance',
    role: 'Distribution Director',
    reviewText: 'Industrial-grade pylon signage that clearly marks our heavy chemical distributor entryway. CSI understands truck access signal specifications perfectly.'
  }
];
