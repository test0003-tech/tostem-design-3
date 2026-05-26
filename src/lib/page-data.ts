import pageData from './page-data.json';

export type PageData = {
  title: string;
  uniqueText: string;
  images: string[];
};

export function getPageData(slug: string): PageData | null {
  return (pageData as Record<string, PageData>)[slug] || null;
}

export function getAllPageData(): Record<string, PageData> {
  return pageData as Record<string, PageData>;
}

// Section sidebar definitions - matching the original Tostem India website
// Each section has a heading and a list of nav items
// On each page, the sidebar shows the section heading + sibling links (excluding the current page)
export interface SectionNavItem {
  label: string;
  href: string;
}

export interface SectionSidebarDef {
  heading: string;
  items: SectionNavItem[];
}

export const SECTION_SIDEBARS: Record<string, SectionSidebarDef> = {
  // About Tostem section
  'about-us': {
    heading: 'About Us',
    items: [
      { label: 'About Tostem', href: '/about-tostem' },
      { label: "Leader India, LHT Asia", href: '/directors-message' },
      { label: 'Our Purpose And Behaviour', href: '/our-purpose-and-behaviour' },
      { label: 'Lixil Window System', href: '/lixil-window-system' },
      { label: 'Awards', href: '/awards' },
    ]
  },
  // Why Tostem section
  'why-tostem': {
    heading: 'Why Tostem',
    items: [
      { label: 'Total Housing Solutions', href: '/total-housing-solutions' },
      { label: 'Japanese Innovation', href: '/japanese-innovation' },
      { label: 'Pre Engineered System Windows', href: '/pre-engineered-system-windows' },
      { label: 'Quality Assurance and Testing', href: '/quality-assurance-and-services' },
      { label: 'TOSTEM Product Performance', href: '/soundproof-window-door-performance' },
      { label: 'TOSTEM Surface and Colour Protection', href: '/anodized-aluminum-windows-surface-colour-protection' },
      { label: 'Anodised Aluminium Window', href: '/anodised-aluminium-windows-doors-colour' },
      { label: 'Sound Insulated Doors and Windows', href: '/soundproof-insulated-doors-and-windows' },
    ]
  },
  // Our Product - Aluminium Doors
  'aluminium-doors': {
    heading: 'Aluminium Doors',
    items: [
      { label: 'Aluminium Doors Overview', href: '/categories/aluminium-doors-design-prices' },
      { label: 'Sliding Doors', href: '/designs/aluminium-sliding-doors' },
      { label: 'Casement Doors', href: '/designs/aluminium-casement-doors' },
      { label: 'French Doors', href: '/designs/aluminium-french-doors' },
      { label: 'Folding (Bi Fold) Doors', href: '/designs/aluminium-bi-folding-doors' },
      { label: 'Corner Slider Door', href: '/designs/aluminium-corner-slider-door' },
      { label: 'Slide and Fold Doors', href: '/designs/aluminium-slide-fold-doors' },
      { label: 'Ventilation Doors', href: '/designs/ventilation-doors' },
      { label: 'Grants Series', href: '/series/grants-windows-doors-series' },
      { label: 'ATIS Series', href: '/series/atis-windows-doors-series' },
      { label: 'We Plus Series', href: '/series/we-plus-windows-doors-series' },
      { label: 'We 70 Series', href: '/series/we-70-windows-doors-series' },
    ]
  },
  // Our Product - Aluminium Windows
  'aluminium-windows': {
    heading: 'Aluminium Windows',
    items: [
      { label: 'Aluminium Windows Overview', href: '/categories/aluminium-windows-design-prices' },
      { label: 'Sliding Windows', href: '/designs/aluminium-sliding-windows-designs' },
      { label: 'Casement Windows', href: '/designs/aluminium-casement-windows' },
      { label: 'Awning Windows', href: '/designs/aluminium-hung-awning-windows' },
      { label: 'Fixed Windows', href: '/designs/aluminium-fixed-window' },
      { label: 'Glass To Glass Corner Windows', href: '/designs/aluminium-glass-to-glass-corner-window' },
      { label: 'French Windows', href: '/designs/aluminium-french-windows' },
      { label: 'Tilt and Slide Windows', href: '/designs/aluminium-tilt-slide-windows' },
      { label: 'Slit Windows', href: '/designs/aluminium-slit-windows' },
      { label: 'Vertical Sliding Windows', href: '/designs/aluminium-vertical-sliding-windows' },
      { label: 'Grants Series', href: '/series/grants-windows-doors-series' },
      { label: 'ATIS Series', href: '/series/atis-windows-doors-series' },
      { label: 'We Plus Series', href: '/series/we-plus-windows-doors-series' },
      { label: 'We 70 Series', href: '/series/we-70-windows-doors-series' },
    ]
  },
  // Our Product - Steel Entrance Doors
  'steel-entrance-doors': {
    heading: 'Steel Entrance Doors',
    items: [
      { label: 'Steel Entrance Doors Overview', href: '/categories/steel-entrance-doors' },
      { label: 'Giesta Doors', href: '/designs/giesta-doors' },
      { label: 'Giesta with Ventilation', href: '/designs/giesta-ventilation-doors' },
    ]
  },
  // Our Product - Airflow System
  'airflow-system': {
    heading: 'Airflow System',
    items: [
      { label: 'Airflow System Overview', href: '/categories/airflow-system' },
      { label: 'GIESTA Airflow', href: '/designs/giesta-ventilation-doors' },
      { label: 'Ventilation Doors', href: '/designs/ventilation-doors' },
      { label: 'Ventilation Slot', href: '/designs/ventilation-slots' },
      { label: 'Aluminium Louvers', href: '/products/aluminum-louver' },
      { label: 'Glass Louvers', href: '/products/glass-louver' },
      { label: 'We 70 Series', href: '/series/we-70-windows-doors-series' },
    ]
  },
  // Our Product - Facades
  'facades': {
    heading: 'Facades',
    items: [
      { label: 'Facades Overview', href: '/categories/aluminium-building-architectural-facades' },
      { label: 'Curtain Wall Facades', href: '/products/facade-curtain-wall' },
      { label: 'Store Front Facades', href: '/products/facade-store-front' },
    ]
  },
  // Our Product - Interior
  'interior': {
    heading: 'Interior',
    items: [
      { label: 'Interior Overview', href: '/categories/aluminium-interior-door' },
      { label: 'Hanging Doors', href: '/designs/hanging-door' },
      { label: 'Swing Doors', href: '/designs/swing-door' },
      { label: 'Fixed Divider', href: '/designs/fixed-divider' },
    ]
  },
  // Driving Experience
  'driving-experience': {
    heading: 'Driving Experience',
    items: [
      { label: 'E-catalogue', href: '/e-catalogue' },
      { label: 'Modern Window & Door Design', href: '/modern-window-door-design' },
      { label: 'Gallery', href: '/gallery' },
    ]
  },
  // TADA
  'tada': {
    heading: 'TADA',
    items: [
      { label: 'TADA 2025', href: '/tada-category/tada-2025' },
      { label: 'TADA 2024', href: '/tada-category/tada-2024' },
      { label: 'TADA 2023', href: '/tada-category/tada-2023' },
    ]
  },
  // Knowledge Experience
  'knowledge-experience': {
    heading: 'Knowledge Experience',
    items: [
      { label: 'Pre Engineered System Windows', href: '/what-is-pre-engineered-system-window' },
      { label: 'Planning a System Window', href: '/planning-a-system-window' },
      { label: 'System Aluminum Windows', href: '/system-aluminum-windows' },
      { label: 'Blog', href: '/blog' },
      { label: 'Glossary', href: '/glossary' },
      { label: 'Testimonials', href: '/testimonials' },
    ]
  },
};

// Navigation structure matching TOSTEM exactly
export const NAV_STRUCTURE = {
  about: {
    label: "About Tostem",
    items: [
      { label: "About Tostem", href: "/about-tostem" },
      { label: "Leader's Message", href: "/directors-message" },
      { label: "Our Purpose And Behaviour", href: "/our-purpose-and-behaviour" },
      { label: "Lixil Window System", href: "/lixil-window-system" },
      { label: "Awards", href: "/awards" },
    ]
  },
  whyTostem: {
    label: "Why Tostem",
    items: [
      { label: "Total Housing Solutions", href: "/total-housing-solutions" },
      { label: "Japanese Innovation", href: "/japanese-innovation" },
      { label: "Pre Engineered System Windows", href: "/pre-engineered-system-windows" },
      { label: "Quality Assurance and Testing", href: "/quality-assurance-and-services" },
      { label: "TOSTEM Product Performance", href: "/soundproof-window-door-performance" },
      { label: "Surface & Colour Protection", href: "/anodized-aluminum-windows-surface-colour-protection" },
      { label: "Anodised Aluminium Window", href: "/anodised-aluminium-windows-doors-colour" },
      { label: "Sound Insulated Doors and Windows", href: "/soundproof-insulated-doors-and-windows" },
    ]
  },
  ourProduct: {
    label: "Our Product",
    categories: [
      {
        label: "Aluminium Doors",
        href: "/categories/aluminium-doors-design-prices",
        designs: [
          { label: "Sliding Doors", href: "/designs/aluminium-sliding-doors" },
          { label: "Casement Doors", href: "/designs/aluminium-casement-doors" },
          { label: "French Doors", href: "/designs/aluminium-french-doors" },
          { label: "Folding (Bi Fold) Doors", href: "/designs/aluminium-bi-folding-doors" },
          { label: "Corner Slider Door", href: "/designs/aluminium-corner-slider-door" },
          { label: "Slide and Fold Doors", href: "/designs/aluminium-slide-fold-doors" },
          { label: "Ventilation Doors", href: "/designs/ventilation-doors" },
        ],
        series: [
          { label: "Grants", desc: "Break The Norm With Fine Line Of Design & Function", href: "/series/grants-windows-doors-series" },
          { label: "ATIS", desc: "Framing The Beauty Of Living", href: "/series/atis-windows-doors-series" },
          { label: "We Plus", desc: "Performance Oriented Design", href: "/series/we-plus-windows-doors-series" },
          { label: "We 70", desc: "Design Meets Performance & Reliability", href: "/series/we-70-windows-doors-series" },
        ]
      },
      {
        label: "Aluminium Windows",
        href: "/categories/aluminium-windows-design-prices",
        designs: [
          { label: "Sliding Windows", href: "/designs/aluminium-sliding-windows-designs" },
          { label: "Casement Windows", href: "/designs/aluminium-casement-windows" },
          { label: "Awning Windows", href: "/designs/aluminium-hung-awning-windows" },
          { label: "Fixed Windows", href: "/designs/aluminium-fixed-window" },
          { label: "Glass To Glass Corner Windows", href: "/designs/aluminium-glass-to-glass-corner-window" },
          { label: "French Windows", href: "/designs/aluminium-french-windows" },
          { label: "Tilt and Slide Windows", href: "/designs/aluminium-tilt-slide-windows" },
          { label: "Slit Windows", href: "/designs/aluminium-slit-windows" },
          { label: "Vertical Sliding Windows", href: "/designs/aluminium-vertical-sliding-windows" },
        ],
        series: [
          { label: "Grants", desc: "Break The Norm With Fine Line Of Design & Function", href: "/series/grants-windows-doors-series" },
          { label: "ATIS", desc: "Framing The Beauty Of Living", href: "/series/atis-windows-doors-series" },
          { label: "We Plus", desc: "Performance Oriented Design", href: "/series/we-plus-windows-doors-series" },
          { label: "We 70", desc: "Design Meets Performance & Reliability", href: "/series/we-70-windows-doors-series" },
        ]
      },
      {
        label: "Steel Entrance Doors",
        href: "/categories/steel-entrance-doors",
        designs: [
          { label: "GIESTA Design Simulation", href: "https://www.tostemindia.com/giesta-simulation/frame_design_selection.htm" },
        ],
        series: [
          { label: "Giesta Doors", href: "/designs/giesta-doors" },
          { label: "Giesta with Ventilation", href: "/designs/giesta-ventilation-doors" },
        ]
      },
      {
        label: "Airflow System",
        href: "/categories/airflow-system",
        designs: [
          { label: "GIESTA Airflow", href: "/designs/giesta-ventilation-doors" },
          { label: "Ventilation Doors", href: "/designs/ventilation-doors" },
          { label: "Ventilation Slot", href: "/designs/ventilation-slots" },
          { label: "Aluminium Louvers", href: "/products/aluminum-louver" },
          { label: "Glass Louvers", href: "/products/glass-louver" },
        ],
        series: [
          { label: "We 70", href: "/series/we-70-windows-doors-series" },
        ]
      },
      {
        label: "Facades",
        href: "/categories/aluminium-building-architectural-facades",
        designs: [
          { label: "Curtain Wall Facades", href: "/products/facade-curtain-wall" },
          { label: "Store Front Facades", href: "/products/facade-store-front" },
        ],
        series: []
      },
      {
        label: "Interior",
        href: "/categories/aluminium-interior-door",
        designs: [
          { label: "Hanging Doors", href: "/designs/hanging-door" },
          { label: "Swing Doors", href: "/designs/swing-door" },
          { label: "Fixed Divider", href: "/designs/fixed-divider" },
        ],
        series: []
      },
    ]
  },
  drivingExperience: {
    label: "Driving Experience",
    items: [
      { label: "E-catalogue", href: "/e-catalogue" },
      { label: "Modern Window & Door Design", href: "/modern-window-door-design" },
      { label: "GIESTA Design Simulation", href: "https://www.tostemindia.com/giesta-simulation/frame_design_selection.htm" },
      { label: "Gallery", href: "/gallery" },
    ]
  },
  tada: {
    label: "TADA",
    items: [
      { label: "TADA-2025", href: "/tada-category/tada-2025" },
      { label: "TADA-2024", href: "/tada-category/tada-2024" },
      { label: "TADA-2023", href: "/tada-category/tada-2023" },
    ]
  },
  knowledge: {
    label: "Knowledge Experience",
    items: [
      { label: "Pre Engineered System Windows", href: "/what-is-pre-engineered-system-window", subItems: [
        { label: "Planning a System Window", href: "/planning-a-system-window" },
        { label: "System Aluminum Windows", href: "/system-aluminum-windows" },
      ]},
      { label: "Blog", href: "/blog" },
      { label: "Glossary", href: "/glossary" },
      { label: "Testimonials", href: "/testimonials" },
    ]
  },
  reachUs: {
    label: "Reach Us",
    items: [
      { label: "TOSTEM Offices", href: "/contact" },
      { label: "Find a TOSTEM Studio", href: "https://studio.tostemindia.com/" },
    ]
  }
};
