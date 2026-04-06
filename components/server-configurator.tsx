"use client"

import React from "react"
import { useState, useMemo, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Server,
  Cpu,
  MemoryStick,
  HardDrive,
  Network,
  Shield,
  Monitor,
  ChevronRight,
  ChevronLeft,
  Check,
  ShoppingCart,
  ArrowRight,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

// ── Product catalog ─────────────────────────────────────────────────────────

type ProductCategory = "servers" | "workstations"

interface Product {
  id: string
  brand: "hp" | "dell"
  category: ProductCategory
  name: string
  formFactor: string
  generation: string
  description: string
  basePrice: number
  tag: string | null
  specs: string[]
}

const products: Product[] = [
  // ── HP Servers ──
  {
    id: "hp-dl360-g10",
    brand: "hp",
    category: "servers",
    name: "HPE ProLiant DL360 Gen10",
    formFactor: "1U Rack",
    generation: "Gen10",
    description: "High-performance 1U density-optimized server ideal for virtualization, database, and high-performance computing.",
    basePrice: 4299,
    tag: "Best Seller",
    specs: ["Up to 2x Intel Xeon Scalable", "24 DIMM Slots", "Up to 10 SFF Drives", "800W PSU"],
  },
  {
    id: "hp-dl360-g10p",
    brand: "hp",
    category: "servers",
    name: "HPE ProLiant DL360 Gen10 Plus",
    formFactor: "1U Rack",
    generation: "Gen10 Plus",
    description: "Enhanced 1U platform with 3rd Gen Intel Xeon Scalable processors and PCIe Gen4 support.",
    basePrice: 5499,
    tag: null,
    specs: ["Up to 2x Intel Xeon 3rd Gen", "32 DIMM Slots", "Up to 10 SFF Drives", "PCIe Gen4"],
  },
  {
    id: "hp-dl380-g9",
    brand: "hp",
    category: "servers",
    name: "HPE ProLiant DL380 Gen9",
    formFactor: "2U Rack",
    generation: "Gen9",
    description: "Versatile 2U server with excellent expandability. Industry workhorse for mixed enterprise workloads.",
    basePrice: 3199,
    tag: "Value Pick",
    specs: ["Up to 2x Intel Xeon E5-2600 v4", "24 DIMM Slots", "Up to 24 SFF / 12 LFF Drives", "500W PSU"],
  },
  {
    id: "hp-dl380-g10",
    brand: "hp",
    category: "servers",
    name: "HPE ProLiant DL380 Gen10",
    formFactor: "2U Rack",
    generation: "Gen10",
    description: "The industry-standard 2U server with world-class performance and expandability for diverse workloads.",
    basePrice: 5899,
    tag: "Most Popular",
    specs: ["Up to 2x Intel Xeon Scalable", "24 DIMM Slots", "Up to 30 SFF Drives", "HPE iLO 5"],
  },
  {
    id: "hp-dl580-g10",
    brand: "hp",
    category: "servers",
    name: "HPE ProLiant DL580 Gen10",
    formFactor: "4U Rack",
    generation: "Gen10",
    description: "Mission-critical 4U server for the most demanding enterprise applications. 4-socket powerhouse.",
    basePrice: 14999,
    tag: "Enterprise",
    specs: ["Up to 4x Intel Xeon Scalable", "48 DIMM Slots", "Up to 20 SFF Drives", "4 PCIe Slots"],
  },
  {
    id: "hp-ml350-g10",
    brand: "hp",
    category: "servers",
    name: "HPE ProLiant ML350 Gen10",
    formFactor: "Tower / 4U Rack",
    generation: "Gen10",
    description: "Dual-purpose tower/rack server with extensive storage capacity and flexible configurations.",
    basePrice: 4799,
    tag: null,
    specs: ["Up to 2x Intel Xeon Scalable", "24 DIMM Slots", "Up to 24 SFF Drives", "Convertible"],
  },

  // ── Dell Servers ──
  {
    id: "dell-r650",
    brand: "dell",
    category: "servers",
    name: "Dell PowerEdge R650",
    formFactor: "1U Rack",
    generation: "15th Gen",
    description: "Enterprise 1U platform optimized for dense compute with 3rd Gen Intel Xeon Scalable processors.",
    basePrice: 4599,
    tag: null,
    specs: ["Up to 2x Intel Xeon 3rd Gen", "32 DIMM Slots", "Up to 10 x 2.5\" Drives", "iDRAC9"],
  },
  {
    id: "dell-r660",
    brand: "dell",
    category: "servers",
    name: "Dell PowerEdge R660",
    formFactor: "1U Rack",
    generation: "16th Gen",
    description: "Latest-gen 1U rack server with 4th/5th Gen Intel Xeon processors and PCIe Gen5 support.",
    basePrice: 6299,
    tag: "Latest Gen",
    specs: ["Up to 2x Intel Xeon 4th/5th Gen", "32 DIMM Slots", "PCIe Gen5", "iDRAC9 Datacenter"],
  },
  {
    id: "dell-r750",
    brand: "dell",
    category: "servers",
    name: "Dell PowerEdge R750",
    formFactor: "2U Rack",
    generation: "15th Gen",
    description: "Versatile 2U platform designed for demanding workloads from AI/ML inference to virtualization.",
    basePrice: 5999,
    tag: null,
    specs: ["Up to 2x Intel Xeon 3rd Gen", "32 DIMM Slots", "Up to 24 Drives", "Up to 6 GPUs"],
  },
  {
    id: "dell-r760",
    brand: "dell",
    category: "servers",
    name: "Dell PowerEdge R760",
    formFactor: "2U Rack",
    generation: "16th Gen",
    description: "Next-gen 2U server delivering performance for AI, HPC, and data-intensive workloads.",
    basePrice: 7499,
    tag: "AI Ready",
    specs: ["Up to 2x Intel Xeon 5th Gen", "32 DIMM Slots", "PCIe Gen5", "Up to 4 GPUs"],
  },
  {
    id: "dell-r960",
    brand: "dell",
    category: "servers",
    name: "Dell PowerEdge R960",
    formFactor: "4U Rack",
    generation: "16th Gen",
    description: "4-socket 4U powerhouse for mission-critical databases, ERP, and in-memory computing.",
    basePrice: 16999,
    tag: "Mission Critical",
    specs: ["Up to 4x Intel Xeon 4th Gen", "64 DIMM Slots", "Up to 16 NVMe Drives", "Up to 12 PCIe Gen5"],
  },
  {
    id: "dell-t560",
    brand: "dell",
    category: "servers",
    name: "Dell PowerEdge T560",
    formFactor: "Tower / 4U Rack",
    generation: "16th Gen",
    description: "Flexible tower server ideal for remote offices, branch locations, and edge environments.",
    basePrice: 5199,
    tag: null,
    specs: ["Up to 2x Intel Xeon 4th Gen", "32 DIMM Slots", "Up to 32 Drives", "Quiet Tower Design"],
  },

  // ── HP Workstations ──
  {
    id: "hp-z4-g5",
    brand: "hp",
    category: "workstations",
    name: "HP Z4 G5 Workstation",
    formFactor: "Tower",
    generation: "G5",
    description: "Single-socket workstation built for CAD, 3D modeling, simulation, and professional creative workflows.",
    basePrice: 3299,
    tag: "Popular",
    specs: ["Intel Xeon w3-2400 Series", "8 DIMM Slots", "Up to 4 Storage Devices", "Up to 2 GPUs"],
  },
  {
    id: "hp-z6-g5",
    brand: "hp",
    category: "workstations",
    name: "HP Z6 G5 Workstation",
    formFactor: "Tower",
    generation: "G5",
    description: "Dual-socket workstation for complex simulation, rendering, and data science with massive memory capacity.",
    basePrice: 5999,
    tag: null,
    specs: ["Up to 2x Intel Xeon w5/w7", "12 DIMM Slots", "Up to 6 Storage Devices", "Up to 2 GPUs"],
  },
  {
    id: "hp-z8-g5",
    brand: "hp",
    category: "workstations",
    name: "HP Z8 G5 Workstation",
    formFactor: "Tower",
    generation: "G5",
    description: "Ultimate dual-socket workstation for extreme multi-GPU rendering, VFX, AI/ML development, and scientific computing.",
    basePrice: 9999,
    tag: "Flagship",
    specs: ["Up to 2x Intel Xeon w9-3595X", "24 DIMM Slots", "Up to 9 Storage Devices", "Up to 3 GPUs"],
  },
  {
    id: "hp-zbook-fury-g11",
    brand: "hp",
    category: "workstations",
    name: "HP ZBook Fury 16 G11",
    formFactor: "Mobile",
    generation: "G11",
    description: "Desktop-class performance in a mobile form factor. Built for engineers and creatives on the go.",
    basePrice: 3799,
    tag: "Mobile",
    specs: ["Intel Core Ultra / Xeon", "Up to 128GB RAM", "Up to 4TB SSD", "NVIDIA RTX 5000 Ada"],
  },

  // ── Dell Workstations ──
  {
    id: "dell-precision-3680",
    brand: "dell",
    category: "workstations",
    name: "Dell Precision 3680 Tower",
    formFactor: "Tower",
    generation: "2024",
    description: "Entry-level professional workstation for everyday CAD, BIM, and professional application workflows.",
    basePrice: 1999,
    tag: "Entry Level",
    specs: ["Intel Core i7/i9 or Xeon", "4 DIMM Slots", "Up to 4 Storage Devices", "1 GPU Slot"],
  },
  {
    id: "dell-precision-5860",
    brand: "dell",
    category: "workstations",
    name: "Dell Precision 5860 Tower",
    formFactor: "Tower",
    generation: "2024",
    description: "Mid-range workstation with Intel Xeon W processors for professional simulation, design, and analysis.",
    basePrice: 4499,
    tag: null,
    specs: ["Intel Xeon w3-2400/w5-2400", "8 DIMM Slots", "Up to 4 Storage Devices", "Up to 2 GPUs"],
  },
  {
    id: "dell-precision-7875",
    brand: "dell",
    category: "workstations",
    name: "Dell Precision 7875 Tower",
    formFactor: "Tower",
    generation: "2024",
    description: "High-performance AMD-based workstation with exceptional multi-threaded performance for VFX, rendering, and AI.",
    basePrice: 7499,
    tag: "AMD Powered",
    specs: ["AMD Ryzen Threadripper PRO", "8 DIMM Slots", "Up to 4 NVMe + 2 SATA", "Up to 2 GPUs"],
  },
  {
    id: "dell-precision-7960",
    brand: "dell",
    category: "workstations",
    name: "Dell Precision 7960 Tower",
    formFactor: "Tower",
    generation: "2024",
    description: "Ultimate dual-socket workstation for the most demanding professional workflows and multi-GPU configurations.",
    basePrice: 10999,
    tag: "Flagship",
    specs: ["Up to 2x Intel Xeon w9-3595X", "24 DIMM Slots", "Up to 8 Storage Devices", "Up to 4 GPUs"],
  },
]

// ── Configuration options ───────────────────────────────────────────────────

const cpuOptions = [
  { id: "xeon-e5-2620v4", name: "Intel Xeon E5-2620 v4", cores: "8C / 16T", clock: "2.1 GHz", price: 0, compat: "gen9" },
  { id: "xeon-e5-2680v4", name: "Intel Xeon E5-2680 v4", cores: "14C / 28T", clock: "2.4 GHz", price: 800, compat: "gen9" },
  { id: "xeon-4210r", name: "Intel Xeon Silver 4210R", cores: "10C / 20T", clock: "2.4 GHz", price: 0, compat: "gen10" },
  { id: "xeon-6248r", name: "Intel Xeon Gold 6248R", cores: "24C / 48T", clock: "3.0 GHz", price: 1800, compat: "gen10" },
  { id: "xeon-8280", name: "Intel Xeon Platinum 8280", cores: "28C / 56T", clock: "2.7 GHz", price: 4500, compat: "gen10" },
  { id: "xeon-4410y", name: "Intel Xeon Silver 4410Y", cores: "12C / 24T", clock: "2.0 GHz", price: 0, compat: "gen11" },
  { id: "xeon-5415p", name: "Intel Xeon Gold 5415+", cores: "8C / 16T", clock: "2.9 GHz", price: 900, compat: "gen11" },
  { id: "xeon-6430", name: "Intel Xeon Gold 6430", cores: "32C / 64T", clock: "2.1 GHz", price: 3200, compat: "gen11" },
  { id: "xeon-8490h", name: "Intel Xeon Platinum 8490H", cores: "60C / 120T", clock: "1.9 GHz", price: 8900, compat: "gen11" },
  { id: "xeon-w3-2423", name: "Intel Xeon w3-2423", cores: "6C / 12T", clock: "4.2 GHz", price: 0, compat: "workstation" },
  { id: "xeon-w5-3435x", name: "Intel Xeon w5-3435X", cores: "16C / 32T", clock: "4.7 GHz", price: 1200, compat: "workstation" },
  { id: "xeon-w9-3595x", name: "Intel Xeon w9-3595X", cores: "60C / 120T", clock: "3.3 GHz", price: 5800, compat: "workstation" },
  { id: "amd-7975wx", name: "AMD Threadripper PRO 7975WX", cores: "32C / 64T", clock: "4.0 GHz", price: 3200, compat: "workstation-amd" },
  { id: "amd-7995wx", name: "AMD Threadripper PRO 7995WX", cores: "96C / 192T", clock: "2.5 GHz", price: 8500, compat: "workstation-amd" },
  { id: "epyc-9354", name: "AMD EPYC 9354", cores: "32C / 64T", clock: "3.8 GHz", price: 2800, compat: "gen11" },
  { id: "epyc-9754", name: "AMD EPYC 9754", cores: "128C / 256T", clock: "2.25 GHz", price: 9900, compat: "gen11" },
]

const ramOptions = [
  { id: "16gb", name: "16 GB DDR4 ECC", speed: "2933 MHz", price: 0 },
  { id: "32gb", name: "32 GB DDR4 ECC", speed: "2933 MHz", price: 180 },
  { id: "64gb", name: "64 GB DDR4 ECC", speed: "3200 MHz", price: 480 },
  { id: "128gb", name: "128 GB DDR4 ECC", speed: "3200 MHz", price: 1100 },
  { id: "256gb", name: "256 GB DDR5 ECC", speed: "4800 MHz", price: 2600 },
  { id: "512gb", name: "512 GB DDR5 ECC", speed: "5600 MHz", price: 5800 },
  { id: "1tb", name: "1 TB DDR5 ECC", speed: "5600 MHz", price: 12000 },
  { id: "2tb", name: "2 TB DDR5 ECC", speed: "5600 MHz", price: 26000 },
]

const storageOptions = [
  { id: "480gb-ssd", name: "480 GB SATA SSD", price: 0 },
  { id: "960gb-ssd", name: "960 GB SATA SSD", price: 120 },
  { id: "1tb-nvme", name: "1 TB NVMe SSD (Gen4)", price: 250 },
  { id: "2tb-nvme", name: "2 TB NVMe SSD (Gen4)", price: 480 },
  { id: "4tb-nvme", name: "4 TB NVMe SSD (Gen5)", price: 950 },
  { id: "8tb-nvme", name: "8 TB NVMe SSD (Gen5)", price: 1900 },
  { id: "raid-4x2tb", name: "RAID 10 - 4x 2 TB NVMe", price: 2400 },
  { id: "raid-8x4tb", name: "RAID 10 - 8x 4 TB NVMe", price: 8500 },
  { id: "hdd-4x8tb", name: "4x 8 TB SAS HDD (RAID 5)", price: 1600 },
  { id: "hdd-12x16tb", name: "12x 16 TB SAS HDD (RAID 6)", price: 8200 },
]

const gpuOptions = [
  { id: "none", name: "No Dedicated GPU", vram: "", price: 0 },
  { id: "t1000", name: "NVIDIA T1000 8GB", vram: "8 GB GDDR6", price: 450 },
  { id: "rtx-a2000", name: "NVIDIA RTX A2000 12GB", vram: "12 GB GDDR6", price: 700 },
  { id: "rtx-a4500", name: "NVIDIA RTX A4500 20GB", vram: "20 GB GDDR6", price: 1600 },
  { id: "rtx-a6000", name: "NVIDIA RTX A6000 48GB", vram: "48 GB GDDR6", price: 4200 },
  { id: "rtx-6000ada", name: "NVIDIA RTX 6000 Ada 48GB", vram: "48 GB GDDR6", price: 6800 },
  { id: "l40s", name: "NVIDIA L40S 48GB", vram: "48 GB GDDR6", price: 7800 },
  { id: "a100-40", name: "NVIDIA A100 40GB", vram: "40 GB HBM2e", price: 9500 },
  { id: "a100-80", name: "NVIDIA A100 80GB", vram: "80 GB HBM2e", price: 15000 },
  { id: "h100", name: "NVIDIA H100 80GB", vram: "80 GB HBM3", price: 30000 },
]

const networkOptions = [
  { id: "1gbe", name: "2x 1 GbE BaseT", price: 0 },
  { id: "10gbe", name: "2x 10 GbE SFP+", price: 450 },
  { id: "25gbe", name: "2x 25 GbE SFP28", price: 900 },
  { id: "100gbe", name: "1x 100 GbE QSFP28", price: 2200 },
  { id: "ib-hdr", name: "InfiniBand HDR 200Gb/s", price: 3500 },
]

const securityAddons = [
  { id: "tpm", name: "TPM 2.0 Module", description: "Hardware root of trust for secure boot and encryption keys", price: 0 },
  { id: "sed", name: "Self-Encrypting Drives", description: "FIPS 140-2 certified hardware encryption on all storage", price: 400 },
  { id: "intrusion", name: "Chassis Intrusion Detection", description: "Physical tamper alerts with event logging", price: 200 },
  { id: "idrac-ent", name: "iDRAC Enterprise / iLO Advanced", description: "Full remote management with virtual console", price: 350 },
  { id: "hsm", name: "Hardware Security Module", description: "FIPS 140-3 Level 3 cryptographic key management", price: 2800 },
  { id: "port-lock", name: "Port Lockdown Kit", description: "Physical USB/network port locks and tamper-evident seals", price: 150 },
]

const warrantyOptions = [
  { id: "1yr-nbd", name: "1 Year - Next Business Day", description: "Parts + on-site, 9-5 phone support", price: 0 },
  { id: "3yr-nbd", name: "3 Year - Next Business Day", description: "Parts + on-site, 24/7 phone support", price: 800 },
  { id: "3yr-4hr", name: "3 Year - 4 Hour Response", description: "Critical parts + 24/7 on-site, dedicated TAM", price: 2200 },
  { id: "5yr-4hr", name: "5 Year - 4 Hour Response", description: "Full coverage, proactive monitoring, TAM", price: 4800 },
  { id: "5yr-mc", name: "5 Year - Mission Critical", description: "2-hour response, 24/7 dedicated TAM, proactive", price: 7500 },
]

const STEPS = [
  { id: 0, label: "Product", icon: Server },
  { id: 1, label: "Processor", icon: Cpu },
  { id: 2, label: "Memory", icon: MemoryStick },
  { id: 3, label: "Storage", icon: HardDrive },
  { id: 4, label: "Graphics", icon: Monitor },
  { id: 5, label: "Network", icon: Network },
  { id: 6, label: "Security", icon: Shield },
  { id: 7, label: "Review & Quote", icon: ShoppingCart },
]

// ── Component ───────────────────────────────────────────────────────────────

export function ServerConfigurator() {
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [brandFilter, setBrandFilter] = useState<"all" | "hp" | "dell">("all")
  const [categoryFilter, setCategoryFilter] = useState<"all" | ProductCategory>("all")
  const [formFactorFilter, setFormFactorFilter] = useState<string>("all")

  const [config, setConfig] = useState({
    product: "hp-dl380-g10",
    cpu: "xeon-4210r",
    ram: "32gb",
    storage: "1tb-nvme",
    gpu: "none",
    network: "1gbe",
    securityAddons: ["tpm"] as string[],
    warranty: "3yr-nbd",
    quantity: 1,
    name: "",
    email: "",
    company: "",
    phone: "",
    notes: "",
  })

  const selectedProduct = products.find((p) => p.id === config.product)

  const filteredProducts = products.filter((p) => {
    if (brandFilter !== "all" && p.brand !== brandFilter) return false
    if (categoryFilter !== "all" && p.category !== categoryFilter) return false
    if (formFactorFilter !== "all" && p.formFactor !== formFactorFilter) return false
    return true
  })

  const allFormFactors = [...new Set(products.map((p) => p.formFactor))]

  const securityTotal = useMemo(() => {
    return config.securityAddons.reduce((sum, id) => {
      const addon = securityAddons.find((s) => s.id === id)
      return sum + (addon?.price ?? 0)
    }, 0)
  }, [config.securityAddons])

  const totalPrice = useMemo(() => {
    const base = selectedProduct?.basePrice ?? 0
    const cpu = cpuOptions.find((c) => c.id === config.cpu)?.price ?? 0
    const ram = ramOptions.find((r) => r.id === config.ram)?.price ?? 0
    const storage = storageOptions.find((s) => s.id === config.storage)?.price ?? 0
    const gpu = gpuOptions.find((g) => g.id === config.gpu)?.price ?? 0
    const network = networkOptions.find((n) => n.id === config.network)?.price ?? 0
    const warranty = warrantyOptions.find((w) => w.id === config.warranty)?.price ?? 0
    return (base + cpu + ram + storage + gpu + network + securityTotal + warranty) * config.quantity
  }, [config, selectedProduct, securityTotal])

  const pricePerUnit = useMemo(() => {
    return config.quantity > 0 ? totalPrice / config.quantity : 0
  }, [totalPrice, config.quantity])

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1))
  const prev = () => setStep((s) => Math.max(s - 1, 0))

  // ── Server slot animation tracking ──────────────────────────────────────────
  const [flashSlotId, setFlashSlotId] = useState<string | null>(null)
  const [flyTrigger, setFlyTrigger] = useState(0)
  const prevConfigRef = useRef(config)

  useEffect(() => {
    const prev = prevConfigRef.current
    prevConfigRef.current = config
    let changed: string | null = null
    if (prev.cpu !== config.cpu) changed = "cpu"
    else if (prev.ram !== config.ram) changed = "ram"
    else if (prev.storage !== config.storage) changed = "storage"
    else if (prev.gpu !== config.gpu) changed = "gpu"
    else if (prev.network !== config.network) changed = "network"
    else if (JSON.stringify(prev.securityAddons) !== JSON.stringify(config.securityAddons)) changed = "security"
    if (changed) {
      setFlashSlotId(changed)
      setFlyTrigger((n) => n + 1)
      const t = setTimeout(() => setFlashSlotId(null), 1600)
      return () => clearTimeout(t)
    }
  }, [config])

  // ── Derived slot values ───────────────────────────────────────────────────
  const cpuName    = cpuOptions.find((c) => c.id === config.cpu)?.name ?? ""
  const ramName    = ramOptions.find((r) => r.id === config.ram)?.name ?? ""
  const storageName = storageOptions.find((s) => s.id === config.storage)?.name ?? ""
  const gpuName    = gpuOptions.find((g) => g.id === config.gpu)?.name ?? ""
  const networkName = networkOptions.find((n) => n.id === config.network)?.name ?? ""
  const warrantyName = warrantyOptions.find((w) => w.id === config.warranty)?.name ?? ""

  // ── Center server display ─────────────────────────────────────────────────
  const SERVER_SLOTS = [
    {
      id: "cpu",      stepIndex: 1,  label: "Processor",  short: "CPU",
      icon: Cpu,      value: cpuName,
      color: "text-blue-400",   borderGlow: "border-blue-500",  bg: "bg-blue-950/50",
      progress: "bg-blue-500",  dot: "bg-blue-400",
      glow: "0 0 20px rgba(59,130,246,0.5)",
    },
    {
      id: "ram",      stepIndex: 2,  label: "Memory",     short: "RAM",
      icon: MemoryStick, value: ramName,
      color: "text-emerald-400", borderGlow: "border-emerald-500", bg: "bg-emerald-950/50",
      progress: "bg-emerald-500", dot: "bg-emerald-400",
      glow: "0 0 20px rgba(16,185,129,0.5)",
    },
    {
      id: "storage",  stepIndex: 3,  label: "Storage",    short: "SSD",
      icon: HardDrive, value: storageName,
      color: "text-amber-400",  borderGlow: "border-amber-500",  bg: "bg-amber-950/50",
      progress: "bg-amber-500", dot: "bg-amber-400",
      glow: "0 0 20px rgba(245,158,11,0.5)",
    },
    {
      id: "gpu",      stepIndex: 4,  label: "Graphics",   short: "GPU",
      icon: Monitor,  value: config.gpu !== "none" ? gpuName : "No GPU",
      color: "text-purple-400", borderGlow: "border-purple-500", bg: "bg-purple-950/50",
      progress: "bg-purple-500", dot: "bg-purple-400",
      glow: "0 0 20px rgba(168,85,247,0.5)",
    },
    {
      id: "network",  stepIndex: 5,  label: "Network",    short: "NIC",
      icon: Network,  value: networkName,
      color: "text-cyan-400",   borderGlow: "border-cyan-500",   bg: "bg-cyan-950/50",
      progress: "bg-cyan-500",  dot: "bg-cyan-400",
      glow: "0 0 20px rgba(6,182,212,0.5)",
    },
    {
      id: "security", stepIndex: 6,  label: "Security",   short: "SEC",
      icon: Shield,   value: config.securityAddons.length > 0 ? `${config.securityAddons.length} module${config.securityAddons.length !== 1 ? "s" : ""}` : "None",
      color: "text-rose-400",   borderGlow: "border-rose-500",   bg: "bg-rose-950/50",
      progress: "bg-rose-500",  dot: "bg-rose-400",
      glow: "0 0 20px rgba(244,63,94,0.5)",
    },
  ]

  const toggleSecurityAddon = (id: string) => {
    setConfig((prev) => ({
      ...prev,
      securityAddons: prev.securityAddons.includes(id)
        ? prev.securityAddons.filter((s) => s !== id)
        : [...prev.securityAddons, id],
    }))
  }

  // ── OptionCard helper ──

  function OptionCard({
    selected,
    onSelect,
    title,
    subtitle,
    price,
    tag,
    icon: Icon,
    children,
  }: {
    selected: boolean
    onSelect: () => void
    title: string
    subtitle?: string
    price: number
    tag?: string | null
    icon?: React.ElementType
    children?: React.ReactNode
  }) {
    return (
      <motion.button
        type="button"
        onClick={onSelect}
        whileHover={{ scale: 1.015, y: -1 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className={cn(
          "relative w-full text-left p-5 rounded-xl border-2 transition-colors duration-200 cursor-pointer",
          selected
            ? "border-primary bg-primary/8 shadow-[0_0_0_3px_color-mix(in_oklch,var(--primary)_18%,transparent)]"
            : "border-border bg-card hover:border-primary/40 hover:shadow-sm"
        )}
      >
        {/* Selected glow ring */}
        {selected && (
          <motion.div
            layoutId={`ring-${title}`}
            className="absolute inset-0 rounded-xl border-2 border-primary/30 pointer-events-none"
            initial={false}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
          />
        )}

        {tag && (
          <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground text-[10px]">
            {tag}
          </Badge>
        )}
        <div className="flex items-start gap-4">
          {Icon && (
            <motion.div
              animate={selected ? { scale: 1.1 } : { scale: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                selected ? "bg-primary text-primary-foreground shadow-md" : "bg-secondary text-muted-foreground"
              )}
            >
              <Icon className="w-5 h-5" />
            </motion.div>
          )}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3">
              <h4 className="font-semibold text-foreground text-sm">{title}</h4>
              <motion.div
                animate={selected ? { scale: 1, opacity: 1 } : { scale: 0.7, opacity: 0.4 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className={cn(
                  "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ml-auto",
                  selected ? "border-primary bg-primary" : "border-muted-foreground/40 bg-transparent"
                )}
              >
                <AnimatePresence>
                  {selected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 20 }}
                    >
                      <Check className="w-3 h-3 text-primary-foreground" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
            {subtitle && <p className="text-muted-foreground text-xs mt-1 leading-relaxed">{subtitle}</p>}
            {children}
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between pt-2 border-t border-border/50">
          <span className={cn("text-xs font-medium", selected ? "text-primary" : "text-muted-foreground")}>
            {price === 0 ? "Included" : `+ $${price.toLocaleString()}`}
          </span>
          {selected && (
            <motion.span
              initial={{ opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[10px] text-primary font-semibold uppercase tracking-wider"
            >
              Selected
            </motion.span>
          )}
        </div>
      </motion.button>
    )
  }

  function CheckboxCard({
    checked,
    onToggle,
    title,
    subtitle,
    price,
  }: {
    checked: boolean
    onToggle: () => void
    title: string
    subtitle: string
    price: number
  }) {
    return (
      <motion.button
        type="button"
        onClick={onToggle}
        whileHover={{ scale: 1.015, y: -1 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className={cn(
          "relative w-full text-left p-4 rounded-xl border-2 transition-colors duration-200 cursor-pointer",
          checked
            ? "border-primary bg-primary/8 shadow-[0_0_0_3px_color-mix(in_oklch,var(--primary)_15%,transparent)]"
            : "border-border bg-card hover:border-primary/40 hover:shadow-sm"
        )}
      >
        <div className="flex items-start gap-3">
          <motion.div
            animate={checked ? { scale: 1 } : { scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className={cn(
              "w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 mt-0.5",
              checked ? "border-primary bg-primary" : "border-muted-foreground/40 bg-transparent"
            )}
          >
            <AnimatePresence>
              {checked && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 20 }}
                >
                  <Check className="w-3 h-3 text-primary-foreground" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
          <div className="flex-1">
            <h4 className={cn("font-medium text-sm transition-colors", checked ? "text-primary" : "text-foreground")}>{title}</h4>
            <p className="text-muted-foreground text-xs mt-0.5 leading-relaxed">{subtitle}</p>
          </div>
          <span className={cn("text-xs shrink-0 font-medium", checked ? "text-primary" : "text-muted-foreground")}>
            {price === 0 ? "Included" : `+$${price.toLocaleString()}`}
          </span>
        </div>
      </motion.button>
    )
  }

  // ── Step Content ──────────────────────────────────────────────────────────

  const stepContent = [
    // 0 - Product Selection
    <div key="product" className="space-y-6">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5 p-1 rounded-lg bg-secondary">
          {(["all", "hp", "dell"] as const).map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBrandFilter(b)}
              className={cn(
                "px-3 py-1.5 rounded-md text-xs font-medium transition-colors",
                brandFilter === b
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {b === "all" ? "All Brands" : b === "hp" ? "HP / HPE" : "Dell"}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5 p-1 rounded-lg bg-secondary">
          {(["all", "servers", "workstations"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategoryFilter(c)}
              className={cn(
                "px-3 py-1.5 rounded-md text-xs font-medium transition-colors",
                categoryFilter === c
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {c === "all" ? "All Types" : c === "servers" ? "Servers" : "Workstations"}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5 p-1 rounded-lg bg-secondary">
          <button
            type="button"
            onClick={() => setFormFactorFilter("all")}
            className={cn(
              "px-3 py-1.5 rounded-md text-xs font-medium transition-colors",
              formFactorFilter === "all"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            All Sizes
          </button>
          {allFormFactors.map((ff) => (
            <button
              key={ff}
              type="button"
              onClick={() => setFormFactorFilter(ff)}
              className={cn(
                "px-3 py-1.5 rounded-md text-xs font-medium transition-colors",
                formFactorFilter === ff
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {ff}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid sm:grid-cols-2 gap-4 max-h-[520px] overflow-y-auto pr-1">
        {filteredProducts.length === 0 ? (
          <div className="col-span-2 py-12 text-center text-muted-foreground text-sm">
            No products match the current filters. Try adjusting your selection.
          </div>
        ) : (
          filteredProducts.map((product) => {
            const isSelected = config.product === product.id
            return (
              <motion.button
                key={product.id}
                type="button"
                onClick={() => setConfig({ ...config, product: product.id })}
                whileHover={{ scale: 1.015, y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className={cn(
                  "relative w-full text-left p-5 rounded-xl border-2 transition-colors duration-200 cursor-pointer",
                  isSelected
                    ? "border-primary bg-primary/8 shadow-[0_0_0_3px_color-mix(in_oklch,var(--primary)_15%,transparent)]"
                    : "border-border bg-card hover:border-primary/40 hover:shadow-sm"
                )}
              >
                {product.tag && (
                  <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground text-[10px]">
                    {product.tag}
                  </Badge>
                )}
                <div className="flex items-start gap-3">
                  <motion.div
                    animate={isSelected ? { scale: 1.1 } : { scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                      isSelected ? "bg-primary text-primary-foreground shadow-md" : "bg-secondary text-muted-foreground"
                    )}
                  >
                    {product.category === "workstations" ? <Monitor className="w-5 h-5" /> : <Server className="w-5 h-5" />}
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground text-sm leading-snug">{product.name}</h4>
                    <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                      <Badge variant="outline" className="text-[9px] bg-transparent">{product.brand === "hp" ? "HPE" : "Dell"}</Badge>
                      <Badge variant="outline" className="text-[9px] bg-transparent">{product.formFactor}</Badge>
                      <Badge variant="outline" className="text-[9px] bg-transparent">{product.generation}</Badge>
                    </div>
                    <p className="text-muted-foreground text-xs mt-2 leading-relaxed line-clamp-2">{product.description}</p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2">
                      {product.specs.map((spec) => (
                        <span key={spec} className="text-[10px] text-muted-foreground/80">{spec}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                  <span className="text-xs text-muted-foreground">Starting at</span>
                  <span className={cn("font-bold text-sm", isSelected ? "text-primary" : "text-foreground")}>
                    ${product.basePrice.toLocaleString()}
                  </span>
                </div>
                {isSelected && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute top-3 left-3 w-5 h-5 rounded-full bg-primary flex items-center justify-center"
                  >
                    <Check className="w-3 h-3 text-primary-foreground" />
                  </motion.div>
                )}
              </motion.button>
            )
          })
        )}
      </div>
    </div>,

    // 1 - Processor
    <div key="cpu" className="grid sm:grid-cols-2 gap-4 max-h-[520px] overflow-y-auto pr-1">
      {cpuOptions.map((cpu) => (
        <OptionCard
          key={cpu.id}
          selected={config.cpu === cpu.id}
          onSelect={() => setConfig({ ...config, cpu: cpu.id })}
          title={cpu.name}
          subtitle={`${cpu.cores} | Base ${cpu.clock}`}
          price={cpu.price}
          icon={Cpu}
          tag={cpu.price > 5000 ? "Top Tier" : null}
        />
      ))}
    </div>,

    // 2 - Memory
    <div key="ram" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {ramOptions.map((ram) => (
        <OptionCard
          key={ram.id}
          selected={config.ram === ram.id}
          onSelect={() => setConfig({ ...config, ram: ram.id })}
          title={ram.name}
          subtitle={ram.speed}
          price={ram.price}
          icon={MemoryStick}
        />
      ))}
    </div>,

    // 3 - Storage
    <div key="storage" className="grid sm:grid-cols-2 gap-4 max-h-[520px] overflow-y-auto pr-1">
      {storageOptions.map((s) => (
        <OptionCard
          key={s.id}
          selected={config.storage === s.id}
          onSelect={() => setConfig({ ...config, storage: s.id })}
          title={s.name}
          subtitle=""
          price={s.price}
          icon={HardDrive}
        />
      ))}
    </div>,

    // 4 - GPU
    <div key="gpu" className="grid sm:grid-cols-2 gap-4 max-h-[520px] overflow-y-auto pr-1">
      {gpuOptions.map((g) => (
        <OptionCard
          key={g.id}
          selected={config.gpu === g.id}
          onSelect={() => setConfig({ ...config, gpu: g.id })}
          title={g.name}
          subtitle={g.vram}
          price={g.price}
          icon={Monitor}
          tag={g.id === "h100" ? "AI Flagship" : null}
        />
      ))}
    </div>,

    // 5 - Network
    <div key="network" className="grid sm:grid-cols-2 gap-4">
      {networkOptions.map((n) => (
        <OptionCard
          key={n.id}
          selected={config.network === n.id}
          onSelect={() => setConfig({ ...config, network: n.id })}
          title={n.name}
          subtitle=""
          price={n.price}
          icon={Network}
        />
      ))}
    </div>,

    // 6 - Security + Warranty
    <div key="security" className="space-y-8">
      <div>
        <h4 className="text-sm font-semibold text-foreground mb-4">Security Add-ons (select all that apply)</h4>
        <div className="grid sm:grid-cols-2 gap-3">
          {securityAddons.map((s) => (
            <CheckboxCard
              key={s.id}
              checked={config.securityAddons.includes(s.id)}
              onToggle={() => toggleSecurityAddon(s.id)}
              title={s.name}
              subtitle={s.description}
              price={s.price}
            />
          ))}
        </div>
      </div>
      <Separator className="bg-border" />
      <div>
        <h4 className="text-sm font-semibold text-foreground mb-4">Warranty & Support Plan</h4>
        <div className="grid sm:grid-cols-2 gap-4">
          {warrantyOptions.map((w) => (
            <OptionCard
              key={w.id}
              selected={config.warranty === w.id}
              onSelect={() => setConfig({ ...config, warranty: w.id })}
              title={w.name}
              subtitle={w.description}
              price={w.price}
            />
          ))}
        </div>
      </div>
    </div>,

    // 7 - Review & Quote
    <div key="review">
      {!submitted ? (
        <div className="space-y-8">
          {/* Summary */}
          <div className="p-6 rounded-xl bg-secondary/50 border border-border">
            <h4 className="font-semibold text-foreground mb-1">Configuration Summary</h4>
            <p className="text-xs text-muted-foreground mb-5">
              {selectedProduct?.brand === "hp" ? "HPE" : "Dell"} {selectedProduct?.category === "servers" ? "Server" : "Workstation"} - {selectedProduct?.formFactor}
            </p>
            <div className="grid sm:grid-cols-2 gap-y-4 gap-x-8 text-sm">
              {[
                { label: "Product", value: selectedProduct?.name },
                { label: "Processor", value: cpuOptions.find((c) => c.id === config.cpu)?.name },
                { label: "Memory", value: ramOptions.find((r) => r.id === config.ram)?.name },
                { label: "Storage", value: storageOptions.find((s) => s.id === config.storage)?.name },
                { label: "Graphics", value: gpuOptions.find((g) => g.id === config.gpu)?.name },
                { label: "Network", value: networkOptions.find((n) => n.id === config.network)?.name },
                { label: "Warranty", value: warrantyOptions.find((w) => w.id === config.warranty)?.name },
              ].map((row) => (
                <div key={row.label} className="flex justify-between">
                  <span className="text-muted-foreground">{row.label}</span>
                  <span className="text-foreground font-medium text-right">{row.value}</span>
                </div>
              ))}
            </div>
            {config.securityAddons.length > 0 && (
              <div className="mt-4 pt-4 border-t border-border">
                <span className="text-muted-foreground text-sm">Security:</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {config.securityAddons.map((id) => {
                    const addon = securityAddons.find((s) => s.id === id)
                    return addon ? (
                      <Badge key={id} variant="outline" className="text-[10px] bg-transparent">{addon.name}</Badge>
                    ) : null
                  })}
                </div>
              </div>
            )}
            <Separator className="my-4 bg-border" />
            <div className="flex items-center gap-4">
              <label className="text-sm text-muted-foreground" htmlFor="quantity">Quantity</label>
              <Input
                id="quantity"
                type="number"
                min={1}
                max={999}
                value={config.quantity}
                onChange={(e) => setConfig({ ...config, quantity: Math.max(1, parseInt(e.target.value) || 1) })}
                className="w-24 bg-background border-border"
              />
            </div>
            <Separator className="my-4 bg-border" />
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground text-sm">Price per unit</span>
              <span className="text-foreground font-semibold">${pricePerUnit.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-foreground font-semibold text-lg">Estimated Total</span>
              <span className="text-primary font-bold text-2xl">${totalPrice.toLocaleString()}</span>
            </div>
          </div>

          {/* Contact form */}
          <div className="p-6 rounded-xl bg-card border border-border">
            <h4 className="font-semibold text-foreground mb-4">Your Information</h4>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">Full Name *</Label>
                <Input
                  placeholder="John Smith"
                  value={config.name}
                  onChange={(e) => setConfig({ ...config, name: e.target.value })}
                  className="bg-background border-border"
                  required
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">Email Address *</Label>
                <Input
                  type="email"
                  placeholder="john@company.com"
                  value={config.email}
                  onChange={(e) => setConfig({ ...config, email: e.target.value })}
                  className="bg-background border-border"
                  required
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">Company</Label>
                <Input
                  placeholder="Your Company"
                  value={config.company}
                  onChange={(e) => setConfig({ ...config, company: e.target.value })}
                  className="bg-background border-border"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">Phone Number</Label>
                <Input
                  placeholder="+1 (555) 000-0000"
                  value={config.phone}
                  onChange={(e) => setConfig({ ...config, phone: e.target.value })}
                  className="bg-background border-border"
                />
              </div>
            </div>
            <div className="mt-4">
              <Label className="text-xs text-muted-foreground mb-1.5 block">Additional Notes</Label>
              <Textarea
                placeholder="Special requirements, deployment timeline, quantity discounts, questions..."
                value={config.notes}
                onChange={(e) => setConfig({ ...config, notes: e.target.value })}
                rows={3}
                className="bg-background border-border resize-none"
              />
            </div>
          </div>

          <Button
            size="lg"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-base"
            onClick={() => setSubmitted(true)}
            disabled={!config.name || !config.email}
          >
            Request Quote & Continue Purchase
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <p className="text-xs text-muted-foreground text-center">
            Our sales team will contact you within 24 hours with a detailed proposal and pricing.
          </p>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-16"
        >
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-primary" />
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-3">Quote Request Submitted</h3>
          <p className="text-muted-foreground max-w-md mx-auto mb-8 leading-relaxed">
            Thank you, {config.name}! Your custom configuration for the{" "}
            <span className="text-foreground font-medium">{selectedProduct?.name}</span> has been received.
            Our enterprise sales team will reach out to{" "}
            <span className="text-foreground font-medium">{config.email}</span> within 24 hours.
          </p>
          <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-secondary border border-border text-sm text-muted-foreground">
            <ShoppingCart className="w-4 h-4 text-primary" />
            {config.quantity}x {selectedProduct?.name}
            {" | "}
            <span className="text-primary font-bold">${totalPrice.toLocaleString()}</span>
          </div>
          <div className="mt-8">
            <Button
              variant="outline"
              className="bg-transparent border-border text-foreground hover:bg-secondary"
              onClick={() => {
                setSubmitted(false)
                setStep(0)
              }}
            >
              Configure Another System
            </Button>
          </div>
        </motion.div>
      )}
    </div>,
  ]

  return (
    <section id="configurator" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            Configure & Purchase
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
            Build Your{" "}
            <span className="text-primary">Custom System</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            Choose from HP/HPE and Dell servers and workstations. Configure every component
            to match your exact requirements, then request a quote from our team.
          </p>
        </motion.div>

        {/* ── 3-column: options | server | price+nav ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px_300px] gap-6 items-start">

          {/* ── LEFT: step options ─────────────────────────────────── */}
          <div className="lg:sticky lg:top-24 space-y-3">
            {/* Step header */}
            <div className="flex items-center gap-3 px-1">
              {(() => { const Icon = STEPS[step].icon; return <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center"><Icon className="w-4 h-4 text-primary" /></div> })()}
              <div>
                <h3 className="text-base font-semibold text-foreground leading-tight">{STEPS[step].label}</h3>
                <p className="text-xs text-muted-foreground">Step {step + 1} of {STEPS.length}</p>
              </div>
            </div>

            {/* Step progress pills */}
            <div className="flex flex-wrap gap-1.5 px-1">
              {STEPS.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStep(i)}
                  className={cn(
                    "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all",
                    i === step
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : i < step
                        ? "bg-primary/15 text-primary"
                        : "bg-secondary text-muted-foreground hover:text-foreground"
                  )}
                >
                  {i < step ? <Check className="w-3 h-3" /> : <s.icon className="w-3 h-3" />}
                  <span className="hidden sm:inline">{s.label}</span>
                </button>
              ))}
            </div>

            {/* Options content */}
            <div className="rounded-2xl bg-card border border-border overflow-hidden">
              <div className="max-h-[600px] overflow-y-auto p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.22 }}
                  >
                    {stepContent[step]}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation */}
              <div className="px-5 py-4 border-t border-border flex items-center justify-between bg-secondary/30">
                <Button
                  variant="outline"
                  onClick={prev}
                  disabled={step === 0}
                  size="sm"
                  className="bg-transparent border-border text-foreground"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Back
                </Button>
                {step < STEPS.length - 1 ? (
                  <Button onClick={next} size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Next
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                ) : !submitted ? (
                  <Button
                    size="sm"
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={() => setSubmitted(true)}
                    disabled={!config.name || !config.email}
                  >
                    Submit Quote
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                ) : null}
              </div>
            </div>
          </div>

          {/* ── CENTER: animated server chassis ───────────────────── */}
          <div className="lg:sticky lg:top-24 relative">

            {/* ── Staging area: floating part above the server ── */}
            <AnimatePresence mode="wait">
              {step > 0 && step < 7 && (() => {
                const activeSlot = SERVER_SLOTS.find((s) => s.stepIndex === step)
                if (!activeSlot) return null
                return (
                  <motion.div
                    key={activeSlot.id}
                    initial={{ opacity: 0, y: -16, scale: 0.88 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -16, scale: 0.88 }}
                    transition={{ duration: 0.35, type: "spring", stiffness: 320, damping: 26 }}
                    className="flex justify-center mb-2"
                  >
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      style={{ boxShadow: activeSlot.glow }}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 rounded-2xl border-2",
                        activeSlot.bg, activeSlot.borderGlow
                      )}
                    >
                      <div className={cn("w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center shrink-0", activeSlot.color)}>
                        <activeSlot.icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[8px] text-slate-500 uppercase tracking-widest font-mono mb-0.5">
                          {activeSlot.short} · Ready to install
                        </p>
                        <AnimatePresence mode="wait">
                          <motion.p
                            key={activeSlot.value}
                            initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 4 }}
                            transition={{ duration: 0.15 }}
                            className={cn("text-sm font-semibold truncate max-w-[200px]", activeSlot.color)}
                          >
                            {activeSlot.value || (
                              <span className="text-slate-500 font-normal text-xs italic">← select from left</span>
                            )}
                          </motion.p>
                        </AnimatePresence>
                      </div>
                      <motion.div
                        animate={{ scale: [1, 1.6, 1], opacity: [0.6, 1, 0.6] }}
                        transition={{ duration: 1.1, repeat: Infinity }}
                        className={cn("w-2 h-2 rounded-full shrink-0", activeSlot.dot)}
                      />
                    </motion.div>
                  </motion.div>
                )
              })()}
            </AnimatePresence>

            {/* ── Bouncing arrow connector ── */}
            <AnimatePresence>
              {step > 0 && step < 7 && (
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="flex flex-col items-center mb-1 h-9"
                >
                  <div className="w-px flex-1 border-l border-dashed border-slate-600/50" />
                  <motion.div
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 0.75, repeat: Infinity, ease: "easeInOut" }}
                    className="text-slate-500 text-sm leading-none"
                  >▼</motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── Flying component chip (absolute, lands on PCB slot) ── */}
            <AnimatePresence>
              {flashSlotId && (() => {
                const slotIdx = SERVER_SLOTS.findIndex((s) => s.id === flashSlotId)
                const slot = SERVER_SLOTS[slotIdx]
                if (!slot || slotIdx < 0) return null
                const stagingShowing = step > 0 && step < 7
                const chassisTop = stagingShowing ? 84 + 36 : 0
                const startY = stagingShowing ? 42 : chassisTop - 70
                // PCB layout: bezel(48) + board-padding(16) + row heights
                // row1(90) row2(42) row3(58) row4(54) each +8 gap, +16 top-padding
                const pcbTop = chassisTop + 48 + 16
                const rowCenters = [
                  pcbTop + 45, pcbTop + 45,          // CPU, RAM — row 1
                  pcbTop + 90 + 8 + 21,              // SSD
                  pcbTop + 90 + 8 + 42 + 8 + 29,    // GPU
                  pcbTop + 90 + 8 + 42 + 8 + 58 + 8 + 27, // NIC, SEC
                  pcbTop + 90 + 8 + 42 + 8 + 58 + 8 + 27,
                ]
                // x left-offset percentage per slot
                const xPct = ["30%", "70%", "50%", "50%", "25%", "75%"][slotIdx]
                const targetY = rowCenters[slotIdx]
                return (
                  <motion.div
                    key={flyTrigger}
                    initial={{ y: startY, opacity: 0, scale: 0.6 }}
                    animate={{ y: [startY, targetY * 0.5, targetY * 0.85, targetY], opacity: [0, 1, 1, 0], scale: [0.6, 1.2, 1.05, 0.75] }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], times: [0, 0.35, 0.72, 1] }}
                    className="absolute top-0 z-50 pointer-events-none -translate-x-1/2"
                    style={{ left: xPct, boxShadow: slot.glow }}
                  >
                    <div className={cn("flex items-center gap-2 px-3 py-2 rounded-xl border-2 whitespace-nowrap", slot.bg, slot.borderGlow)}>
                      <slot.icon className={cn("w-4 h-4 shrink-0", slot.color)} />
                      <span className={cn("text-[11px] font-mono font-semibold max-w-[140px] truncate", slot.color)}>
                        {slot.value || slot.label}
                      </span>
                    </div>
                  </motion.div>
                )
              })()}
            </AnimatePresence>

            {/* ── PCB Server Build Visual ── */}
            <motion.div
              animate={{ boxShadow: step > 0 && step < 7 ? "0 0 60px rgba(0,140,200,0.18), 0 24px 60px rgba(0,0,0,0.3)" : "0 16px 40px rgba(0,0,0,0.15)" }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden shadow-2xl"
              style={{ background: "#0a1628", border: "1px solid #1e3a5f" }}
            >
              {/* Bezel */}
              <div className="px-4 py-2.5 flex items-center gap-3" style={{ background: "#0d1e38", borderBottom: "1px solid #1e3a5f" }}>
                <div className="flex items-center gap-1.5">
                  <motion.div className="w-2 h-2 rounded-full bg-emerald-400" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 2.5, repeat: Infinity }} />
                  <motion.div className="w-2 h-2 rounded-full bg-sky-400" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.4, repeat: Infinity }} />
                  {step > 0 && step < 7 && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-2 h-2 rounded-full bg-amber-400" />}
                </div>
                <div className="flex-1 text-center min-w-0">
                  <AnimatePresence mode="wait">
                    <motion.span key={selectedProduct?.id} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4 }}
                      className="text-[10px] font-mono text-slate-300 uppercase tracking-widest truncate block">
                      {selectedProduct?.name || "Select a product"}
                    </motion.span>
                  </AnimatePresence>
                  <span className="text-[8px] text-slate-500">{selectedProduct?.formFactor ?? ""}</span>
                </div>
                <AnimatePresence>
                  {step === 7 && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                      className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center">
                      <Check className="w-3 h-3 text-emerald-400" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* PCB motherboard */}
              <div className="relative m-2.5 rounded-xl overflow-hidden" style={{ background: "linear-gradient(145deg,#071524 0%,#0a1f3c 60%,#071524 100%)", border: "1px solid #1a3060", minHeight: 360 }}>
                {/* PCB dot grid */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.07]"
                  style={{ backgroundImage: "radial-gradient(circle,#60a5fa 1px,transparent 1px)", backgroundSize: "18px 18px" }} />
                {/* PCB trace lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
                  <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#38bdf8" strokeWidth="0.8" strokeDasharray="6 10" />
                  <line x1="0" y1="43%" x2="100%" y2="43%" stroke="#38bdf8" strokeWidth="0.8" strokeDasharray="6 10" />
                  <line x1="0" y1="67%" x2="100%" y2="67%" stroke="#38bdf8" strokeWidth="0.8" strokeDasharray="6 10" />
                </svg>
                {/* PCB revision label */}
                <span className="absolute top-1.5 left-3 text-[7px] font-mono text-blue-950 uppercase tracking-widest select-none">
                  PCB REV 2.4 · ESA-MB-{selectedProduct?.brand?.toUpperCase() ?? "XX"}
                </span>

                {/* Component slots grid */}
                <div className="p-4 pt-6 flex flex-col gap-2">

                  {/* Row 1: CPU + RAM */}
                  <div className="flex gap-2 h-[90px]">
                    {/* CPU socket */}
                    {(() => {
                      const slot = SERVER_SLOTS[0]; const isActive = step === 1; const isFlash = flashSlotId === "cpu"
                      return (
                        <motion.button type="button" onClick={() => setStep(1)}
                          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                          className="relative flex-1 rounded-xl border-2 overflow-hidden transition-colors duration-300 cursor-pointer"
                          style={{ background: isActive ? "rgba(59,130,246,0.12)" : isFlash ? "rgba(16,185,129,0.1)" : "rgba(15,28,55,0.8)", borderColor: isActive ? "#3b82f6" : isFlash ? "#10b981" : "#1e3a6e", boxShadow: isActive ? slot.glow : isFlash ? "0 0 18px rgba(16,185,129,0.4)" : "none" }}
                        >
                          {/* CPU pin grid */}
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="grid grid-cols-6 gap-[3px] opacity-20 p-2">
                              {Array.from({ length: 30 }).map((_, i) => (
                                <div key={i} className="w-1.5 h-1.5 rounded-sm" style={{ background: isActive ? "#60a5fa" : isFlash ? "#34d399" : "#334155" }} />
                              ))}
                            </div>
                          </div>
                          {isActive && <motion.div className="absolute inset-x-0 h-px bg-linear-to-r from-transparent via-blue-400/40 to-transparent" animate={{ y: [0, 88, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }} />}
                          <AnimatePresence>{isFlash && <motion.div initial={{ opacity: 0 }} animate={{ opacity: [0, 0.45, 0] }} exit={{ opacity: 0 }} transition={{ duration: 1 }} className="absolute inset-0 bg-emerald-400/15 pointer-events-none" />}</AnimatePresence>
                          {isActive && <motion.div className="absolute bottom-0 left-0 h-0.5 bg-blue-500" animate={{ width: ["0%","100%","0%"] }} transition={{ duration: 2.4, repeat: Infinity }} />}
                          {isFlash && <motion.div initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 0.45 }} className="absolute bottom-0 left-0 h-0.5 bg-emerald-400" />}
                          <div className="absolute inset-x-0 bottom-0 px-2 pb-2 z-10">
                            <p className="text-[7px] font-mono text-slate-500 uppercase tracking-widest">CPU Socket</p>
                            <AnimatePresence mode="wait">
                              <motion.p key={slot.value} initial={{ opacity: 0, y: -2 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 2 }} transition={{ duration: 0.15 }}
                                className={cn("text-[9px] font-semibold truncate leading-tight", isActive ? "text-blue-400" : isFlash ? "text-emerald-300" : "text-slate-400")}>
                                {isFlash ? <span className="text-emerald-400">✓ Installed</span> : slot.value || "—"}
                              </motion.p>
                            </AnimatePresence>
                          </div>
                          {isActive && <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.2, repeat: Infinity }} className="absolute top-1.5 right-2 w-1.5 h-1.5 rounded-full bg-blue-400" />}
                        </motion.button>
                      )
                    })()}

                    {/* RAM DIMMs */}
                    {(() => {
                      const slot = SERVER_SLOTS[1]; const isActive = step === 2; const isFlash = flashSlotId === "ram"
                      return (
                        <motion.button type="button" onClick={() => setStep(2)}
                          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                          className="relative flex-1 rounded-xl border-2 overflow-hidden transition-colors duration-300 cursor-pointer"
                          style={{ background: isActive ? "rgba(16,185,129,0.1)" : isFlash ? "rgba(16,185,129,0.1)" : "rgba(15,28,55,0.8)", borderColor: isActive ? "#10b981" : isFlash ? "#10b981" : "#1e3a6e", boxShadow: isActive ? slot.glow : isFlash ? "0 0 18px rgba(16,185,129,0.4)" : "none" }}
                        >
                          {/* RAM stick visuals */}
                          <div className="absolute inset-0 flex items-center justify-center gap-1.5 px-2 pointer-events-none">
                            {[0,1,2,3].map((i) => (
                              <motion.div key={i} className="rounded-sm flex-1 h-[70%]"
                                style={{ background: isActive ? "rgba(16,185,129,0.35)" : isFlash ? "rgba(52,211,153,0.3)" : "rgba(30,58,110,0.6)", border: `1px solid ${isActive ? "#10b981" : isFlash ? "#34d399" : "#243a6a"}` }}
                                animate={isActive ? { opacity: [0.5, 1, 0.5] } : {}}
                                transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.2 }}
                              />
                            ))}
                          </div>
                          {isActive && <motion.div className="absolute inset-x-0 h-px bg-linear-to-r from-transparent via-emerald-400/40 to-transparent" animate={{ y: [0, 88, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }} />}
                          <AnimatePresence>{isFlash && <motion.div initial={{ opacity: 0 }} animate={{ opacity: [0, 0.45, 0] }} exit={{ opacity: 0 }} transition={{ duration: 1 }} className="absolute inset-0 bg-emerald-400/15 pointer-events-none" />}</AnimatePresence>
                          {isActive && <motion.div className="absolute bottom-0 left-0 h-0.5 bg-emerald-500" animate={{ width: ["0%","100%","0%"] }} transition={{ duration: 2.4, repeat: Infinity }} />}
                          {isFlash && <motion.div initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 0.45 }} className="absolute bottom-0 left-0 h-0.5 bg-emerald-400" />}
                          <div className="absolute inset-x-0 bottom-0 px-2 pb-2 z-10">
                            <p className="text-[7px] font-mono text-slate-500 uppercase tracking-widest">Memory DIMMs</p>
                            <AnimatePresence mode="wait">
                              <motion.p key={slot.value} initial={{ opacity: 0, y: -2 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 2 }} transition={{ duration: 0.15 }}
                                className={cn("text-[9px] font-semibold truncate", isActive ? "text-emerald-400" : isFlash ? "text-emerald-300" : "text-slate-400")}>
                                {isFlash ? <span className="text-emerald-400">✓ Installed</span> : slot.value || "—"}
                              </motion.p>
                            </AnimatePresence>
                          </div>
                        </motion.button>
                      )
                    })()}
                  </div>

                  {/* SSD bay */}
                  {(() => {
                    const slot = SERVER_SLOTS[2]; const isActive = step === 3; const isFlash = flashSlotId === "storage"
                    return (
                      <motion.button type="button" onClick={() => setStep(3)}
                        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        className="relative w-full h-[42px] rounded-xl border-2 overflow-hidden transition-colors duration-300 cursor-pointer"
                        style={{ background: isActive ? "rgba(245,158,11,0.1)" : isFlash ? "rgba(16,185,129,0.1)" : "rgba(15,28,55,0.8)", borderColor: isActive ? "#f59e0b" : isFlash ? "#10b981" : "#1e3a6e", boxShadow: isActive ? slot.glow : isFlash ? "0 0 18px rgba(16,185,129,0.4)" : "none" }}
                      >
                        {/* Drive bay texture */}
                        <div className="absolute inset-y-0 left-2 flex items-center gap-1 pointer-events-none opacity-30">
                          {Array.from({ length: 8 }).map((_, i) => (
                            <div key={i} className="w-px h-4 rounded-full" style={{ background: isActive ? "#f59e0b" : "#334155" }} />
                          ))}
                        </div>
                        {isActive && <motion.div className="absolute inset-x-0 h-px bg-linear-to-r from-transparent via-amber-400/40 to-transparent" animate={{ y: [0, 40, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }} />}
                        <AnimatePresence>{isFlash && <motion.div initial={{ opacity: 0 }} animate={{ opacity: [0, 0.45, 0] }} exit={{ opacity: 0 }} transition={{ duration: 1 }} className="absolute inset-0 bg-emerald-400/15 pointer-events-none" />}</AnimatePresence>
                        {isActive && <motion.div className="absolute bottom-0 left-0 h-0.5 bg-amber-500" animate={{ width: ["0%","100%","0%"] }} transition={{ duration: 2.4, repeat: Infinity }} />}
                        {isFlash && <motion.div initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 0.45 }} className="absolute bottom-0 left-0 h-0.5 bg-emerald-400" />}
                        <div className="absolute inset-0 flex items-center gap-3 px-4 z-10">
                          <HardDrive className={cn("w-4 h-4 shrink-0", isActive ? "text-amber-400" : isFlash ? "text-emerald-400" : "text-slate-500")} />
                          <div className="flex-1 min-w-0">
                            <p className="text-[7px] font-mono text-slate-500 uppercase tracking-widest">NVMe Storage Bay</p>
                            <AnimatePresence mode="wait">
                              <motion.p key={slot.value} initial={{ opacity: 0, y: -2 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 2 }} transition={{ duration: 0.15 }}
                                className={cn("text-[10px] font-semibold truncate", isActive ? "text-amber-400" : isFlash ? "text-emerald-300" : "text-slate-400")}>
                                {isFlash ? "✓ Installed" : slot.value || "—"}
                              </motion.p>
                            </AnimatePresence>
                          </div>
                          {isActive && <motion.div animate={{ scale: [1,1.8,1], opacity:[0.6,1,0.6] }} transition={{ duration: 0.9, repeat: Infinity }} className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />}
                        </div>
                      </motion.button>
                    )
                  })()}

                  {/* GPU PCIe slot */}
                  {(() => {
                    const slot = SERVER_SLOTS[3]; const isActive = step === 4; const isFlash = flashSlotId === "gpu"; const isFilled = config.gpu !== "none"
                    return (
                      <motion.button type="button" onClick={() => setStep(4)}
                        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        className="relative w-full h-[58px] rounded-xl border-2 overflow-hidden transition-colors duration-300 cursor-pointer"
                        style={{ background: isActive ? "rgba(168,85,247,0.1)" : isFlash ? "rgba(16,185,129,0.1)" : isFilled ? "rgba(168,85,247,0.05)" : "rgba(10,18,38,0.6)", borderColor: isActive ? "#a855f7" : isFlash ? "#10b981" : isFilled ? "#3d1a6e" : "#1a2d4a", borderStyle: isFilled || isActive ? "solid" : "dashed", boxShadow: isActive ? slot.glow : isFlash ? "0 0 18px rgba(16,185,129,0.4)" : "none" }}
                      >
                        {/* GPU fan circles */}
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-2.5 pointer-events-none opacity-20">
                          {[24,18].map((size,i) => (
                            <div key={i} className="rounded-full border" style={{ width: size, height: size, borderColor: isActive ? "#a855f7" : "#334155" }}>
                              <div className="w-full h-full rounded-full border-t-2" style={{ borderColor: isActive ? "#a855f7" : "#334155" }} />
                            </div>
                          ))}
                        </div>
                        {isActive && <motion.div className="absolute inset-x-0 h-px bg-linear-to-r from-transparent via-purple-400/40 to-transparent" animate={{ y: [0, 56, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }} />}
                        <AnimatePresence>{isFlash && <motion.div initial={{ opacity: 0 }} animate={{ opacity: [0, 0.45, 0] }} exit={{ opacity: 0 }} transition={{ duration: 1 }} className="absolute inset-0 bg-emerald-400/15 pointer-events-none" />}</AnimatePresence>
                        {isActive && <motion.div className="absolute bottom-0 left-0 h-0.5 bg-purple-500" animate={{ width: ["0%","100%","0%"] }} transition={{ duration: 2.4, repeat: Infinity }} />}
                        {isFlash && <motion.div initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 0.45 }} className="absolute bottom-0 left-0 h-0.5 bg-emerald-400" />}
                        <div className="absolute inset-0 flex items-center gap-3 px-4 z-10">
                          <Monitor className={cn("w-5 h-5 shrink-0", isActive ? "text-purple-400" : isFlash ? "text-emerald-400" : isFilled ? "text-purple-600" : "text-slate-600")} />
                          <div className="flex-1 min-w-0">
                            <p className="text-[7px] font-mono text-slate-500 uppercase tracking-widest">PCIe x16 GPU Slot</p>
                            <AnimatePresence mode="wait">
                              <motion.p key={slot.value} initial={{ opacity: 0, y: -2 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 2 }} transition={{ duration: 0.15 }}
                                className={cn("text-[10px] font-semibold truncate", isActive ? "text-purple-400" : isFlash ? "text-emerald-300" : isFilled ? "text-purple-300" : "text-slate-600 italic")}>
                                {isFlash ? "✓ Installed" : slot.value || "Empty"}
                              </motion.p>
                            </AnimatePresence>
                          </div>
                        </div>
                      </motion.button>
                    )
                  })()}

                  {/* NIC + SEC */}
                  <div className="flex gap-2 h-[54px]">
                    {[
                      { slot: SERVER_SLOTS[4], sid: "network", stepN: 5, activeColor: "#06b6d4", fillColor: "#0e4a6a", activeBg: "rgba(6,182,212,0.1)", activeProgress: "bg-cyan-500", label: "Network NIC" },
                      { slot: SERVER_SLOTS[5], sid: "security", stepN: 6, activeColor: "#f43f5e", fillColor: "#4a0e1e", activeBg: "rgba(244,63,94,0.1)", activeProgress: "bg-rose-500", label: "Security Module" },
                    ].map(({ slot, sid, stepN, activeColor, fillColor, activeBg, activeProgress, label }) => {
                      const isActive = step === stepN; const isFlash = flashSlotId === sid
                      return (
                        <motion.button key={sid} type="button" onClick={() => setStep(stepN)}
                          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                          className="relative flex-1 rounded-xl border-2 overflow-hidden transition-colors duration-300 cursor-pointer"
                          style={{ background: isActive ? activeBg : isFlash ? "rgba(16,185,129,0.1)" : "rgba(15,28,55,0.8)", borderColor: isActive ? activeColor : isFlash ? "#10b981" : "#1e3a6e", boxShadow: isActive ? slot.glow : isFlash ? "0 0 18px rgba(16,185,129,0.4)" : "none" }}
                        >
                          {isActive && <motion.div className="absolute inset-x-0 h-px bg-linear-to-r from-transparent via-white/25 to-transparent" animate={{ y: [0, 52, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }} />}
                          <AnimatePresence>{isFlash && <motion.div initial={{ opacity: 0 }} animate={{ opacity: [0, 0.45, 0] }} exit={{ opacity: 0 }} transition={{ duration: 1 }} className="absolute inset-0 bg-emerald-400/15 pointer-events-none" />}</AnimatePresence>
                          {isActive && <motion.div className={cn("absolute bottom-0 left-0 h-0.5", activeProgress)} animate={{ width: ["0%","100%","0%"] }} transition={{ duration: 2.4, repeat: Infinity }} />}
                          {isFlash && <motion.div initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 0.45 }} className="absolute bottom-0 left-0 h-0.5 bg-emerald-400" />}
                          <div className="absolute inset-0 flex flex-col justify-center px-3 z-10">
                            <p className="text-[7px] font-mono text-slate-500 uppercase tracking-widest">{label}</p>
                            <AnimatePresence mode="wait">
                              <motion.p key={slot.value} initial={{ opacity: 0, y: -2 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 2 }} transition={{ duration: 0.15 }}
                                className="text-[9px] font-semibold truncate mt-0.5"
                                style={{ color: isActive ? activeColor : isFlash ? "#34d399" : "#94a3b8" }}>
                                {isFlash ? "✓ Installed" : slot.value || "—"}
                              </motion.p>
                            </AnimatePresence>
                          </div>
                          {isActive && <motion.div animate={{ scale:[1,1.7,1], opacity:[0.6,1,0.6] }} transition={{ duration: 0.9, repeat: Infinity }} className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full" style={{ background: activeColor }} />}
                        </motion.button>
                      )
                    })}
                  </div>

                </div>
              </div>

              {/* Warranty strip */}
              <div className="px-4 py-2.5 flex items-center gap-2 transition-colors duration-300"
                style={{ background: step === 7 ? "rgba(16,185,129,0.08)" : "#0d1e38", borderTop: "1px solid #1e3a5f" }}>
                <Zap className={cn("w-3.5 h-3.5 shrink-0", step === 7 ? "text-emerald-400" : "text-slate-600")} />
                <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono flex-1">Warranty</span>
                <AnimatePresence mode="wait">
                  <motion.span key={warrantyName} initial={{ opacity: 0, x: -3 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 3 }} transition={{ duration: 0.18 }}
                    className="text-[10px] font-medium text-slate-300 truncate max-w-[160px]">
                    {warrantyName}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* hint */}
            {step > 0 && step < 7 && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-[10px] text-muted-foreground mt-2">
                Click any component to jump to that step
              </motion.p>
            )}
          </div>

          {/* ── RIGHT: live price + review button ─────────────────── */}
          <div className="lg:sticky lg:top-24 space-y-4">
            <div className="rounded-2xl bg-card border border-border p-5">
              <h4 className="text-sm font-semibold text-foreground mb-0.5">Live Estimate</h4>
              <p className="text-[10px] text-muted-foreground mb-4 truncate">{selectedProduct?.name}</p>

              <div className="space-y-2.5 text-xs">
                {[
                  { label: "Base",     value: selectedProduct?.basePrice ?? 0,                                                                           prefix: "$"  },
                  { label: "CPU",      value: cpuOptions.find((c) => c.id === config.cpu)?.price ?? 0,                                                   prefix: "+"  },
                  { label: "Memory",   value: ramOptions.find((r) => r.id === config.ram)?.price ?? 0,                                                   prefix: "+"  },
                  { label: "Storage",  value: storageOptions.find((s) => s.id === config.storage)?.price ?? 0,                                           prefix: "+"  },
                  { label: "GPU",      value: gpuOptions.find((g) => g.id === config.gpu)?.price ?? 0,                                                   prefix: "+"  },
                  { label: "Network",  value: networkOptions.find((n) => n.id === config.network)?.price ?? 0,                                           prefix: "+"  },
                  { label: "Security", value: securityTotal,                                                                                             prefix: "+"  },
                  { label: "Warranty", value: warrantyOptions.find((w) => w.id === config.warranty)?.price ?? 0,                                         prefix: "+"  },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between">
                    <span className="text-muted-foreground">{row.label}</span>
                    <span className="text-foreground font-medium tabular-nums">
                      {row.prefix === "$" ? `$${row.value.toLocaleString()}` : `+$${row.value.toLocaleString()}`}
                    </span>
                  </div>
                ))}
              </div>

              <Separator className="my-3 bg-border" />

              <div className="flex justify-between items-baseline mb-1">
                <span className="text-xs text-muted-foreground">Per unit</span>
                <span className="text-sm font-semibold text-foreground tabular-nums">${pricePerUnit.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-muted-foreground">Qty × {config.quantity}</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={totalPrice}
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.85, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="text-xl font-bold text-primary tabular-nums"
                  >
                    ${totalPrice.toLocaleString()}
                  </motion.span>
                </AnimatePresence>
              </div>

              <Button
                className="w-full mt-4 bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => setStep(STEPS.length - 1)}
                size="sm"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Review & Quote
              </Button>
            </div>

            {/* spec quick-view */}
            {selectedProduct && (
              <motion.div
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl bg-card border border-border p-4 space-y-2"
              >
                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">System Specs</p>
                {selectedProduct.specs.map((spec) => (
                  <div key={spec} className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-primary shrink-0" />
                    <span className="text-[11px] text-foreground/80">{spec}</span>
                  </div>
                ))}
              </motion.div>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
