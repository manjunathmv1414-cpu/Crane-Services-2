export const IMAGES = {
  heroLift: '/src/assets/images/hero_structural_lift_1795371181889.jpg',
  machineryMove: '/src/assets/images/industrial_machinery_move_1795371158127.jpg',
  loadingYard: '/src/assets/images/equipment_loading_yard_1795371151553.jpg',
  steelInstall: '/src/assets/images/structural_steel_install_1795371149167.jpg',
  warehouseHandling: '/src/assets/images/factory_warehouse_handling_1795371148376.jpg',
  equipmentRelocation: '/src/assets/images/heavy_equipment_relocation_1795371156274.jpg',
} as const;

export const COMPANY_INFO = {
  brandName: 'Strata Heavy Lift',
  shortName: 'STRATA',
  tagline: 'Engineered Lifting Solutions',
  phoneDisplay: '+1 (555) 014-8200',
  phoneHref: 'tel:+15550148200',
  email: 'enquiries@strataheavylift.com',
  addressLine1: 'Industrial Operations Yard — Unit & Street Address',
  addressLine2: 'Business District, Region & Postal Code (Configurable)',
  operatingHours: 'Project Enquiries: Monday – Saturday, Scheduled Site Dispatch by Arrangement',
};

export interface NavItem {
  label: string;
  path: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Solutions', path: '/services' },
  { label: 'Equipment', path: '/equipment' },
  { label: 'Industries', path: '/industries' },
  { label: 'Projects', path: '/projects' },
  { label: 'Insights', path: '/insights' },
  { label: 'Contact', path: '/contact' },
];

export type ServiceLayoutVariant =
  | 'split-editorial'
  | 'panoramic-band'
  | 'asymmetric-vertical'
  | 'blueprint-split'
  | 'offset-monograph'
  | 'banded-technical'
  | 'dual-frame'
  | 'architectural-grid';

export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  heroIntro: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
  secondaryImage: string;
  imageAlt: string;
  imagePosition: string;
  layoutVariant: ServiceLayoutVariant;
  graphicType:
    | 'construction-hoist'
    | 'machinery-rigging'
    | 'trailer-transfer'
    | 'truss-equilibrium'
    | 'outrigger-relocation'
    | 'span-placement'
    | 'bay-handling'
    | 'anchor-positioning';
  applications: string[];
  considerations: {
    label: string;
    detail: string;
  }[];
  relatedSlugs: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'construction-materials',
    number: '01',
    slug: 'lifting-heavy-construction-materials',
    title: 'Lifting Heavy Construction Materials',
    shortTitle: 'Construction Materials',
    summary:
      'Crane rental support for lifting and positioning heavy construction materials at building sites and development projects.',
    heroIntro:
      'Coordinated crane rental support designed to move structural concrete assemblies, steel bundles, roofing packs, and heavy building components safely from staging zones to elevated work fronts.',
    seoTitle: 'Lifting Heavy Construction Materials | Strata Heavy Lift',
    seoDescription:
      'Professional crane rental services for lifting and positioning heavy construction materials at building sites and commercial development projects.',
    image: IMAGES.heroLift,
    secondaryImage: IMAGES.steelInstall,
    imageAlt: 'Heavy mobile crane lifting a structural steel beam across an active building construction site at dusk',
    imagePosition: 'object-center',
    layoutVariant: 'split-editorial',
    graphicType: 'construction-hoist',
    applications: [
      'Hoisting bundled structural steel, rebar cages, and formwork systems to upper floors',
      'Placing precast concrete panels, lintels, and architectural facade assemblies',
      'Moving heavy MEP packages, rooftop HVAC units, and mechanical plant components',
      'Supporting multi-stage site staging where access corridors are constrained',
    ],
    considerations: [
      {
        label: 'Load Weight & Geometry',
        detail: 'Confirming approximate component weights, dimensions, and designated lifting points prior to crane selection.',
      },
      {
        label: 'Site Ground & Outrigger Footprint',
        detail: 'Evaluating ground bearing conditions, underground services, and available setup area for crane stabilization.',
      },
      {
        label: 'Working Radius & Height',
        detail: 'Reviewing horizontal reach from crane setup position to final placement elevation, including overhead obstructions.',
      },
      {
        label: 'Delivery Sequencing',
        detail: 'Aligning crane schedules with material delivery vehicles to avoid site congestion and double handling.',
      },
    ],
    relatedSlugs: ['installing-structural-components', 'loading-and-unloading-equipment', 'supporting-infrastructure-projects'],
    faqs: [
      {
        question: 'What details help determine the right crane for construction material lifts?',
        answer:
          'Share the heaviest individual load weight, the approximate horizontal distance from where the crane can park to the drop zone, the lift height, and any overhead or site access restrictions.',
      },
      {
        question: 'Can crane support be scheduled around phased material deliveries?',
        answer:
          'Yes. Enquiry and scheduling coordination can be arranged around delivery windows and active site timelines once project details are confirmed.',
      },
    ],
  },
  {
    id: 'industrial-machinery',
    number: '02',
    slug: 'moving-industrial-machinery',
    title: 'Moving Industrial Machinery',
    shortTitle: 'Industrial Machinery',
    summary:
      'Lifting and movement assistance for industrial machinery within factories, manufacturing facilities, and other project locations.',
    heroIntro:
      'Methodical lifting support for hydraulic presses, CNC machining centres, injection moulding units, and heavy production equipment inside active industrial facilities and plant expansions.',
    seoTitle: 'Moving Industrial Machinery | Industrial Crane Rental | Strata Heavy Lift',
    seoDescription:
      'Dedicated crane rental and lifting assistance for moving industrial machinery inside factories, manufacturing plants, and industrial project locations.',
    image: IMAGES.machineryMove,
    secondaryImage: IMAGES.warehouseHandling,
    imageAlt: 'Heavy rigging and crane hook hoisting an industrial manufacturing press inside a high-bay factory floor',
    imagePosition: 'object-center',
    layoutVariant: 'panoramic-band',
    graphicType: 'machinery-rigging',
    applications: [
      'Internal machine transfers during production line reconfiguration or bay expansion',
      'Lifting heavy manufacturing presses, lathes, stamping equipment, and industrial ovens',
      'Coordinating machine extraction through facility roller doors or roof access hatches',
      'Handling sensitive industrial assemblies requiring balanced sling geometry',
    ],
    considerations: [
      {
        label: 'Overhead & Doorway Clearances',
        detail: 'Checking truss heights, overhead pipework, lighting fixtures, and doorway dimensions along the movement route.',
      },
      {
        label: 'Centre of Gravity',
        detail: 'Reviewing machine technical drawings or manufacturer lifting guides to establish balanced attachment points.',
      },
      {
        label: 'Floor Surface Protection',
        detail: 'Assessing concrete slab conditions, floor load limits, and operating space around neighbouring equipment.',
      },
      {
        label: 'Plant Downtime Windows',
        detail: 'Planning lifting windows to coordinate with facility maintenance schedules or planned line shutdowns.',
      },
    ],
    relatedSlugs: ['machinery-installation-and-positioning', 'relocating-heavy-equipment', 'handling-materials-at-factories-and-warehouses'],
    faqs: [
      {
        question: 'Can you assist with machinery lifts inside operational manufacturing plants?',
        answer:
          'Yes. We review internal clearances, access routes, and equipment requirements during project assessment so lifting support fits the facility environment.',
      },
      {
        question: 'Should we provide machinery manuals or weight plates during enquiry?',
        answer:
          'If manufacturer specifications, weight plates, or site photos are available, attaching them to your enquiry helps our team evaluate the lifting arrangement accurately.',
      },
    ],
  },
  {
    id: 'loading-unloading',
    number: '03',
    slug: 'loading-and-unloading-equipment',
    title: 'Loading and Unloading Equipment',
    shortTitle: 'Loading & Unloading',
    summary:
      'Support for loading and unloading heavy equipment, industrial components, and construction materials.',
    heroIntro:
      'Controlled crane transfers between heavy-haul flatbeds, low-loaders, shipping containers, and project laydown yards—keeping transport turnarounds orderly and cargo protected.',
    seoTitle: 'Loading and Unloading Heavy Equipment | Strata Heavy Lift',
    seoDescription:
      'Reliable crane rental support for loading and unloading heavy equipment, industrial components, and construction materials onto transport vehicles.',
    image: IMAGES.loadingYard,
    secondaryImage: IMAGES.equipmentRelocation,
    imageAlt: 'Hydraulic mobile crane loading an industrial turbine assembly onto a multi-axle heavy haul trailer in a clean yard',
    imagePosition: 'object-center',
    layoutVariant: 'asymmetric-vertical',
    graphicType: 'trailer-transfer',
    applications: [
      'Offloading newly delivered plant machinery, generators, and transformers from heavy haulage',
      'Loading fabricated steelwork, industrial skids, and crated machinery for outward dispatch',
      'Transferring oversized construction materials from transport staging to site storage zones',
      'Coordinating tandem or single-hook offloading at yards without permanent overhead cranes',
    ],
    considerations: [
      {
        label: 'Trailer Positioning & Swing Path',
        detail: 'Confirming vehicle approach lanes so transport trailers can align cleanly within the crane working radius.',
      },
      {
        label: 'Packaging & Lifting Lugs',
        detail: 'Identifying whether loads are crated, skid-mounted, or equipped with engineered lifting lugs prior to arrival.',
      },
      {
        label: 'Dispatch & Arrival Timing',
        detail: 'Coordinating crane arrival with haulage schedules to streamline loading bay turnaround.',
      },
      {
        label: 'Surface Levelness',
        detail: 'Ensuring firm, level staging ground for both the transport trailer and crane outriggers.',
      },
    ],
    relatedSlugs: ['relocating-heavy-equipment', 'handling-materials-at-factories-and-warehouses', 'lifting-heavy-construction-materials'],
    faqs: [
      {
        question: 'Do you assist with both offloading inbound deliveries and loading outbound equipment?',
        answer:
          'Yes. We provide crane rental support for offloading arriving heavy cargo as well as loading machinery and industrial components onto outward transport.',
      },
      {
        question: 'What if the transport delivery window shifts?',
        answer:
          'Clear communication during scheduling coordination helps accommodate transport timing updates wherever project schedules allow.',
      },
    ],
  },
  {
    id: 'structural-components',
    number: '04',
    slug: 'installing-structural-components',
    title: 'Installing Structural Components',
    shortTitle: 'Structural Components',
    summary:
      'Lifting and positioning assistance for structural steel, large construction elements, and other structural components.',
    heroIntro:
      'Steady hook control and coordinated placement support for long-span steel trusses, architectural columns, precast structural beams, and modular framing assemblies.',
    seoTitle: 'Installing Structural Components | Crane Rental Services | Strata Heavy Lift',
    seoDescription:
      'Crane rental and precision positioning assistance for installing structural steel trusses, beams, columns, and heavy architectural elements.',
    image: IMAGES.steelInstall,
    secondaryImage: IMAGES.heroLift,
    imageAlt: 'Crane hook and spreader beam hoisting a large structural steel truss onto a multi-storey steel building frame',
    imagePosition: 'object-top',
    layoutVariant: 'blueprint-split',
    graphicType: 'truss-equilibrium',
    applications: [
      'Erecting primary structural steel columns, rafters, and long-span roof trusses',
      'Positioning heavy stair cores, mezzanine decks, and prefabricated steel frames',
      'Holding structural assemblies steadily during bolting, welding, and alignment checks',
      'Placing architectural glazing frames, canopy structures, and modular building units',
    ],
    considerations: [
      {
        label: 'Spreader & Rigging Balance',
        detail: 'Reviewing component span length and deflection points to plan appropriate sling angles and spreader arrangements.',
      },
      {
        label: 'Elevation & Boom Clearance',
        detail: 'Checking boom angle clearance against adjacent structures, parapets, and erected steelwork.',
      },
      {
        label: 'Environmental Conditions',
        detail: 'Accounting for wind exposure on broad-surface structural panels and long-span steel sections.',
      },
      {
        label: 'Crew Communication Protocol',
        detail: 'Coordinating closely with site structural erectors and steelwork teams during hold-and-bolt phases.',
      },
    ],
    relatedSlugs: ['lifting-heavy-construction-materials', 'supporting-infrastructure-projects', 'machinery-installation-and-positioning'],
    faqs: [
      {
        question: 'Can the crane hold structural steel components while our crew bolts them in place?',
        answer:
          'Yes. Lifting arrangements for structural installation account for controlled positioning and steady holding periods while your structural team secures connections.',
      },
      {
        question: 'What site information is needed for structural steel lifting?',
        answer:
          'Provide member weights, spans, installation elevations, crane setup locations, and the sequence of erection so equipment suitability can be assessed.',
      },
    ],
  },
  {
    id: 'heavy-equipment-relocation',
    number: '05',
    slug: 'relocating-heavy-equipment',
    title: 'Relocating Heavy Equipment',
    shortTitle: 'Equipment Relocation',
    summary:
      'Crane rental support for relocating heavy equipment and machinery requiring specialised lifting and positioning.',
    heroIntro:
      'Structured lifting support for moving major plant assets—chillers, standby power units, process vessels, and heavy industrial equipment—between positions on site or across facility phases.',
    seoTitle: 'Relocating Heavy Equipment | Heavy Lifting Solutions | Strata Heavy Lift',
    seoDescription:
      'Specialised crane rental support for relocating heavy industrial equipment, plant machinery, chillers, and heavy mechanical assets.',
    image: IMAGES.equipmentRelocation,
    secondaryImage: IMAGES.loadingYard,
    imageAlt: 'Hydraulic crane deployed on steel outrigger spreader pads hoisting an industrial chiller unit beside a facility',
    imagePosition: 'object-center',
    layoutVariant: 'offset-monograph',
    graphicType: 'outrigger-relocation',
    applications: [
      'Relocating industrial chillers, cooling towers, boilers, and standby generators',
      'Moving heavy workshop equipment and fabrication machinery between plant zones',
      'Lifting legacy plant assets out of service bays during facility upgrades',
      'Coordinating multi-point lifting for equipment transitions onto transport skids',
    ],
    considerations: [
      {
        label: 'Decommissioning Readiness',
        detail: 'Confirming utilities, pipework, and anchor bolts are disconnected and cleared prior to lifting operations.',
      },
      {
        label: 'Pick-and-Set Path Verification',
        detail: 'Inspecting both the origin lift zone and destination pad for obstructions and bearing capacity.',
      },
      {
        label: 'Asymmetric Load Distribution',
        detail: 'Accounting for uneven internal weights in compressors, vessels, or multi-module assemblies.',
      },
      {
        label: 'Staging & Sequencing',
        detail: 'Aligning lift schedules with electrical, mechanical, and civil teams managing handover.',
      },
    ],
    relatedSlugs: ['moving-industrial-machinery', 'loading-and-unloading-equipment', 'machinery-installation-and-positioning'],
    faqs: [
      {
        question: 'Can you support relocating equipment from one section of an industrial site to another?',
        answer:
          'Yes. We assess both the extraction area and destination placement zone to coordinate appropriate crane setup and lifting support.',
      },
      {
        question: 'Do we need to prepare the destination pad before the crane arrives?',
        answer:
          'Yes. Foundations, anchor points, and access clearance at both origin and destination should be confirmed prior to the scheduled lift date.',
      },
    ],
  },
  {
    id: 'infrastructure-projects',
    number: '06',
    slug: 'supporting-infrastructure-projects',
    title: 'Supporting Infrastructure Projects',
    shortTitle: 'Infrastructure Support',
    summary:
      'Heavy lifting and crane rental assistance for infrastructure development and engineering projects.',
    heroIntro:
      'Dependable crane rental support aligned with civil engineering workflows, utility installations, transit corridors, bridge works, and large-scale public and commercial infrastructure.',
    seoTitle: 'Crane Rental for Infrastructure Projects | Strata Heavy Lift',
    seoDescription:
      'Heavy lifting and crane rental assistance for civil infrastructure development, utility installations, structural crossings, and engineering projects.',
    image: IMAGES.heroLift,
    secondaryImage: IMAGES.loadingYard,
    imageAlt: 'Heavy crane operating at dusk hoisting structural infrastructure framing at a large engineering project site',
    imagePosition: 'object-right',
    layoutVariant: 'banded-technical',
    graphicType: 'span-placement',
    applications: [
      'Placing heavy precast culverts, bridge components, and utility chambers',
      'Lifting civil engineering plant, shoring boxes, piling accessories, and pump units',
      'Supporting substation, water treatment, and municipal infrastructure builds',
      'Assisting EPC contractors with phased heavy component installations',
    ],
    considerations: [
      {
        label: 'Corridor & Traffic Interface',
        detail: 'Planning crane positioning within defined civil work zones, access roads, and traffic management boundaries.',
      },
      {
        label: 'Ground Bearing & Civil Prep',
        detail: 'Coordinating ground preparation, mats, or hardstand areas with site civil engineers.',
      },
      {
        label: 'Multi-Stage Engineering Windows',
        detail: 'Aligning lifting operations with civil pours, road closures, or utility cutover windows.',
      },
      {
        label: 'Documentation & Coordination',
        detail: 'Maintaining transparent pre-lift communication with project engineers and site supervisors.',
      },
    ],
    relatedSlugs: ['installing-structural-components', 'lifting-heavy-construction-materials', 'loading-and-unloading-equipment'],
    faqs: [
      {
        question: 'How early should we discuss crane support for an infrastructure phase?',
        answer:
          'Early discussion during project planning helps align site hardstand preparation, access routes, and equipment availability with civil milestones.',
      },
      {
        question: 'Can you coordinate with our project engineers during requirement assessment?',
        answer:
          'Yes. We welcome engineering drawings, site layouts, and load schedules during the enquiry and assessment stage.',
      },
    ],
  },
  {
    id: 'factories-warehouses',
    number: '07',
    slug: 'handling-materials-at-factories-and-warehouses',
    title: 'Handling Materials at Factories and Warehouses',
    shortTitle: 'Factories & Warehouses',
    summary:
      'Material handling support for industrial facilities, factories, warehouses, and storage environments.',
    heroIntro:
      'Adaptable lifting support for heavy steel fabrications, raw material stock, crated industrial goods, and oversized assemblies inside warehousing, fabrication halls, and distribution facilities.',
    seoTitle: 'Factory & Warehouse Material Handling Cranes | Strata Heavy Lift',
    seoDescription:
      'Industrial crane rental and material handling support for factories, fabrication bays, warehouses, and heavy storage facilities.',
    image: IMAGES.warehouseHandling,
    secondaryImage: IMAGES.machineryMove,
    imageAlt: 'Heavy fabricated steel truss lifted cleanly inside a spacious modern warehouse and fabrication facility',
    imagePosition: 'object-center',
    layoutVariant: 'dual-frame',
    graphicType: 'bay-handling',
    applications: [
      'Moving heavy fabricated steel structures, assemblies, and raw metal stock within yards and halls',
      'Handling oversized crates and heavy warehouse inventory exceeding standard forklift limits',
      'Supporting loading bay marshalling, container devanning, and internal staging',
      'Assisting facility maintenance teams with overhead component handling',
    ],
    considerations: [
      {
        label: 'Aisle Width & Turning Envelope',
        detail: 'Reviewing warehouse aisle spacing, racking setbacks, and access gate widths for equipment movement.',
      },
      {
        label: 'Roof Truss & Lighting Height',
        detail: 'Confirming clear hook height beneath overhead structures, sprinkler runs, and HVAC ducting.',
      },
      {
        label: 'Active Warehouse Operations',
        detail: 'Coordinating designated exclusion zones so adjacent warehouse activities remain organised.',
      },
      {
        label: 'Surface & Floor Grading',
        detail: 'Verifying slab suitability and apron transitions between indoor floors and external loading yards.',
      },
    ],
    relatedSlugs: ['loading-and-unloading-equipment', 'moving-industrial-machinery', 'relocating-heavy-equipment'],
    faqs: [
      {
        question: 'Can you support material handling when loads are too heavy for warehouse forklifts?',
        answer:
          'Yes. We assist factories and warehouses with heavy material handling where load weight, length, or positioning exceeds routine warehouse equipment.',
      },
      {
        question: 'What details should warehouse managers share before booking?',
        answer:
          'Share approximate load dimensions and weights, door widths, clear ceiling heights, and whether handling takes place indoors, in the yard, or across both.',
      },
    ],
  },
  {
    id: 'machinery-installation',
    number: '08',
    slug: 'machinery-installation-and-positioning',
    title: 'Machinery Installation and Positioning',
    shortTitle: 'Machinery Installation',
    summary:
      'Lifting and positioning support for machinery installation, equipment placement, and industrial facility setup.',
    heroIntro:
      'Measured, steady lifting assistance for placing new industrial production equipment onto prepared foundations, anchor bolts, and mounting plinths during facility commissioning.',
    seoTitle: 'Machinery Installation and Positioning | Strata Heavy Lift',
    seoDescription:
      'Precision crane rental support for industrial machinery installation, exact equipment placement, and manufacturing facility setup.',
    image: IMAGES.machineryMove,
    secondaryImage: IMAGES.equipmentRelocation,
    imageAlt: 'Rigging crew guiding a heavy industrial press suspended from crane slings onto marked factory floor alignment lines',
    imagePosition: 'object-top',
    layoutVariant: 'architectural-grid',
    graphicType: 'anchor-positioning',
    applications: [
      'Setting newly delivered production lines and heavy industrial machinery onto anchor bolts',
      'Positioning generators, compressors, air-handling units, and industrial chillers on plinths',
      'Aligning modular plant skids and process equipment during new factory fit-outs',
      'Supporting OEM commissioning technicians during controlled final placement',
    ],
    considerations: [
      {
        label: 'Foundation & Anchor Tolerance',
        detail: 'Confirming plinth cure status, anchor bolt layouts, and fine-alignment expectations with installers.',
      },
      {
        label: 'Controlled Descent & Swing',
        detail: 'Ensuring clear tag-line operating room and unobstructed visibility between operator and signal team.',
      },
      {
        label: 'OEM Rigging Specifications',
        detail: 'Following manufacturer-defined lifting eyes, spreader bar requirements, and balance instructions.',
      },
      {
        label: 'Commissioning Coordination',
        detail: 'Synchronising crane positioning times with mechanical, electrical, and OEM commissioning crews.',
      },
    ],
    relatedSlugs: ['moving-industrial-machinery', 'relocating-heavy-equipment', 'loading-and-unloading-equipment'],
    faqs: [
      {
        question: 'Can you work alongside OEM technicians during machinery installation?',
        answer:
          'Yes. Our lifting support integrates smoothly with OEM installers and facility engineers so equipment is lowered and positioned in step with installation instructions.',
      },
      {
        question: 'What information is required to plan a machinery placement lift?',
        answer:
          'Share the equipment weight, physical footprint, lifting points, final plinth location, and site access drawings or photographs.',
      },
    ],
  },
];

export interface CraneHotspot {
  id: string;
  number: string;
  title: string;
  x: number; // percentage 0..100 on 900x520 SVG viewBox
  y: number;
  category: string;
  description: string;
  planningNote: string;
}

export const CRANE_HOTSPOTS: CraneHotspot[] = [
  {
    id: 'crane-boom',
    number: '01',
    title: 'Crane Boom',
    x: 56,
    y: 26,
    category: 'Reach & Elevation Geometry',
    description:
      'The structural arm responsible for horizontal reach and vertical elevation. Boom angle and extension directly govern how far and how high a load can be positioned from the crane setup point.',
    planningNote:
      'Overhead structures, building parapets, and target placement height determine the required boom configuration.',
  },
  {
    id: 'lifting-hook',
    number: '02',
    title: 'Lifting Hook',
    x: 78,
    y: 44,
    category: 'Load Attachment Interface',
    description:
      'The primary load-bearing block and hook assembly connecting wire ropes to rigging slings, shackles, or spreader beams for controlled vertical hoisting and descent.',
    planningNote:
      'Rigging geometry and spreader clearance below the hook must be factored into total required vertical clearance.',
  },
  {
    id: 'structural-support',
    number: '03',
    title: 'Structural Support',
    x: 34,
    y: 78,
    category: 'Outriggers & Ground Stability',
    description:
      'Deployable outrigger beams, jacks, and load-distributing pads transfer crane and load forces safely into the supporting ground surface throughout the lift.',
    planningNote:
      'Ground bearing suitability, surface levelness, and underground utilities must always be assessed prior to setup.',
  },
  {
    id: 'load-positioning',
    number: '04',
    title: 'Load Positioning',
    x: 78,
    y: 72,
    category: 'Controlled Travel & Placement',
    description:
      'The managed pick, slew, and placement path moving structural steel or industrial machinery from staging or transport to final resting position.',
    planningNote:
      'Tag-line clearance, centre-of-gravity balance, and clear communication govern precision placement.',
  },
  {
    id: 'operating-area',
    number: '05',
    title: 'Operating Area',
    x: 52,
    y: 84,
    category: 'Slew Envelope & Access Zone',
    description:
      'The full working perimeter needed for crane entry, outrigger deployment, tail-swing clearance, material staging, and an unobstructed exclusion zone.',
    planningNote:
      'Sharing site access widths, turning gates, and neighbouring structures early simplifies setup assessment.',
  },
  {
    id: 'equipment-requirements',
    number: '06',
    title: 'Equipment Requirements',
    x: 24,
    y: 56,
    category: 'Project-Matched Selection',
    description:
      'Crane selection is never one-size-fits-all. Carrier configuration, boom reach, and counterweight arrangement are matched to your specific project load and site constraints.',
    planningNote:
      'Exact equipment specifications are confirmed following assessment of load weight, radius, and site conditions.',
  },
];

export interface EquipmentCategory {
  id: string;
  index: string;
  category: string;
  editorialHeadline: string;
  overview: string;
  mainImage: string;
  stripImage: string;
  mainImageAlt: string;
  stripImageAlt: string;
  fields: {
    equipmentCategory: string;
    craneModel: string;
    liftingCapacity: string;
    technicalSpecifications: string;
    typicalApplications: string;
    availability: string;
  };
}

export const INITIAL_EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  {
    id: 'mobile-hydraulic',
    index: '01',
    category: 'Mobile Hydraulic Crane Support',
    editorialHeadline: 'Adaptable setup for active construction and plant sites.',
    overview:
      'Well suited for projects requiring road mobility, efficient setup in defined work zones, and versatile telescopic reach for construction materials and equipment transfers.',
    mainImage: IMAGES.loadingYard,
    stripImage: IMAGES.steelInstall,
    mainImageAlt: 'Mobile hydraulic crane rigged at an industrial yard loading heavy plant machinery',
    stripImageAlt: 'Vertical view of crane hook hoisting structural steel truss',
    fields: {
      equipmentCategory: 'Mobile Hydraulic / All-Terrain Crane Class',
      craneModel: '[Configured by operations team — confirm actual company model]',
      liftingCapacity: '[Confirmed against verified load chart & project radius]',
      technicalSpecifications: '[Boom length, jib options & outrigger footprint populated from actual fleet sheet]',
      typicalApplications: 'Construction material lifts, loading & unloading, structural steel placement, plant equipment relocation',
      availability: '[Confirmed upon project date & site requirement enquiry]',
    },
  },
  {
    id: 'heavy-structural',
    index: '02',
    category: 'Heavy Structural & Infrastructure Lifting',
    editorialHeadline: 'High-reach stability for major structural and civil work.',
    overview:
      'Selected for elevated structural assemblies, extended working radii, and large-scale civil and infrastructure placements where boom geometry and ground planning are central.',
    mainImage: IMAGES.heroLift,
    stripImage: IMAGES.equipmentRelocation,
    mainImageAlt: 'Heavy structural crane hoisting a massive steel girder at a construction site',
    stripImageAlt: 'Heavy crane outrigger assembly deployed on steel load pads',
    fields: {
      equipmentCategory: 'Heavy-Duty Telescopic / Structural Lift Class',
      craneModel: '[Configured by operations team — confirm actual company model]',
      liftingCapacity: '[Confirmed against verified load chart & project radius]',
      technicalSpecifications: '[Counterweight setup, working radius & ground bearing data from fleet spec]',
      typicalApplications: 'Structural component installation, heavy precast placement, infrastructure & EPC project support',
      availability: '[Scheduled via advance project coordination]',
    },
  },
  {
    id: 'industrial-facility',
    index: '03',
    category: 'Industrial Facility & Machinery Handling',
    editorialHeadline: 'Controlled movement within constrained industrial spaces.',
    overview:
      'Matched to factory floors, manufacturing plants, and warehousing bays where doorway widths, overhead trusses, and machinery balance require careful equipment selection.',
    mainImage: IMAGES.machineryMove,
    stripImage: IMAGES.warehouseHandling,
    mainImageAlt: 'Industrial machinery lifting operation inside a modern high-bay manufacturing plant',
    stripImageAlt: 'Steel structure handling inside an industrial warehouse bay',
    fields: {
      equipmentCategory: 'Industrial & Restricted-Access Lifting Support',
      craneModel: '[Configured by operations team — confirm actual company model]',
      liftingCapacity: '[Confirmed based on machinery weight & indoor reach]',
      technicalSpecifications: '[Compact chassis dimensions, headroom clearance & rigging gear per facility audit]',
      typicalApplications: 'Moving industrial machinery, factory material handling, precision machinery installation & positioning',
      availability: '[Arranged around facility production & shutdown windows]',
    },
  },
  {
    id: 'relocation-rigging',
    index: '04',
    category: 'Equipment Relocation & Transfer Support',
    editorialHeadline: 'Coordinated lifting for heavy asset transfers and staging.',
    overview:
      'Focused on moving chillers, generators, process equipment, and heavy industrial units between transport trailers, staging yards, and final installation pads.',
    mainImage: IMAGES.equipmentRelocation,
    stripImage: IMAGES.loadingYard,
    mainImageAlt: 'Crane rigged with spreader beam relocating an industrial chiller unit on concrete apron',
    stripImageAlt: 'Heavy haul flatbed trailer loading operation in staging yard',
    fields: {
      equipmentCategory: 'Heavy Relocation & Spreader-Rigged Lift Support',
      craneModel: '[Configured by operations team — confirm actual company model]',
      liftingCapacity: '[Confirmed based on unit weight, rigging gear & pick radius]',
      technicalSpecifications: '[Outrigger pad footprint, spreader beam setup & sling configuration per lift plan]',
      typicalApplications: 'Heavy equipment relocation, loading and unloading trailers, plant upgrades & commissioning',
      availability: '[Confirmed upon site access & load review]',
    },
  },
];

export interface IndustryItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  editorialIntro: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
  imageAlt: string;
  keyApplications: string[];
  planningFocus: string[];
  relatedServiceSlugs: string[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'construction-building',
    number: '01',
    slug: 'construction-and-building',
    title: 'Construction and Building',
    shortTitle: 'Construction & Building',
    summary:
      'Crane rental support for commercial developments, structural steel erection, precast placement, and heavy building material logistics.',
    editorialIntro:
      'Active building sites demand punctual crane scheduling, disciplined setup within tight footprints, and seamless coordination with structural and site management teams.',
    seoTitle: 'Construction & Building Crane Rental | Strata Heavy Lift',
    seoDescription:
      'Crane rental and heavy lifting support for commercial construction, structural steel installation, and heavy building material handling.',
    image: IMAGES.heroLift,
    imageAlt: 'Heavy crane lifting structural steel framing on a contemporary commercial building site',
    keyApplications: [
      'Structural steel columns, roof trusses, and mezzanine frames',
      'Precast concrete elements, stairs, and facade assemblies',
      'Heavy mechanical plant, HVAC units, and rooftop building services',
      'Offloading and staging bulk construction materials across site zones',
    ],
    planningFocus: [
      'Aligning crane mobilization with site access gates and delivery slots',
      'Evaluating crane working radius over active site structures',
      'Coordinating with site supervisors on exclusion zones and lift sequencing',
    ],
    relatedServiceSlugs: ['lifting-heavy-construction-materials', 'installing-structural-components', 'loading-and-unloading-equipment'],
  },
  {
    id: 'infrastructure-development',
    number: '02',
    slug: 'infrastructure-development',
    title: 'Infrastructure Development',
    shortTitle: 'Infrastructure',
    summary:
      'Heavy lifting assistance for civil engineering corridors, structural crossings, utility networks, and public infrastructure builds.',
    editorialIntro:
      'Infrastructure programmes require clear pre-lift assessment, methodical coordination with civil engineering schedules, and reliable lifting support across evolving site environments.',
    seoTitle: 'Infrastructure Development Crane Rental | Strata Heavy Lift',
    seoDescription:
      'Heavy lifting and crane rental support for civil infrastructure development, structural spans, utility installations, and engineering works.',
    image: IMAGES.steelInstall,
    imageAlt: 'Overhead crane hook and rigging positioning structural steel assembly for an infrastructure build',
    keyApplications: [
      'Heavy precast drainage culverts, chambers, and civil components',
      'Bridge structural assemblies, walkways, and steel gantries',
      'Utility substation transformers, pump skids, and pipeline sections',
      'Civil site equipment placement and shoring support',
    ],
    planningFocus: [
      'Coordinating hardstand and ground preparation with civil teams',
      'Scheduling around roadwork corridors and planned possession windows',
      'Reviewing reach and elevation geometry from project drawings',
    ],
    relatedServiceSlugs: ['supporting-infrastructure-projects', 'installing-structural-components', 'lifting-heavy-construction-materials'],
  },
  {
    id: 'manufacturing-industrial',
    number: '03',
    slug: 'manufacturing-and-industrial-facilities',
    title: 'Manufacturing and Industrial Facilities',
    shortTitle: 'Manufacturing & Industrial',
    summary:
      'Precision crane and lifting assistance for factory machinery installation, internal line relocations, and plant upgrades.',
    editorialIntro:
      'Manufacturing facilities operate on tightly managed production schedules. Lifting support is planned around facility clearances, slab conditions, and planned maintenance windows.',
    seoTitle: 'Manufacturing & Industrial Facility Crane Rental | Strata Heavy Lift',
    seoDescription:
      'Crane rental services for manufacturing plants and industrial facilities, supporting machinery movement, installation, and plant upgrades.',
    image: IMAGES.machineryMove,
    imageAlt: 'Industrial rigging team guiding a heavy manufacturing press inside a clean factory bay',
    keyApplications: [
      'Installing CNC machinery, hydraulic presses, and moulding equipment',
      'Relocating existing production machines during floorplan expansions',
      'Handling industrial chillers, compressors, and process vessels',
      'Removing legacy machinery for refurbishment or replacement',
    ],
    planningFocus: [
      'Measuring doorway dimensions, ceiling trusses, and overhead services',
      'Confirming machinery weights and OEM lifting points',
      'Scheduling lift execution alongside plant shutdown or maintenance blocks',
    ],
    relatedServiceSlugs: ['moving-industrial-machinery', 'machinery-installation-and-positioning', 'relocating-heavy-equipment'],
  },
  {
    id: 'warehousing-logistics',
    number: '04',
    slug: 'warehousing-and-logistics',
    title: 'Warehousing and Logistics',
    shortTitle: 'Warehousing & Logistics',
    summary:
      'Heavy material handling, trailer loading and unloading, and oversized cargo transfers for distribution centres and yards.',
    editorialIntro:
      'When industrial freight exceeds standard forklift capacity, coordinated crane support ensures smooth offloading, yard marshalling, and safe transfer into storage or transport.',
    seoTitle: 'Warehousing & Logistics Heavy Lifting | Strata Heavy Lift',
    seoDescription:
      'Crane rental support for warehouses, logistics terminals, heavy material handling, and industrial transport loading and unloading.',
    image: IMAGES.warehouseHandling,
    imageAlt: 'Heavy fabricated steel assembly moved across a clean modern warehouse logistics floor',
    keyApplications: [
      'Loading and unloading heavy crated machinery from flatbed transport',
      'Handling oversized steel fabrications and long-span stock',
      'Supporting container staging and heavy cargo transhipment',
      'Internal heavy bay transfers in facilities without fixed overhead cranes',
    ],
    planningFocus: [
      'Coordinating crane arrival with inbound and outbound freight schedules',
      'Maintaining clear yard access lanes and loading bay safety zones',
      'Matching crane footprint to apron and warehouse doorway clearances',
    ],
    relatedServiceSlugs: ['handling-materials-at-factories-and-warehouses', 'loading-and-unloading-equipment', 'relocating-heavy-equipment'],
  },
  {
    id: 'heavy-machinery-operations',
    number: '05',
    slug: 'heavy-machinery-operations',
    title: 'Heavy Machinery Operations',
    shortTitle: 'Heavy Machinery',
    summary:
      'Dedicated crane rental for machinery manufacturers, heavy equipment dealers, and industrial operators handling high-mass assets.',
    editorialIntro:
      'Machinery builders and industrial operators rely on careful rigging assessment and disciplined lifting execution to protect precision-engineered assemblies throughout transit and setup.',
    seoTitle: 'Heavy Machinery Lifting & Relocation | Strata Heavy Lift',
    seoDescription:
      'Crane rental support for heavy machinery manufacturers, equipment relocation, transport loading, and industrial installation.',
    image: IMAGES.equipmentRelocation,
    imageAlt: 'Hydraulic crane outriggers deployed beside an industrial facility during chiller relocation',
    keyApplications: [
      'Factory dispatch loading for newly built industrial machinery',
      'Site offloading and positioning at end-customer facilities',
      'Heavy component swaps during major equipment overhauls',
      'Relocating static industrial plant between operating locations',
    ],
    planningFocus: [
      'Respecting OEM lifting points, spreader bars, and centre-of-gravity specs',
      'Protecting machined surfaces and sensitive external control enclosures',
      'Coordinating closely with OEM commissioning and rigging personnel',
    ],
    relatedServiceSlugs: ['relocating-heavy-equipment', 'moving-industrial-machinery', 'machinery-installation-and-positioning'],
  },
  {
    id: 'engineering-epc',
    number: '06',
    slug: 'engineering-and-epc-projects',
    title: 'Engineering and EPC Projects',
    shortTitle: 'Engineering & EPC',
    summary:
      'Structured lifting coordination for engineering contractors managing multi-discipline industrial, structural, and plant builds.',
    editorialIntro:
      'Engineering, procurement, and construction teams need transparent communication from early requirement review through scheduled execution so lifting integrates cleanly into broader project programmes.',
    seoTitle: 'Engineering & EPC Crane Rental Support | Strata Heavy Lift',
    seoDescription:
      'Professional crane rental and heavy lifting coordination for engineering contractors and EPC industrial construction projects.',
    image: IMAGES.loadingYard,
    imageAlt: 'Heavy mobile crane lifting a large industrial turbine assembly onto a multi-axle transport trailer',
    keyApplications: [
      'Placing process skids, turbines, heat exchangers, and modular plant units',
      'Installing primary steel pipe racks and structural engineering frames',
      'Coordinating multi-lift staging yards and heavy component marshalling',
      'Supporting phased mechanical and structural installation packages',
    ],
    planningFocus: [
      'Reviewing project drawings, load schedules, and lift sequences early',
      'Establishing clear site access, setup pads, and communication lines',
      'Adapting lifting coordination as site milestones progress',
    ],
    relatedServiceSlugs: ['supporting-infrastructure-projects', 'installing-structural-components', 'machinery-installation-and-positioning'],
  },
];

export interface MethodologyStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  checklist: string[];
}

export const METHODOLOGY_STAGES: MethodologyStage[] = [
  {
    step: '01',
    title: 'Understand',
    subtitle: 'Scope & Objective Alignment',
    description:
      'Discuss the project requirements, material or machinery involved, site location, and primary lifting objective.',
    checklist: ['Type of material or machinery', 'Target project location', 'Intended lifting objective & timeline'],
  },
  {
    step: '02',
    title: 'Assess',
    subtitle: 'Site & Equipment Review',
    description:
      'Review site access, approximate load information, operating conditions, and practical equipment requirements.',
    checklist: ['Access routes & overhead clearance', 'Load weight & reach geometry', 'Ground surface & setup footprint'],
  },
  {
    step: '03',
    title: 'Coordinate',
    subtitle: 'Arrangement & Scheduling',
    description:
      'Discuss the proposed lifting arrangement, schedule timing, and operational project coordination with your site team.',
    checklist: ['Proposed lifting arrangement', 'Confirmed site schedule', 'Point-of-contact coordination'],
  },
  {
    step: '04',
    title: 'Execute',
    subtitle: 'Controlled Site Support',
    description:
      'Provide the agreed crane rental and lifting support according to the confirmed project arrangement.',
    checklist: ['Scheduled equipment arrival', 'Disciplined lifting support', 'Orderly handover upon completion'],
  },
];

export interface ProjectStorySlot {
  id: string;
  number: string;
  slug: string;
  category: string;
  title: string;
  statusNote: string;
  environmentSummary: string;
  layoutType: 'landscape-hero' | 'vertical-offset' | 'split-overlap';
  image: string;
  imageAlt: string;
  documentationFields: {
    projectLocation: string;
    loadType: string;
    liftingScope: string;
    siteEnvironment: string;
    projectNotes: string;
  };
  relatedServiceSlug: string;
}

export const PROJECT_STORIES: ProjectStorySlot[] = [
  {
    id: 'proj-construction-steel',
    number: '01',
    slug: 'heavy-construction-material-lifting-case',
    category: 'Heavy Construction Material Lifting',
    title: 'Elevated Structural Girder & Material Hoisting',
    statusNote: 'Portfolio Documentation Slot — Ready for Verified Company Project Record',
    environmentSummary:
      'Representative operational showcase illustrating crane setup and structural material lifting at an active multi-level building construction environment.',
    layoutType: 'landscape-hero',
    image: IMAGES.heroLift,
    imageAlt: 'Heavy crane hoisting a large structural steel girder over a concrete and steel construction site',
    documentationFields: {
      projectLocation: '[Insert verified project city / site region]',
      loadType: '[Insert actual construction material or structural element]',
      liftingScope: 'Lifting and positioning heavy structural materials from staging zone to elevated work area',
      siteEnvironment: 'Active commercial construction site with defined outrigger footprint and delivery sequencing',
      projectNotes: '[Space reserved for verified client-approved operational summary and project date]',
    },
    relatedServiceSlug: 'lifting-heavy-construction-materials',
  },
  {
    id: 'proj-factory-press',
    number: '02',
    slug: 'industrial-machinery-movement-case',
    category: 'Industrial Machinery Movement',
    title: 'High-Bay Manufacturing Press Handling',
    statusNote: 'Portfolio Documentation Slot — Ready for Verified Company Project Record',
    environmentSummary:
      'Representative industrial setting illustrating coordinated heavy machinery rigging and controlled floor alignment within an active manufacturing bay.',
    layoutType: 'vertical-offset',
    image: IMAGES.machineryMove,
    imageAlt: 'Heavy industrial press suspended by wire rope rigging inside a modern manufacturing facility',
    documentationFields: {
      projectLocation: '[Insert verified industrial facility location]',
      loadType: '[Insert actual machinery type & verified weight]',
      liftingScope: 'Controlled lifting, internal movement, and placement within an operational factory bay',
      siteEnvironment: 'High-bay industrial manufacturing floor requiring overhead clearance and tag-line control',
      projectNotes: '[Space reserved for verified project scope details and facility documentation]',
    },
    relatedServiceSlug: 'moving-industrial-machinery',
  },
  {
    id: 'proj-equipment-loading',
    number: '03',
    slug: 'equipment-loading-and-unloading-case',
    category: 'Equipment Loading and Unloading',
    title: 'Heavy Industrial Component Transport Transfer',
    statusNote: 'Portfolio Documentation Slot — Ready for Verified Company Project Record',
    environmentSummary:
      'Representative staging yard operation illustrating precision mobile crane loading of an industrial turbine assembly onto multi-axle heavy haulage.',
    layoutType: 'split-overlap',
    image: IMAGES.loadingYard,
    imageAlt: 'Mobile crane loading a large industrial turbine assembly onto a multi-axle flatbed trailer',
    documentationFields: {
      projectLocation: '[Insert verified yard or terminal location]',
      loadType: '[Insert actual industrial component / machinery details]',
      liftingScope: 'Spreader-balanced lifting between heavy haul flatbed transport and staging area',
      siteEnvironment: 'Paved industrial yard with vehicle approach corridor and coordinated haulage schedule',
      projectNotes: '[Space reserved for verified client-approved project record]',
    },
    relatedServiceSlug: 'loading-and-unloading-equipment',
  },
  {
    id: 'proj-structural-truss',
    number: '04',
    slug: 'structural-component-installation-case',
    category: 'Structural Component Installation',
    title: 'Long-Span Steel Truss Placement',
    statusNote: 'Portfolio Documentation Slot — Ready for Verified Company Project Record',
    environmentSummary:
      'Representative structural erection environment highlighting spreader-beam lifting and steady positioning of architectural steel trusses atop a building frame.',
    layoutType: 'vertical-offset',
    image: IMAGES.steelInstall,
    imageAlt: 'Crane hoisting an engineered steel truss onto a multi-level commercial structural steel frame',
    documentationFields: {
      projectLocation: '[Insert verified development location]',
      loadType: '[Insert verified truss span & structural assembly specs]',
      liftingScope: 'Elevated hoisting and holding of structural steel components during erection bolting',
      siteEnvironment: 'Multi-storey structural steel frame requiring boom clearance and crew coordination',
      projectNotes: '[Space reserved for verified structural project record]',
    },
    relatedServiceSlug: 'installing-structural-components',
  },
  {
    id: 'proj-warehouse-handling',
    number: '05',
    slug: 'factory-machinery-handling-case',
    category: 'Factory Machinery Handling',
    title: 'Fabrication Hall & Warehouse Truss Transfer',
    statusNote: 'Portfolio Documentation Slot — Ready for Verified Company Project Record',
    environmentSummary:
      'Representative warehousing and fabrication environment showing controlled movement of heavy structural assemblies across a modern industrial hall.',
    layoutType: 'split-overlap',
    image: IMAGES.warehouseHandling,
    imageAlt: 'Large steel truss moved inside a modern industrial warehouse and fabrication bay',
    documentationFields: {
      projectLocation: '[Insert verified warehouse or factory location]',
      loadType: '[Insert verified fabricated unit or warehouse load]',
      liftingScope: 'Internal material handling and staging across fabrication and dispatch bays',
      siteEnvironment: 'Enclosed warehouse floor with clear aisle coordination and overhead truss awareness',
      projectNotes: '[Space reserved for verified facility handling summary]',
    },
    relatedServiceSlug: 'handling-materials-at-factories-and-warehouses',
  },
  {
    id: 'proj-infrastructure-relocation',
    number: '06',
    slug: 'infrastructure-project-support-case',
    category: 'Infrastructure Project Support',
    title: 'Heavy Mechanical Plant & Infrastructure Relocation',
    statusNote: 'Portfolio Documentation Slot — Ready for Verified Company Project Record',
    environmentSummary:
      'Representative industrial plant environment showing outrigger stabilization on steel pads during heavy mechanical plant relocation.',
    layoutType: 'landscape-hero',
    image: IMAGES.equipmentRelocation,
    imageAlt: 'Hydraulic crane stabilized on heavy steel outrigger pads relocating a large industrial chiller unit',
    documentationFields: {
      projectLocation: '[Insert verified infrastructure / plant site]',
      loadType: '[Insert verified plant equipment or civil component]',
      liftingScope: 'Outrigger-stabilized heavy lifting support for infrastructure and facility upgrades',
      siteEnvironment: 'Concrete industrial apron requiring load-spreading mats and precise rigging clearance',
      projectNotes: '[Space reserved for verified engineering project summary]',
    },
    relatedServiceSlug: 'supporting-infrastructure-projects',
  },
];

export interface ValueProposition {
  number: string;
  title: string;
  description: string;
}

export const VALUE_PROPOSITIONS: ValueProposition[] = [
  {
    number: '01',
    title: 'Project-Focused Lifting Support',
    description:
      'Every lifting enquiry is approached around your actual load, site constraints, and target schedule rather than a generic rental template.',
  },
  {
    number: '02',
    title: 'Practical Equipment Requirement Assessment',
    description:
      'We review load details, working radius, access clearance, and ground conditions upfront so equipment selection matches the real job.',
  },
  {
    number: '03',
    title: 'Support Across Different Industrial Applications',
    description:
      'From active factory bays and warehouses to equipment relocation yards, our lifting support adapts to diverse industrial settings.',
  },
  {
    number: '04',
    title: 'Construction and Infrastructure Assistance',
    description:
      'Coordinated crane support for heavy construction material hoisting, structural component placement, and engineering project phases.',
  },
  {
    number: '05',
    title: 'Clear Project Communication',
    description:
      'Straightforward, transparent conversations from initial requirement intake through arrangement confirmation with your site team.',
  },
  {
    number: '06',
    title: 'Enquiry and Scheduling Coordination',
    description:
      'Structured scheduling coordination designed to align crane availability with your material deliveries, plant shutdowns, and site milestones.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: 'What crane rental services do you provide?',
    answer:
      'We provide crane rental and heavy lifting support across eight core areas: lifting heavy construction materials, moving industrial machinery, loading and unloading heavy equipment, installing structural components, relocating heavy equipment, supporting infrastructure projects, handling materials at factories and warehouses, and machinery installation and positioning.',
    category: 'Services',
  },
  {
    question: 'Can I hire a crane for industrial machinery movement?',
    answer:
      'Yes. We support industrial machinery lifting and movement inside factories, manufacturing facilities, and project sites. Sharing approximate machine weights, site photographs, and access clearances allows us to assess the right lifting arrangement.',
    category: 'Industrial',
  },
  {
    question: 'Do you provide lifting support for construction materials?',
    answer:
      'Yes. We assist building contractors and commercial project managers with lifting and positioning structural steel, precast elements, formwork, mechanical plant units, and other heavy construction materials.',
    category: 'Construction',
  },
  {
    question: 'Can you assist with loading and unloading heavy equipment?',
    answer:
      'Yes. We provide crane support for offloading arriving machinery and materials from flatbeds or heavy haulage trailers, as well as loading industrial equipment and fabricated structures for outward transport.',
    category: 'Logistics',
  },
  {
    question: 'Do you support structural component installation?',
    answer:
      'Yes. We provide controlled lifting and positioning support for structural steel trusses, beams, columns, modular building frames, and large construction components in coordination with your installation crew.',
    category: 'Construction',
  },
  {
    question: 'What information is required to request a crane rental quote?',
    answer:
      'Helpful details include the type of material or machinery being lifted, approximate load weight and dimensions, project location, site access and overhead clearance notes, target lift distance or height, and your expected project date. You can also attach optional site or machinery photos through our Project Requirement Studio.',
    category: 'Enquiries',
  },
  {
    question: 'Can I request crane support for warehouse and factory operations?',
    answer:
      'Yes. We assist factories, fabrication workshops, and warehousing environments with heavy material handling, machinery transfers, and equipment placement where standard warehouse equipment is insufficient.',
    category: 'Industrial',
  },
  {
    question: 'How do I discuss the lifting requirements for my project?',
    answer:
      'Use our guided Project Requirement Studio on this website to outline your service requirement and site details, visit our Contact page, or call our project enquiries line directly to discuss your lifting plan.',
    category: 'Enquiries',
  },
];

export const EXTRA_FAQS: FaqItem[] = [
  {
    question: 'How far in advance should I submit a project enquiry?',
    answer:
      'Submitting enquiries as early as practical gives both teams time to review site access, confirm load parameters, and coordinate equipment scheduling alongside deliveries or plant shutdowns.',
    category: 'Scheduling',
  },
  {
    question: 'Can I attach site drawings or machinery photographs to my quote request?',
    answer:
      'Yes. Step 03 of the Project Requirement Studio allows you to attach optional site photographs, machinery specification sheets, or layout documents so our team has clearer context before following up.',
    category: 'Enquiries',
  },
  {
    question: 'Does the lifting planning process change for complex sites?',
    answer:
      'Yes. Our four-stage approach—Understand, Assess, Coordinate, Execute—is a general framework that adapts to the specific site conditions, load geometry, and operational timeline of each project.',
    category: 'Process',
  },
];

export interface InsightArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedLabel: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  keyTakeaways: string[];
  relatedServiceSlug: string;
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'preparing-site-access-before-crane-arrival',
    title: 'Preparing Site Access and Ground Conditions Before Crane Arrival',
    category: 'Site Planning',
    readTime: '5 min read',
    publishedLabel: 'Technical Guide',
    excerpt:
      'A practical pre-lift checklist covering entry gate geometry, overhead obstructions, outrigger pad footprint, and delivery sequencing for construction and industrial sites.',
    image: IMAGES.equipmentRelocation,
    imageAlt: 'Heavy hydraulic crane outrigger deployed on a steel spreader pad on a level concrete apron',
    seoTitle: 'Preparing Site Access Before Crane Arrival | Strata Heavy Lift Insights',
    seoDescription:
      'Essential site access, ground bearing, and outrigger clearance considerations to prepare your construction or industrial site prior to crane rental mobilization.',
    sections: [
      {
        heading: 'Why access review begins well before lift day',
        paragraphs: [
          'The most common causes of lift-day delays rarely stem from the lift itself—they happen at the site boundary. Narrow turning radii, unflagged overhead cable runs, soft verges, or parked delivery vehicles can prevent a crane from reaching its intended setup pad.',
          'Sharing straightforward site measurements and entrance photographs during the enquiry stage allows lifting teams to verify approach routes and confirm setup requirements before mobilization.',
        ],
      },
      {
        heading: 'Evaluating outrigger footprint and ground bearing',
        paragraphs: [
          'When a crane stabilizes on outriggers, concentrated loads are transferred through spreader pads into the ground below. Concrete slabs, paved aprons, and compacted aggregate behave very differently—especially if inspection chambers, drainage culverts, or service trenches run beneath the setup area.',
          'Identifying underground services and confirming whether load-spreading mats or ground preparation are needed protects both site infrastructure and operational stability.',
        ],
      },
      {
        heading: 'Coordinating haulage and exclusion zones',
        paragraphs: [
          'Material transport trucks should arrive into a clear staging lane that sits comfortably inside the planned working radius. Keeping non-essential site traffic outside the swing perimeter enables uninterrupted, methodical handling from first pick to final placement.',
        ],
      },
    ],
    keyTakeaways: [
      'Verify gate width, approach turning angles, and overhead utility clearances early.',
      'Flag underground drains, basements, or service trenches near the planned crane setup area.',
      'Align transport trailer arrival zones with the crane working radius to eliminate double handling.',
    ],
    relatedServiceSlug: 'lifting-heavy-construction-materials',
  },
  {
    slug: 'information-needed-for-accurate-crane-quote',
    title: 'What Information Helps Build an Accurate Crane Rental Assessment',
    category: 'Project Coordination',
    readTime: '4 min read',
    publishedLabel: 'Planning Guide',
    excerpt:
      'Understanding why load weight alone is only half the picture—how reach radius, lifting height, and rigging clearances shape practical equipment selection.',
    image: IMAGES.loadingYard,
    imageAlt: 'Mobile crane lifting an industrial turbine assembly onto heavy transport in a staging yard',
    seoTitle: 'Information Needed for a Crane Rental Quote | Strata Heavy Lift Insights',
    seoDescription:
      'Learn what load weight, reach radius, elevation, and site access details help crane rental teams assess your lifting requirement accurately.',
    sections: [
      {
        heading: 'Weight and working radius work together',
        paragraphs: [
          'A crane’s practical capability changes significantly depending on how far away from its centre of rotation a load must be picked or placed. Even a moderately weighted piece of machinery requires careful assessment if it must be swung across an existing roofline or deep into an excavation.',
          'Providing both the approximate load weight and the estimated distance from the nearest viable crane parking position gives lifting coordinators the core geometry needed for initial assessment.',
        ],
      },
      {
        heading: 'Dimensions, rigging height, and centre of gravity',
        paragraphs: [
          'Physical length, width, and height matter just as much as mass. Wide structural frames or asymmetric industrial machinery often require spreader beams and specific sling angles, which consume vertical headroom beneath the hook block.',
          'Whenever manufacturer spec sheets, weight plates, or dimensional drawings exist, attaching them to your enquiry eliminates guesswork.',
        ],
      },
      {
        heading: 'Clarifying schedule windows and site rules',
        paragraphs: [
          'Active commercial sites and manufacturing facilities often operate with defined access windows, induction steps, or shutdown blocks. Outlining your expected project date and site operating rules upfront keeps coordination seamless.',
        ],
      },
    ],
    keyTakeaways: [
      'Always pair approximate load weight with the horizontal reach distance from crane setup to placement point.',
      'Include vertical clearance requirements, including sling and spreader height above the load.',
      'Attach site photos or manufacturer machinery sheets when available.',
    ],
    relatedServiceSlug: 'loading-and-unloading-equipment',
  },
  {
    slug: 'planning-industrial-machinery-relocation-in-active-factories',
    title: 'Coordinating Industrial Machinery Movement Inside Active Factories',
    category: 'Industrial Operations',
    readTime: '6 min read',
    publishedLabel: 'Operations Brief',
    excerpt:
      'Key considerations for facility managers relocating presses, CNC units, and heavy process machinery while protecting surrounding production lines.',
    image: IMAGES.machineryMove,
    imageAlt: 'Rigging crew positioning a heavy industrial press inside an active manufacturing plant',
    seoTitle: 'Industrial Machinery Relocation in Active Factories | Strata Heavy Lift',
    seoDescription:
      'How facility managers plan safe, orderly crane and rigging support for industrial machinery movement and installation inside working plants.',
    sections: [
      {
        heading: 'Mapping the full travel envelope indoors',
        paragraphs: [
          'Moving heavy machinery inside a factory introduces constraints that open construction sites rarely encounter: steel roof trusses, overhead crane rails, compressed-air lines, lighting rigs, and adjacent working equipment.',
          'Before any lift is scheduled, every pinch point along the pick, travel, and set route—from roller shutter height to floor transition thresholds—should be measured and documented.',
        ],
      },
      {
        heading: 'Utility disconnection and OEM lifting points',
        paragraphs: [
          'Machinery relocation runs smoothly when electrical isolation, pneumatic/hydraulic draining, and anchor bolt removal are completed ahead of crane setup. Equally vital is verifying OEM-approved lifting eyes or frame jacking points so structural housings are never stressed improperly.',
        ],
      },
      {
        heading: 'Integrating crane support with commissioning teams',
        paragraphs: [
          'During final positioning onto a new plinth, disciplined communication between the crane operator, rigging signal lead, and mechanical installers ensures smooth descent over anchor bolts without rushing alignment.',
        ],
      },
    ],
    keyTakeaways: [
      'Audit ceiling trusses, pipework, and doorway heights before selecting indoor lifting equipment.',
      'Confirm full utility isolation and OEM lifting point specifications prior to lift day.',
      'Align lifting windows with scheduled plant maintenance or line changeovers.',
    ],
    relatedServiceSlug: 'moving-industrial-machinery',
  },
  {
    slug: 'structural-steel-erection-lifting-coordination',
    title: 'Lift Sequencing Considerations for Structural Component Installation',
    category: 'Structural Lifting',
    readTime: '5 min read',
    publishedLabel: 'Engineering Note',
    excerpt:
      'How organized steel staging, spreader alignment, and clear site communication support steady structural installation across commercial developments.',
    image: IMAGES.steelInstall,
    imageAlt: 'Structural steel truss lifted by spreader beam onto a multi-storey building frame',
    seoTitle: 'Structural Component Installation Lift Sequencing | Strata Heavy Lift',
    seoDescription:
      'Practical lift sequencing and coordination principles for installing structural steel trusses, columns, and precast building elements.',
    sections: [
      {
        heading: 'Staging structural steel in erection order',
        paragraphs: [
          'When structural components arrive in reverse erection order, cranes spend valuable site hours double-handling steel rather than placing it. Sequencing deliveries so primary columns and base members come off transport first streamlines installation cadence.',
        ],
      },
      {
        heading: 'Balancing long-span trusses and wind exposure',
        paragraphs: [
          'Long structural trusses and wide precast wall panels present unique aerodynamic and deflection considerations. Using properly proportioned spreader beams keeps sling angles controlled and prevents inward compression on slender steel sections.',
        ],
      },
      {
        heading: 'Holding precision during connection securing',
        paragraphs: [
          'Structural installation demands smooth micro-adjustments and steady hold capability while ironworkers align splice plates and torque primary bolts. Clear hand and radio signal protocols keep every movement deliberate.',
        ],
      },
    ],
    keyTakeaways: [
      'Sequence structural deliveries to match erection order and minimize yard re-handling.',
      'Account for spreader geometry on long-span trusses and wind conditions on broad panels.',
      'Establish a single clear communication channel between structural installers and crane crew.',
    ],
    relatedServiceSlug: 'installing-structural-components',
  },
];
