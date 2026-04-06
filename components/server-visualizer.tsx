"use client"

import React, { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Cpu,
  MemoryStick,
  HardDrive,
  Monitor,
  Network,
  Shield,
  Zap,
  Check,
  Download,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SlotDef {
  id: string
  label: string
  icon: React.ElementType
  accentColor: string          // Tailwind text color
  borderActive: string         // Tailwind border + bg for active state
  progressColor: string        // Tailwind bg for progress bar
  glowColor: string            // box-shadow style string
  dotActive: string            // Tailwind bg for LED dot
}

const SLOT_DEFS: SlotDef[] = [
  {
    id: "cpu",
    label: "CPU",
    icon: Cpu,
    accentColor: "text-blue-500",
    borderActive: "border-blue-500 bg-blue-950/40",
    progressColor: "bg-blue-500",
    glowColor: "0 0 18px rgba(59,130,246,0.45)",
    dotActive: "bg-blue-400",
  },
  {
    id: "ram",
    label: "RAM",
    icon: MemoryStick,
    accentColor: "text-emerald-500",
    borderActive: "border-emerald-500 bg-emerald-950/40",
    progressColor: "bg-emerald-500",
    glowColor: "0 0 18px rgba(16,185,129,0.45)",
    dotActive: "bg-emerald-400",
  },
  {
    id: "storage",
    label: "SSD",
    icon: HardDrive,
    accentColor: "text-amber-500",
    borderActive: "border-amber-500 bg-amber-950/40",
    progressColor: "bg-amber-500",
    glowColor: "0 0 18px rgba(245,158,11,0.45)",
    dotActive: "bg-amber-400",
  },
  {
    id: "gpu",
    label: "GPU",
    icon: Monitor,
    accentColor: "text-purple-500",
    borderActive: "border-purple-500 bg-purple-950/40",
    progressColor: "bg-purple-500",
    glowColor: "0 0 18px rgba(168,85,247,0.45)",
    dotActive: "bg-purple-400",
  },
  {
    id: "network",
    label: "NIC",
    icon: Network,
    accentColor: "text-cyan-500",
    borderActive: "border-cyan-500 bg-cyan-950/40",
    progressColor: "bg-cyan-500",
    glowColor: "0 0 18px rgba(6,182,212,0.45)",
    dotActive: "bg-cyan-400",
  },
  {
    id: "security",
    label: "SEC",
    icon: Shield,
    accentColor: "text-rose-500",
    borderActive: "border-rose-500 bg-rose-950/40",
    progressColor: "bg-rose-500",
    glowColor: "0 0 18px rgba(244,63,94,0.45)",
    dotActive: "bg-rose-400",
  },
]

export interface ServerVisualizerProps {
  step: number
  productName: string
  formFactor: string
  isWorkstation: boolean
  cpuName: string
  ramName: string
  storageName: string
  gpuName: string
  gpuEnabled: boolean
  networkName: string
  securityCount: number
  warrantyName: string
}

// step 1→slot[0]=cpu, step 2→slot[1]=ram, etc.
function slotIdForStep(s: number): string | null {
  if (s >= 1 && s <= SLOT_DEFS.length) return SLOT_DEFS[s - 1].id
  return null
}

export function ServerVisualizer({
  step,
  productName,
  formFactor,
  isWorkstation,
  cpuName,
  ramName,
  storageName,
  gpuName,
  gpuEnabled,
  networkName,
  securityCount,
  warrantyName,
}: ServerVisualizerProps) {
  const slotValues: Record<string, string> = {
    cpu: cpuName,
    ram: ramName,
    storage: storageName,
    gpu: gpuEnabled ? gpuName : "No GPU",
    network: networkName,
    security: securityCount > 0 ? `${securityCount} module${securityCount !== 1 ? "s" : ""}` : "None",
  }

  const slotFilled: Record<string, boolean> = {
    cpu: true,
    ram: true,
    storage: true,
    gpu: gpuEnabled,
    network: true,
    security: securityCount > 0,
  }

  const isComplete = step === 7

  // Track which slot was just installed (flash effect)
  const [justInstalledId, setJustInstalledId] = useState<string | null>(null)
  const prevStepRef = useRef(step)

  useEffect(() => {
    const prev = prevStepRef.current
    prevStepRef.current = step
    if (step > prev) {
      const id = slotIdForStep(prev)
      if (id) {
        setJustInstalledId(id)
        const t = setTimeout(() => setJustInstalledId(null), 1600)
        return () => clearTimeout(t)
      }
    }
  }, [step])

  const activeId = slotIdForStep(step)

  return (
    // Dark "hardware console" panel — stays dark even on white page
    <div className="rounded-2xl border border-slate-700 overflow-hidden bg-slate-900 shadow-xl">

      {/* ── Status bar ── */}
      <div className="px-3 py-2 border-b border-slate-700 bg-slate-800/60 flex items-center gap-2">
        <div className="flex items-center gap-1.5">
          <motion.div
            className="w-2 h-2 rounded-full bg-emerald-400"
            animate={{ opacity: [1, 0.35, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="w-2 h-2 rounded-full bg-sky-400"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          />
          {activeId && (
            <motion.div
              key={activeId}
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.4, 1], opacity: [0, 1, 1] }}
              className="w-2 h-2 rounded-full bg-amber-400"
              transition={{ duration: 0.4 }}
            />
          )}
        </div>

        <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest flex-1">
          {isWorkstation ? "Workstation" : "Server"} · {activeId ? "Configuring" : isComplete ? "Ready" : "Standby"}
        </span>

        <AnimatePresence>
          {isComplete && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
              className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/60 flex items-center justify-center"
            >
              <Check className="w-3 h-3 text-emerald-400" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-3 space-y-2.5">
        {/* ── Product header ── */}
        <div className="rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-2 text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={productName}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.25 }}
              className="text-[11px] font-semibold text-slate-100 truncate leading-tight"
            >
              {productName || "Select a product"}
            </motion.p>
          </AnimatePresence>
          <p className="text-[9px] text-slate-500 mt-0.5 truncate">{formFactor}</p>
        </div>

        {/* ── Component slots ── */}
        <div className="space-y-1.5">
          {SLOT_DEFS.map((def, i) => (
            <ComponentSlot
              key={def.id}
              def={def}
              index={i}
              value={slotValues[def.id]}
              filled={slotFilled[def.id]}
              isActive={activeId === def.id}
              justInstalled={justInstalledId === def.id}
            />
          ))}
        </div>

        {/* ── Warranty strip ── */}
        <div
          className={cn(
            "rounded-lg border px-3 py-2 flex items-center gap-2 transition-all duration-300",
            isComplete ? "border-emerald-600/50 bg-emerald-950/30" : "border-slate-700 bg-slate-800/30"
          )}
        >
          <Zap
            className={cn(
              "w-3.5 h-3.5 shrink-0 transition-colors duration-300",
              isComplete ? "text-emerald-400" : "text-slate-600"
            )}
          />
          <div className="flex-1 min-w-0">
            <div className="text-[8px] text-slate-500 uppercase tracking-widest">Warranty</div>
            <AnimatePresence mode="wait">
              <motion.div
                key={warrantyName}
                initial={{ opacity: 0, x: -3 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 3 }}
                transition={{ duration: 0.2 }}
                className="text-[10px] font-medium text-slate-200 truncate"
              >
                {warrantyName}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── ComponentSlot ──────────────────────────────────────────────────────────

interface ComponentSlotProps {
  def: SlotDef
  index: number
  value: string
  filled: boolean
  isActive: boolean
  justInstalled: boolean
}

function ComponentSlot({ def, index, value, filled, isActive, justInstalled }: ComponentSlotProps) {
  const Icon = def.icon

  return (
    <motion.div
      className={cn(
        "relative rounded-lg border-2 overflow-hidden transition-[border-color,background-color] duration-300",
        isActive
          ? def.borderActive
          : justInstalled
          ? "border-emerald-500 bg-emerald-950/30"
          : filled
          ? "border-slate-700 bg-slate-800/40"
          : "border-dashed border-slate-700/40 opacity-40"
      )}
      style={isActive ? { boxShadow: def.glowColor } : justInstalled ? { boxShadow: "0 0 18px rgba(16,185,129,0.5)" } : {}}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: filled || isActive ? 1 : 0.4, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      {/* Scan line — active only */}
      {isActive && (
        <motion.div
          className="absolute inset-x-0 h-px bg-linear-to-r from-transparent via-white/30 to-transparent pointer-events-none z-20"
          animate={{ y: [0, 44, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
        />
      )}

      {/* Pulse overlay — active only */}
      {isActive && (
        <motion.div
          className="absolute inset-0 pointer-events-none z-10"
          style={{ background: "rgba(255,255,255,0.03)" }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {/* "Just installed" green flash overlay */}
      <AnimatePresence>
        {justInstalled && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.55, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: "easeOut" }}
            className="absolute inset-0 bg-emerald-500/20 pointer-events-none z-20 rounded-lg"
          />
        )}
      </AnimatePresence>

      {/* Content row */}
      <div className="flex items-center gap-2.5 px-3 py-2.5 relative z-10">
        {/* Icon */}
        <div
          className={cn(
            "w-7 h-7 rounded-md flex items-center justify-center shrink-0 transition-all duration-300",
            isActive
              ? cn("bg-slate-700/80", def.accentColor)
              : justInstalled
              ? "bg-emerald-900/60 text-emerald-400"
              : filled
              ? "bg-slate-700/50 text-slate-400"
              : "bg-slate-800/30 text-slate-600"
          )}
        >
          {justInstalled ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.3, 1] }}
              transition={{ duration: 0.4, type: "spring" }}
            >
              <Check className="w-4 h-4" />
            </motion.div>
          ) : (
            <Icon className="w-4 h-4" />
          )}
        </div>

        {/* Label + value */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-[8px] text-slate-500 uppercase tracking-widest font-mono">{def.label}</span>
            {isActive && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1.0, repeat: Infinity }}
                className="text-[8px] uppercase tracking-widest font-mono text-amber-400"
              >
                Installing…
              </motion.span>
            )}
            {justInstalled && (
              <motion.span
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-[8px] uppercase tracking-widest font-mono text-emerald-400"
              >
                Installed ✓
              </motion.span>
            )}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={value}
              initial={{ opacity: 0, y: -2 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 2 }}
              transition={{ duration: 0.15 }}
              className={cn(
                "text-[11px] font-medium truncate leading-tight mt-0.5 transition-colors duration-300",
                isActive
                  ? def.accentColor
                  : justInstalled
                  ? "text-emerald-300"
                  : filled
                  ? "text-slate-200"
                  : "text-slate-600 italic"
              )}
            >
              {value}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Status LED */}
        <motion.div
          className={cn(
            "w-2 h-2 rounded-full shrink-0 transition-colors duration-300",
            isActive
              ? def.dotActive
              : justInstalled
              ? "bg-emerald-400"
              : filled
              ? "bg-emerald-600/60"
              : "bg-slate-700"
          )}
          animate={
            isActive
              ? { scale: [1, 1.8, 1], opacity: [0.6, 1, 0.6] }
              : justInstalled
              ? { scale: [1, 2, 1], opacity: [1, 1, 0.6] }
              : {}
          }
          transition={{ duration: 0.9, repeat: isActive ? Infinity : 0 }}
        />
      </div>

      {/* Installing progress bar */}
      {isActive && (
        <motion.div
          className={cn("absolute bottom-0 left-0 h-0.5", def.progressColor)}
          animate={{ width: ["0%", "100%", "0%"] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {/* Just-installed progress fill — fills once then stays */}
      {justInstalled && (
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="absolute bottom-0 left-0 h-0.5 bg-emerald-400"
        />
      )}

      {/* Download icon pop — appears when installing */}
      {isActive && (
        <motion.div
          className="absolute right-2 bottom-1.5 pointer-events-none"
          animate={{ y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Download className={cn("w-2.5 h-2.5", def.accentColor)} />
        </motion.div>
      )}
    </motion.div>
  )
}
