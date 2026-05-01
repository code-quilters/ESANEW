import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  console.log("Seeding database...")

  // Users
  const passwordHash = await bcrypt.hash("demo123", 10)

  const c1 = await prisma.user.upsert({
    where: { email: "customer@esa.com" },
    update: {},
    create: { id: "c1", name: "Alex Johnson", email: "customer@esa.com", password: passwordHash, role: "customer", company: "Acme Finance Ltd", status: "active", joinedAt: new Date("2024-01-15"), lastLogin: new Date("2025-04-08"), totalOrders: 4, totalSpent: 42800 },
  })
  const c2 = await prisma.user.upsert({
    where: { email: "maria@techcorp.com" },
    update: {},
    create: { id: "c2", name: "Maria Rodriguez", email: "maria@techcorp.com", password: passwordHash, role: "customer", company: "TechCorp EU", status: "active", joinedAt: new Date("2024-03-22"), lastLogin: new Date("2025-04-07"), totalOrders: 2, totalSpent: 18600 },
  })
  const c3 = await prisma.user.upsert({
    where: { email: "d.kim@hospital.org" },
    update: {},
    create: { id: "c3", name: "David Kim", email: "d.kim@hospital.org", password: passwordHash, role: "customer", company: "City Hospital NHS", status: "active", joinedAt: new Date("2024-06-01"), lastLogin: new Date("2025-03-29"), totalOrders: 7, totalSpent: 94500 },
  })
  const c4 = await prisma.user.upsert({
    where: { email: "ewilson@defence.gov" },
    update: {},
    create: { id: "c4", name: "Emma Wilson", email: "ewilson@defence.gov", password: passwordHash, role: "customer", company: "Ministry of Defence", status: "active", joinedAt: new Date("2023-11-10"), lastLogin: new Date("2025-04-05"), totalOrders: 12, totalSpent: 287000 },
  })
  await prisma.user.upsert({
    where: { email: "manager@esa.com" },
    update: {},
    create: { id: "m1", name: "Sarah Chen", email: "manager@esa.com", password: passwordHash, role: "manager", status: "active", joinedAt: new Date("2022-06-15"), lastLogin: new Date("2025-04-09") },
  })
  await prisma.user.upsert({
    where: { email: "admin@esa.com" },
    update: {},
    create: { id: "a1", name: "Mexhit Dara", email: "admin@esa.com", password: passwordHash, role: "admin", status: "active", joinedAt: new Date("2022-01-01"), lastLogin: new Date("2025-04-09") },
  })

  // Price Requests
  await prisma.priceRequest.createMany({
    skipDuplicates: true,
    data: [
      { id: "req-001", customerId: c1.id, customerName: "Alex Johnson", customerEmail: "customer@esa.com", company: "Acme Finance Ltd", productId: "hp-dl380-g10", productName: "HPE ProLiant DL380 Gen10", variant: "High", quantity: 4, message: "We need 4 units for our new data centre expansion. Interested in bulk discount and extended warranty.", status: "quoted", quotedPrice: 52000, responseNote: "Special enterprise pricing applied. Includes 3-yr warranty.", createdAt: new Date("2025-04-01"), updatedAt: new Date("2025-04-03") },
      { id: "req-002", customerId: c2.id, customerName: "Maria Rodriguez", customerEmail: "maria@techcorp.com", company: "TechCorp EU", productId: "dell-r760", productName: "Dell PowerEdge R760", variant: "Base", quantity: 2, message: "Looking for 2 servers for AI workloads. What is the best price for this config?", status: "pending", createdAt: new Date("2025-04-07"), updatedAt: new Date("2025-04-07") },
      { id: "req-003", customerId: c3.id, customerName: "David Kim", customerEmail: "d.kim@hospital.org", company: "City Hospital NHS", productId: "hp-z6-g4", productName: "HP Z6 G4 Workstation", variant: "Mid", quantity: 8, message: "NHS procurement. Need quote for 8 workstations for radiology dept. Must include NHS discount.", status: "quoted", quotedPrice: 38400, responseNote: "NHS discount applied — 15% off standard. Delivery in 5 business days.", createdAt: new Date("2025-03-28"), updatedAt: new Date("2025-04-01") },
      { id: "req-004", customerId: c4.id, customerName: "Emma Wilson", customerEmail: "ewilson@defence.gov", company: "Ministry of Defence", productId: "hp-dl360-g10", productName: "HPE ProLiant DL360 Gen10", variant: "High", quantity: 20, message: "Defence department tender. 20 units, highest security spec.", status: "accepted", quotedPrice: 120000, responseNote: "Defence procurement pricing applied.", createdAt: new Date("2025-03-15"), updatedAt: new Date("2025-03-20") },
      { id: "req-005", customerId: c1.id, customerName: "Alex Johnson", customerEmail: "customer@esa.com", company: "Acme Finance Ltd", productId: "dell-r650", productName: "Dell PowerEdge R650", variant: "Mid", quantity: 6, message: "Expanding virtualisation cluster. Need 6 units with same SLA as previous order.", status: "pending", createdAt: new Date("2025-04-08"), updatedAt: new Date("2025-04-08") },
    ],
  })

  // Offers
  await prisma.offer.createMany({
    skipDuplicates: true,
    data: [
      { id: "off-001", customerId: c1.id, customerName: "Alex Johnson", productId: "dell-r960", productName: "Dell PowerEdge R960", originalPrice: 38000, offerPrice: 32300, discount: 15, validUntil: new Date("2025-04-30"), status: "active", note: "Exclusive Q2 promotion for valued clients. 4-socket enterprise powerhouse.", createdAt: new Date("2025-04-05") },
      { id: "off-002", customerId: c3.id, customerName: "David Kim", productId: "hp-z840", productName: "HP Z840 Workstation", originalPrice: 8200, offerPrice: 6970, discount: 15, validUntil: new Date("2025-04-20"), status: "active", note: "Bundle offer: 5+ units at this price. Perfect for hospital imaging.", createdAt: new Date("2025-04-02") },
      { id: "off-003", customerId: c4.id, customerName: "Emma Wilson", productId: "hp-dl380-g10", productName: "HPE ProLiant DL380 Gen10", originalPrice: 14200, offerPrice: 11360, discount: 20, validUntil: new Date("2025-05-15"), status: "active", note: "Volume pricing for 10+ units. Framework agreement pricing.", createdAt: new Date("2025-04-06") },
    ],
  })

  // Inventory
  await prisma.inventoryPart.createMany({
    skipDuplicates: true,
    data: [
      { id: "inv-001", productId: "hp-dl380-g10", productName: "DL380 Gen10", partName: "Intel Xeon Gold 6234 CPU", category: "cpu", sku: "P24462-B21", quantity: 12, reserved: 4, unitCost: 1850, location: "Rack A-12", minStock: 4, supplier: "HPE Direct", assignedTo: "c4", assignedCompany: "Ministry of Defence" },
      { id: "inv-002", productId: "hp-dl380-g10", productName: "DL380 Gen10", partName: "32GB DDR4-2933 RDIMM", category: "ram", sku: "P00922-B21", quantity: 48, reserved: 16, unitCost: 280, location: "Shelf B-3", minStock: 16, supplier: "HPE Direct" },
      { id: "inv-003", productId: "dell-r760", productName: "PowerEdge R760", partName: "Intel Xeon Gold 6354 CPU", category: "cpu", sku: "338-CBBV", quantity: 8, reserved: 2, unitCost: 2200, location: "Rack A-14", minStock: 4, supplier: "Dell EMC", assignedTo: "c2", assignedCompany: "TechCorp EU" },
      { id: "inv-004", productId: "dell-r760", productName: "PowerEdge R760", partName: "64GB DDR5-4800 RDIMM", category: "ram", sku: "370-AGQU", quantity: 32, reserved: 8, unitCost: 420, location: "Shelf B-5", minStock: 8, supplier: "Dell EMC" },
      { id: "inv-005", productId: "hp-dl380-g10", productName: "DL380 Gen10", partName: "960GB SAS SSD 12G", category: "storage", sku: "P09088-B21", quantity: 24, reserved: 8, unitCost: 650, location: "Shelf C-1", minStock: 8, supplier: "HPE Direct" },
      { id: "inv-006", productId: "hp-dl380-g10", productName: "DL380 Gen10", partName: "800W Flex Slot Platinum PSU", category: "psu", sku: "866793-001", quantity: 16, reserved: 4, unitCost: 340, location: "Shelf D-2", minStock: 6, supplier: "HPE Direct" },
      { id: "inv-007", productId: "dell-r760", productName: "PowerEdge R760", partName: "1.92TB NVMe SSD U.2", category: "storage", sku: "400-BLLJ", quantity: 20, reserved: 6, unitCost: 890, location: "Shelf C-3", minStock: 6, supplier: "Dell EMC" },
      { id: "inv-008", productId: "hp-z6-g4", productName: "Z6 G4 Workstation", partName: "Intel Xeon W-2245 CPU", category: "cpu", sku: "9LP34AA", quantity: 10, reserved: 2, unitCost: 1400, location: "Rack B-2", minStock: 4, supplier: "HP Inc.", assignedTo: "c3", assignedCompany: "City Hospital NHS" },
      { id: "inv-009", productId: "hp-z6-g4", productName: "Z6 G4 Workstation", partName: "NVIDIA Quadro RTX 4000", category: "other", sku: "9GU47AA", quantity: 3, reserved: 2, unitCost: 1200, location: "Shelf E-1", minStock: 4, supplier: "HP Inc." },
      { id: "inv-010", productId: "hp-dl360-g10", productName: "DL360 Gen10", partName: "25GbE 2-port NIC", category: "nic", sku: "P08443-B21", quantity: 18, reserved: 5, unitCost: 680, location: "Shelf F-4", minStock: 4, supplier: "HPE Direct" },
      { id: "inv-011", productId: "dell-r650", productName: "PowerEdge R650", partName: "Xeon Silver 4314 CPU", category: "cpu", sku: "338-CBXK", quantity: 6, reserved: 0, unitCost: 980, location: "Rack A-16", minStock: 4, supplier: "Dell EMC" },
      { id: "inv-012", productId: "hp-dl380-g10", productName: "DL380 Gen10", partName: "HPE DL380 Gen10 Chassis", category: "chassis", sku: "868703-B21", quantity: 5, reserved: 4, unitCost: 1100, location: "Rack A-10", minStock: 2, supplier: "HPE Direct", assignedTo: "c1", assignedCompany: "Acme Finance Ltd" },
    ],
  })

  // Invoices with items
  const invoiceDefs = [
    {
      id: "inv-101", invoiceNumber: "ESA-2025-0041", customerId: c4.id, customerName: "Emma Wilson", customerEmail: "ewilson@defence.gov", company: "Ministry of Defence",
      subtotal: 129600, tax: 25920, total: 155520, status: "paid", createdAt: new Date("2025-03-20"), dueDate: new Date("2025-04-04"), paidAt: new Date("2025-03-28"), notes: "Defence procurement — PO #MoD-2025-887",
      items: [{ description: "HPE ProLiant DL360 Gen10 — High Config", quantity: 20, unitPrice: 6000, total: 120000 }, { description: "3-Year ProLiant Care Pack Support", quantity: 20, unitPrice: 480, total: 9600 }],
    },
    {
      id: "inv-102", invoiceNumber: "ESA-2025-0038", customerId: c3.id, customerName: "David Kim", customerEmail: "d.kim@hospital.org", company: "City Hospital NHS",
      subtotal: 39840, tax: 7968, total: 47808, status: "sent", createdAt: new Date("2025-04-01"), dueDate: new Date("2025-04-30"), notes: "NHS procurement. NHS discount applied.",
      items: [{ description: "HP Z6 G4 Workstation — Mid Config", quantity: 8, unitPrice: 4800, total: 38400 }, { description: "HP USB-C G5 Dock", quantity: 8, unitPrice: 180, total: 1440 }],
    },
    {
      id: "inv-103", invoiceNumber: "ESA-2025-0042", customerId: c1.id, customerName: "Alex Johnson", customerEmail: "customer@esa.com", company: "Acme Finance Ltd",
      subtotal: 52000, tax: 10400, total: 62400, status: "draft", createdAt: new Date("2025-04-03"), dueDate: new Date("2025-05-03"),
      items: [{ description: "HPE ProLiant DL380 Gen10 — High Config", quantity: 4, unitPrice: 13000, total: 52000 }],
    },
    {
      id: "inv-104", invoiceNumber: "ESA-2025-0035", customerId: c2.id, customerName: "Maria Rodriguez", customerEmail: "maria@techcorp.com", company: "TechCorp EU",
      subtotal: 18600, tax: 3720, total: 22320, status: "overdue", createdAt: new Date("2025-02-28"), dueDate: new Date("2025-03-28"),
      items: [{ description: "Dell PowerEdge R650 — Base Config", quantity: 3, unitPrice: 6200, total: 18600 }],
    },
    {
      id: "inv-105", invoiceNumber: "ESA-2025-0029", customerId: c3.id, customerName: "David Kim", customerEmail: "d.kim@hospital.org", company: "City Hospital NHS",
      subtotal: 32400, tax: 6480, total: 38880, status: "paid", createdAt: new Date("2025-01-10"), dueDate: new Date("2025-02-10"), paidAt: new Date("2025-02-08"),
      items: [{ description: "HPE ProLiant DL380 Gen10 — Mid Config", quantity: 3, unitPrice: 10800, total: 32400 }],
    },
  ]

  for (const inv of invoiceDefs) {
    const { items, ...invData } = inv
    const existing = await prisma.invoice.findUnique({ where: { id: inv.id } })
    if (!existing) {
      await prisma.invoice.create({ data: { ...invData, items: { create: items } } })
    }
  }

  // Emails
  await prisma.emailMessage.createMany({
    skipDuplicates: true,
    data: [
      { id: "email-001", folder: "inbox", read: false, starred: true, from: "ewilson@defence.gov", fromName: "Emma Wilson", to: "admin@esa.com", toName: "Mexhit Dara", subject: "RE: Invoice ESA-2025-0041 — Payment Confirmation", preview: "Hi, please find attached the payment confirmation for invoice ESA-2025-0041...", body: "Hi Mexhit,\n\nPlease find attached the payment confirmation for invoice ESA-2025-0041 (£155,520).\n\nThe BACS transfer was processed yesterday and should clear within 2 business days. The PO reference is MoD-2025-887.\n\nWe are satisfied with the 20 HPE ProLiant DL360 Gen10 units received last week. Installation is underway at our secure facility.\n\nCould you also confirm the availability of an additional 5 units for Q3 procurement? We will issue a new tender shortly.\n\nBest regards,\nEmma Wilson\nSenior Procurement Officer\nMinistry of Defence", date: new Date("2025-04-09T09:14:00Z"), labels: ["payment"], attachments: [{ name: "payment-confirmation-mod-2025-887.pdf", size: "142 KB", type: "pdf" }], customerId: "c4", invoiceId: "inv-101" },
      { id: "email-002", folder: "inbox", read: false, starred: false, from: "maria@techcorp.com", fromName: "Maria Rodriguez", to: "admin@esa.com", toName: "Mexhit Dara", subject: "Quote Request — Dell PowerEdge R760 × 2 (AI Workloads)", preview: "Hello, following up on my price request submitted on 7 April...", body: "Hello,\n\nI'm following up on price request REQ-002 submitted on 7 April for 2× Dell PowerEdge R760 (Base config).\n\nWe have an internal deadline of 15 April to place this order. Could you please provide the quote as soon as possible?\n\nAdditional requirements:\n- 5-year ProSupport Plus\n- RHEL 9 pre-installation\n- Delivery to Amsterdam, Netherlands\n\nPlease include shipping costs in the quote.\n\nKind regards,\nMaria Rodriguez\nIT Infrastructure Manager\nTechCorp EU", date: new Date("2025-04-08T14:30:00Z"), labels: ["quote"], customerId: "c2", requestId: "req-002" },
      { id: "email-003", folder: "inbox", read: true, starred: false, from: "d.kim@hospital.org", fromName: "David Kim", to: "admin@esa.com", toName: "Mexhit Dara", subject: "Delivery Query — HP Z6 G4 Workstations (Invoice ESA-2025-0038)", preview: "Hi, we are expecting delivery of 8 workstations by 30 April...", body: "Hi,\n\nWe are expecting delivery of 8× HP Z6 G4 Workstations (Invoice ESA-2025-0038, due 30 April).\n\nCould you please confirm:\n1. Expected delivery date\n2. Courier tracking numbers\n3. Whether the HP USB-C G5 Docks are shipping together\n\nThe workstations are for our new Radiology department which opens on 5 May, so timely delivery is critical.\n\nThanks,\nDavid Kim\nHead of IT\nCity Hospital NHS Trust", date: new Date("2025-04-07T11:05:00Z"), labels: ["delivery"], customerId: "c3", invoiceId: "inv-102" },
      { id: "email-004", folder: "inbox", read: true, starred: true, from: "customer@esa.com", fromName: "Alex Johnson", to: "admin@esa.com", toName: "Mexhit Dara", subject: "New RFQ — Dell PowerEdge R650 × 6 (Virtualisation Expansion)", preview: "Hi team, we are looking to expand our VMware cluster with 6 additional PowerEdge R650 units...", body: "Hi ESA team,\n\nFollowing our successful previous order, we are looking to expand our VMware vSphere cluster with 6 additional Dell PowerEdge R650 units (Mid config).\n\nRequirements:\n- VMware vSphere 8 Enterprise Plus licences (6x)\n- Same SLA as our existing fleet (24/7 4hr on-site)\n- Racking and stacking in our London data centre\n- Same payment terms (net 30)\n\nBest,\nAlex Johnson\nCTO\nAcme Finance Ltd", date: new Date("2025-04-08T08:45:00Z"), labels: ["rfq"], customerId: "c1", requestId: "req-005" },
      { id: "email-005", folder: "inbox", read: true, starred: false, from: "noreply@hpe.com", fromName: "HPE Partner Portal", to: "admin@esa.com", toName: "Mexhit Dara", subject: "HPE Partner Update — New Gen11 Pricing Available", preview: "New HPE ProLiant Gen11 pricing is now available in the partner portal...", body: "Dear ESA Technology Partner,\n\nNew HPE ProLiant Gen11 server pricing is now available in the HPE Partner Portal.\n\nKey updates:\n• DL360 Gen11 — 8% price reduction on standard configs\n• DL380 Gen11 — New NVMe-optimised SKUs added\n• ML350 Gen11 — Now available with AMD EPYC options\n\nUpdated price lists are effective 1 May 2025.\n\nHPE Partner Team", date: new Date("2025-04-06T10:00:00Z"), labels: ["supplier"] },
      { id: "email-006", folder: "sent", read: true, starred: false, from: "admin@esa.com", fromName: "Mexhit Dara", to: "ewilson@defence.gov", toName: "Emma Wilson", subject: "RE: Invoice ESA-2025-0041 — Payment Confirmation", preview: "Dear Emma, thank you for confirming payment...", body: "Dear Emma,\n\nThank you for confirming payment of invoice ESA-2025-0041. I can confirm receipt and will update our records accordingly.\n\nKind regards,\nMexhit Dara\nDirector\nESA Technology", date: new Date("2025-04-09T10:30:00Z"), customerId: "c4" },
      { id: "email-007", folder: "sent", read: true, starred: false, from: "admin@esa.com", fromName: "Mexhit Dara", to: "d.kim@hospital.org", toName: "David Kim", subject: "RE: Delivery Query — HP Z6 G4 Workstations", preview: "Dear David, your order is scheduled for delivery on 24 April via DHL Express...", body: "Dear David,\n\nYour order (Invoice ESA-2025-0038) is scheduled for delivery on 24 April via DHL Express.\n\nTracking numbers:\n- Workstations (8 units): DHL-GB-7845921\n- Docks (8 units): DHL-GB-7845922\n\nKind regards,\nMexhit Dara\nESA Technology", date: new Date("2025-04-07T15:00:00Z"), customerId: "c3", attachments: [{ name: "nhs-framework-discount-doc.pdf", size: "89 KB", type: "pdf" }] },
      { id: "email-008", folder: "drafts", read: true, starred: false, from: "admin@esa.com", fromName: "Mexhit Dara", to: "maria@techcorp.com", toName: "Maria Rodriguez", subject: "Quote — Dell PowerEdge R760 × 2 with ProSupport Plus", preview: "Dear Maria, please find below our quote for 2× Dell PowerEdge R760...", body: "Dear Maria,\n\nPlease find below our quote for your price request (REQ-002):\n\n2× Dell PowerEdge R760 (Base Config)\n- Unit price: €14,200 (incl. 5yr ProSupport Plus)\n- RHEL 9 pre-installation: €320/unit\n- Shipping to Amsterdam: €380 flat\n- Total: €29,820\n\n[DRAFT — ADD BANK DETAILS BEFORE SENDING]", date: new Date("2025-04-08T16:45:00Z"), customerId: "c2", requestId: "req-002" },
    ],
  })

  // Tasks
  const taskDefs = [
    {
      id: "task-001", title: "Prepare quote for TechCorp EU — R760 × 2", description: "Maria Rodriguez (TechCorp EU) is waiting on a quote for 2× Dell PowerEdge R760 Base config with 5yr ProSupport Plus and RHEL 9. Deadline: 15 April.", status: "in-progress", priority: "high", type: "quote",
      customerId: "c2", customerName: "Maria Rodriguez", company: "TechCorp EU", assigneeId: "m1", assigneeName: "Sarah Chen",
      createdAt: new Date("2025-04-08T09:00:00Z"), updatedAt: new Date("2025-04-08T14:00:00Z"), dueDate: new Date("2025-04-15"), tags: ["dell", "r760", "quote"], relatedRequestId: "req-002",
      comments: [
        { id: "c-001", authorId: "a1", authorName: "Mexhit Dara", authorRole: "Admin", body: "Priority — client has hard deadline of 15 April. Get Dell pricing today.", createdAt: new Date("2025-04-08T09:05:00Z") },
        { id: "c-002", authorId: "m1", authorName: "Sarah Chen", authorRole: "Manager", body: "Checked Dell partner portal — best price is €13,900/unit at volume 2+. Draft quote prepared, needs review.", createdAt: new Date("2025-04-08T14:00:00Z") },
      ],
    },
    {
      id: "task-002", title: "Confirm delivery schedule — NHS Workstations (inv-102)", description: "David Kim (City Hospital NHS) needs delivery confirmation for 8× HP Z6 G4 Workstations. Hospital radiology dept opens 5 May — delivery must be before 30 April.", status: "review", priority: "high", type: "delivery",
      customerId: "c3", customerName: "David Kim", company: "City Hospital NHS", assigneeId: "m1", assigneeName: "Sarah Chen",
      createdAt: new Date("2025-04-07T11:30:00Z"), updatedAt: new Date("2025-04-07T15:00:00Z"), dueDate: new Date("2025-04-10"), tags: ["nhs", "delivery", "hp"], relatedInvoiceId: "inv-102",
      comments: [
        { id: "c-003", authorId: "m1", authorName: "Sarah Chen", authorRole: "Manager", body: "Confirmed DHL dispatch — tracking DHL-GB-7845921 and DHL-GB-7845922. ETA 24 April. Email sent with NHS paperwork.", createdAt: new Date("2025-04-07T15:00:00Z") },
      ],
    },
    {
      id: "task-003", title: "Chase overdue payment — TechCorp EU (inv-104)", description: "Invoice ESA-2025-0035 for £22,320 is overdue since 28 March. Send formal payment reminder and escalate if no response within 5 business days.", status: "open", priority: "critical", type: "billing",
      customerId: "c2", customerName: "Maria Rodriguez", company: "TechCorp EU", assigneeId: "a1", assigneeName: "Mexhit Dara",
      createdAt: new Date("2025-04-05T08:00:00Z"), updatedAt: new Date("2025-04-05T08:00:00Z"), dueDate: new Date("2025-04-12"), tags: ["overdue", "billing"], relatedInvoiceId: "inv-104",
      comments: [],
    },
    {
      id: "task-004", title: "Set up Acme Finance server deployment", description: "Alex Johnson requires racking and stacking support for 4× DL380 Gen10 at their London data centre once delivered. Book engineer visit.", status: "open", priority: "medium", type: "delivery",
      customerId: "c1", customerName: "Alex Johnson", company: "Acme Finance Ltd", assigneeId: "m1", assigneeName: "Sarah Chen",
      createdAt: new Date("2025-04-04T10:00:00Z"), updatedAt: new Date("2025-04-04T10:00:00Z"), tags: ["installation", "acme"], relatedInvoiceId: "inv-103",
      comments: [],
    },
    {
      id: "task-005", title: "Framework agreement review — Ministry of Defence", description: "Emma Wilson has indicated interest in a framework agreement for Q3 procurement. Prepare draft terms covering volume discounts, SLA, and payment terms.", status: "open", priority: "high", type: "quote",
      customerId: "c4", customerName: "Emma Wilson", company: "Ministry of Defence", assigneeId: "a1", assigneeName: "Mexhit Dara",
      createdAt: new Date("2025-04-09T11:00:00Z"), updatedAt: new Date("2025-04-09T11:00:00Z"), tags: ["framework", "mod", "strategic"], relatedRequestId: "req-004",
      comments: [],
    },
    {
      id: "task-006", title: "Restock Quadro RTX 4000 — below minimum", description: "inv-009: NVIDIA Quadro RTX 4000 is at 3 units (min stock 4). Order at least 5 units from HP Inc. to maintain buffer.", status: "open", priority: "medium", type: "general",
      assigneeId: "m1", assigneeName: "Sarah Chen",
      createdAt: new Date("2025-04-08T08:00:00Z"), updatedAt: new Date("2025-04-08T08:00:00Z"), tags: ["inventory", "gpu", "restock"],
      comments: [],
    },
    {
      id: "task-007", title: "NHS paperwork — resend with framework discount documentation", description: "David Kim requested the correct NHS framework discount documentation for their finance team. Prepare and attach to Invoice ESA-2025-0038 resend.", status: "open", priority: "low", type: "support",
      customerId: "c3", customerName: "David Kim", company: "City Hospital NHS", assigneeId: "m1", assigneeName: "Sarah Chen",
      createdAt: new Date("2025-04-07T12:00:00Z"), updatedAt: new Date("2025-04-07T12:00:00Z"), tags: ["nhs", "paperwork"], relatedInvoiceId: "inv-102",
      comments: [],
    },
    {
      id: "task-008", title: "Q1 performance review — customer accounts", description: "Compile Q1 purchase summary for all active customers. Identify upsell opportunities based on purchase history.", status: "closed", priority: "low", type: "general",
      assigneeId: "a1", assigneeName: "Mexhit Dara",
      createdAt: new Date("2025-04-01T09:00:00Z"), updatedAt: new Date("2025-04-04T17:00:00Z"), tags: ["admin", "review"],
      comments: [
        { id: "c-004", authorId: "a1", authorName: "Mexhit Dara", authorRole: "Admin", body: "Q1 review complete. Top customer: Ministry of Defence (£155,520). Report shared with board.", createdAt: new Date("2025-04-04T17:00:00Z") },
      ],
    },
  ]

  for (const t of taskDefs) {
    const { comments, ...taskData } = t
    const existing = await prisma.task.findUnique({ where: { id: t.id } })
    if (!existing) {
      await prisma.task.create({ data: { ...taskData, comments: { create: comments } } })
    }
  }

  // Device Credentials
  await prisma.deviceCredential.createMany({
    skipDuplicates: true,
    data: [
      { id: "dev-001", companyId: "c4", company: "Ministry of Defence", deviceName: "MOD-DC01", deviceType: "server", ipAddress: "10.100.1.10", managementUrl: "https://10.100.1.10:443/idrac", username: "root", password: "M0D$ecure2024!", notes: "Primary domain controller. Restricted access.", tags: ["dc", "critical", "classified"], createdBy: "Mexhit Dara", os: "Windows Server 2022 Datacenter", model: "HPE ProLiant DL360 Gen10" },
      { id: "dev-002", companyId: "c4", company: "Ministry of Defence", deviceName: "MOD-DC02", deviceType: "server", ipAddress: "10.100.1.11", managementUrl: "https://10.100.1.11:443/idrac", username: "root", password: "M0D$ecure2024!", notes: "Secondary domain controller. Failover.", tags: ["dc", "critical", "classified"], createdBy: "Mexhit Dara", os: "Windows Server 2022 Datacenter", model: "HPE ProLiant DL360 Gen10" },
      { id: "dev-003", companyId: "c3", company: "City Hospital NHS", deviceName: "NHS-WS-RAD01", deviceType: "workstation", ipAddress: "192.168.50.21", username: "nhs-admin", password: "NHS!Rad2024#1", notes: "Radiology workstation 1. PACS software installed.", tags: ["radiology", "pacs"], createdBy: "Mexhit Dara", os: "Windows 11 Pro", model: "HP Z6 G4 Workstation" },
      { id: "dev-004", companyId: "c3", company: "City Hospital NHS", deviceName: "NHS-WS-RAD02", deviceType: "workstation", ipAddress: "192.168.50.22", username: "nhs-admin", password: "NHS!Rad2024#2", notes: "Radiology workstation 2.", tags: ["radiology", "pacs"], createdBy: "Mexhit Dara", os: "Windows 11 Pro", model: "HP Z6 G4 Workstation" },
      { id: "dev-005", companyId: "c1", company: "Acme Finance Ltd", deviceName: "ACME-ESX01", deviceType: "server", ipAddress: "10.10.1.20", managementUrl: "https://10.10.1.20/ui", username: "root", password: "Acm3!VMw@re24", notes: "VMware ESXi host 1. Production cluster.", tags: ["vmware", "production"], createdBy: "Mexhit Dara", os: "VMware ESXi 8.0", model: "HPE ProLiant DL380 Gen10" },
      { id: "dev-006", companyId: "c1", company: "Acme Finance Ltd", deviceName: "ACME-ESX02", deviceType: "server", ipAddress: "10.10.1.21", managementUrl: "https://10.10.1.21/ui", username: "root", password: "Acm3!VMw@re24", notes: "VMware ESXi host 2. Production cluster.", tags: ["vmware", "production"], createdBy: "Mexhit Dara", os: "VMware ESXi 8.0", model: "HPE ProLiant DL380 Gen10" },
      { id: "dev-007", companyId: "c2", company: "TechCorp EU", deviceName: "TC-SRV-AI01", deviceType: "server", ipAddress: "172.16.10.5", username: "admin", password: "T3chC0rp!AI24", notes: "Pending delivery. Credentials pre-configured.", tags: ["ai", "pending"], createdBy: "Mexhit Dara", os: "Ubuntu Server 24.04 LTS", model: "Dell PowerEdge R760" },
    ],
  })

  console.log("Seed complete.")
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
