export type PageRouteId =
  | 'home'
  | 'team'
  | 'garage'
  | 'racing'
  | 'newsroom'
  | 'identity'
  | 'partners'
  | 'collection';

export interface NavDestination {
  id: PageRouteId;
  index: string;
  label: string;
  koreanSubtitle: string;
  summary: string;
  focalMetric: string;
  previewImage: string;
}

export const ASSETS = {
  heroCar: '/src/assets/images/hero_f1_monolith_car_1796012241696.jpg',
  sideProfileCar: '/src/assets/images/f1_side_profile_studio_1796013399126.jpg',
  garageTopCar: '/src/assets/images/garage_aero_top_view_1796012243299.jpg',
  cockpitMacro: '/src/assets/images/cockpit_steering_halo_macro_1796013405033.jpg',
  nightCircuitAction: '/src/assets/images/seoul_night_circuit_action_1796013404316.jpg',
  wearpackMannequin: '/src/assets/images/nomex_wearpack_studio_mannequin_1796013401120.jpg',
  helmetStudio: '/src/assets/images/helmet_studio_macro_1796012245920.jpg',
  collectionJacket: '/src/assets/images/apparel_collection_jacket_1796012246711.jpg',
  collectionFlatlay: '/src/assets/images/capsule_collection_flatlay_1796013405795.jpg',
} as const;

export const PRIMARY_NAVIGATION: NavDestination[] = [
  {
    id: 'home',
    index: '01',
    label: 'HOME',
    koreanSubtitle: '서막 · Digital Gateway',
    summary: 'Full-bleed wind-tunnel introduction, editorial manifesto spread, and multi-chapter entry points.',
    focalMetric: 'CHASSIS HG-26',
    previewImage: ASSETS.heroCar,
  },
  {
    id: 'team',
    index: '02',
    label: 'THE TEAM',
    koreanSubtitle: '조직 · Drivers & Human Factors',
    summary: 'Driver archetypes #24 and #77, executive engineering structure, Nomex wearpack, and carbon helmet.',
    focalMetric: 'CARS #24 & #77',
    previewImage: ASSETS.wearpackMannequin,
  },
  {
    id: 'garage',
    index: '03',
    label: 'THE GARAGE',
    koreanSubtitle: '격납고 · Technical & Livery Inspector',
    summary: 'Multi-angle studio chassis inspection, aerodynamic hotspots, cockpit telemetry macro, and livery trims.',
    focalMetric: '798.0 KG SPEC',
    previewImage: ASSETS.sideProfileCar,
  },
  {
    id: 'racing',
    index: '04',
    label: 'RACING',
    koreanSubtitle: '레이싱 · Circuit & Telemetry Studies',
    summary: 'Six Grand Prix circuit correlation studies, night street circuit telemetry, and weekend session architecture.',
    focalMetric: '06 CIRCUIT STUDIES',
    previewImage: ASSETS.nightCircuitAction,
  },
  {
    id: 'newsroom',
    index: '05',
    label: 'NEWSROOM',
    koreanSubtitle: '뉴스룸 · Editorial Monograph',
    summary: 'Long-form design essays, aerodynamic correlation dispatches, and high-resolution studio photography plates.',
    focalMetric: 'ISSUE 01 · SEOUL',
    previewImage: ASSETS.cockpitMacro,
  },
  {
    id: 'identity',
    index: '06',
    label: 'BRAND IDENTITY',
    koreanSubtitle: '아이덴티티 · Design System',
    summary: 'Interactive digital brand book covering symbol geometry, typography, pigment calibration, and racing numerals.',
    focalMetric: 'SYSTEM EDITION 1.0',
    previewImage: ASSETS.helmetStudio,
  },
  {
    id: 'partners',
    index: '07',
    label: 'PARTNERS',
    koreanSubtitle: '파트너 · Concept Ecosystem',
    summary: 'Six fictional concept partners mapped across the HG-26 side-profile livery and driver technical equipment.',
    focalMetric: '06 ALLIANCES',
    previewImage: ASSETS.garageTopCar,
  },
  {
    id: 'collection',
    index: '08',
    label: 'COLLECTION',
    koreanSubtitle: '컬렉션 · Technical Capsule',
    summary: '3-layer GORE-TEX paddock storm shells, Cordura ripstop headwear, titanium flasks, and printed monographs.',
    focalMetric: 'CAPSULE 01 · SEOUL',
    previewImage: ASSETS.collectionFlatlay,
  },
];

export interface ConceptPartner {
  id: string;
  index: string;
  name: string;
  tier: string;
  sector: string;
  liveryZone: string;
  suitPlacement: string;
  rationale: string;
  colorTreatment: string;
  pinX: number;
  pinY: number;
}

export const CONCEPT_PARTNERS: ConceptPartner[] = [
  {
    id: 'n-line',
    index: '01',
    name: 'N-Line',
    tier: 'Principal Performance Architecture Partner',
    sector: 'High-Performance Automotive Engineering',
    liveryZone: 'Engine Cover Dorsal Spine & Rear Wing Mainplane',
    suitPlacement: 'Upper Chest Right & Dorsal Yoke',
    rationale:
      'Anchors the high-performance motorsport DNA, translating track-derived thermal and aerodynamic research into the sculpted spine of the HG-26.',
    colorTreatment: 'Baekja Porcelain White wordmark with Hwaseong Vermilion datum edge',
    pinX: 64,
    pinY: 42,
  },
  {
    id: 's-oil',
    index: '02',
    name: 'S-Oil Company',
    tier: 'Technical Fuel & Thermal Fluid Partner',
    sector: 'Next-Generation E-Fuels & Synthetic Lubricants',
    liveryZone: 'Lower Sidepod Undercut & Venturi Floor Skirt',
    suitPlacement: 'Right Sleeve Upper Cuff',
    rationale:
      'Explores 100% sustainable synthetic e-fuel chemistry and low-viscosity thermal lubricants engineered for extreme V6 turbo-hybrid tolerances.',
    colorTreatment: 'Monochrome Off-White lockup over exposed raw autoclave carbon',
    pinX: 54,
    pinY: 63,
  },
  {
    id: 'samsung',
    index: '03',
    name: 'Samsung Group',
    tier: 'Principal Digital & Telemetry Systems Partner',
    sector: 'Cockpit OLED Displays, Sensing & Edge Telemetry',
    liveryZone: 'Primary Sidepod Shoulder & Titanium Halo Arch',
    suitPlacement: 'Upper Chest Left & Helmet Visor Strip',
    rationale:
      'Delivers sunlight-readable high-nit steering wheel OLED displays, optical pit-wall telemetry arrays, and real-time sensor fusion.',
    colorTreatment: 'Crisp Baekja Porcelain White geometric wordmark on Satin Midnight Navy',
    pinX: 48,
    pinY: 51,
  },
  {
    id: 'shinsegae',
    index: '04',
    name: 'Shinsegae International',
    tier: 'Official Design, Hospitality & Apparel Partner',
    sector: 'Contemporary Luxury Retail & Technical Tailoring',
    liveryZone: 'Front Nose Cone Upper Deck & Mirror Stalks',
    suitPlacement: 'Collar Tab Left & Inner Lining Specification Label',
    rationale:
      'Directs the team travel silhouette, architectural paddock hospitality suite concept, and the Capsule 01 technical outerwear collection.',
    colorTreatment: 'Anodized silver-white wordmark aligned with front suspension pick-up points',
    pinX: 29,
    pinY: 53,
  },
  {
    id: 'sk-hynix',
    index: '05',
    name: 'SK Hynix',
    tier: 'Computational Fluid Dynamics & Memory Partner',
    sector: 'High-Bandwidth Semiconductor Memory Systems',
    liveryZone: 'Rear Wing Endplate Exterior & Nose Cone Tip',
    suitPlacement: 'Left Sleeve Upper Cuff',
    rationale:
      'Powers high-throughput CFD aerodynamic simulation clusters and real-time wind-tunnel pressure-tap correlation arrays.',
    colorTreatment: 'Porcelain White stencil lockup with Hwaseong Vermilion micro-datum',
    pinX: 89,
    pinY: 43,
  },
  {
    id: 'kb-financial',
    index: '06',
    name: 'KB Financial Group',
    tier: 'Institutional & Global Operations Partner',
    sector: 'International Financial Infrastructure',
    liveryZone: 'Front Wing Endplate Exterior & Cockpit Surround',
    suitPlacement: 'Belt Line Left & Helmet Chin Guard',
    rationale:
      'Supports global freight logistics governance, capital allocation modeling, and FIA cost-cap engineering compliance.',
    colorTreatment: 'Clean Monochrome Porcelain White typographic lockup',
    pinX: 11,
    pinY: 62,
  },
];

export interface GarageHotspot {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  x: number;
  y: number;
  material: string;
  partnerIntegration: string;
  description: string;
  metrics: { label: string; value: string }[];
}

export const GARAGE_HOTSPOTS: GarageHotspot[] = [
  {
    id: 'front-wing',
    code: 'AERO 01',
    title: 'Four-Element Outwash Front Wing',
    subtitle: 'Hwaseong Vermilion Leading Edge Architecture',
    x: 11,
    y: 62,
    material: 'T1100G High-Modulus Autoclave Carbon Prepreg',
    partnerIntegration: 'KB Financial Group · Endplate Exterior',
    description:
      'Sculpted to push turbulent front-wheel wake outboard while feeding a clean, high-energy boundary layer directly into the primary underfloor Venturi throat.',
    metrics: [
      { label: 'Total Span', value: '2,000 mm' },
      { label: 'Flap Trim Range', value: '±4.5° Quick Adjust' },
      { label: 'Finish', value: 'Raw Twill Carbon & Vermilion Tip' },
    ],
  },
  {
    id: 'cockpit-halo',
    code: 'STRUC 02',
    title: 'Titanium Halo & Cockpit Telemetry Hub',
    subtitle: 'Grade 5 Titanium Core with Carbon Aero Fairing',
    x: 44,
    y: 44,
    material: 'Ti-6Al-4V Aerospace Titanium + Carbon Over-Skin',
    partnerIntegration: 'Samsung Group · Steering OLED & Halo Arch',
    description:
      'Pairs FIA impact absorption with an integrated carbon flow-conditioner that stabilizes airflow entering the dorsal engine intake and houses the custom high-nit telemetry steering display.',
    metrics: [
      { label: 'Static Load Rating', value: '125 kN Vertical' },
      { label: 'Steering Display', value: '1,800-Nit Custom OLED' },
      { label: 'Finish', value: 'Satin Namdaemun Navy' },
    ],
  },
  {
    id: 'sidepod-venturi',
    code: 'THERM 03',
    title: 'Deep-Undercut Sidepod & Venturi Floor',
    subtitle: 'Ground-Effect Suction Tunnel & Vermilion Datum Line',
    x: 55,
    y: 58,
    material: 'Nomex Honeycomb Core + Exposed Raw Carbon Skirt',
    partnerIntegration: 'Samsung Group & S-Oil Company',
    description:
      'A continuous 6 mm Hwaseong Vermilion pinstripe separates the Satin Midnight Navy upper bodywork from the unpainted raw carbon lower floor—saving 1.4 kg of paint weight while visually lowering the car.',
    metrics: [
      { label: 'Ground-Effect Share', value: '64% Total Downforce' },
      { label: 'Mass Saved via Raw Carbon', value: '1.40 kg Paint Reduction' },
      { label: 'Thermal Medium', value: 'S-Oil Dielectric Fluid' },
    ],
  },
  {
    id: 'power-spine',
    code: 'PROP 04',
    title: 'Monolithic Dorsal Engine Cover',
    subtitle: '1.6L V6 Turbo-Hybrid Concept Packaging',
    x: 68,
    y: 42,
    material: 'Ultra-Thin Wall Carbon Composite (0.8 mm min)',
    partnerIntegration: 'N-Line · Dorsal Spine Architecture',
    description:
      'Inspired by contemporary Korean architectural joinery and matte celadon ceramics, the engine cover tapers into a tightly packaged rear cooling exit cannon.',
    metrics: [
      { label: 'Propulsion Concept', value: '1.6L V6 Turbo Hybrid' },
      { label: 'MGU-K Deployment', value: '350 kW Electrical Boost' },
      { label: 'Surface Gloss', value: '18 Gloss Units Satin Navy' },
    ],
  },
  {
    id: 'rear-wing',
    code: 'AERO 05',
    title: 'Low-Drag DRS Rear Wing & Beam Wing',
    subtitle: 'Single Central Pylon & Vortex-Shedding Endplates',
    x: 90,
    y: 44,
    material: 'Monolithic Carbon Fibre with Titanium DRS Actuator',
    partnerIntegration: 'SK Hynix & N-Line',
    description:
      'Works in tandem with the bi-plane lower beam wing to extract high-velocity air from the rear diffuser while shedding drag within 140 milliseconds when DRS activates.',
    metrics: [
      { label: 'DRS Actuation', value: '< 140 ms Hydraulic' },
      { label: 'Peak Velocity Delta', value: '+18.4 km/h With DRS' },
      { label: 'Endplate Finish', value: 'Exposed Matte Carbon' },
    ],
  },
];

export interface NewsArticle {
  id: string;
  issueNumber: string;
  category: 'Design & Identity' | 'Aero & Engineering' | 'Concept Briefs';
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  excerpt: string;
  body: string[];
  keyTakeaways: string[];
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'monolith-livery-philosophy',
    issueNumber: 'ISSUE 01 · ESSAY 01',
    category: 'Design & Identity',
    title: 'Form Follows Force: Why Restraint Outperforms Noise on the Formula 1 Grid',
    subtitle: 'How contemporary Korean industrial design inspired a 60-30-10 livery of Satin Midnight Navy, exposed raw carbon, and a single Vermilion datum line.',
    date: 'November 2026',
    readTime: '5 min read',
    author: 'Editorial Direction Studio · Seoul',
    image: ASSETS.sideProfileCar,
    excerpt:
      'Rather than fragmenting the chassis with chaotic diagonal stripes, the HG-26 treats the Formula 1 car as a single monolithic sculpture.',
    body: [
      'Look across a modern motorsport grid and you will often see visual fragmentation: dozens of clashing sponsor color boxes, arbitrary diagonal slashes, and high-gloss paint that obscures the aerodynamic sculpture beneath.',
      'For the HYUNDAI GROUP FORMULA 1 TEAM concept, our art direction began from zero. Drawing on contemporary Korean industrial design—where dark basalt stone, matte porcelain, and precision-machined metals coexist in quiet tension—we established an uncompromising visual grammar.',
      'Sixty percent of the chassis is finished in Namdaemun Midnight Navy (#0D172A) using an 18-gloss-unit satin clearcoat that catches linear wind-tunnel light strips with velvet depth. Thirty percent remains exposed structural raw carbon fiber across the lower sidepods and Venturi floor, saving 1.4 kilograms of paint mass. The remaining ten percent is a single 6-millimeter Hwaseong Vermilion (#E63222) horizon line that traces the aerodynamic boundary between upper bodywork and ground-effect floor.',
    ],
    keyTakeaways: [
      '1.40 kg mass reduction achieved by leaving the lower Venturi floor and sidepod undercut in raw carbon',
      '18-gloss-unit satin navy pigment engineered specifically for floodlit night street circuits',
      'Unified Baekja Porcelain monochrome typography across all six fictional concept partners',
    ],
  },
  {
    id: 'wind-tunnel-correlation-hg26',
    issueNumber: 'ISSUE 01 · ESSAY 02',
    category: 'Aero & Engineering',
    title: 'Inside the Cockpit & Wind Tunnel: Designing for 350 km/h Clarity',
    subtitle: 'From the titanium halo fairing to the custom 1,800-nit steering wheel telemetry interface.',
    date: 'November 2026',
    readTime: '6 min read',
    author: 'Aerodynamics & Human Factors Group',
    image: ASSETS.cockpitMacro,
    excerpt:
      'At 5G lateral cornering load, a driver has less than 180 milliseconds to read a telemetry alert. Every pixel on the steering wheel follows our typographic grid.',
    body: [
      'A Formula 1 team identity cannot stop at the exterior paintwork. Inside the cockpit of the HG-26, the driver interacts with a high-density digital instrument cluster under extreme vibration and G-load.',
      'Working around our fictional Samsung Group concept alliance, we designed the steering wheel OLED interface using the exact same typographic hierarchy as our digital platform: tabular JetBrains Mono numerals for gear, RPM, brake balance, and delta time, paired with high-contrast color coding.',
      'Externally, the overhead studio plates reveal how the steeply undercut sidepods channel cooling airflow along the coke-bottle rear taper directly over the upper beam wing.',
    ],
    keyTakeaways: [
      'Unified typographic system shared between pit-wall telemetry, steering wheel OLED, and web platform',
      'Triple-fence vortex conditioning at the Venturi floor inlet throat',
      'Integrated dorsal spine cooling exit aligned with the rear suspension pushrod geometry',
    ],
  },
  {
    id: 'protective-architecture-helmet-suit',
    issueNumber: 'ISSUE 01 · ESSAY 03',
    category: 'Design & Identity',
    title: 'Wearable Architecture: The Nomex Racing Suit and Carbon Helmet System',
    subtitle: 'Extending the chassis seam geometry to the fireproof wearpack and autoclave carbon helmet.',
    date: 'October 2026',
    readTime: '4 min read',
    author: 'Human Factors & Apparel Lab',
    image: ASSETS.wearpackMannequin,
    excerpt:
      'Mounted on an architectural torso form, the HG-26 Nomex wearpack replaces heavy embroidered patches with zero-weight heat transfers and vermilion structural piping.',
    body: [
      'In many racing teams, the driver suit is treated as a cluttered billboard disconnected from the industrial design of the car.',
      'Our concept approaches the FIA 8856-2018 fireproof Nomex suit as wearable industrial architecture. Tailored in deep Namdaemun Midnight Navy with matte carbon-charcoal upper yoke and articulation gussets, the suit is structured by razor-thin Hwaseong Vermilion seam piping that maps the ergonomic flex zones of the shoulders, torso, and knees.',
      'Paired with the exposed-carbon helmet shell, the driver becomes a seamless visual continuation of the monocoque when seated inside the halo.',
    ],
    keyTakeaways: [
      'Three-layer breathable Nomex IIIA construction with diamond-quilted thermal regulation zones',
      'Zero-embroidery heat-transfer concept partner marks for reduced weight and maximum breathability',
      'Helmet visor and chin-bar geometry colour-matched to the chassis satin clearcoat',
    ],
  },
  {
    id: 'capsule-01-seoul-paddock',
    issueNumber: 'ISSUE 01 · ESSAY 04',
    category: 'Concept Briefs',
    title: 'Capsule 01 · Seoul: Technical Paddock Outerwear and Archival Objects',
    subtitle: 'Why a modern Formula 1 brand should craft its collection like an architectural design studio.',
    date: 'October 2026',
    readTime: '4 min read',
    author: 'Brand Experience Direction',
    image: ASSETS.collectionFlatlay,
    excerpt:
      'Replacing disposable promotional merchandise with 3-layer GORE-TEX storm shells, sandblasted titanium flasks, and a linen-bound design monograph.',
    body: [
      'Conventional motorsport merchandise relies on loud chest graphics and synthetic prints that feel out of place outside a circuit grandstand.',
      'Co-conceived with our fictional Shinsegae International concept partner, Capsule 01 approaches team gear as enduring design objects. The collection is anchored by a 3-layer waterproof GORE-TEX paddock storm shell with fully taped vermilion seams, a structured Cordura ripstop cap with an anti-glare red under-brim, a CNC-machined Grade 5 titanium thermos flask, and a 240-page debossed linen hardcover monograph.',
    ],
    keyTakeaways: [
      '3-layer waterproof ePTFE storm shell engineered for wet-weather pit-wall duty',
      'Sandblasted Grade 5 titanium flask laser-etched with wind-tunnel specification tables',
      '240-page linen-bound hardcover monograph documenting the complete visual identity exploration',
    ],
  },
];

export interface CircuitConcept {
  round: string;
  name: string;
  location: string;
  country: string;
  type: 'Urban Night Street Concept' | 'Permanent Proving Ground' | 'International Benchmark';
  lengthKm: string;
  corners: number;
  aeroLoad: 'High Downforce' | 'Medium-High Efficiency' | 'Low-Drag Velocity';
  fullThrottlePct: string;
  peakBrakeG: string;
  topSpeedKmh: string;
  keySectorNote: string;
  svgPath: string;
}

export const CIRCUIT_CONCEPTS: CircuitConcept[] = [
  {
    round: 'R01 · CONCEPT',
    name: 'Incheon Songdo Night Street Circuit',
    location: 'Incheon · South Korea',
    country: 'KOR',
    type: 'Urban Night Street Concept',
    lengthKm: '5.412 km',
    corners: 19,
    aeroLoad: 'Medium-High Efficiency',
    fullThrottlePct: '68%',
    peakBrakeG: '5.4 G (Turn 14 Harbor Hairpin)',
    topSpeedKmh: '338 km/h',
    keySectorNote:
      'A fictional floodlit urban street circuit concept threading between Songdo glass towers and the Yellow Sea coastal causeway, combining a 1.15 km sea-breeze straight with heavy carbon-brake hairpin zones.',
    svgPath:
      'M 40 130 L 180 130 Q 210 130 215 100 L 230 50 Q 235 30 260 35 L 330 55 Q 350 65 340 90 L 310 135 Q 300 155 270 155 L 150 155 L 120 185 L 55 185 Q 25 185 30 155 Z',
  },
  {
    round: 'R02 · TEST',
    name: 'Yeongam Aero Correlation Proving Ground',
    location: 'Jeollanam-do · South Korea',
    country: 'KOR',
    type: 'Permanent Proving Ground',
    lengthKm: '5.615 km',
    corners: 18,
    aeroLoad: 'Medium-High Efficiency',
    fullThrottlePct: '65%',
    peakBrakeG: '5.2 G (Turn 3 Entry)',
    topSpeedKmh: '334 km/h',
    keySectorNote:
      'Used in this concept study as the primary baseline circuit for evaluating long-straight DRS stall recovery and rapid direction changes through Sector 2.',
    svgPath:
      'M 35 160 L 240 160 Q 270 160 255 135 L 180 75 Q 165 60 190 45 L 285 45 Q 325 45 330 85 L 330 140 Q 330 175 295 175 L 90 175 Q 40 175 35 160 Z',
  },
  {
    round: 'R03 · BENCHMARK',
    name: 'Suzuka Figure-Eight High-Load Study',
    location: 'Mie Prefecture · Japan',
    country: 'JPN',
    type: 'International Benchmark',
    lengthKm: '5.807 km',
    corners: 18,
    aeroLoad: 'High Downforce',
    fullThrottlePct: '71%',
    peakBrakeG: '4.9 G (Casio Triangle)',
    topSpeedKmh: '326 km/h',
    keySectorNote:
      'The ultimate test of front-axle aerodynamic bite and Venturi floor stability under continuous lateral yaw transitions through the Sector 1 Esses.',
    svgPath:
      'M 40 110 Q 70 50 130 75 T 210 95 Q 250 110 295 65 Q 340 40 345 90 Q 340 145 270 140 L 175 125 Q 115 120 85 160 Q 45 175 40 110 Z',
  },
  {
    round: 'R04 · BENCHMARK',
    name: 'Spa-Francorchamps Ardennes Compression Study',
    location: 'Stavelot · Belgium',
    country: 'BEL',
    type: 'International Benchmark',
    lengthKm: '7.004 km',
    corners: 19,
    aeroLoad: 'Medium-High Efficiency',
    fullThrottlePct: '76%',
    peakBrakeG: '5.5 G (Les Combes)',
    topSpeedKmh: '344 km/h',
    keySectorNote:
      'Evaluates vertical compression tolerances of the titanium skid plank and floor stay architecture through Eau Rouge and Raidillon.',
    svgPath:
      'M 45 155 L 125 65 Q 150 35 195 50 L 315 75 Q 345 90 320 125 L 245 165 Q 210 180 165 155 L 95 175 Q 50 185 45 155 Z',
  },
  {
    round: 'R05 · BENCHMARK',
    name: 'Silverstone High-Energy Lateral Study',
    location: 'Northamptonshire · United Kingdom',
    country: 'GBR',
    type: 'International Benchmark',
    lengthKm: '5.891 km',
    corners: 18,
    aeroLoad: 'High Downforce',
    fullThrottlePct: '78%',
    peakBrakeG: '5.1 G (Vale Chicane)',
    topSpeedKmh: '331 km/h',
    keySectorNote:
      'Simulates sustained 5.2G lateral tire loading through Maggotts, Becketts, and Chapel with crosswind yaw sensitivity telemetry.',
    svgPath:
      'M 65 75 L 185 40 Q 230 35 265 70 L 335 130 Q 345 165 295 175 L 145 175 Q 95 175 75 135 Z',
  },
  {
    round: 'R06 · BENCHMARK',
    name: 'Monza Low-Drag Velocity Configuration',
    location: 'Lombardy · Italy',
    country: 'ITA',
    type: 'International Benchmark',
    lengthKm: '5.793 km',
    corners: 11,
    aeroLoad: 'Low-Drag Velocity',
    fullThrottlePct: '84%',
    peakBrakeG: '5.8 G (Variante del Rettifilo)',
    topSpeedKmh: '356 km/h',
    keySectorNote:
      'Tests the shallow-chord Monza-spec rear wing mainplane and thermal hybrid recovery efficiency at speeds exceeding 350 km/h.',
    svgPath:
      'M 40 145 L 295 145 Q 345 145 335 100 L 310 55 Q 290 35 245 55 L 110 95 Q 55 110 40 145 Z',
  },
];

export interface CollectionItem {
  id: string;
  code: string;
  name: string;
  category: 'Technical Outerwear' | 'Headwear & Accessories' | 'Archival & Scale Objects';
  materialSpec: string;
  colorway: string;
  image: string;
  objectPosition?: string;
  description: string;
  dimensionsOrFit: string;
  partnerCollaborator: string;
}

export const COLLECTION_ITEMS: CollectionItem[] = [
  {
    id: 'paddock-goretex-shell',
    code: 'OBJECT 01 · OUTERWEAR',
    name: 'HG-26 3L GORE-TEX Paddock Storm Shell',
    category: 'Technical Outerwear',
    materialSpec: '3-Layer ePTFE Membrane · 28,000 mm Water Column · Taped Vermilion Seams',
    colorway: 'Namdaemun Midnight Navy / Carbon Black / Hwaseong Vermilion',
    image: ASSETS.collectionJacket,
    objectPosition: 'center center',
    description:
      'Engineered with articulated pit-wall sleeves, laser-perforated underarm vents, and a storm hood calibrated to fit over engineering radio headsets.',
    dimensionsOrFit: 'Architectural Box Fit · Waterproof Matte YKK AquaGuard Zippers',
    partnerCollaborator: 'Shinsegae International Technical Atelier',
  },
  {
    id: 'wind-tunnel-cap',
    code: 'OBJECT 02 · HEADWEAR',
    name: 'Structured Cordura Ripstop Paddock Cap',
    category: 'Headwear & Accessories',
    materialSpec: 'High-Density Cordura Ripstop · Anti-Glare Vermilion Under-Brim',
    colorway: 'Namdaemun Midnight Navy / Hwaseong Vermilion Edge',
    image: ASSETS.collectionFlatlay,
    objectPosition: 'left bottom',
    description:
      'Six-panel low-crown silhouette featuring a micro-grid ripstop shell and a crimson anti-glare under-visor inspired by cockpit glare shields.',
    dimensionsOrFit: 'One Size · Anodized Titanium Rear Webbing Buckle',
    partnerCollaborator: 'Shinsegae International Technical Atelier',
  },
  {
    id: 'brand-identity-monograph',
    code: 'OBJECT 03 · PUBLICATION',
    name: 'MONOLITH: Visual Identity & Engineering Monograph',
    category: 'Archival & Scale Objects',
    materialSpec: '240 Pages · Munken Polar 170gsm Paper · Debossed Linen Hardcover',
    colorway: 'Midnight Navy Linen Cloth / Hwaseong Vermilion Spine',
    image: ASSETS.collectionFlatlay,
    objectPosition: 'right center',
    description:
      'Complete printed documentation of the HYUNDAI GROUP FORMULA 1 TEAM visual identity exploration: grid systems, typography plates, livery studies, and studio photography.',
    dimensionsOrFit: '280 × 340 mm Oversized Archival Folio',
    partnerCollaborator: 'Editorial Direction Studio · Seoul',
  },
  {
    id: 'titanium-telemetry-flask',
    code: 'OBJECT 04 · HARDWARE',
    name: 'Double-Wall Grade 5 Titanium Pit-Wall Flask',
    category: 'Headwear & Accessories',
    materialSpec: 'Sandblasted Ti-6Al-4V Titanium · Knurled Precision Cap',
    colorway: 'Raw Matte Titanium / Laser-Etched Hallmarks',
    image: ASSETS.collectionFlatlay,
    objectPosition: 'center center',
    description:
      'Designed for wind-tunnel correlation sessions and pit-wall endurance briefings, machined from aerospace-grade titanium with a knurled grip ring.',
    dimensionsOrFit: 'Capacity: 500 ml · Mass: 185 g',
    partnerCollaborator: 'N-Line Material Engineering',
  },
  {
    id: 'scale-amalgam-model',
    code: 'OBJECT 05 · SCALE SCULPTURE',
    name: 'HG-26 Wind-Tunnel 1:8 Scale Concept Model',
    category: 'Archival & Scale Objects',
    materialSpec: 'Hand-Laminated Autoclave Carbon & CNC Aluminum · Basalt Plinth',
    colorway: 'Satin Midnight Navy / Raw Carbon Launch Livery',
    image: ASSETS.sideProfileCar,
    objectPosition: 'center center',
    description:
      'Hand-built direct from the HG-26 concept CAD surfaces, mounted on a brushed Korean basalt plinth with an engraved stainless specification plaque.',
    dimensionsOrFit: 'Length: 695 mm · Limited Concept Study Edition',
    partnerCollaborator: 'N-Line Design Prototype Shop',
  },
  {
    id: 'helmet-miniature-study',
    code: 'OBJECT 06 · PROTECTIVE STUDY',
    name: 'Full-Scale Carbon Fiber Helmet Prototype (#24)',
    category: 'Archival & Scale Objects',
    materialSpec: 'Autoclave Twill Carbon Shell · Tinted Iridium Visor',
    colorway: 'Matte Navy / Exposed Twill / Vermilion & Porcelain Joinery Lines',
    image: ASSETS.helmetStudio,
    objectPosition: 'center center',
    description:
      'Exhibition helmet study demonstrating how the exposed carbon crown and vermilion architectural lines align with the HG-26 cockpit surround.',
    dimensionsOrFit: 'FIA 8860-2018 Homologation Shell Geometry · Titanium Plinth',
    partnerCollaborator: 'Human Factors & Apparel Lab',
  },
];
