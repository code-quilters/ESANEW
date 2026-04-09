export type ProductCategory = "servers" | "workstations"
export type ProductBrand = "hp" | "dell"
export type FormFactor = "1U Rack" | "2U Rack" | "4U Rack" | "Tower / 4U Rack" | "Tower" | "Mobile"

export interface ProductVariant {
  id: string
  label: string
  cpu: string
  ram: string
  storage: string
  price: number
}

export interface Product {
  id: string
  brand: ProductBrand
  category: ProductCategory
  name: string
  formFactor: FormFactor
  generation: string
  description: string
  basePrice: number
  tag: string | null
  tagColor?: string
  specs: string[]
  variants?: ProductVariant[]
  badge?: string
}

export const PRODUCTS: Product[] = [

  // ══════════════════════════════════════════════════
  // HP SERVERS — 1U
  // ══════════════════════════════════════════════════
  {
    id: "hp-dl360-g9",
    brand: "hp", category: "servers",
    name: "HPE ProLiant DL360 Gen9",
    formFactor: "1U Rack", generation: "Gen9",
    description: "The classic 1U rack server — battle-tested for virtualisation, web hosting, and enterprise databases. Excellent refurbished value.",
    basePrice: 1299, tag: "Refurbished", tagColor: "amber",
    specs: ["Up to 2× Intel Xeon E5-2600 v4", "24 DIMM Slots · up to 768 GB", "Up to 10 SFF / 4 LFF Drives", "FlexibleLOM · iLO 4"],
    variants: [
      { id: "dl360g9-base", label: "Base",    cpu: "2× Xeon E5-2620 v4",  ram: "64 GB DDR4",   storage: "2× 1.2 TB SAS",  price: 1299 },
      { id: "dl360g9-mid",  label: "Mid",     cpu: "2× Xeon E5-2650 v4",  ram: "128 GB DDR4",  storage: "4× 1.2 TB SAS",  price: 1899 },
      { id: "dl360g9-high", label: "High",    cpu: "2× Xeon E5-2690 v4",  ram: "256 GB DDR4",  storage: "6× 1.8 TB SAS",  price: 2599 },
    ],
  },
  {
    id: "hp-dl360-g10",
    brand: "hp", category: "servers",
    name: "HPE ProLiant DL360 Gen10",
    formFactor: "1U Rack", generation: "Gen10",
    description: "High-performance 1U density-optimised server ideal for virtualisation, database, and high-performance computing.",
    basePrice: 4299, tag: "Best Seller", tagColor: "blue",
    specs: ["Up to 2× Intel Xeon Scalable", "24 DIMM Slots · up to 3 TB", "Up to 10 SFF Drives", "800W PSU · iLO 5"],
    variants: [
      { id: "dl360g10-base", label: "Base",   cpu: "2× Xeon Silver 4210R", ram: "64 GB DDR4",   storage: "2× 960 GB SSD",  price: 4299 },
      { id: "dl360g10-mid",  label: "Mid",    cpu: "2× Xeon Gold 5218R",   ram: "192 GB DDR4",  storage: "4× 1.92 TB SSD", price: 5999 },
      { id: "dl360g10-high", label: "High",   cpu: "2× Xeon Gold 6248R",   ram: "384 GB DDR4",  storage: "6× 1.92 TB SSD", price: 8499 },
    ],
  },
  {
    id: "hp-dl360-g10p",
    brand: "hp", category: "servers",
    name: "HPE ProLiant DL360 Gen10 Plus",
    formFactor: "1U Rack", generation: "Gen10 Plus",
    description: "Enhanced 1U platform with 3rd Gen Intel Xeon Scalable processors and PCIe Gen4 support for next-gen NVMe.",
    basePrice: 5499, tag: null,
    specs: ["Up to 2× Intel Xeon 3rd Gen", "32 DIMM Slots · up to 4 TB", "Up to 10 SFF / NVMe Drives", "PCIe Gen4 · iLO 5"],
    variants: [
      { id: "dl360g10p-base", label: "Base",  cpu: "2× Xeon Gold 5315Y",   ram: "128 GB DDR4",  storage: "4× 1.92 TB NVMe", price: 5499 },
      { id: "dl360g10p-high", label: "High",  cpu: "2× Xeon Gold 6326",    ram: "256 GB DDR4",  storage: "8× 3.84 TB NVMe", price: 9299 },
    ],
  },

  // ══════════════════════════════════════════════════
  // HP SERVERS — 2U
  // ══════════════════════════════════════════════════
  {
    id: "hp-dl380-g9",
    brand: "hp", category: "servers",
    name: "HPE ProLiant DL380 Gen9",
    formFactor: "2U Rack", generation: "Gen9",
    description: "Industry workhorse for mixed enterprise workloads. Excellent expandability and outstanding refurbished value.",
    basePrice: 1599, tag: "Value Pick", tagColor: "emerald",
    specs: ["Up to 2× Intel Xeon E5-2600 v4", "24 DIMM Slots · up to 768 GB", "Up to 24 SFF / 12 LFF Drives", "500 W Flex Slot PSU · iLO 4"],
    variants: [
      { id: "dl380g9-base", label: "Base",    cpu: "2× Xeon E5-2620 v4",  ram: "64 GB DDR4",   storage: "4× 1.2 TB SAS",  price: 1599 },
      { id: "dl380g9-mid",  label: "Mid",     cpu: "2× Xeon E5-2660 v4",  ram: "128 GB DDR4",  storage: "8× 1.8 TB SAS",  price: 2299 },
      { id: "dl380g9-high", label: "High",    cpu: "2× Xeon E5-2699 v4",  ram: "256 GB DDR4",  storage: "12× 1.8 TB SAS", price: 3499 },
    ],
  },
  {
    id: "hp-dl380-g10",
    brand: "hp", category: "servers",
    name: "HPE ProLiant DL380 Gen10",
    formFactor: "2U Rack", generation: "Gen10",
    description: "The industry-standard 2U server with world-class performance and expandability for diverse enterprise workloads.",
    basePrice: 5899, tag: "Most Popular", tagColor: "violet",
    specs: ["Up to 2× Intel Xeon Scalable", "24 DIMM Slots · up to 3 TB", "Up to 30 SFF / 12 LFF Drives", "HPE iLO 5 · Smart Array"],
    variants: [
      { id: "dl380g10-base", label: "Base",   cpu: "2× Xeon Silver 4210R", ram: "128 GB DDR4",  storage: "4× 1.92 TB SSD",  price: 5899 },
      { id: "dl380g10-mid",  label: "Mid",    cpu: "2× Xeon Gold 5218R",   ram: "256 GB DDR4",  storage: "8× 3.84 TB SSD",  price: 8299 },
      { id: "dl380g10-high", label: "High",   cpu: "2× Xeon Gold 6248R",   ram: "512 GB DDR4",  storage: "12× 3.84 TB NVMe",price: 13499},
    ],
  },

  // ══════════════════════════════════════════════════
  // HP SERVERS — 4U
  // ══════════════════════════════════════════════════
  {
    id: "hp-dl580-g10",
    brand: "hp", category: "servers",
    name: "HPE ProLiant DL580 Gen10",
    formFactor: "4U Rack", generation: "Gen10",
    description: "Mission-critical 4U four-socket powerhouse for the most demanding SAP HANA, Oracle, and in-memory workloads.",
    basePrice: 14999, tag: "Enterprise", tagColor: "rose",
    specs: ["Up to 4× Intel Xeon Scalable", "48 DIMM Slots · up to 6 TB", "Up to 20 SFF Drives", "4 PCIe Slots · iLO 5"],
    variants: [
      { id: "dl580g10-base", label: "Standard", cpu: "4× Xeon Gold 5222",  ram: "512 GB DDR4",  storage: "8× 1.92 TB SSD",  price: 14999 },
      { id: "dl580g10-high", label: "High Mem", cpu: "4× Xeon Platinum 8280", ram: "3 TB DDR4", storage: "8× 3.84 TB SSD",  price: 34999 },
    ],
  },
  {
    id: "hp-ml350-g10",
    brand: "hp", category: "servers",
    name: "HPE ProLiant ML350 Gen10",
    formFactor: "Tower / 4U Rack", generation: "Gen10",
    description: "Dual-purpose tower/rack server with extensive storage capacity and flexible configurations for SMB environments.",
    basePrice: 4799, tag: null,
    specs: ["Up to 2× Intel Xeon Scalable", "24 DIMM Slots · up to 3 TB", "Up to 24 SFF Drives", "Convertible Tower/Rack"],
    variants: [
      { id: "ml350g10-base", label: "Base",   cpu: "1× Xeon Bronze 3204",  ram: "32 GB DDR4",   storage: "2× 1.2 TB SAS",  price: 4799 },
      { id: "ml350g10-high", label: "High",   cpu: "2× Xeon Gold 5218R",   ram: "256 GB DDR4",  storage: "8× 3.84 TB SSD", price: 9999 },
    ],
  },

  // ══════════════════════════════════════════════════
  // DELL SERVERS — 1U
  // ══════════════════════════════════════════════════
  {
    id: "dell-r650",
    brand: "dell", category: "servers",
    name: "Dell PowerEdge R650",
    formFactor: "1U Rack", generation: "15th Gen",
    description: "Enterprise 1U platform optimised for dense compute with 3rd Gen Intel Xeon Scalable processors and NVMe-first storage.",
    basePrice: 4599, tag: null,
    specs: ["Up to 2× Intel Xeon 3rd Gen", "32 DIMM Slots", "Up to 10× 2.5″ / NVMe Drives", "iDRAC9 · OpenManage"],
    variants: [
      { id: "r650-base", label: "Base",       cpu: "2× Xeon Silver 4310",  ram: "128 GB DDR4",  storage: "4× 1.92 TB SSD",  price: 4599 },
      { id: "r650-high", label: "High",       cpu: "2× Xeon Gold 6330",    ram: "256 GB DDR4",  storage: "8× 3.84 TB NVMe", price: 9999 },
    ],
  },
  {
    id: "dell-r660",
    brand: "dell", category: "servers",
    name: "Dell PowerEdge R660",
    formFactor: "1U Rack", generation: "16th Gen",
    description: "Latest-gen 1U rack server with 4th/5th Gen Intel Xeon processors and PCIe Gen5 NVMe for extreme throughput.",
    basePrice: 6299, tag: "Latest Gen", tagColor: "sky",
    specs: ["Up to 2× Intel Xeon 4th/5th Gen", "32 DIMM Slots", "PCIe Gen5 · E3.S NVMe", "iDRAC9 Datacenter"],
    variants: [
      { id: "r660-base", label: "Base",       cpu: "2× Xeon Gold 5415+",   ram: "128 GB DDR5",  storage: "4× 3.84 TB NVMe", price: 6299 },
      { id: "r660-high", label: "High",       cpu: "2× Xeon Platinum 8470N",ram: "512 GB DDR5", storage: "8× 7.68 TB NVMe", price: 15999},
    ],
  },

  // ══════════════════════════════════════════════════
  // DELL SERVERS — 2U
  // ══════════════════════════════════════════════════
  {
    id: "dell-r750",
    brand: "dell", category: "servers",
    name: "Dell PowerEdge R750",
    formFactor: "2U Rack", generation: "15th Gen",
    description: "Versatile 2U platform for AI/ML inference, virtualisation, and data-intensive workloads with up to 6 GPU support.",
    basePrice: 5999, tag: null,
    specs: ["Up to 2× Intel Xeon 3rd Gen", "32 DIMM Slots", "Up to 24 Drives", "Up to 6 GPUs · iDRAC9"],
    variants: [
      { id: "r750-base", label: "Base",       cpu: "2× Xeon Gold 5318Y",   ram: "256 GB DDR4",  storage: "8× 1.92 TB SSD",  price: 5999 },
      { id: "r750-gpu",  label: "GPU Config", cpu: "2× Xeon Gold 6330",    ram: "512 GB DDR4",  storage: "8× 3.84 TB NVMe", price: 12999},
    ],
  },
  {
    id: "dell-r760",
    brand: "dell", category: "servers",
    name: "Dell PowerEdge R760",
    formFactor: "2U Rack", generation: "16th Gen",
    description: "Next-gen 2U server delivering breakthrough performance for AI, HPC, and data-intensive workloads with PCIe Gen5.",
    basePrice: 7499, tag: "AI Ready", tagColor: "violet",
    specs: ["Up to 2× Intel Xeon 5th Gen", "32 DIMM Slots · DDR5", "PCIe Gen5 · Up to 4 GPUs", "iDRAC9 Datacenter"],
    variants: [
      { id: "r760-base", label: "Base",       cpu: "2× Xeon Gold 6430",    ram: "256 GB DDR5",  storage: "8× 3.84 TB NVMe", price: 7499 },
      { id: "r760-ai",   label: "AI Config",  cpu: "2× Xeon Platinum 8480+",ram: "1 TB DDR5",   storage: "8× 7.68 TB NVMe", price: 22999},
    ],
  },

  // ══════════════════════════════════════════════════
  // DELL SERVERS — 4U
  // ══════════════════════════════════════════════════
  {
    id: "dell-r960",
    brand: "dell", category: "servers",
    name: "Dell PowerEdge R960",
    formFactor: "4U Rack", generation: "16th Gen",
    description: "Four-socket 4U powerhouse for mission-critical databases, ERP systems, and in-memory computing at scale.",
    basePrice: 16999, tag: "Mission Critical", tagColor: "rose",
    specs: ["Up to 4× Intel Xeon 4th Gen", "64 DIMM Slots · up to 12 TB", "Up to 16 NVMe Drives", "Up to 12 PCIe Gen5"],
    variants: [
      { id: "r960-base", label: "Standard",   cpu: "4× Xeon Gold 6330",    ram: "1 TB DDR5",    storage: "8× 7.68 TB NVMe",  price: 16999 },
      { id: "r960-high", label: "Max",        cpu: "4× Xeon Platinum 8490H",ram: "8 TB DDR5",   storage: "16× 30.72 TB NVMe",price: 69999 },
    ],
  },
  {
    id: "dell-t560",
    brand: "dell", category: "servers",
    name: "Dell PowerEdge T560",
    formFactor: "Tower / 4U Rack", generation: "16th Gen",
    description: "Flexible tower server ideal for remote offices, branch locations, and edge environments — quiet enough for an office floor.",
    basePrice: 5199, tag: null,
    specs: ["Up to 2× Intel Xeon 4th Gen", "32 DIMM Slots", "Up to 32 Drives", "Quiet Tower Design · iDRAC9"],
    variants: [
      { id: "t560-base", label: "Base",       cpu: "1× Xeon Silver 4410Y", ram: "64 GB DDR5",   storage: "4× 1.92 TB SSD",  price: 5199 },
      { id: "t560-high", label: "High",       cpu: "2× Xeon Gold 5415+",   ram: "256 GB DDR5",  storage: "8× 3.84 TB SSD",  price: 9999 },
    ],
  },

  // ══════════════════════════════════════════════════
  // HP WORKSTATIONS
  // ══════════════════════════════════════════════════
  {
    id: "hp-z840",
    brand: "hp", category: "workstations",
    name: "HP Z840 Workstation",
    formFactor: "Tower", generation: "G1/G2",
    description: "The legendary dual-socket workstation that defined a generation. Outstanding refurbished value for rendering, simulation, and VFX.",
    basePrice: 1499, tag: "Classic", tagColor: "amber",
    specs: ["Up to 2× Intel Xeon E5-2600 v4", "16 DIMM Slots · up to 512 GB", "Up to 4 PCIe Slots", "825 W PSU · HP Remote Graphics"],
    variants: [
      { id: "z840-base", label: "Base",       cpu: "2× Xeon E5-2620 v4",  ram: "64 GB DDR4",   storage: "512 GB SSD + 2 TB HDD", price: 1499 },
      { id: "z840-mid",  label: "Mid",        cpu: "2× Xeon E5-2650 v4",  ram: "128 GB DDR4",  storage: "1 TB SSD + 4 TB HDD",   price: 1999 },
      { id: "z840-high", label: "High",       cpu: "2× Xeon E5-2699 v4",  ram: "256 GB DDR4",  storage: "2× 1 TB NVMe",          price: 2999 },
    ],
  },
  {
    id: "hp-z6-g4",
    brand: "hp", category: "workstations",
    name: "HP Z6 G4 Workstation",
    formFactor: "Tower", generation: "G4",
    description: "Dual-socket workstation with Intel Xeon Scalable processors, up to 384 GB RAM. Perfect for simulation, rendering, and large datasets.",
    basePrice: 2799, tag: "Pro Pick", tagColor: "blue",
    specs: ["Up to 2× Intel Xeon Scalable", "12 DIMM Slots · up to 384 GB ECC", "Up to 6 Storage Devices", "Up to 2 GPUs · 1125 W PSU"],
    variants: [
      { id: "z6g4-base", label: "Base",       cpu: "2× Xeon Silver 4214R", ram: "64 GB DDR4 ECC", storage: "512 GB NVMe + 2 TB HDD", price: 2799 },
      { id: "z6g4-mid",  label: "Mid",        cpu: "2× Xeon Gold 5220R",   ram: "128 GB DDR4 ECC", storage: "1 TB NVMe + 4 TB HDD",  price: 3999 },
      { id: "z6g4-high", label: "High",       cpu: "2× Xeon Gold 6244",    ram: "256 GB DDR4 ECC", storage: "2× 2 TB NVMe",          price: 5999 },
    ],
  },
  {
    id: "hp-z4-g5",
    brand: "hp", category: "workstations",
    name: "HP Z4 G5 Workstation",
    formFactor: "Tower", generation: "G5",
    description: "Single-socket workstation built for CAD, 3D modelling, simulation, and professional creative workflows.",
    basePrice: 3299, tag: "Popular", tagColor: "emerald",
    specs: ["Intel Xeon w3-2400 Series", "8 DIMM Slots · up to 256 GB", "Up to 4 Storage Devices", "Up to 2 GPUs"],
    variants: [
      { id: "z4g5-base", label: "Base",       cpu: "Xeon w3-2425",         ram: "32 GB DDR5 ECC", storage: "512 GB NVMe",            price: 3299 },
      { id: "z4g5-high", label: "High",       cpu: "Xeon w3-2435",         ram: "128 GB DDR5 ECC", storage: "2× 2 TB NVMe",          price: 5299 },
    ],
  },
  {
    id: "hp-z6-g5",
    brand: "hp", category: "workstations",
    name: "HP Z6 G5 Workstation",
    formFactor: "Tower", generation: "G5",
    description: "Dual-socket workstation for complex simulation, rendering, and data science with massive memory capacity.",
    basePrice: 5999, tag: null,
    specs: ["Up to 2× Intel Xeon w5/w7", "12 DIMM Slots · up to 512 GB DDR5", "Up to 6 Storage Devices", "Up to 2 GPUs · 1150 W PSU"],
    variants: [
      { id: "z6g5-base", label: "Base",       cpu: "2× Xeon w5-2445",      ram: "64 GB DDR5 ECC", storage: "1 TB NVMe",              price: 5999 },
      { id: "z6g5-high", label: "High",       cpu: "2× Xeon w7-2475X",     ram: "256 GB DDR5 ECC", storage: "2× 4 TB NVMe",         price: 11999},
    ],
  },
  {
    id: "hp-z8-g5",
    brand: "hp", category: "workstations",
    name: "HP Z8 G5 Workstation",
    formFactor: "Tower", generation: "G5",
    description: "Ultimate dual-socket workstation for extreme multi-GPU rendering, VFX, AI/ML development, and scientific computing.",
    basePrice: 9999, tag: "Flagship", tagColor: "rose",
    specs: ["Up to 2× Intel Xeon w9-3595X", "24 DIMM Slots · up to 4 TB DDR5", "Up to 9 Storage Devices", "Up to 3 GPUs · 1700 W PSU"],
    variants: [
      { id: "z8g5-base", label: "Standard",   cpu: "2× Xeon w9-3475X",     ram: "256 GB DDR5 ECC", storage: "2× 4 TB NVMe",         price: 9999 },
      { id: "z8g5-max",  label: "Max",        cpu: "2× Xeon w9-3595X",     ram: "1 TB DDR5 ECC",   storage: "4× 8 TB NVMe",         price: 24999},
    ],
  },
  {
    id: "hp-zbook-fury-g11",
    brand: "hp", category: "workstations",
    name: "HP ZBook Fury 16 G11",
    formFactor: "Mobile", generation: "G11",
    description: "Desktop-class performance in a mobile form factor. Built for engineers and creatives on the go.",
    basePrice: 3799, tag: "Mobile", tagColor: "sky",
    specs: ["Intel Core Ultra / Xeon", "Up to 128 GB RAM", "Up to 4 TB SSD", "NVIDIA RTX 5000 Ada"],
    variants: [
      { id: "zbook-base", label: "Base",      cpu: "Intel Core Ultra 7",   ram: "32 GB DDR5",     storage: "1 TB NVMe SSD",         price: 3799 },
      { id: "zbook-high", label: "High",      cpu: "Intel Xeon w7-2595X",  ram: "128 GB DDR5 ECC", storage: "4 TB NVMe SSD",        price: 7999 },
    ],
  },

  // ══════════════════════════════════════════════════
  // DELL WORKSTATIONS
  // ══════════════════════════════════════════════════
  {
    id: "dell-precision-3680",
    brand: "dell", category: "workstations",
    name: "Dell Precision 3680 Tower",
    formFactor: "Tower", generation: "2024",
    description: "Entry-level professional workstation for everyday CAD, BIM, and professional application workflows.",
    basePrice: 1999, tag: "Entry Level", tagColor: "emerald",
    specs: ["Intel Core i7/i9 or Xeon", "4 DIMM Slots · up to 128 GB", "Up to 4 Storage Devices", "1 GPU Slot"],
    variants: [
      { id: "p3680-base", label: "Base",      cpu: "Xeon w3-2223",         ram: "32 GB DDR5",     storage: "512 GB NVMe",           price: 1999 },
      { id: "p3680-high", label: "High",      cpu: "Core i9-14900K",       ram: "64 GB DDR5",     storage: "2 TB NVMe",             price: 3299 },
    ],
  },
  {
    id: "dell-precision-5860",
    brand: "dell", category: "workstations",
    name: "Dell Precision 5860 Tower",
    formFactor: "Tower", generation: "2024",
    description: "Mid-range workstation with Intel Xeon W processors for professional simulation, design, and analysis.",
    basePrice: 4499, tag: null,
    specs: ["Intel Xeon w3-2400/w5-2400", "8 DIMM Slots · up to 512 GB", "Up to 4 Storage Devices", "Up to 2 GPUs · 1000 W PSU"],
    variants: [
      { id: "p5860-base", label: "Base",      cpu: "Xeon w3-2435",         ram: "64 GB DDR5 ECC", storage: "1 TB NVMe",             price: 4499 },
      { id: "p5860-high", label: "High",      cpu: "Xeon w5-2465X",        ram: "256 GB DDR5 ECC", storage: "2× 4 TB NVMe",        price: 8999 },
    ],
  },
  {
    id: "dell-precision-7875",
    brand: "dell", category: "workstations",
    name: "Dell Precision 7875 Tower",
    formFactor: "Tower", generation: "2024",
    description: "High-performance AMD-based workstation with exceptional multi-threaded performance for VFX, rendering, and AI.",
    basePrice: 7499, tag: "AMD Powered", tagColor: "rose",
    specs: ["AMD Threadripper PRO 7000 WX", "12 DIMM Slots · up to 1.5 TB", "Up to 6 Storage Devices", "Up to 4 GPUs · 1400 W PSU"],
    variants: [
      { id: "p7875-base", label: "Base",      cpu: "Threadripper PRO 7945WX",  ram: "128 GB DDR5 ECC", storage: "2 TB NVMe",        price: 7499 },
      { id: "p7875-high", label: "Max",       cpu: "Threadripper PRO 7985WX",  ram: "1 TB DDR5 ECC",   storage: "4× 8 TB NVMe",     price: 28999},
    ],
  },
]

export const FORM_FACTORS: FormFactor[] = ["1U Rack", "2U Rack", "4U Rack", "Tower / 4U Rack", "Tower", "Mobile"]
