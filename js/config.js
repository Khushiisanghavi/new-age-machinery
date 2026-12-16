/**
 * NEW AGE MACHINERY — CENTRAL CONFIGURATION
 * Website: https://www.newagemachinery.in
 *
 * Update company contact details, social links, and form endpoint below.
 * All pages (Header, Footer, Contact Page, Product Enquiry, and WhatsApp CTAs)
 * automatically read from this configuration object.
 */

const COMPANY = {
  name: "New Age Machinery",
  domain: "https://www.newagemachinery.in",
  tagline: "Your Partner in Production",
  shortDescription:
    "Supplier of precision industrial machinery and machine tools for turning, milling, metal cutting, drilling, grinding, pressing, sheet metal fabrication, and laser processing.",
  phone: "9322231417",
  whatsapp: "9322231417",
  email: "newagemachinery@gmail.com",
  address: "Shop No.2, Patel heritage, Near Platinum Hospital, Range Office, Vasai East, Palghar - 401208. Maharashtra, India.",
  mapUrl: "https://maps.app.goo.gl/UD8madzcpfNTN19G8",
  linkedin: "https://www.linkedin.com/in/jignesh-sanghavi",
  instagram: "https://www.instagram.com/newagemachinery?stkn=bXNlcXQzaGRxa3y3",
  facebook: "https://www.facebook.com/share/1DiNsrmSy/",
  // Optional: Paste your Formspree (https://formspree.io/f/xxxxxx) or Web3Forms endpoint URL here.
  // When left empty, the contact form validates input and offers a direct mailto / WhatsApp dispatch.
  formEndpoint: ""
};

function getAddress() {
  return COMPANY.address || "";
}

function getMapUrl() {
  return COMPANY.mapUrl || "https://maps.app.goo.gl/UD8madzcpfNTN19G8";
}

/**
 * Helper utilities for generating safe contact & social URLs from COMPANY config
 */
function getWhatsAppUrl(customMessage) {
  const raw = (COMPANY.whatsapp || "").trim();
  let digits = raw.replace(/[^0-9]/g, "");
  const encodedMsg = encodeURIComponent(
    customMessage || "Hello New Age Machinery, I would like to enquire about your industrial machinery."
  );
  if (!digits) {
    return `https://wa.me/[WHATSAPP_NUMBER]?text=${encodedMsg}`;
  }
  // Automatically prepend India country code (91) if a 10-digit mobile number is provided
  if (digits.length === 10) {
    digits = `91${digits}`;
  }
  return `https://wa.me/${digits}?text=${encodedMsg}`;
}

function getPhoneUrl() {
  const raw = (COMPANY.phone || "").trim();
  const cleaned = raw.replace(/[^0-9+]/g, "");
  if (!cleaned) {
    return "contact.html";
  }
  if (cleaned.length === 10 && !cleaned.startsWith("+")) {
    return `tel:+91${cleaned}`;
  }
  return `tel:${cleaned}`;
}

function getEmailUrl(subject, body) {
  const raw = (COMPANY.email || "").trim();
  const target = raw && !raw.includes("[") ? raw : "[EMAIL ADDRESS]";
  const params = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  const query = params.length ? `?${params.join("&")}` : "";
  return `mailto:${target}${query}`;
}

function getLinkedInUrl() {
  const raw = (COMPANY.linkedin || "").trim();
  if (!raw || raw.includes("[")) {
    return "#linkedin-placeholder";
  }
  return raw;
}

function getInstagramUrl() {
  const raw = (COMPANY.instagram || "").trim();
  if (!raw || raw.includes("[")) {
    return "#instagram-placeholder";
  }
  return raw;
}

function getFacebookUrl() {
  const raw = (COMPANY.facebook || "").trim();
  if (!raw || raw.includes("[")) {
    return "#facebook-placeholder";
  }
  return raw;
}

/**
 * 23 Industrial Machinery Categories mapped to the product catalogue
 */
const MACHINERY_CATEGORIES = [
  {
    slug: "lathe",
    name: "Lathe Machines",
    group: "Lathe",
    image: "assets/products/lathe/hst-series-lathe.jpg",
    shortDescription: "All-geared precision, heavy-duty, and toolroom lathe machines for turning, facing, and threading."
  },
  {
    slug: "cnc-lathe",
    name: "CNC Lathe Machines",
    group: "CNC",
    image: "assets/products/cnc-lathe/flat-bed-cnc-400.jpg",
    shortDescription: "Automated flat-bed and precision CNC turning centers for high-repeatability component manufacturing."
  },
  {
    slug: "milling",
    name: "Milling Machines",
    group: "Milling",
    image: "assets/products/milling/vertical-turret-milling.jpg",
    shortDescription: "Vertical turret, all-geared knee-type, and heavy-duty bed-type universal milling machines."
  },
  {
    slug: "bandsaw",
    name: "Bandsaw Machines",
    group: "Cutting",
    image: "assets/products/bandsaw/double-column-plc-bandsaw.jpg",
    shortDescription: "Double column fully automatic and semi-automatic horizontal bandsaw machines for production cutting."
  },
  {
    slug: "hacksaw-cutting",
    name: "Hacksaw / Cutting Machines",
    group: "Cutting",
    image: "assets/products/bandsaw/swing-arm-bandsaw.jpg",
    shortDescription: "Heavy-duty hydraulic power hacksaw and metal cutting machines for solid bars and sections."
  },
  {
    slug: "radial-drill",
    name: "Radial Drill Machines",
    group: "Drilling",
    image: "assets/products/drilling/hrd-radial-drill.jpg",
    shortDescription: "All-geared radial drilling machines for drilling, boring, reaming, and tapping on large workpieces."
  },
  {
    slug: "pillar-drill",
    name: "Pillar Drill Machines",
    group: "Drilling",
    image: "assets/products/drilling/pillar-drill-bde.jpg",
    shortDescription: "Belt-drive and geared pillar drilling machines for general engineering and production workshops."
  },
  {
    slug: "tapping",
    name: "Tapping Machines",
    group: "Drilling",
    image: "assets/products/drilling/electric-tapping-machine.jpg",
    shortDescription: "Flexible arm electric servo tapping machines and pitch-controlled gear tapping machines."
  },
  {
    slug: "threading",
    name: "Threading Machines",
    group: "Drilling",
    image: "assets/products/drilling/bolt-threading-machine.jpg",
    shortDescription: "Tangential die head bolt threading machines and hydraulic cold thread & form rolling equipment."
  },
  {
    slug: "grinding",
    name: "Grinding Machines",
    group: "Grinding",
    image: "assets/products/grinding/cylindrical-grinder-bmtu.jpg",
    shortDescription: "Universal cylindrical grinders and precision tool & cutter grinding machines for toolrooms."
  },
  {
    slug: "centerless-grinding",
    name: "Centerless Grinding Machines",
    group: "Grinding",
    image: "assets/products/grinding/centerless-grinder-sl.jpg",
    shortDescription: "High-throughput through-feed and plunge centerless grinders for cylindrical shafts, pins, and bars."
  },
  {
    slug: "surface-grinding",
    name: "Surface Grinding Machines",
    group: "Grinding",
    image: "assets/products/grinding/hsg-surface-grinder.jpg",
    shortDescription: "Hydraulic and manual precision surface grinding machines with micron-level flatness accuracy."
  },
  {
    slug: "press-brake",
    name: "Press Brake Machines",
    group: "Press",
    image: "assets/products/press/ncf-press-brake.jpg",
    shortDescription: "NC front-cylinder and hydraulic press brake machines for precision sheet and plate bending."
  },
  {
    slug: "hydraulic-press",
    name: "Hydraulic Press Machines",
    group: "Press",
    image: "assets/products/press/h-type-hydraulic-press.jpg",
    shortDescription: "H-frame and C-frame industrial hydraulic presses for forming, deep drawing, and assembly."
  },
  {
    slug: "power-press",
    name: "Power Press Machines",
    group: "Press",
    image: "assets/products/press/pneumatic-power-press.jpg",
    shortDescription: "Pneumatic and mechanical C-type and H-type power presses for stamping, blanking, and piercing."
  },
  {
    slug: "shearing",
    name: "Shearing Machines",
    group: "Sheet Metal",
    image: "assets/products/sheet-metal/ncs-shearing-machine.jpg",
    shortDescription: "NC hydraulic guillotine and mechanical shearing machines for clean, burr-free sheet cutting."
  },
  {
    slug: "folding",
    name: "Folding Machines",
    group: "Sheet Metal",
    image: "assets/products/sheet-metal/folding-machine-w.jpg",
    shortDescription: "Segmented box & pan manual and foot-operated sheet metal folding machines."
  },
  {
    slug: "pipe-profile",
    name: "Pipe / Profile Machines",
    group: "Sheet Metal",
    image: "assets/products/sheet-metal/ncb-pipe-bending.jpg",
    shortDescription: "Single-head NC hydraulic and automatic CNC pipe and tube bending machinery."
  },
  {
    slug: "laser-cutting",
    name: "Laser Cutting Machines",
    group: "Laser",
    image: "assets/products/laser/fiber-laser-cutting.jpg",
    shortDescription: "High-speed CNC fiber laser sheet and tube cutting systems from 1.5 kW to 12 kW."
  },
  {
    slug: "fiber-laser-marking",
    name: "Fiber Laser Marking Machines",
    group: "Laser",
    image: "assets/products/laser/fiber-laser-marking.jpg",
    shortDescription: "Galvo fiber laser marking workstations and 4-in-1 handheld fiber laser welding systems."
  },
  {
    slug: "slotting",
    name: "Slotting Machines",
    group: "Specialized",
    image: "assets/products/specialized/bhs-slotting-machine.jpg",
    shortDescription: "Heavy-duty vertical slotting machines with rotary indexing tables for keyways and splines."
  },
  {
    slug: "saw-blade-sharpeners",
    name: "Saw Blade Sharpeners",
    group: "Specialized",
    image: "assets/products/specialized/saw-blade-sharpener-s380.jpg",
    shortDescription: "Automatic tooth-indexing grinding machines for bandsaw and circular saw blades."
  },
  {
    slug: "other-workshop",
    name: "Other Workshop Machinery",
    group: "Specialized",
    image: "assets/products/specialized/3-in-1-combination-machine.jpg",
    shortDescription: "Multipurpose 3-in-1 shear, brake, and slip roll machines and general workshop equipment."
  }
];

/**
 * Fallback product data used ONLY if fetch('data/products.json') is blocked
 * (for example, when opening HTML files directly via file:// protocol without a local web server).
 */
const PRODUCTS_FALLBACK = [
  {
    id: "double-column-fully-automatic-bandsaw",
    name: "Double Column Fully Automatic Bandsaw Machine",
    category: "Bandsaw Machines",
    categorySlug: "bandsaw",
    group: "Cutting",
    featured: true,
    models: ["BDH-280P", "BDH-350P", "BDH-400P"],
    image: "assets/products/bandsaw/double-column-plc-bandsaw.jpg",
    shortDescription: "High-performance double column automatic horizontal bandsaw solution for continuous industrial metal cutting.",
    description: "The BDH Series Double Column Fully Automatic Horizontal Bandsaw Machine is engineered for high-volume, accurate cutting of solid bars, structural sections, and alloy steel stock. Built around a stress-relieved fabricated steel frame and hard-chrome plated ground columns, it combines hydraulic clamping and automatic bar feeding for repeatable production cycles.",
    features: [
      "Stress-relieved fabricated steel structure for vibration-free cutting",
      "Twin hard-chrome plated and precision ground vertical guide columns",
      "Automatic hydraulic material feeding and hydraulic vice clamping",
      "Infinitely variable hydraulic feed pressure control for varying materials",
      "Heavy-duty worm reduction gearbox with three-step blade speed selection",
      "Automatic height adjustment for the saw frame and auto-stop after cut completion"
    ],
    applications: [
      "High-volume round and square bar cutting in steel service centers",
      "Automotive forging blank preparation and shaft production",
      "Heavy engineering workshops and metal fabrication units",
      "Batch cutting of alloy steels, mild steel, and stainless steel billets"
    ],
    specifications: {
      "Models": "BDH-280P / BDH-350P / BDH-400P",
      "Cutting Capacity Round": "280 / 350 / 400 mm",
      "Cutting Capacity Square": "280x280 / 350x350 / 400x400 mm",
      "Single Auto Feed Stroke": "0 – 500 mm",
      "Blade Size (BDH-280P)": "3505 x 27 x 0.9 mm",
      "Blade Speed": "27 / 45 / 69 m/min",
      "Clamping Type": "Hydraulic Clamping",
      "Main Motor Power": "3.0 / 4.0 / 4.0 kW",
      "Hydraulic Motor Power": "0.75 kW",
      "Coolant Pump Motor": "0.04 kW",
      "Power Supply": "415V / 50Hz / 3 Phase",
      "Overall Dimensions (BDH-280P)": "1860 x 2400 x 1400 mm"
    }
  },
  {
    id: "high-speed-all-geared-lathe-hst-series",
    name: "High Speed All Geared Precision Lathe Machine",
    category: "Lathe Machines",
    categorySlug: "lathe",
    group: "Lathe",
    featured: true,
    models: ["HST41/1000", "HST41/1500", "HST51", "HST56", "HST66", "HST80"],
    image: "assets/products/lathe/hst-series-lathe.jpg",
    shortDescription: "Heavy-duty all-geared precision lathe with hardened bed ways for industrial turning, facing, and threading.",
    description: "The HST Series High Speed All Geared Precision Lathe Machine is designed for toolrooms, production shops, and general engineering applications requiring consistent turning accuracy.",
    features: [
      "Induction-hardened and precision-ground cast iron bed ways",
      "All-geared headstock with oil-bath lubrication for quiet, smooth operation",
      "Precision main spindle supported on high-grade taper roller bearings",
      "Universal Norton gearbox supporting metric, inch, module, and DP threads",
      "Rapid longitudinal and cross feeds with apron safety interlock",
      "Supplied with 3-jaw chuck, 4-jaw chuck, steady rest, follow rest, and coolant system"
    ],
    applications: [
      "Precision shaft turning, facing, and boring in engineering workshops",
      "Thread cutting for industrial fasteners, lead screws, and couplings",
      "Toolroom component manufacturing and maintenance machining",
      "Automotive, pump, and valve component production"
    ],
    specifications: {
      "Series Models": "HST41 / HST51 / HST56 / HST66 / HST80",
      "Center Height": "205 mm to 400 mm",
      "Swing Over Bed": "410 / 510 / 560 / 660 / 800 mm",
      "Distance Between Centers": "1000 / 1500 / 2000 / 3000 mm",
      "Spindle Bore": "52 mm to 105 mm",
      "Headstock Type": "All Geared Headstock",
      "Bed Type": "Induction Hardened & Ground Prismatic Bed",
      "Thread Range": "Metric / Whitworth (Inch) / Module / DP",
      "Power Supply": "415V / 50Hz / 3 Phase"
    }
  },
  {
    id: "heavy-duty-all-geared-lathe-bgh-series",
    name: "Heavy Duty All Geared Lathe Machine (BGH Series)",
    category: "Lathe Machines",
    categorySlug: "lathe",
    group: "Lathe",
    featured: false,
    models: ["BGH", "BGH-1", "BGH-2", "BGH-3"],
    image: "assets/products/lathe/bgh-lathe-machine.jpg",
    shortDescription: "Robust all-geared lathe engineered for heavy metal turning and large spindle bore operations.",
    description: "The BGH Series All Geared Lathe Machine is built for continuous heavy-duty turning operations across medium and large workpieces.",
    features: [
      "Heavy close-grained cast iron bed with high torsional rigidity",
      "Large spindle bore (52 mm to 100 mm) for through-bar machining",
      "9 to 12 geometric spindle speeds from 18 to 1060 RPM",
      "Hardened and ground headstock gears for continuous industrial torque",
      "Heavy-duty tailstock with micrometer dial and taper turning offset"
    ],
    applications: [
      "Heavy shaft and roller machining",
      "Oilfield pipe and large flange turning",
      "Steel plant maintenance and heavy repair workshops",
      "General industrial job-shop machining"
    ],
    specifications: {
      "Models": "BGH / BGH-1 / BGH-2 / BGH-3",
      "Height of Centers": "267 mm to 400 mm",
      "Swing Over Bed": "525 mm to 770 mm",
      "Spindle Bore": "52 mm to 100 mm",
      "Spindle Speeds": "9 to 12 Speeds (18 – 1060 RPM)",
      "Main Motor Power": "3 HP to 7.5 HP",
      "Power Supply": "415V / 50Hz / 3 Phase"
    }
  },
  {
    id: "flat-bed-cnc-lathe-turning-center",
    name: "Precision CNC Lathe Machine",
    category: "CNC Lathe Machines",
    categorySlug: "cnc-lathe",
    group: "CNC",
    featured: true,
    models: ["CNC360", "XK7124A", "CNC-400", "CNC-500"],
    image: "assets/products/cnc-lathe/flat-bed-cnc-400.jpg",
    shortDescription: "Automated CNC turning machine with LM guideways, hydraulic chuck option, and industrial CNC controller.",
    description: "Designed for high-repeatability batch production and contour turning, this Precision CNC Lathe series features precision linear motion (LM) guideways, ball screws on X and Z axes, an automatic turret tool post, and industrial GSK or Siemens CNC controller options.",
    features: [
      "Precision ball screws and LM guideways for high positioning accuracy",
      "Compatible with standard industrial CNC controllers (GSK / Siemens)",
      "Hydraulic chuck and pneumatic/hydraulic tailstock options available",
      "Fully enclosed machining cabin with safety interlock and flood coolant",
      "Automatic multi-station tool turret for rapid tool indexing",
      "Automatic centralized lubrication system for guideways and ball screws"
    ],
    applications: [
      "High-precision automotive and two-wheeler turned components",
      "Hydraulic fittings, valves, and precision bushings",
      "Aerospace and defense mechanical hardware",
      "Batch production of contoured shafts and threaded spindles"
    ],
    specifications: {
      "Models": "CNC360 / XK7124A / CNC-400 / CNC-500",
      "Max. Swing Over Bed": "275 mm / 430 mm / 500 mm",
      "Max. Machining Length": "270 mm to 1500 mm",
      "Guideway Type": "Precision Linear Motion (LM) / Hardened Box Ways",
      "Chuck Type": "Hydraulic / Manual 3-Jaw Precision Chuck",
      "Controller Options": "GSK / Siemens CNC Control System",
      "Main Spindle Motor": "1.5 kW / 4.0 kW / 7.5 kW",
      "Power Supply": "415V / 50Hz / 3 Phase"
    }
  },
  {
    id: "vertical-turret-milling-machine-m4-series",
    name: "Vertical Turret Milling Machine",
    category: "Milling Machines",
    categorySlug: "milling",
    group: "Milling",
    featured: true,
    models: ["M4SA", "M4H (with DRO)"],
    image: "assets/products/milling/vertical-turret-milling.jpg",
    shortDescription: "Versatile turret milling machine with swiveling head, hardened table ways, and Digital Read Out (DRO) option.",
    description: "The M4 Series Vertical Turret Milling Machine offers multi-angle milling, drilling, and boring versatility for toolrooms, die makers, and precision machine shops.",
    features: [
      "Turret milling head swivels in two planes for angled milling and boring",
      "Hardened and precision-ground worktable surface and dovetail guideways",
      "16-step spindle speed range up to 3600 RPM for varied materials",
      "Available with integrated Digital Read Out (DRO) for 0.005 mm positioning",
      "Power feed option on X-axis and centralized one-shot lubrication"
    ],
    applications: [
      "Tool and die manufacturing, mold making, and fixture machining",
      "Keyway cutting, face milling, angular slotting, and precision boring",
      "R&D prototyping and engineering colleges/training centers"
    ],
    specifications: {
      "Models": "M4SA / M4H",
      "Table Size": "1370 x 305 mm (M4SA) / 1300 x 280 mm (M4H)",
      "Max. Table Load Capacity": "300 kg",
      "Axis Travel (X / Y / Z)": "860 x 400 x 480 mm",
      "Spindle Taper": "R8 (NT30 / NT40 Optional)",
      "Spindle Speeds": "16 Steps (Up to 3600 RPM)",
      "Main Motor Power": "3 HP (2.2 kW)",
      "Power Supply": "415V / 50Hz / 3 Phase"
    }
  },
  {
    id: "heavy-duty-bed-and-knee-universal-milling",
    name: "Heavy Duty All Geared Universal Milling Machine",
    category: "Milling Machines",
    categorySlug: "milling",
    group: "Milling",
    featured: false,
    models: ["ESM1336", "VKM-1332", "UKM-1740", "EBM-1530", "EBM-2150"],
    image: "assets/products/milling/universal-knee-milling.jpg",
    shortDescription: "Extra heavy-duty knee and bed type universal milling machines with ISO-50 spindle for high metal removal.",
    description: "Engineered for heavy metal removal on large castings and steel fabrications, the All Geared Knee Type (VKM/UKM/ESM) and Bed Type (EBM) Universal Milling Machines feature ISO-50 spindle tapers, independent feed motors, and table load capacities from 500 kg up to 2000 kg.",
    features: [
      "Rigid ISO-50 spindle taper designed for heavy face and slab milling",
      "All-geared spindle drive and independent 3-axis power feeds with rapid traverse",
      "Heavy-duty table load capacities ranging from 500 kg to 2000 kg",
      "Universal swiveling milling head for horizontal, vertical, and angular cutting"
    ],
    applications: [
      "Heavy structural component milling and large casting preparation",
      "Gear blank machining, spline cutting, and heavy slot milling",
      "Die block squaring and industrial equipment manufacturing"
    ],
    specifications: {
      "Models": "ESM1336 / VKM-1332 / UKM-1740 / EBM-1530 / EBM-2150",
      "Table Size Range": "1320 x 320 mm up to 2100 x 500 mm",
      "Longitudinal Travel (X-Axis)": "1000 mm to 1500 mm",
      "Cross Travel (Y-Axis)": "300 mm to 500 mm",
      "Max. Table Load": "500 kg to 2000 kg",
      "Spindle Taper": "ISO-50",
      "Main Spindle Motor": "4.0 kW to 7.5 kW"
    }
  },
  {
    id: "hydraulic-power-hacksaw-machine-bfh-series",
    name: "Hydraulic Power Hacksaw & Metal Cutting Machine (BFH Series)",
    category: "Hacksaw / Cutting Machines",
    categorySlug: "hacksaw-cutting",
    group: "Cutting",
    featured: false,
    models: ["BFH-10", "BFH-14", "BFH-18"],
    image: "assets/products/bandsaw/swing-arm-bandsaw.jpg",
    shortDescription: "Heavy-duty hydraulic metal cutting and reciprocating hacksaw machine for solid bars, pipes, and sections.",
    description: "The BFH Series Hydraulic Power Hacksaw & Metal Cutting Machine provides dependable, economical metal cutting for toolrooms, fabrication shops, and forge units.",
    features: [
      "Hydraulic down-feed control with automatic blade relief on return stroke",
      "Automatic electrical cut-off switch when cutting cycle completes",
      "Heavy-duty cast iron bed and prismatic bow guide for straight cutting",
      "Swiveling clamping vice for 90° straight and 45° mitre cuts"
    ],
    applications: [
      "Cutting round bars, square billets, angles, and structural channels",
      "Workshop stock preparation and maintenance departments"
    ],
    specifications: {
      "Models": "BFH-10 / BFH-14 / BFH-18",
      "Cutting Capacity": "10 Inch (250 mm) / 14 Inch (350 mm) / 18 Inch (450 mm)",
      "Blade Size": "18\" x 1.25\" / 22\" x 1.5\" / 30\" x 1.5\"",
      "Motor Power": "1.5 HP / 2.0 HP / 3.0 HP",
      "Feed Mechanism": "Hydraulic Feed with Auto Lift",
      "Power Supply": "415V / 50Hz / 3 Phase"
    }
  },
  {
    id: "heavy-duty-radial-drill-machine-hrd-series",
    name: "Heavy Duty All Geared Radial Drill Machine",
    category: "Radial Drill Machines",
    categorySlug: "radial-drill",
    group: "Drilling",
    featured: true,
    models: ["BPR-25", "RD-40", "RD-50", "HRD 60x2000 PRO", "Z-Series"],
    image: "assets/products/drilling/hrd-radial-drill.jpg",
    shortDescription: "Precision all-geared radial drilling machine for drilling, reaming, boring, and tapping on large workpieces.",
    description: "Engineered from aged, normalized closed-grain cast iron, the Heavy Duty All Geared Radial Drill Machine range covers drilling capacities from 25 mm up to 60 mm with radial arm lengths up to 2000 mm.",
    features: [
      "Aged, stress-relieved closed-grain cast iron column and radial arm",
      "All-geared headstock with hardened and ground alloy steel gears",
      "Independent motorized radial arm elevation with safety nut protection",
      "Wide range of spindle speeds (8 to 16 steps) and automatic power feed"
    ],
    applications: [
      "Drilling, reaming, counterboring, and tapping on heavy castings",
      "Boiler plates, heat exchanger tube sheets, and structural steel beams"
    ],
    specifications: {
      "Models": "BPR-25 / RD-40 / RD-50 / HRD 60x2000 PRO",
      "Drilling Capacity in Steel": "25 mm / 40 mm / 50 mm / 60 mm",
      "Drilling Radius / Arm Length": "910 mm / 1115 mm / 1770 mm / 2000 mm",
      "Spindle Nose Taper": "MT-3 / MT-4 / MT-5",
      "Spindle Travel": "175 mm to 315 mm",
      "Spindle Speeds": "8 to 16 Speeds (e.g., 90 – 1000 RPM)",
      "Power Supply": "415V / 50Hz / 3 Phase"
    }
  },
  {
    id: "precision-pillar-drill-machine-bde-series",
    name: "Precision Pillar Drilling Machine",
    category: "Pillar Drill Machines",
    categorySlug: "pillar-drill",
    group: "Drilling",
    featured: false,
    models: ["BMT-13", "BDE-16", "BMT-20H", "BDE-25", "ED-50", "Z5045"],
    image: "assets/products/drilling/pillar-drill-bde.jpg",
    shortDescription: "Belt-drive and geared pillar drilling machines from 13 mm to 50 mm capacity for workshop and production drilling.",
    description: "Available in both high-speed belt-drive (BMT / BDE Series) and heavy-duty geared head configurations (ED-50 / Z5045 Drilling & Tapping), our Pillar Drilling Machines provide concentric spindle accuracy and rotatable worktables.",
    features: [
      "Precision ground thick-walled tubular column for zero deflection",
      "High-concentricity alloy steel spindle supported on precision ball bearings",
      "360° rotatable and ±90° tiltable worktable with rack-and-pinion elevation"
    ],
    applications: [
      "General workshop drilling, countersinking, and spot facing",
      "Production line component drilling and jig work"
    ],
    specifications: {
      "Models": "BMT-13 / BDE-16 / BMT-20H / BDE-25 / ED-50 / Z5045",
      "Drilling Capacity": "13 mm / 16 mm / 20 mm / 25 mm / 45 mm / 50 mm",
      "Spindle Taper": "MT-2 / MT-3 / MT-4",
      "Spindle Travel": "85 mm to 180 mm",
      "Spindle Speed Range": "87 – 3200 RPM (Model Dependent)",
      "Motor Power": "0.55 kW to 2.2 kW"
    }
  },
  {
    id: "electric-servo-and-gear-tapping-machines",
    name: "Electric Servo Arm & Pitch-Controlled Tapping Machine",
    category: "Tapping Machines",
    categorySlug: "tapping",
    group: "Drilling",
    featured: false,
    models: ["BT-50", "BT-80", "ETM-16", "ETM-30", "ETM-36"],
    image: "assets/products/drilling/electric-tapping-machine.jpg",
    shortDescription: "High-speed flexible arm electric servo tapping and gear-driven pitch-controlled tapping machines.",
    description: "Engineered to eliminate tap breakage and accelerate threading productivity, our Tapping Machine line includes Articulated Servo Electric Tapping Arms and Gear-Type Pitch-Controlled Vertical Tapping Machines.",
    features: [
      "Servo motor drive with programmable depth, speed, and torque overload clutch",
      "Balanced articulated cantilever arm covering a 1000 mm to 1200 mm working radius",
      "BT-50 / BT-80 models feature positive lead-screw pitch control for accurate threads"
    ],
    applications: [
      "Blind-hole and through-hole tapping in steel, cast iron, and aluminum",
      "Laser-cut sheet metal plates, machine frames, and mold bases"
    ],
    specifications: {
      "Servo Models": "ETM-16 (M3–M16) / ETM-30 (M6–M30) / ETM-36 (M6–M36)",
      "Gear Pitch Models": "BT-50 (Up to M10 Steel / M12 CI) / BT-80 (Up to M16)",
      "Working Radius (Servo Arm)": "1000 mm to 1200 mm",
      "Spindle Speed": "0 – 312 RPM (Servo) / 155 – 1340 RPM (BT Series)"
    }
  },
  {
    id: "bolt-threading-and-thread-rolling-machine",
    name: "Heavy Duty Bolt Threading & Thread Rolling Machine",
    category: "Threading Machines",
    categorySlug: "threading",
    group: "Drilling",
    featured: false,
    models: ["B-40", "B-65", "HTR-Series"],
    image: "assets/products/drilling/bolt-threading-machine.jpg",
    shortDescription: "Tangential die head bolt threading machines and hydraulic cold thread rolling machines for fasteners and rods.",
    description: "The B-40 and B-65 Bolt Threading Machines are built for continuous threading of bolts, tie rods, anchor rods, and pipes using precision tangential chasers.",
    features: [
      "40 mm hollow spindle bore supported on heavy-duty taper roller bearings",
      "Hardened cast steel gears running in an oil bath for quiet 60 / 90 RPM operation",
      "Self-opening tangential die head for rapid thread release"
    ],
    applications: [
      "Foundation bolts, tie rods, stud bolts, and scaffolding pipes",
      "Construction fastener manufacturing and infrastructure hardware"
    ],
    specifications: {
      "Models": "B-40 / B-65 / HTR-Series",
      "Bolt Threading Capacity": "3/8\" to 1-1/2\" (B-40) / 1/2\" to 2-1/2\" (B-65)",
      "Length of Bed": "52 Inches (B-40) / 72 Inches (B-65)",
      "Spindle Bore": "40 mm",
      "Spindle Speeds": "2 Speeds (60 & 90 RPM)"
    }
  },
  {
    id: "hydraulic-surface-grinding-machine-hsg-series",
    name: "Hydraulic Precision Surface Grinding Machine (HSG Series)",
    category: "Surface Grinding Machines",
    categorySlug: "surface-grinding",
    group: "Grinding",
    featured: true,
    models: ["HSG4523A+", "HSG5025A+", "HSG6030A+", "HSG8040A+", "HSG10040A+"],
    image: "assets/products/grinding/hsg-surface-grinder.jpg",
    shortDescription: "High-rigidity hydraulic surface grinder with 0.005 mm accuracy, vane pump table drive, and electromagnetic chuck.",
    description: "The HSG Series Hydraulic Surface Grinding Machine is engineered for micron-level surface flatness and parallelism across toolroom dies, press tools, and precision plates.",
    features: [
      "High-rigidity ribbed cast iron column and base for thermal and dynamic stability",
      "0.005 mm surface grinding accuracy with micro-feed vertical graduation",
      "Smooth hydraulic longitudinal movement powered by a precision vane pump",
      "Supplied with electromagnetic chuck, diamond dresser base, and balancing stand"
    ],
    applications: [
      "Precision die blocks, mold plates, and press tool punches",
      "Machine tool slideways, gauge blocks, and fixture plates"
    ],
    specifications: {
      "Models": "HSG4523A+ / HSG5025A+ / HSG6030A+ / HSG8040A+ / HSG10040A+",
      "Grinding Capacity (L x W x H)": "450x230x330 mm up to 1000x400x430 mm",
      "Longitudinal Table Travel": "500 mm to 1020 mm",
      "Cross Table Travel": "250 mm to 440 mm",
      "Grinding Accuracy": "0.005 mm",
      "Spindle Speed": "2850 RPM (50 Hz)"
    }
  },
  {
    id: "manual-precision-surface-grinder-bsg-series",
    name: "Manual Precision Surface Grinding Machine (BSG Series)",
    category: "Surface Grinding Machines",
    categorySlug: "surface-grinding",
    group: "Grinding",
    featured: false,
    models: ["BSG-175", "BSG-225", "BSG-250", "BSG-300"],
    image: "assets/products/grinding/bsg-manual-surface-grinder.jpg",
    shortDescription: "Compact, vibration-free manual surface grinder for toolrooms, die maintenance, and small precision parts.",
    description: "The BSG Series Manual Surface Grinding Machine is designed for sensitive, high-precision manual grinding of tools, punches, shims, and small fixtures.",
    features: [
      "Vibration-free, dynamically balanced grinding wheel spindle",
      "Effortless longitudinal table movement on precision steel ball ways",
      "Fine vertical and cross feed graduations for toolroom accuracy"
    ],
    applications: [
      "Press tool punch and die resharpening",
      "Precision spacer, shim, and gauge grinding"
    ],
    specifications: {
      "Models": "BSG-175 / BSG-225 / BSG-250 / BSG-300",
      "Operation Type": "Manual Longitudinal & Cross Feed",
      "Spindle Speed": "2850 RPM",
      "Spindle Motor Power": "1.0 HP to 1.5 HP (1.1 kW)"
    }
  },
  {
    id: "centerless-grinding-machine-sl-series",
    name: "High Precision Centerless Grinding Machine (SL Series)",
    category: "Centerless Grinding Machines",
    categorySlug: "centerless-grinding",
    group: "Grinding",
    featured: false,
    models: ["SL-75", "SL-100", "SL-150"],
    image: "assets/products/grinding/centerless-grinder-sl.jpg",
    shortDescription: "Production centerless grinder for high-throughput cylindrical, shoulder, and taper grinding of round bars and pins.",
    description: "The SL Series Centerless Grinding Machine is engineered for continuous, close-tolerance outside diameter (OD) grinding of pins, shafts, bushes, and cylindrical rollers.",
    features: [
      "Supports both through-feed cylindrical grinding and in-feed plunge grinding",
      "Heavy-duty grinding wheel and variable-speed regulating wheel drive",
      "Hydraulic wheel dressing units for both grinding and regulating wheels"
    ],
    applications: [
      "Automotive piston pins, shock absorber rods, and valve stems",
      "Bearing rollers, dowel pins, and textile machinery shafts"
    ],
    specifications: {
      "Models": "SL-75 / SL-100 / SL-150",
      "Grinding Diameter Range": "2 – 75 mm (SL-75) / 3 – 100 mm (SL-100) / 5 – 150 mm (SL-150)",
      "Grinding Wheel Size (SL-75)": "350 x 100 x 127 mm",
      "Grinding Wheel Size (SL-150)": "500 x 200 x 304.8 mm"
    }
  },
  {
    id: "universal-cylindrical-and-tool-grinding-machine",
    name: "Universal Cylindrical & Tool Grinding Machine",
    category: "Grinding Machines",
    categorySlug: "grinding",
    group: "Grinding",
    featured: false,
    models: ["BMTU-800", "UCG-500", "UCG-1000", "U2 / U3 Tool Grinder"],
    image: "assets/products/grinding/cylindrical-grinder-bmtu.jpg",
    shortDescription: "Precision external and internal cylindrical grinder and universal tool & cutter grinding machines.",
    description: "Our Universal Cylindrical and Tool Grinding Machines are built for external OD grinding, internal bore grinding, taper grinding, and multi-angle cutter resharpening.",
    features: [
      "Swiveling table and workhead for accurate taper and cylindrical grinding",
      "Internal grinding attachment option for precision bore finishing",
      "Universal Tool & Cutter models support end mills, reamers, and lathe tools"
    ],
    applications: [
      "Stepped shaft OD and bearing journal grinding",
      "Resharpening milling cutters, drills, taps, and cutting tools"
    ],
    specifications: {
      "Models": "BMTU-800 / UCG-500 / UCG-1000 / U2 / U3",
      "Distance Between Centers": "500 mm / 800 mm / 1000 mm / 1500 mm",
      "Grinding Operations": "External OD, Internal ID, Face & Taper Grinding"
    }
  },
  {
    id: "nc-hydraulic-press-brake-machine-ncf-series",
    name: "NC Front Cylinder Hydraulic Press Brake Machine (NCF Series)",
    category: "Press Brake Machines",
    categorySlug: "press-brake",
    group: "Press",
    featured: true,
    models: ["NCF-40T/2500", "NCF-63T/2500", "NCF-100T/3200", "NCF-160T/3200", "NCF-250T/4000"],
    image: "assets/products/press/ncf-press-brake.jpg",
    shortDescription: "Heavy-duty NC hydraulic press brake with ESTUN E21s controller, motorized back gauge, and precision tooling.",
    description: "The NCF Series NC Front Cylinder Hydraulic Press Brake Machine delivers accurate, repeatable sheet metal bending across capacities from 30 Tons up to 800 Tons and bending lengths from 1600 mm to 6000 mm.",
    features: [
      "All-steel welded monoblock frame stress-relieved for minimal deflection",
      "ESTUN E21s NC controller managing bend depth (Y-axis) and back gauge (X-axis)",
      "Synchronized twin hydraulic cylinders with mechanical torsion bar",
      "Motorized back gauge with ball screw transmission (500–600 mm stroke)"
    ],
    applications: [
      "Electrical enclosures, control cabinets, and switchgear panels",
      "Architectural cladding, elevator panels, and commercial kitchen equipment"
    ],
    specifications: {
      "Series Range": "NCF Series (30 Ton to 800 Ton)",
      "Bending Force": "300 kN (30T) to 8000 kN (800T)",
      "Worktable Length": "1600 mm to 6000 mm",
      "NC Control System": "ESTUN E21s NC Controller",
      "Back Gauge Stroke": "500 mm to 600 mm (Motorized)"
    }
  },
  {
    id: "h-type-and-c-type-hydraulic-press-machine",
    name: "H-Type & C-Type Hydraulic Press Machine",
    category: "Hydraulic Press Machines",
    categorySlug: "hydraulic-press",
    group: "Press",
    featured: false,
    models: ["BHCP-20", "BHCP-50", "BHCP-100", "BHCP-200", "H-Type 50T–300T"],
    image: "assets/products/press/h-type-hydraulic-press.jpg",
    shortDescription: "Industrial H-frame and C-frame hydraulic presses from 20 to 300 tons for deep drawing, forming, and pressing.",
    description: "Our Hydraulic Press range includes C-Frame Hydraulic Power Presses (BHCP Series, 20 to 200 Tons) and H-Frame Four-Column / Side-Frame Hydraulic Presses (up to 300 Tons).",
    features: [
      "Heavy fabricated steel H-frame or C-frame structure for high rigidity",
      "Compact, low-noise hydraulic power pack with adjustable pressure relief",
      "Selector switch for Auto, Single-Stroke, and Inching (Set-up) modes"
    ],
    applications: [
      "Sheet metal deep drawing, embossing, forming, and blanking",
      "Bearing, bush, and shaft press-fitting assembly"
    ],
    specifications: {
      "C-Type Hydraulic Models": "BHCP-20 to BHCP-200 (20 Ton – 200 Ton)",
      "H-Type Hydraulic Models": "5 Ton to 300 Ton Capacities",
      "Adjustable Stroke Length": "Up to 250 mm (BHCP) / 320 – 1065 mm (H-Type)"
    }
  },
  {
    id: "pneumatic-and-mechanical-power-press-machine",
    name: "Pneumatic & Mechanical Power Press Machine",
    category: "Power Press Machines",
    categorySlug: "power-press",
    group: "Press",
    featured: false,
    models: ["BNCP-30 to BNCP-200", "BHP-30 to BHP-500", "BCP-05 to BCP-200"],
    image: "assets/products/press/pneumatic-power-press.jpg",
    shortDescription: "C-type and H-type pneumatic and mechanical crank power presses from 5 tons to 500 tons for stamping and punching.",
    description: "Designed for high-speed sheet metal stamping, blanking, piercing, and forming, our Power Press line includes Pneumatic Clutch Power Presses (BNCP), H-Type Presses (BHP), and C-Type Presses (BCP).",
    features: [
      "All-steel welded frame construction resists deflection under full tonnage",
      "Forged alloy steel crankshaft machined and ground to close tolerances",
      "Pneumatic clutch and brake combination (BNCP) or rolling key clutch (BCP/BHP)"
    ],
    applications: [
      "High-volume sheet metal punching, blanking, and progressive die stamping",
      "Automotive brackets, washers, electrical stampings, and hardware"
    ],
    specifications: {
      "Pneumatic Models (BNCP)": "BNCP-30 to BNCP-200 (30 Ton – 200 Ton)",
      "H-Type Models (BHP)": "BHP-30 to BHP-500 (30 Ton – 500 Ton)",
      "C-Type Models (BCP)": "BCP-05 to BCP-200 (5 Ton – 200 Ton)",
      "Crankshaft Diameter": "85 mm to 230 mm (Model Dependent)"
    }
  },
  {
    id: "hydraulic-and-mechanical-shearing-machine",
    name: "NC Hydraulic Guillotine & Mechanical Shearing Machine",
    category: "Shearing Machines",
    categorySlug: "shearing",
    group: "Sheet Metal",
    featured: true,
    models: ["NCS 4x2500", "HGS 6x2500", "HGS 8x3200", "MSC-2x1300", "MSC-2x1600"],
    image: "assets/products/sheet-metal/ncs-shearing-machine.jpg",
    shortDescription: "Precision hydraulic guillotine and mechanical sheet metal shearing machines for burr-free straight cutting.",
    description: "Our Shearing Machine range spans NC Hydraulic Guillotine Shears (4 mm to 16 mm thickness) and Mechanical Electric Shearing Machines (MSC Series).",
    features: [
      "Solid steel plate fabricated frame and ball-transfer worktable",
      "Hydraulic sheet hold-down system prevents sheet slippage during cutting",
      "High-carbon, high-chromium (HCHC) four-edge interchangeable shear blades",
      "Motorized back gauge with digital readout on NC hydraulic models"
    ],
    applications: [
      "Sheet metal sizing for laser, turret punch, and press brake operations",
      "Control panel fabrication, HVAC ducting, and steel furniture"
    ],
    specifications: {
      "NC Hydraulic Models": "NCS 4x2500 / HGS 6x2500 / HGS 8x3200 / HGS 12x3200",
      "Mechanical Models": "MSC-2x1300 (1300 x 2 mm) / MSC-2x1600 (1600 x 2 mm)",
      "Shearing Thickness Range": "2 mm to 16 mm Mild Steel",
      "Shearing Length Range": "1300 mm to 4000 mm"
    }
  },
  {
    id: "sheet-metal-box-and-pan-folding-machine",
    name: "Sheet Metal Folding Machine (W & PBB Series)",
    category: "Folding Machines",
    categorySlug: "folding",
    group: "Sheet Metal",
    featured: false,
    models: ["PBB 1020/2.5", "W-2.5x1220", "W-2x2040A", "W-2.5x2540A", "W-2.0x3050A"],
    image: "assets/products/sheet-metal/folding-machine-w.jpg",
    shortDescription: "Manual and foot-operated segmented box & pan sheet metal folding machines with 0–135° bending angle.",
    description: "The W Series and PBB Series Sheet Metal Folding Machines are built for forming complex box sections, pans, trays, ducts, and architectural profiles.",
    features: [
      "Shiftable, hardened segmented upper fingers for deep box and pan folding",
      "Counterbalanced folding leaf with adjustable counterweight hammers",
      "Bending angle adjustable from 0° to 135° with angle stop gauge"
    ],
    applications: [
      "HVAC ductwork, electrical distribution boxes, and tray fabrication",
      "Commercial kitchen equipment, stainless steel sinks, and cabinets"
    ],
    specifications: {
      "Models": "PBB 1020/2.5 / W-2.5x1220 / W-2x2040A / W-2.5x2540A / W-2.0x3050A",
      "Working Length": "1020 mm / 1220 mm / 2040 mm / 2540 mm / 3050 mm",
      "Max. Sheet Thickness": "2.0 mm to 2.5 mm",
      "Bending Angle Range": "0° – 135°"
    }
  },
  {
    id: "cnc-and-hydraulic-pipe-profile-bending-machine",
    name: "NC Hydraulic & Automatic Pipe Bending Machine",
    category: "Pipe / Profile Machines",
    categorySlug: "pipe-profile",
    group: "Sheet Metal",
    featured: false,
    models: ["NCB-38NC", "APB-38", "CNC-100x8", "HPB-Series"],
    image: "assets/products/sheet-metal/ncb-pipe-bending.jpg",
    shortDescription: "Single-head hydraulic NC and automatic mandrel pipe bending machines for round, square, and profile tubes.",
    description: "Designed for wrinkle-free, consistent radius bending of mild steel, stainless steel, and alloy tubes, our Pipe & Profile Bending range includes the NCB-38NC and Heavy-Duty CNC Pipe Benders.",
    features: [
      "NC / PLC microprocessor control with multi-angle bend program memory",
      "Hydraulic clamping, pressure die assist, and mandrel retraction system",
      "High production output up to 200 bends per hour"
    ],
    applications: [
      "Automotive exhaust pipes, roll cages, and seating frames",
      "Tubular furniture, hospital equipment, and gym machinery"
    ],
    specifications: {
      "Models": "NCB-38NC / APB-38 / CNC-100x8 / CNC-110x8",
      "Max. Pipe Capacity (NCB-38NC)": "Ø38 mm x 2.0 mm",
      "Max. Pipe Capacity (Heavy CNC)": "Ø100 x 8 mm / Ø110 x 8 mm",
      "Max. Bending Radius": "R200 mm"
    }
  },
  {
    id: "cnc-fiber-laser-sheet-and-tube-cutting-machine",
    name: "CNC Fiber Laser Cutting Machine (Sheet & Tube)",
    category: "Laser Cutting Machines",
    categorySlug: "laser-cutting",
    group: "Laser",
    featured: true,
    models: ["BDC-3015", "BDC-4015", "BDC-6020", "LaserCut 1530", "LaserCut 2040"],
    image: "assets/products/laser/fiber-laser-cutting.jpg",
    shortDescription: "High-speed CNC fiber laser cutting systems with CYPCut control and 1.5 kW to 12 kW laser power options.",
    description: "The BDC and LaserCut Series CNC Fiber Laser Cutting Machines deliver high-speed, dross-free cutting of carbon steel, stainless steel, aluminum, brass, and copper sheets and tubes.",
    features: [
      "Heavy-duty stress-relieved welded bed for high-acceleration stability",
      "Auto-focus laser cutting head with capacitive height sensing",
      "CYPCut CNC control system with automatic nesting and edge-seeking",
      "Available in flat sheet, exchange pallet table, and 6000 mm tube cutting configurations"
    ],
    applications: [
      "Precision sheet metal job shops and OEM fabrication plants",
      "Electrical switchgear, elevator manufacturing, and textile machinery"
    ],
    specifications: {
      "Sheet Models": "LaserCut 1325 / 1530 / 2040 / 2060 / BDC-3015 / BDC-4020 / BDC-8025",
      "Working Area Options": "1500x3000 mm / 2000x4000 mm / 2000x6000 mm / 2500x8000 mm",
      "Laser Power Options": "1.5 kW / 2.0 kW / 3.0 kW / 6.0 kW / 12.0 kW",
      "CNC Control System": "CYPCut Fiber Laser Control System"
    }
  },
  {
    id: "fiber-laser-marking-and-welding-machine",
    name: "Industrial Fiber Laser Marking & 4-in-1 Welding Machine",
    category: "Fiber Laser Marking Machines",
    categorySlug: "fiber-laser-marking",
    group: "Laser",
    featured: false,
    models: ["FLM-20W", "FLM-30W", "FLM-50W", "FLW 4-in-1 (1500W / 2000W)"],
    image: "assets/products/laser/fiber-laser-marking.jpg",
    shortDescription: "High-speed galvo fiber laser marking systems for permanent engraving and 4-in-1 handheld fiber laser welders.",
    description: "Our Fiber Laser Marking Systems provide permanent, high-contrast serial number, barcode, QR code, and logo engraving on metals and industrial plastics.",
    features: [
      "High-speed digital galvanometer scanner for crisp micro-character marking",
      "Air-cooled maintenance-free fiber laser source (20W / 30W / 50W)",
      "4-in-1 Handheld Laser Welder combines welding, rust cleaning, and thin cutting"
    ],
    applications: [
      "Nameplate engraving, bearing rings, cutting tools, and surgical instruments",
      "Automotive part traceability (QR / DataMatrix codes) and valve bodies"
    ],
    specifications: {
      "Marking Models": "FLM-20W / FLM-30W / FLM-50W",
      "Marking Area": "110x110 mm / 175x175 mm / 200x200 mm",
      "Laser Wavelength": "1064 nm",
      "Welding Models": "4-in-1 Fiber Laser Welder (1500W / 2000W)"
    }
  },
  {
    id: "heavy-duty-slotting-machine-bhs-series",
    name: "Heavy Duty Precision Slotting Machine (BHS Series)",
    category: "Slotting Machines",
    categorySlug: "slotting",
    group: "Specialized",
    featured: false,
    models: ["BHS-10", "BHS-12-14", "BHS-16-18", "BHS-20-22", "BHS-24-26", "BHS-30-32", "BHS-36E"],
    image: "assets/products/specialized/bhs-slotting-machine.jpg",
    shortDescription: "Industrial vertical slotting machine with rotary indexing table for internal keyways, splines, and slots.",
    description: "The BHS Series Heavy Duty Slotting Machine is built for internal and external keyway cutting, blind-hole slotting, internal gear tooth shaping, and die relief machining.",
    features: [
      "Heavy close-grained cast iron column and base for chatter-free vertical cutting",
      "Adjustable vertical ram stroke from 10 inches up to 40 inches",
      "Integrated 360° graduated rotary indexing table (15\" to 48\" diameter)"
    ],
    applications: [
      "Internal keyways in gears, pulleys, flywheels, and couplings",
      "Internal and external splines, square holes, and polygon profiles"
    ],
    specifications: {
      "Models": "BHS-10 / BHS-12-14 / BHS-16-18 / BHS-20-22 / BHS-24-26 / BHS-30-32 / BHS-36E",
      "Stroke Length Range": "10 Inches (250 mm) to 40 Inches (1000 mm)",
      "Rotary Table Diameter": "15 Inches (380 mm) to 48 Inches (1220 mm)"
    }
  },
  {
    id: "automatic-saw-blade-sharpener-s380-q10",
    name: "Automatic Bandsaw & Circular Saw Blade Sharpener",
    category: "Saw Blade Sharpeners",
    categorySlug: "saw-blade-sharpeners",
    group: "Specialized",
    featured: false,
    models: ["S380", "Q6", "MR-Q8", "Q10", "S450"],
    image: "assets/products/specialized/saw-blade-sharpener-s380.jpg",
    shortDescription: "Automatic tooth-indexing grinding machines for resharpening metal-cutting bandsaw and circular saw blades.",
    description: "Extend blade life and maintain straight cutting accuracy in-house with the S380 Bandsaw Blade Sharpener and Q10 / S450 Circular Saw Blade Resharpeners.",
    features: [
      "Automatic tooth indexing feed mechanism for uniform tooth height",
      "S380 sharpens bandsaw blades from 16 mm to 45 mm width (3–30 mm pitch)",
      "Q10 / S450 models resharpen circular HSS and TCT blades from Ø60 to Ø450 mm"
    ],
    applications: [
      "In-house resharpening of horizontal and vertical bandsaw blades",
      "Circular cold saw and TCT saw blade maintenance"
    ],
    specifications: {
      "Bandsaw Sharpener Model": "S380 (Blade Width: 16 – 45 mm, Tooth Pitch: 3 – 30 mm)",
      "Circular Blade Models": "Q6 / MR-Q8 / Q10 (Ø60 – 350 mm) / S450 (Arc Tooth)",
      "Grinding Wheel Diameter": "150 mm",
      "Motor Power": "0.55 kW to 0.75 kW (1 HP)"
    }
  },
  {
    id: "3-in-1-combination-shear-brake-roll-machine",
    name: "3-in-1 Combination Shear, Brake & Roll Workshop Machine",
    category: "Other Workshop Machinery",
    categorySlug: "other-workshop",
    group: "Specialized",
    featured: false,
    models: ["3-IN-1/305", "3-IN-1/760", "3-IN-1/1016", "3-IN-1/1320x1.5"],
    image: "assets/products/specialized/3-in-1-combination-machine.jpg",
    shortDescription: "Space-saving multipurpose sheet metal machine combining shearing, press braking, and slip rolling in one frame.",
    description: "Ideal for prototyping shops, maintenance departments, and compact fabrication units, the 3-in-1 Combination Machine integrates a guillotine sheet shear, a segmented press brake, and a three-roll slip roller.",
    features: [
      "Combines sheet shearing, segmented box/pan bending, and cylinder rolling",
      "Segmented upper brake fingers allow forming of trays and shallow pans",
      "Precision ground slip rolls with wire-grooved bottom roll"
    ],
    applications: [
      "R&D prototyping labs and industrial maintenance workshops",
      "Custom HVAC fittings, guards, ducts, and cylindrical cones"
    ],
    specifications: {
      "Models": "3-IN-1/305 / 3-IN-1/760 / 3-IN-1/1016 / 3-IN-1/1320x1.5",
      "Bed Width Range": "305 mm to 1320 mm",
      "Max. Shearing / Bending / Rolling Thickness": "1.0 mm to 1.5 mm Mild Steel",
      "Max. Bending Angle": "90°"
    }
  }
];
