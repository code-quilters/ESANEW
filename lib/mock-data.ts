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
  assignedTo?: string    // customerId
  assignedCompany?: string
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

// ── Email ─────────────────────────────────────────────────────────────────────

export interface EmailAttachment {
  name: string
  size: string
  type: string
}

export interface EmailMessage {
  id: string
  folder: "inbox" | "sent" | "drafts" | "trash"
  from: string
  fromName: string
  to: string
  toName?: string
  subject: string
  preview: string
  body: string
  date: string
  read: boolean
  starred: boolean
  labels?: string[]
  attachments?: EmailAttachment[]
  customerId?: string
  requestId?: string
  invoiceId?: string
}

// ── Tasks / Tickets ───────────────────────────────────────────────────────────

export interface TaskComment {
  id: string
  authorId: string
  authorName: string
  authorRole: string
  body: string
  createdAt: string
}

export interface Task {
  id: string
  title: string
  description: string
  status: "open" | "in-progress" | "review" | "closed"
  priority: "low" | "medium" | "high" | "critical"
  type: "quote" | "support" | "delivery" | "billing" | "general"
  customerId?: string
  customerName?: string
  company?: string
  assigneeId?: string
  assigneeName?: string
  createdAt: string
  updatedAt: string
  dueDate?: string
  tags?: string[]
  comments?: TaskComment[]
  relatedRequestId?: string
  relatedInvoiceId?: string
}

// ── Device Credentials (Password Manager) ────────────────────────────────────

export interface DeviceCredential {
  id: string
  companyId: string
  company: string
  deviceName: string
  deviceType: "server" | "workstation" | "laptop" | "switch" | "firewall" | "storage" | "other"
  ipAddress?: string
  managementUrl?: string
  username: string
  password: string
  notes?: string
  tags?: string[]
  lastUpdated: string
  createdBy: string
  os?: string
  model?: string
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
  { id: "inv-001", productId: "hp-dl380-g10", productName: "DL380 Gen10",       partName: "Intel Xeon Gold 6234 CPU",      category: "cpu",     sku: "P24462-B21", quantity: 12, reserved: 4,  unitCost: 1850, location: "Rack A-12", minStock: 4,  supplier: "HPE Direct", updatedAt: "2025-04-08", assignedTo: "c4", assignedCompany: "Ministry of Defence" },
  { id: "inv-002", productId: "hp-dl380-g10", productName: "DL380 Gen10",       partName: "32GB DDR4-2933 RDIMM",          category: "ram",     sku: "P00922-B21", quantity: 48, reserved: 16, unitCost: 280,  location: "Shelf B-3", minStock: 16, supplier: "HPE Direct", updatedAt: "2025-04-08" },
  { id: "inv-003", productId: "dell-r760",    productName: "PowerEdge R760",    partName: "Intel Xeon Gold 6354 CPU",      category: "cpu",     sku: "338-CBBV",   quantity: 8,  reserved: 2,  unitCost: 2200, location: "Rack A-14", minStock: 4,  supplier: "Dell EMC",   updatedAt: "2025-04-07", assignedTo: "c2", assignedCompany: "TechCorp EU" },
  { id: "inv-004", productId: "dell-r760",    productName: "PowerEdge R760",    partName: "64GB DDR5-4800 RDIMM",          category: "ram",     sku: "370-AGQU",   quantity: 32, reserved: 8,  unitCost: 420,  location: "Shelf B-5", minStock: 8,  supplier: "Dell EMC",   updatedAt: "2025-04-07" },
  { id: "inv-005", productId: "hp-dl380-g10", productName: "DL380 Gen10",       partName: "960GB SAS SSD 12G",             category: "storage", sku: "P09088-B21", quantity: 24, reserved: 8,  unitCost: 650,  location: "Shelf C-1", minStock: 8,  supplier: "HPE Direct", updatedAt: "2025-04-06" },
  { id: "inv-006", productId: "hp-dl380-g10", productName: "DL380 Gen10",       partName: "800W Flex Slot Platinum PSU",   category: "psu",     sku: "866793-001", quantity: 16, reserved: 4,  unitCost: 340,  location: "Shelf D-2", minStock: 6,  supplier: "HPE Direct", updatedAt: "2025-04-06" },
  { id: "inv-007", productId: "dell-r760",    productName: "PowerEdge R760",    partName: "1.92TB NVMe SSD U.2",           category: "storage", sku: "400-BLLJ",   quantity: 20, reserved: 6,  unitCost: 890,  location: "Shelf C-3", minStock: 6,  supplier: "Dell EMC",   updatedAt: "2025-04-05" },
  { id: "inv-008", productId: "hp-z6-g4",     productName: "Z6 G4 Workstation", partName: "Intel Xeon W-2245 CPU",         category: "cpu",     sku: "9LP34AA",    quantity: 10, reserved: 2,  unitCost: 1400, location: "Rack B-2",  minStock: 4,  supplier: "HP Inc.",    updatedAt: "2025-04-08", assignedTo: "c3", assignedCompany: "City Hospital NHS" },
  { id: "inv-009", productId: "hp-z6-g4",     productName: "Z6 G4 Workstation", partName: "NVIDIA Quadro RTX 4000",        category: "other",   sku: "9GU47AA",    quantity: 3,  reserved: 2,  unitCost: 1200, location: "Shelf E-1", minStock: 4,  supplier: "HP Inc.",    updatedAt: "2025-04-05" },
  { id: "inv-010", productId: "hp-dl360-g10", productName: "DL360 Gen10",       partName: "25GbE 2-port NIC",              category: "nic",     sku: "P08443-B21", quantity: 18, reserved: 5,  unitCost: 680,  location: "Shelf F-4", minStock: 4,  supplier: "HPE Direct", updatedAt: "2025-04-04" },
  { id: "inv-011", productId: "dell-r650",    productName: "PowerEdge R650",    partName: "Xeon Silver 4314 CPU",          category: "cpu",     sku: "338-CBXK",   quantity: 6,  reserved: 0,  unitCost: 980,  location: "Rack A-16", minStock: 4,  supplier: "Dell EMC",   updatedAt: "2025-04-03" },
  { id: "inv-012", productId: "hp-dl380-g10", productName: "DL380 Gen10",       partName: "HPE DL380 Gen10 Chassis",       category: "chassis", sku: "868703-B21", quantity: 5,  reserved: 4,  unitCost: 1100, location: "Rack A-10", minStock: 2,  supplier: "HPE Direct", updatedAt: "2025-04-08", assignedTo: "c1", assignedCompany: "Acme Finance Ltd" },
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

// ── Email Mock Data ───────────────────────────────────────────────────────────

export const MOCK_EMAILS: EmailMessage[] = [
  {
    id: "email-001", folder: "inbox", read: false, starred: true,
    from: "ewilson@defence.gov", fromName: "Emma Wilson",
    to: "admin@esa.com", toName: "Mexhit Dara",
    subject: "RE: Invoice ESA-2025-0041 — Payment Confirmation",
    preview: "Hi, please find attached the payment confirmation for invoice ESA-2025-0041. The transfer was processed yesterday...",
    body: `Hi Mexhit,

Please find attached the payment confirmation for invoice ESA-2025-0041 (£155,520).

The BACS transfer was processed yesterday and should clear within 2 business days. The PO reference is MoD-2025-887.

We are satisfied with the 20 HPE ProLiant DL360 Gen10 units received last week. Installation is underway at our secure facility.

Could you also confirm the availability of an additional 5 units for Q3 procurement? We will issue a new tender shortly.

Best regards,
Emma Wilson
Senior Procurement Officer
Ministry of Defence`,
    date: "2025-04-09T09:14:00Z",
    labels: ["payment"],
    attachments: [{ name: "payment-confirmation-mod-2025-887.pdf", size: "142 KB", type: "pdf" }],
    customerId: "c4", invoiceId: "inv-101",
  },
  {
    id: "email-002", folder: "inbox", read: false, starred: false,
    from: "maria@techcorp.com", fromName: "Maria Rodriguez",
    to: "admin@esa.com", toName: "Mexhit Dara",
    subject: "Quote Request — Dell PowerEdge R760 × 2 (AI Workloads)",
    preview: "Hello, following up on my price request submitted on 7 April. We have a deadline of 15 April to place the order...",
    body: `Hello,

I'm following up on price request REQ-002 submitted on 7 April for 2× Dell PowerEdge R760 (Base config).

We have an internal deadline of 15 April to place this order. Could you please provide the quote as soon as possible?

Additional requirements:
- 5-year ProSupport Plus
- RHEL 9 pre-installation
- Delivery to Amsterdam, Netherlands

Please include shipping costs in the quote.

Kind regards,
Maria Rodriguez
IT Infrastructure Manager
TechCorp EU`,
    date: "2025-04-08T14:30:00Z",
    labels: ["quote"],
    customerId: "c2", requestId: "req-002",
  },
  {
    id: "email-003", folder: "inbox", read: true, starred: false,
    from: "d.kim@hospital.org", fromName: "David Kim",
    to: "admin@esa.com", toName: "Mexhit Dara",
    subject: "Delivery Query — HP Z6 G4 Workstations (Invoice ESA-2025-0038)",
    preview: "Hi, we are expecting delivery of 8 workstations by 30 April. Could you confirm the tracking details?",
    body: `Hi,

We are expecting delivery of 8× HP Z6 G4 Workstations (Invoice ESA-2025-0038, due 30 April).

Could you please confirm:
1. Expected delivery date
2. Courier tracking numbers
3. Whether the HP USB-C G5 Docks are shipping together

The workstations are for our new Radiology department which opens on 5 May, so timely delivery is critical.

Also, we noticed the invoice doesn't include the NHS framework discount documentation — could you resend with the correct paperwork for our finance team?

Thanks,
David Kim
Head of IT
City Hospital NHS Trust`,
    date: "2025-04-07T11:05:00Z",
    labels: ["delivery"],
    customerId: "c3", invoiceId: "inv-102",
  },
  {
    id: "email-004", folder: "inbox", read: true, starred: true,
    from: "customer@esa.com", fromName: "Alex Johnson",
    to: "admin@esa.com", toName: "Mexhit Dara",
    subject: "New RFQ — Dell PowerEdge R650 × 6 (Virtualisation Expansion)",
    preview: "Hi team, we are looking to expand our VMware cluster with 6 additional PowerEdge R650 units...",
    body: `Hi ESA team,

Following our successful previous order, we are looking to expand our VMware vSphere cluster with 6 additional Dell PowerEdge R650 units (Mid config).

Requirements:
- VMware vSphere 8 Enterprise Plus licences (6x)
- Same SLA as our existing fleet (24/7 4hr on-site)
- Racking and stacking in our London data centre
- Same payment terms (net 30)

We'd also like to discuss a framework agreement for future purchases — can we schedule a call this week?

Best,
Alex Johnson
CTO
Acme Finance Ltd`,
    date: "2025-04-08T08:45:00Z",
    labels: ["rfq"],
    customerId: "c1", requestId: "req-005",
  },
  {
    id: "email-005", folder: "inbox", read: true, starred: false,
    from: "noreply@hpe.com", fromName: "HPE Partner Portal",
    to: "admin@esa.com", toName: "Mexhit Dara",
    subject: "HPE Partner Update — New Gen11 Pricing Available",
    preview: "New HPE ProLiant Gen11 pricing is now available in the partner portal. Updated price list effective 1 May 2025...",
    body: `Dear ESA Technology Partner,

New HPE ProLiant Gen11 server pricing is now available in the HPE Partner Portal.

Key updates:
• DL360 Gen11 — 8% price reduction on standard configs
• DL380 Gen11 — New NVMe-optimised SKUs added
• ML350 Gen11 — Now available with AMD EPYC options

Updated price lists are effective 1 May 2025.

Please log in to the HPE Partner Portal to access the full updated price book.

HPE Partner Team`,
    date: "2025-04-06T10:00:00Z",
    labels: ["supplier"],
  },
  {
    id: "email-006", folder: "sent", read: true, starred: false,
    from: "admin@esa.com", fromName: "Mexhit Dara",
    to: "ewilson@defence.gov", toName: "Emma Wilson",
    subject: "RE: Invoice ESA-2025-0041 — Payment Confirmation",
    preview: "Dear Emma, thank you for confirming payment. I can confirm receipt and will update our records accordingly...",
    body: `Dear Emma,

Thank you for confirming payment of invoice ESA-2025-0041. I can confirm receipt and will update our records accordingly.

Regarding additional Q3 units — we currently have 8× DL360 Gen10 in stock, with Gen11 units available from May at competitive pricing. I'll prepare a preliminary quote for 5 units under both configurations for your consideration.

Please don't hesitate to reach out if you require anything further.

Kind regards,
Mexhit Dara
Director
ESA Technology`,
    date: "2025-04-09T10:30:00Z",
    customerId: "c4",
  },
  {
    id: "email-007", folder: "sent", read: true, starred: false,
    from: "admin@esa.com", fromName: "Mexhit Dara",
    to: "d.kim@hospital.org", toName: "David Kim",
    subject: "RE: Delivery Query — HP Z6 G4 Workstations",
    preview: "Dear David, your order is scheduled for delivery on 24 April via DHL Express. Tracking details below...",
    body: `Dear David,

Your order (Invoice ESA-2025-0038) is scheduled for delivery on 24 April via DHL Express.

Tracking numbers:
- Workstations (8 units): DHL-GB-7845921
- Docks (8 units): DHL-GB-7845922

All items are shipping together in one consignment. The NHS framework discount documentation is attached to this email.

Please confirm delivery to the correct department.

Kind regards,
Mexhit Dara
ESA Technology`,
    date: "2025-04-07T15:00:00Z",
    customerId: "c3",
    attachments: [{ name: "nhs-framework-discount-doc.pdf", size: "89 KB", type: "pdf" }],
  },
  {
    id: "email-008", folder: "drafts", read: true, starred: false,
    from: "admin@esa.com", fromName: "Mexhit Dara",
    to: "maria@techcorp.com", toName: "Maria Rodriguez",
    subject: "Quote — Dell PowerEdge R760 × 2 with ProSupport Plus",
    preview: "Dear Maria, please find below our quote for 2× Dell PowerEdge R760...",
    body: `Dear Maria,

Please find below our quote for your price request (REQ-002):

2× Dell PowerEdge R760 (Base Config)
- Unit price: €14,200 (incl. 5yr ProSupport Plus)
- RHEL 9 pre-installation: €320/unit
- Shipping to Amsterdam: €380 flat
- Total: €29,820

[DRAFT — ADD BANK DETAILS BEFORE SENDING]`,
    date: "2025-04-08T16:45:00Z",
    customerId: "c2", requestId: "req-002",
  },
]

// ── Task Mock Data ────────────────────────────────────────────────────────────

export const MOCK_TASKS: Task[] = [
  {
    id: "task-001",
    title: "Prepare quote for TechCorp EU — R760 × 2",
    description: "Maria Rodriguez (TechCorp EU) is waiting on a quote for 2× Dell PowerEdge R760 Base config with 5yr ProSupport Plus and RHEL 9. Deadline: 15 April. Include shipping to Amsterdam. Check Dell partner pricing first.",
    status: "in-progress",
    priority: "high",
    type: "quote",
    customerId: "c2", customerName: "Maria Rodriguez", company: "TechCorp EU",
    assigneeId: "m1", assigneeName: "Sarah Chen",
    createdAt: "2025-04-08T09:00:00Z", updatedAt: "2025-04-08T14:00:00Z",
    dueDate: "2025-04-15",
    tags: ["dell", "r760", "quote"],
    relatedRequestId: "req-002",
    comments: [
      { id: "c-001", authorId: "a1", authorName: "Mexhit Dara", authorRole: "Admin", body: "Priority — client has hard deadline of 15 April. Get Dell pricing today.", createdAt: "2025-04-08T09:05:00Z" },
      { id: "c-002", authorId: "m1", authorName: "Sarah Chen", authorRole: "Manager", body: "Checked Dell partner portal — best price is €13,900/unit at volume 2+. Draft quote prepared, needs review before sending.", createdAt: "2025-04-08T14:00:00Z" },
    ],
  },
  {
    id: "task-002",
    title: "Confirm delivery schedule — NHS Workstations (inv-102)",
    description: "David Kim (City Hospital NHS) needs delivery confirmation for 8× HP Z6 G4 Workstations. Hospital radiology dept opens 5 May — delivery must be before 30 April. Confirm DHL tracking and resend NHS framework discount documentation.",
    status: "review",
    priority: "high",
    type: "delivery",
    customerId: "c3", customerName: "David Kim", company: "City Hospital NHS",
    assigneeId: "m1", assigneeName: "Sarah Chen",
    createdAt: "2025-04-07T11:30:00Z", updatedAt: "2025-04-07T15:00:00Z",
    dueDate: "2025-04-10",
    tags: ["nhs", "delivery", "hp"],
    relatedInvoiceId: "inv-102",
    comments: [
      { id: "c-003", authorId: "m1", authorName: "Sarah Chen", authorRole: "Manager", body: "Confirmed DHL dispatch — tracking DHL-GB-7845921 and DHL-GB-7845922. ETA 24 April. Email sent with tracking and NHS paperwork.", createdAt: "2025-04-07T15:00:00Z" },
    ],
  },
  {
    id: "task-003",
    title: "Overdue invoice — TechCorp EU (inv-104) £22,320",
    description: "Invoice ESA-2025-0035 for Maria Rodriguez / TechCorp EU is now 17 days overdue (due 28 March). Total £22,320. Send payment reminder. If no response within 3 days, escalate to formal late payment notice.",
    status: "open",
    priority: "critical",
    type: "billing",
    customerId: "c2", customerName: "Maria Rodriguez", company: "TechCorp EU",
    assigneeId: "a1", assigneeName: "Mexhit Dara",
    createdAt: "2025-04-05T08:00:00Z", updatedAt: "2025-04-05T08:00:00Z",
    dueDate: "2025-04-12",
    tags: ["overdue", "billing"],
    relatedInvoiceId: "inv-104",
    comments: [],
  },
  {
    id: "task-004",
    title: "Framework agreement proposal — Acme Finance Ltd",
    description: "Alex Johnson (Acme Finance Ltd, CTO) has requested a call to discuss a framework agreement for future IT purchases. Prepare a draft framework document covering: volume pricing tiers, SLA terms, delivery schedules, and payment terms. Schedule call this week.",
    status: "open",
    priority: "medium",
    type: "general",
    customerId: "c1", customerName: "Alex Johnson", company: "Acme Finance Ltd",
    assigneeId: "a1", assigneeName: "Mexhit Dara",
    createdAt: "2025-04-08T10:00:00Z", updatedAt: "2025-04-08T10:00:00Z",
    dueDate: "2025-04-18",
    tags: ["framework", "strategic"],
    relatedRequestId: "req-005",
    comments: [],
  },
  {
    id: "task-005",
    title: "Restock NVIDIA Quadro RTX 4000 (low stock)",
    description: "Inventory shows only 1 available Quadro RTX 4000 (SKU 9GU47AA), below minimum stock of 4. Contact HP Inc. to place restock order. Check lead time. Current reserved: 2 units for Z6 G4 workstation builds.",
    status: "open",
    priority: "medium",
    type: "general",
    assigneeId: "m1", assigneeName: "Sarah Chen",
    createdAt: "2025-04-08T08:00:00Z", updatedAt: "2025-04-08T08:00:00Z",
    dueDate: "2025-04-11",
    tags: ["inventory", "restock", "gpu"],
    comments: [],
  },
  {
    id: "task-006",
    title: "Process MoD Q3 tender — DL360 Gen10 × 5",
    description: "Ministry of Defence (Emma Wilson) has signalled interest in 5 additional DL360 Gen10 units for Q3 procurement. Prepare preliminary comparison quote for Gen10 vs Gen11. Confirm current stock levels and lead times.",
    status: "open",
    priority: "high",
    type: "quote",
    customerId: "c4", customerName: "Emma Wilson", company: "Ministry of Defence",
    assigneeId: "m1", assigneeName: "Sarah Chen",
    createdAt: "2025-04-09T10:45:00Z", updatedAt: "2025-04-09T10:45:00Z",
    dueDate: "2025-04-20",
    tags: ["defence", "tender", "hpe"],
    comments: [],
  },
  {
    id: "task-007",
    title: "Install & configure R650 cluster — Acme Finance",
    description: "6× Dell PowerEdge R650 (req-005, pending quote). Once order confirmed, plan on-site installation at Acme Finance London data centre. VMware vSphere 8 Enterprise Plus setup. Coordinate with Alex Johnson's team.",
    status: "open",
    priority: "low",
    type: "delivery",
    customerId: "c1", customerName: "Alex Johnson", company: "Acme Finance Ltd",
    assigneeId: "m1", assigneeName: "Sarah Chen",
    createdAt: "2025-04-08T11:00:00Z", updatedAt: "2025-04-08T11:00:00Z",
    dueDate: "2025-05-10",
    tags: ["dell", "vmware", "on-site"],
    relatedRequestId: "req-005",
    comments: [],
  },
  {
    id: "task-008",
    title: "Update HPE Gen11 pricing in product catalog",
    description: "HPE partner portal has released updated Gen11 pricing effective 1 May. Update all HPE DL360/DL380/ML350 Gen11 base prices in the product catalog before 30 April. Flag outdated Gen10 lines for review.",
    status: "closed",
    priority: "medium",
    type: "general",
    assigneeId: "a1", assigneeName: "Mexhit Dara",
    createdAt: "2025-04-06T10:00:00Z", updatedAt: "2025-04-09T09:00:00Z",
    dueDate: "2025-04-30",
    tags: ["catalog", "hpe", "pricing"],
    comments: [
      { id: "c-004", authorId: "a1", authorName: "Mexhit Dara", authorRole: "Admin", body: "Gen11 pricing updated in catalog. Gen10 lines marked for review.", createdAt: "2025-04-09T09:00:00Z" },
    ],
  },
]

// ── Device Credential Mock Data ───────────────────────────────────────────────

export const MOCK_DEVICES: DeviceCredential[] = [
  {
    id: "dev-001",
    companyId: "c4", company: "Ministry of Defence",
    deviceName: "HPE-DL360-MoD-01",
    deviceType: "server",
    ipAddress: "10.20.1.101",
    managementUrl: "https://10.20.1.101/ui",
    username: "Administrator",
    password: "M0D$ecure#2025!",
    os: "Windows Server 2022",
    model: "HPE ProLiant DL360 Gen10",
    notes: "Primary domain controller. iLO access via management URL. Change password at next maintenance window (30 Apr).",
    tags: ["dc", "critical", "hpe"],
    lastUpdated: "2025-03-28",
    createdBy: "Mexhit Dara",
  },
  {
    id: "dev-002",
    companyId: "c4", company: "Ministry of Defence",
    deviceName: "HPE-DL360-MoD-02",
    deviceType: "server",
    ipAddress: "10.20.1.102",
    managementUrl: "https://10.20.1.102/ui",
    username: "Administrator",
    password: "M0D$ecure#2025!",
    os: "Windows Server 2022",
    model: "HPE ProLiant DL360 Gen10",
    notes: "Secondary domain controller / file server.",
    tags: ["dc", "hpe"],
    lastUpdated: "2025-03-28",
    createdBy: "Mexhit Dara",
  },
  {
    id: "dev-003",
    companyId: "c3", company: "City Hospital NHS",
    deviceName: "HP-Z6G4-NHS-RAD-01",
    deviceType: "workstation",
    ipAddress: "192.168.10.51",
    username: "nhs-admin",
    password: "NHS_R@d1ology2025",
    os: "Windows 11 Pro",
    model: "HP Z6 G4 Workstation",
    notes: "Radiology workstation #1. PACS software installed. Do not update drivers without IT sign-off.",
    tags: ["radiology", "pacs"],
    lastUpdated: "2025-04-05",
    createdBy: "Sarah Chen",
  },
  {
    id: "dev-004",
    companyId: "c3", company: "City Hospital NHS",
    deviceName: "HP-Z6G4-NHS-RAD-02",
    deviceType: "workstation",
    ipAddress: "192.168.10.52",
    username: "nhs-admin",
    password: "NHS_R@d1ology2025",
    os: "Windows 11 Pro",
    model: "HP Z6 G4 Workstation",
    notes: "Radiology workstation #2.",
    tags: ["radiology", "pacs"],
    lastUpdated: "2025-04-05",
    createdBy: "Sarah Chen",
  },
  {
    id: "dev-005",
    companyId: "c1", company: "Acme Finance Ltd",
    deviceName: "DELL-DL380-ACM-01",
    deviceType: "server",
    ipAddress: "172.16.0.10",
    managementUrl: "https://172.16.0.10:5000",
    username: "root",
    password: "Acm3F!n@nce_Srv01",
    os: "VMware ESXi 8.0",
    model: "HPE ProLiant DL380 Gen10",
    notes: "VMware ESXi host #1. iDRAC port: 172.16.0.11. vCenter managed.",
    tags: ["vmware", "esxi", "critical"],
    lastUpdated: "2025-04-03",
    createdBy: "Mexhit Dara",
  },
  {
    id: "dev-006",
    companyId: "c1", company: "Acme Finance Ltd",
    deviceName: "DELL-DL380-ACM-02",
    deviceType: "server",
    ipAddress: "172.16.0.12",
    managementUrl: "https://172.16.0.12:5000",
    username: "root",
    password: "Acm3F!n@nce_Srv02",
    os: "VMware ESXi 8.0",
    model: "HPE ProLiant DL380 Gen10",
    notes: "VMware ESXi host #2.",
    tags: ["vmware", "esxi"],
    lastUpdated: "2025-04-03",
    createdBy: "Mexhit Dara",
  },
  {
    id: "dev-007",
    companyId: "c2", company: "TechCorp EU",
    deviceName: "DELL-R760-TCH-01",
    deviceType: "server",
    ipAddress: "10.0.5.20",
    managementUrl: "https://10.0.5.21",
    username: "admin",
    password: "T3chC0rp_iDRAC!25",
    os: "Ubuntu Server 22.04 LTS",
    model: "Dell PowerEdge R760",
    notes: "Pending delivery — credentials prepared for initial setup. iDRAC IP: 10.0.5.21.",
    tags: ["dell", "pending"],
    lastUpdated: "2025-04-08",
    createdBy: "Sarah Chen",
  },
]
