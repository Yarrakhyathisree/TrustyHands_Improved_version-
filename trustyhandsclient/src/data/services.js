import {
  enterpriseCategories,
  enterpriseServices,
  enterprisePackages,
  enterprisePackageComparison,
  enterpriseCertifications,
  enterpriseIndustries,
  enterpriseOffers,
  enterpriseMetrics,
  premiumHighlights,
} from "./enterpriseCatalog.js";

export const platformServiceInfo = {
  catalogVersion: "2026.4-ProductEnterprise",
  lastUpdated: "2026-06-22",
  provider: "TrustyHands Certified Services",
  edition: "Enterprise Ready",
  segments: ["B2C", "B2B", "Enterprise"],
  totalCategories: 18,
  complianceFramework: "TrustyHands Service Governance Model v1.0",
};

export const serviceCategories = [
  {
    key: "all",
    label: "All Certified Services",
    description: "Verified professionals across every service category",
  },
  {
    key: "home-care",
    label: "Home Care & Sanitation",
    description: "Cleaning, hygiene and household maintenance",
  },
  {
    key: "technical",
    label: "Electrical, Plumbing & Masonry",
    description: "Licensed trade professionals for structural and utility work",
  },
  {
    key: "appliances",
    label: "Appliances, Heating, Ventilation & Air Conditioning",
    description:
      "AC, coolers, geysers, and home appliances — full heating, ventilation, and air conditioning (HVAC) services",
  },
  {
    key: "relocation",
    label: "Relocation & Logistics",
    description: "Secure packing, moving and delivery support",
  },
  {
    key: "events",
    label: "Events & Hospitality",
    description: "On-site staffing for events and guest services",
  },
  {
    key: "wellness",
    label: "Health & Wellness",
    description: "Care, nutrition and personal wellbeing at home",
  },
  {
    key: "automotive",
    label: "Automotive Services",
    description: "Vehicle care and professional driver support",
  },
  {
    key: "security",
    label: "Security, IT & Surveillance",
    description: "Digital, electrical and monitoring solutions",
  },
  {
    key: "professional",
    label: "Professional & Advisory",
    description: "Design, education and documentation assistance",
  },
  ...enterpriseCategories,
];

export const servicesData = [
  {
    id: 1,
    code: "SVC-CLN-001",
    title: "Residential Deep Cleaning",
    description:
      "Certified cleaning teams for full-home sanitization, dust removal and surface treatment.",
    category: "home-care",
    icon: "fa-broom",
    compliance: "Background verified",
    aliases: ["Deep Cleaning"],
  },
  {
    id: 2,
    code: "SVC-CLN-002",
    title: "Kitchen Deep Cleaning",
    description:
      "Degreasing, appliance cleaning and hygiene treatment for residential kitchens.",
    category: "home-care",
    icon: "fa-utensils",
    compliance: "Background verified",
    aliases: ["Kitchen Cleaning"],
  },
  {
    id: 3,
    code: "SVC-CLN-003",
    title: "Bathroom Sanitization",
    description:
      "Anti-bacterial cleaning, descaling and fixture sanitization for bathrooms.",
    category: "home-care",
    icon: "fa-shower",
    compliance: "Background verified",
    aliases: ["Bathroom Cleaning"],
  },
  {
    id: 4,
    code: "SVC-CLN-004",
    title: "Sofa & Upholstery Cleaning",
    description:
      "Professional shampooing and stain treatment for sofas, chairs and fabric furnishings.",
    category: "home-care",
    icon: "fa-couch",
    compliance: "Background verified",
    aliases: ["Sofa & Carpet Cleaning"],
  },
  {
    id: 5,
    code: "SVC-CLN-005",
    title: "Carpet Shampooing",
    description:
      "Deep extraction cleaning for carpets, rugs and floor coverings.",
    category: "home-care",
    icon: "fa-layer-group",
    compliance: "Background verified",
    aliases: [],
  },
  {
    id: 6,
    code: "SVC-CLN-006",
    title: "Home Sanitization & Disinfection",
    description:
      "Hospital-grade disinfection protocols for homes, offices and shared spaces.",
    category: "home-care",
    icon: "fa-hand-sparkles",
    compliance: "Background verified",
    aliases: ["Home Sanitization"],
  },
  {
    id: 7,
    code: "SVC-CLN-007",
    title: "Pest Control & Fumigation",
    description:
      "Licensed pest management for termites, rodents, cockroaches and seasonal infestations.",
    category: "home-care",
    icon: "fa-bug",
    compliance: "Licensed provider",
    aliases: ["Pest Control"],
  },
  {
    id: 8,
    code: "SVC-CLN-008",
    title: "Water Tank Cleaning",
    description:
      "Mechanized tank cleaning, sludge removal and water safety inspection.",
    category: "home-care",
    icon: "fa-water",
    compliance: "Safety certified",
    aliases: [],
  },
  {
    id: 9,
    code: "SVC-PLB-001",
    title: "Residential Plumbing",
    description:
      "Pipe repair, fixture installation, leak diagnostics and bathroom plumbing services.",
    category: "technical",
    icon: "fa-faucet",
    compliance: "Trade verified",
    aliases: ["Plumbing Services", "Plumbing"],
  },
  {
    id: 10,
    code: "SVC-ELC-001",
    title: "Electrical Installation & Repair",
    description:
      "Wiring, switchboard upgrades, appliance connections and fault rectification.",
    category: "technical",
    icon: "fa-bolt",
    compliance: "Trade verified",
    aliases: ["Electrical Work", "Electrician"],
  },
  {
    id: 11,
    code: "SVC-MAS-001",
    title: "Masonry & Tiling",
    description:
      "Floor tiling, wall repairs, grouting and structural masonry work.",
    category: "technical",
    icon: "fa-th-large",
    compliance: "Trade verified",
    aliases: ["Masonry & Tiling"],
  },
  {
    id: 12,
    code: "SVC-PNT-001",
    title: "Interior & Exterior Painting",
    description:
      "Surface preparation, waterproof coating and professional painting for properties.",
    category: "technical",
    icon: "fa-paint-roller",
    compliance: "Trade verified",
    aliases: ["Painting Services", "Painting"],
  },
  {
    id: 13,
    code: "SVC-CRP-001",
    title: "Carpentry & Furniture Assembly",
    description:
      "Custom woodwork, modular furniture assembly and repair services.",
    category: "technical",
    icon: "fa-hammer",
    compliance: "Trade verified",
    aliases: ["Carpentry"],
  },
  {
    id: 14,
    code: "SVC-LOC-001",
    title: "Locksmith & Access Control",
    description:
      "Lock installation, key duplication, safe opening and emergency lockout response.",
    category: "technical",
    icon: "fa-key",
    compliance: "ID verified",
    aliases: ["Locksmith Services"],
  },
  {
    id: 15,
    code: "SVC-HVAC-001",
    title: "Air Conditioner Service & Repair",
    description:
      "AC installation, gas refilling, coil cleaning and seasonal maintenance.",
    category: "appliances",
    icon: "fa-wind",
    compliance: "Brand trained",
    aliases: ["AC Service"],
  },
  {
    id: 16,
    code: "SVC-HVAC-002",
    title: "Geyser Installation & Repair",
    description:
      "Water heater installation, thermostat repair and safety inspection.",
    category: "appliances",
    icon: "fa-temperature-high",
    compliance: "Brand trained",
    aliases: [],
  },
  {
    id: 17,
    code: "SVC-APP-001",
    title: "Refrigerator Repair",
    description:
      "Cooling fault diagnosis, compressor service and refrigeration maintenance.",
    category: "appliances",
    icon: "fa-snowflake",
    compliance: "Brand trained",
    aliases: ["Fridge Repair"],
  },
  {
    id: 18,
    code: "SVC-APP-002",
    title: "Washing Machine Repair",
    description:
      "Motor, drum and electronic fault repair for all major washing machine brands.",
    category: "appliances",
    icon: "fa-soap",
    compliance: "Brand trained",
    aliases: ["Washing Machine Repair"],
  },
  {
    id: 19,
    code: "SVC-APP-003",
    title: "Television Repair",
    description:
      "LED, LCD and smart TV diagnostics, panel repair and software troubleshooting.",
    category: "appliances",
    icon: "fa-tv",
    compliance: "Brand trained",
    aliases: ["TV Repair"],
  },
  {
    id: 20,
    code: "SVC-APP-004",
    title: "Microwave & Oven Repair",
    description:
      "Heating element, control board and safety component repair for kitchen appliances.",
    category: "appliances",
    icon: "fa-fire-burner",
    compliance: "Brand trained",
    aliases: [],
  },
  {
    id: 21,
    code: "SVC-APP-005",
    title: "Chimney Cleaning & Service",
    description:
      "Filter replacement, duct cleaning and exhaust system maintenance.",
    category: "appliances",
    icon: "fa-fan",
    compliance: "Brand trained",
    aliases: [],
  },
  {
    id: 22,
    code: "SVC-APP-006",
    title: "Water Purifier (RO) Service",
    description:
      "RO installation, filter replacement, TDS checks and membrane servicing.",
    category: "appliances",
    icon: "fa-filter",
    compliance: "Brand trained",
    aliases: ["Water Purifier Service"],
  },
  {
    id: 23,
    code: "SVC-APP-007",
    title: "General Home Appliance Repair",
    description:
      "Multi-appliance diagnostics and repair for household electrical equipment.",
    category: "appliances",
    icon: "fa-plug",
    compliance: "Brand trained",
    aliases: [],
  },
  {
    id: 24,
    code: "SVC-REL-001",
    title: "Professional Packers & Movers",
    description:
      "Insured packing, loading, transport and unpacking for residential relocation.",
    category: "relocation",
    icon: "fa-boxes",
    compliance: "Insured logistics",
    aliases: ["Packers & Movers"],
  },
  {
    id: 25,
    code: "SVC-EVT-001",
    title: "Event Staffing & Hospitality",
    description:
      "Trained staff for weddings, corporate events, catering support and guest management.",
    category: "events",
    icon: "fa-glass-cheers",
    compliance: "Background verified",
    aliases: ["Event Staffing"],
  },
  {
    id: 26,
    code: "SVC-WEL-001",
    title: "Certified Babysitting & Childcare",
    description:
      "Verified caregivers for child supervision, routines and home-based childcare.",
    category: "wellness",
    icon: "fa-baby",
    compliance: "Background verified",
    aliases: ["Babysitting"],
  },
  {
    id: 27,
    code: "SVC-WEL-002",
    title: "Elderly Care Assistance",
    description:
      "Companionship, mobility support and daily assistance for senior residents.",
    category: "wellness",
    icon: "fa-person-cane",
    compliance: "Background verified",
    aliases: [],
  },
  {
    id: 28,
    code: "SVC-WEL-003",
    title: "Home Nursing & Patient Care",
    description:
      "Qualified nursing support for post-operative care, vitals monitoring and medication assistance.",
    category: "wellness",
    icon: "fa-user-nurse",
    compliance: "Credential verified",
    aliases: [],
  },
  {
    id: 29,
    code: "SVC-WEL-004",
    title: "Personal Chef & Meal Preparation",
    description:
      "Hygiene-certified cooks for daily meals, dietary plans and event catering.",
    category: "wellness",
    icon: "fa-bowl-food",
    compliance: "Food safety trained",
    aliases: ["Cook Services"],
  },
  {
    id: 30,
    code: "SVC-WEL-005",
    title: "Fitness & Yoga Instructor",
    description:
      "Certified trainers for home workouts, yoga sessions and wellness coaching.",
    category: "wellness",
    icon: "fa-dumbbell",
    compliance: "Certified trainer",
    aliases: [],
  },
  {
    id: 31,
    code: "SVC-AUT-001",
    title: "Professional Car Detailing",
    description:
      "Interior vacuuming, exterior polishing and protective coating for vehicles.",
    category: "automotive",
    icon: "fa-car",
    compliance: "Insured service",
    aliases: ["Car Detailing"],
  },
  {
    id: 32,
    code: "SVC-AUT-002",
    title: "Driver on Demand",
    description:
      "Verified drivers for personal trips, airport transfers and outstation travel.",
    category: "automotive",
    icon: "fa-id-card",
    compliance: "License verified",
    aliases: [],
  },
  {
    id: 33,
    code: "SVC-SEC-001",
    title: "CCTV Installation & Maintenance",
    description:
      "Camera setup, DVR configuration, remote viewing and preventive maintenance.",
    category: "security",
    icon: "fa-video",
    compliance: "Technical certified",
    aliases: [],
  },
  {
    id: 34,
    code: "SVC-SEC-002",
    title: "Computer & Laptop Repair",
    description:
      "Hardware diagnostics, OS recovery, data backup and performance optimization.",
    category: "security",
    icon: "fa-laptop",
    compliance: "Technical certified",
    aliases: ["Computer Repair"],
  },
  {
    id: 35,
    code: "SVC-SEC-003",
    title: "Smart Home Setup & Configuration",
    description:
      "Wi-Fi devices, smart switches, voice assistants and home automation integration.",
    category: "security",
    icon: "fa-house",
    compliance: "Technical certified",
    aliases: [],
  },
  {
    id: 36,
    code: "SVC-SEC-004",
    title: "Solar Panel Cleaning & Maintenance",
    description:
      "Panel washing, efficiency checks and preventive maintenance for solar systems.",
    category: "security",
    icon: "fa-solar-panel",
    compliance: "Safety certified",
    aliases: ["Solar Panel Cleaning"],
  },
  {
    id: 37,
    code: "SVC-HOME-001",
    title: "Gardening & Landscape Maintenance",
    description:
      "Lawn care, pruning, irrigation checks and seasonal landscape upkeep.",
    category: "home-care",
    icon: "fa-leaf",
    compliance: "Background verified",
    aliases: ["Gardening Services"],
  },
  {
    id: 38,
    code: "SVC-DES-001",
    title: "Interior Design Consultation",
    description:
      "Space planning, material selection and design advisory for homes and offices.",
    category: "professional",
    icon: "fa-ruler-combined",
    compliance: "Portfolio verified",
    aliases: [],
  },
  {
    id: 39,
    code: "SVC-EDU-001",
    title: "Home Tuition & Academic Coaching",
    description:
      "Qualified tutors for school subjects, competitive exams and skill development.",
    category: "professional",
    icon: "fa-book-open",
    compliance: "Credential verified",
    aliases: [],
  },
  {
    id: 40,
    code: "SVC-ADM-001",
    title: "Document Assistance & Notary Support",
    description:
      "Form filling, affidavit preparation and coordination for notarization services.",
    category: "professional",
    icon: "fa-file-signature",
    compliance: "ID verified",
    aliases: [],
  },
  {
    id: 41,
    code: "SVC-CLN-009",
    title: "Septic Tank Cleaning",
    description:
      "Mechanized septic tank desludging, disposal and system inspection.",
    category: "home-care",
    icon: "fa-toilet",
    compliance: "Safety certified",
    aliases: [],
  },
  {
    id: 42,
    code: "SVC-APP-008",
    title: "Dishwasher Installation & Repair",
    description:
      "Installation, plumbing integration and repair for built-in dishwashers.",
    category: "appliances",
    icon: "fa-sink",
    compliance: "Brand trained",
    aliases: [],
  },
  {
    id: 43,
    code: "SVC-WEL-006",
    title: "Salon & Grooming at Home",
    description:
      "Licensed stylists for haircuts, grooming and beauty services at your location.",
    category: "wellness",
    icon: "fa-scissors",
    compliance: "Hygiene certified",
    aliases: ["Salon at Home"],
  },
  {
    id: 126,
    code: "SVC-HVAC-003",
    title: "AC Duct Cleaning & Deep Cooling Service",
    description:
      "Duct sanitization, coil deep cleaning, airflow optimization and seasonal AC performance tuning.",
    category: "appliances",
    icon: "fa-wind",
    compliance: "Brand trained",
    aliases: ["Duct Cleaning"],
  },
  {
    id: 127,
    code: "SVC-APP-009",
    title: "Inverter & Home Battery Service",
    description:
      "Inverter installation, battery replacement, load testing and backup power health checks.",
    category: "appliances",
    icon: "fa-car-battery",
    compliance: "Brand trained",
    aliases: ["Inverter Service"],
  },
  {
    id: 128,
    code: "SVC-SEC-005",
    title: "Mobile Phone & Tablet Repair",
    description:
      "Screen replacement, battery service, charging port repair and software recovery for mobile devices.",
    category: "security",
    icon: "fa-mobile-screen",
    compliance: "Technical certified",
    aliases: ["Phone Repair"],
  },
  {
    id: 129,
    code: "SVC-GEN-001",
    title: "Handyman & General Home Repairs",
    description:
      "Multi-trade handyman for minor fixes — mounting, sealing, fixture repair and odd jobs around the home.",
    category: "technical",
    icon: "fa-toolbox",
    compliance: "Trade verified",
    aliases: ["Handyman Services"],
  },
  {
    id: 130,
    code: "SVC-REL-002",
    title: "Office & Commercial Relocation",
    description:
      "Workstation dismantling, IT-safe packing, transport and setup for offices and commercial spaces.",
    category: "relocation",
    icon: "fa-building",
    compliance: "Insured logistics",
    aliases: ["Office Moving"],
  },
  {
    id: 131,
    code: "SVC-AUT-003",
    title: "Car Mechanical Service & Repair",
    description:
      "Periodic servicing, brake work, engine diagnostics and general mechanical repair for passenger vehicles.",
    category: "automotive",
    icon: "fa-wrench",
    compliance: "Workshop certified",
    aliases: ["Car Service"],
  },
  {
    id: 132,
    code: "SVC-SEC-006",
    title: "Printer, Scanner & Office Device Repair",
    description:
      "Printer jam repair, cartridge service, network printer setup and scanner maintenance for home offices.",
    category: "security",
    icon: "fa-print",
    compliance: "Technical certified",
    aliases: ["Printer Repair"],
  },
  {
    id: 133,
    code: "SVC-EVT-002",
    title: "Corporate Event Setup & Logistics",
    description:
      "Venue setup, stage arrangement, AV coordination and post-event teardown for corporate functions.",
    category: "events",
    icon: "fa-calendar-days",
    compliance: "Event certified",
    aliases: ["Event Setup"],
  },
  ...enterpriseServices,
];

export {
  enterprisePackages,
  enterprisePackageComparison,
  enterpriseCertifications,
  enterpriseIndustries,
  enterpriseOffers,
  enterpriseMetrics,
  premiumHighlights,
};

const enrichService = (service) => ({
  segment: service.segment || "B2C",
  deliveryModel: service.deliveryModel || "On-demand",
  slaTier: service.slaTier || "Standard (48h)",
  contractType: service.contractType || "Per booking",
  frequency: service.frequency || "As needed",
  ...service,
});

const activeServices = servicesData
  .filter((service) => service.isActive !== false)
  .map(enrichService);

export const getActiveServices = () => activeServices;

export const getServiceTitles = () =>
  activeServices.map((service) => service.title);

export const isValidServiceTitle = (title) => {
  if (!title) return false;
  const normalized = title.trim().toLowerCase();
  return activeServices.some(
    (service) =>
      service.title.toLowerCase() === normalized ||
      service.aliases.some((alias) => alias.toLowerCase() === normalized),
  );
};

export const getCategoryLabel = (categoryKey) =>
  serviceCategories.find((category) => category.key === categoryKey)?.label ||
  categoryKey;

export const matchesServiceQuery = (workerSkill, query) => {
  if (!query) return true;
  const normalizedQuery = query.trim().toLowerCase();
  const normalizedSkill = (workerSkill || "").trim().toLowerCase();
  if (!normalizedSkill) return false;
  if (normalizedSkill.includes(normalizedQuery)) return true;

  const matchedService = activeServices.find(
    (service) =>
      service.title.toLowerCase() === normalizedSkill ||
      service.aliases.some((alias) => alias.toLowerCase() === normalizedSkill),
  );

  if (!matchedService) return normalizedSkill.includes(normalizedQuery);

  return (
    matchedService.title.toLowerCase().includes(normalizedQuery) ||
    matchedService.code.toLowerCase().includes(normalizedQuery) ||
    matchedService.aliases.some((alias) =>
      alias.toLowerCase().includes(normalizedQuery),
    ) ||
    getCategoryLabel(matchedService.category).toLowerCase().includes(normalizedQuery)
  );
};
