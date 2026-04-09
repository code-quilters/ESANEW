// ── Types ─────────────────────────────────────────────────────────────────────

export interface DashUser {
  id: string
  name: string
  email: string
  role: "customer" | "manager" | "admin"
  company?: string
  status: "active" | "inactive"
  joinedAt: string
  lastLogin: string
  totalOrders: number
  totalSpent: number
}

export interface PriceRequest {
  id: string
  customerId: string
  customerName: string
  customerEmail: string
  company?: string
  productId: string
  productName: string
  variant: string
  quantity: number
  message: string
  status: "pending" | "quoted" | "accepted" | "rejected"
  quotedPrice?: number
  responseNote?: string
  createdAt: string
  updatedAt: string
}

export interface Offer {
  id: string
  customerId: string
  customerName: string
  productId: string
  productName: string
  originalPrice: number
  offerPrice: number
  discount: number
  validUntil: string
  status: "active" | "accepted" | "expired"
  note: string
  createdAt: string
}

export interface InventoryPart {
  id: string
  productId: string
  productName: string
  partName: string
  category: "cpu" | "ram" | "storage" | "psu" | "nic" | "chassis" | "cooling" | "other"
  sku: string
  quantity: number
  reserved: number
  unitCost: number
  location: string
  minStock: number
  supplier: string
  updatedAt: string
}

export interface InvoiceLineItem {
  description: string
  quantity: number
  unitPrice: number
  total: number
}

export interface Invoice {
  id: string
  invoiceNumber: string
  customerId: string
  customerName: string
  customerEmail: string
  company?: string
  items: InvoiceLineItem[]
  subtotal: number
  tax: number
  total: number
  status: "draft" | "sent" | "paid" | "overdue"
  createdAt: string
  dueDate: string
  paidAt?: string
  notes?: string
}

// ── Seed Data ─────────────────────────────────────────────────────────────────

export const MOCK_USERS: DashUser[] = [
  { id: "c1", name: "Alex Johnson",    email: "customer@esa.com",    role: "customer", company: "Acme Finance Ltd",      status: "active",   joinedAt: "2024-01-15", lastLogin: "2025-04-08", totalOrders: 4,  totalSpent: 42800  },
  { id: "c2", name: "Maria Rodriguez", email: "maria@techcorp.com",  role: "customer", company: "TechCorp EU",           status: "active",   joinedAt: "2024-03-22", lastLogin: "2025-04-07", totalOrders: 2,  totalSpent: 18600  },
  { id: "c3", name: "David Kim",       email: "d.kim@hospital.org",  role: "customer", company: "City Hospital NHS",     status: "active",   joinedAt: "2024-06-01", lastLogin: "2025-03-29", totalOrders: 7,  totalSpent: 94500  },
  { id: "c4", name: "Emma Wilson",     email: "ewilson@defence.gov", role: "customer", company: "Ministry of Defence",   status: "active",   joinedAt: "2023-11-10", lastLogin: "2025-04-05", totalOrders: 12, totalSpent: 287000 },
  { id: "m1", name: "Sarah Chen",      email: "manager@esa.com",     role: "manager",  company: undefined,              status: "active",   joinedAt: "2022-06-15", lastLogin: "2025-04-09", totalOrders: 0,  totalSpent: 0      },
  { id: "a1", name: "Mexhit Dara",     email: "admin@esa.com",       role: "admin",    company: undefined,              status: "active",   joinedAt: "2022-01-01", lastLogin: "2025-04-09", totalOrders: 0,  totalSpent: 0      },
]

export const MOCK_REQUESTS: PriceRequest[] = [
  {
    id: "req-001", customerId: "c1", customerName: "Alex Johnson", customerEmail: "customer@esa.com", company: "Acme Finance Ltd",
    productId: "hp-dl380-g10", productName: "HPE ProLiant DL380 Gen10", variant: "High", quantity: 4,
    message: "We need 4 units for our new data centre expansion. Interested in bulk discount and extended warranty.",
    status: "quoted", quotedPrice: 52000, responseNote: "Special enterprise pricing applied. Includes 3-yr warranty.",
    createdAt: "2025-04-01", updatedAt: "2025-04-03",
  },
  {
    id: "req-002", customerId: "c2", customerName: "Maria Rodriguez", customerEmail: "maria@techcorp.com", company: "TechCorp EU",
    productId: "dell-r760", productName: "Dell PowerEdge R760", variant: "Base", quantity: 2,
    message: "Looking for 2 servers for AI workloads. What is the best price for this config?",
    status: "pending",
    createdAt: "2025-04-07", updatedAt: "2025-04-07",
  },
  {
    id: "req-003", customerId: "c3", customerName: "David Kim", customerEmail: "d.kim@hospital.org", company: "City Hospital NHS",
    productId: "hp-z6-g4", productName: "HP Z6 G4 Workstation", variant: "Mid", quantity: 8,
    message: "NHS procurement. Need quote for 8 workstations for radiology dept. Must include NHS discount.",
    status: "quoted", quotedPrice: 38400, responseNote: "NHS discount applied — 15% off standard. Delivery in 5 business days.",
    createdAt: "2025-03-28", updatedAt: "2025-04-01",
  },
  {
    id: "req-004", customerId: "c4", customerName: "Emma Wilson", customerEmail: "ewilson@defence.gov", company: "Ministry of Defence",
    productId: "hp-dl360-g10", productName: "HPE ProLiant DL360 Gen10", variant: "High", quantity: 20,
    message: "Defence department tender. 20 units, highest security spec.",
    status: "accepted", quotedPrice: 120000, responseNote: "Defence procurement pricing applied.",
    createdAt: "2025-03-15", updatedAt: "2025-03-20",
  },
  {
    id: "req-005", customerId: "c1", customerName: "Alex Johnson", customerEmail: "customer@esa.com", company: "Acme Finance Ltd",
    productId: "dell-r650", productName: "Dell PowerEdge R650", variant: "Mid", quantity: 6,
    message: "Expanding virtualisation cluster. Need 6 units with same SLA as previous order.",
    status: "pending",
    createdAt: "2025-04-08", updatedAt: "2025-04-08",
  },
]

export const MOCK_OFFERS: Offer[] = [
  {
    id: "off-001", customerId: "c1", customerName: "Alex Johnson",
    productId: "dell-r960", productName: "Dell PowerEdge R960",
    originalPrice: 38000, offerPrice: 32300, discount: 15,
    validUntil: "2025-04-30", status: "active",
    note: "Exclusive Q2 promotion for valued clients. 4-socket enterprise powerhouse.",
    createdAt: "2025-04-05",
  },
  {
    id: "off-002", customerId: "c3", customerName: "David Kim",
    productId: "hp-z840", productName: "HP Z840 Workstation",
    originalPrice: 8200, offerPrice: 6970, discount: 15,
    validUntil: "2025-04-20", status: "active",
    note: "Bundle offer: 5+ units at this price. Perfect for hospital imaging.",
    createdAt: "2025-04-02",
  },
  {
    id: "off-003", customerId: "c4", customerName: "Emma Wilson",
    productId: "hp-dl380-g10", productName: "HPE ProLiant DL380 Gen10",
    originalPrice: 14200, offerPrice: 11360, discount: 20,
    validUntil: "2025-05-15", status: "active",
    note: "Volume pricing for 10+ units. Framework agreement pricing.",
    createdAt: "2025-04-06",
  },
]

export const MOCK_INVENTORY: InventoryPart[] = [
  { id: "inv-001", productId: "hp-dl380-g10", productName: "DL380 Gen10",       partName: "Intel Xeon Gold 6234 CPU",      category: "cpu",     sku: "P24462-B21", quantity: 12, reserved: 4,  unitCost: 1850, location: "Rack A-12", minStock: 4,  supplier: "HPE Direct", updatedAt: "2025-04-08" },
  { id: "inv-002", productId: "hp-dl380-g10", productName: "DL380 Gen10",       partName: "32GB DDR4-2933 RDIMM",          category: "ram",     sku: "P00922-B21", quantity: 48, reserved: 16, unitCost: 280,  location: "Shelf B-3", minStock: 16, supplier: "HPE Direct", updatedAt: "2025-04-08" },
  { id: "inv-003", productId: "dell-r760",    productName: "PowerEdge R760",    partName: "Intel Xeon Gold 6354 CPU",      category: "cpu",     sku: "338-CBBV",   quantity: 8,  reserved: 2,  unitCost: 2200, location: "Rack A-14", minStock: 4,  supplier: "Dell EMC",   updatedAt: "2025-04-07" },
  { id: "inv-004", productId: "dell-r760",    productName: "PowerEdge R760",    partName: "64GB DDR5-4800 RDIMM",          category: "ram",     sku: "370-AGQU",   quantity: 32, reserved: 8,  unitCost: 420,  location: "Shelf B-5", minStock: 8,  supplier: "Dell EMC",   updatedAt: "2025-04-07" },
  { id: "inv-005", productId: "hp-dl380-g10", productName: "DL380 Gen10",       partName: "960GB SAS SSD 12G",             category: "storage", sku: "P09088-B21", quantity: 24, reserved: 8,  unitCost: 650,  location: "Shelf C-1", minStock: 8,  supplier: "HPE Direct", updatedAt: "2025-04-06" },
  { id: "inv-006", productId: "hp-dl380-g10", productName: "DL380 Gen10",       partName: "800W Flex Slot Platinum PSU",   category: "psu",     sku: "866793-001", quantity: 16, reserved: 4,  unitCost: 340,  location: "Shelf D-2", minStock: 6,  supplier: "HPE Direct", updatedAt: "2025-04-06" },
  { id: "inv-007", productId: "dell-r760",    productName: "PowerEdge R760",    partName: "1.92TB NVMe SSD U.2",           category: "storage", sku: "400-BLLJ",   quantity: 20, reserved: 6,  unitCost: 890,  location: "Shelf C-3", minStock: 6,  supplier: "Dell EMC",   updatedAt: "2025-04-05" },
  { id: "inv-008", productId: "hp-z6-g4",     productName: "Z6 G4 Workstation", partName: "Intel Xeon W-2245 CPU",         category: "cpu",     sku: "9LP34AA",    quantity: 10, reserved: 2,  unitCost: 1400, location: "Rack B-2",  minStock: 4,  supplier: "HP Inc.",     updatedAt: "2025-04-08" },
  { id: "inv-009", productId: "hp-z6-g4",     productName: "Z6 G4 Workstation", partName: "NVIDIA Quadro RTX 4000",        category: "other",   sku: "9GU47AA",    quantity: 3,  reserved: 2,  unitCost: 1200, location: "Shelf E-1", minStock: 4,  supplier: "HP Inc.",     updatedAt: "2025-04-05" },
  { id: "inv-010", productId: "hp-dl360-g10", productName: "DL360 Gen10",       partName: "25GbE 2-port NIC",              category: "nic",     sku: "P08443-B21", quantity: 18, reserved: 5,  unitCost: 680,  location: "Shelf F-4", minStock: 4,  supplier: "HPE Direct", updatedAt: "2025-04-04" },
  { id: "inv-011", productId: "dell-r650",    productName: "PowerEdge R650",    partName: "Xeon Silver 4314 CPU",          category: "cpu",     sku: "338-CBXK",   quantity: 6,  reserved: 0,  unitCost: 980,  location: "Rack A-16", minStock: 4,  supplier: "Dell EMC",   updatedAt: "2025-04-03" },
  { id: "inv-012", productId: "hp-dl380-g10", productName: "DL380 Gen10",       partName: "HPE DL380 Gen10 Chassis",       category: "chassis", sku: "868703-B21", quantity: 5,  reserved: 4,  unitCost: 1100, location: "Rack A-10", minStock: 2,  supplier: "HPE Direct", updatedAt: "2025-04-08" },
]

export const MOCK_INVOICES: Invoice[] = [
  {
    id: "inv-101", invoiceNumber: "ESA-2025-0041",
    customerId: "c4", customerName: "Emma Wilson", customerEmail: "ewilson@defence.gov", company: "Ministry of Defence",
    items: [
      { description: "HPE ProLiant DL360 Gen10 — High Config", quantity: 20, unitPrice: 6000,  total: 120000 },
      { description: "3-Year ProLiant Care Pack Support",        quantity: 20, unitPrice: 480,   total: 9600   },
    ],
    subtotal: 129600, tax: 25920, total: 155520,
    status: "paid", createdAt: "2025-03-20", dueDate: "2025-04-04", paidAt: "2025-03-28",
    notes: "Defence procurement — PO #MoD-2025-887",
  },
  {
    id: "inv-102", invoiceNumber: "ESA-2025-0038",
    customerId: "c3", customerName: "David Kim", customerEmail: "d.kim@hospital.org", company: "City Hospital NHS",
    items: [
      { description: "HP Z6 G4 Workstation — Mid Config", quantity: 8, unitPrice: 4800, total: 38400 },
      { description: "HP USB-C G5 Dock",                  quantity: 8, unitPrice: 180,  total: 1440  },
    ],
    subtotal: 39840, tax: 7968, total: 47808,
    status: "sent", createdAt: "2025-04-01", dueDate: "2025-04-30",
    notes: "NHS procurement. NHS discount applied.",
  },
  {
    id: "inv-103", invoiceNumber: "ESA-2025-0042",
    customerId: "c1", customerName: "Alex Johnson", customerEmail: "customer@esa.com", company: "Acme Finance Ltd",
    items: [
      { description: "HPE ProLiant DL380 Gen10 — High Config", quantity: 4, unitPrice: 13000, total: 52000 },
    ],
    subtotal: 52000, tax: 10400, total: 62400,
    status: "draft", createdAt: "2025-04-03", dueDate: "2025-05-03",
  },
  {
    id: "inv-104", invoiceNumber: "ESA-2025-0035",
    customerId: "c2", customerName: "Maria Rodriguez", customerEmail: "maria@techcorp.com", company: "TechCorp EU",
    items: [
      { description: "Dell PowerEdge R650 — Base Config", quantity: 3, unitPrice: 6200, total: 18600 },
    ],
    subtotal: 18600, tax: 3720, total: 22320,
    status: "overdue", createdAt: "2025-02-28", dueDate: "2025-03-28",
  },
  {
    id: "inv-105", invoiceNumber: "ESA-2025-0029",
    customerId: "c3", customerName: "David Kim", customerEmail: "d.kim@hospital.org", company: "City Hospital NHS",
    items: [
      { description: "HPE ProLiant DL380 Gen10 — Mid Config", quantity: 3, unitPrice: 10800, total: 32400 },
    ],
    subtotal: 32400, tax: 6480, total: 38880,
    status: "paid", createdAt: "2025-01-10", dueDate: "2025-02-10", paidAt: "2025-02-08",
  },
]
