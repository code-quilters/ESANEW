"use client"

import React from "react"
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
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SlotData {
  id: string
  shortLabel: string
  icon: React.ElementType
  colorClass: string
  glowStyle: string
  dotColor: string
  value: string
  filled: boolean
  active: boolean
}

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
  const slots: SlotData[] = [
    {
      id: "cpu",
      shortLabel: "CPU",
      icon: Cpu,
      colorClass: "text-blue-400",
      glowStyle:
        "border-blue-500/60 bg-blue-950/30 shadow-[0_0_14px_rgba(59,130,246,0.22)]",
      dotColor: "bg-blue-400",
      value: cpuName,
      filled: true,
      active: step === 1,
    },
    {
      id: "ram",
      shortLabel: "RAM",
      icon: MemoryStick,
      colorClass: "text-emerald-400",
      glowStyle:
        "border-emerald-500/60 bg-emerald-950/30 shadow-[0_0_14px_rgba(16,185,129,0.22)]",
      dotColor: "bg-emerald-400",
      value: ramName,
      filled: true,
      active: step === 2,
    },
    {
      id: "storage",
      shortLabel: "SSD",
      icon: HardDrive,
      colorClass: "text-amber-400",
      glowStyle:
        "border-amber-500/60 bg-amber-950/30 shadow-[0_0_14px_rgba(245,158,11,0.22)]",
      dotColor: "bg-amber-400",
      value: storageName,
      filled: true,
      active: step === 3,
    },
    {
      id: "gpu",
      shortLabel: "GPU",
      icon: Monitor,
      colorClass: "text-purple-400",
      glowStyle:
        "border-purple-500/60 bg-purple-950/30 shadow-[0_0_14px_rgba(168,85,247,0.22)]",
      dotColor: "bg-purple-400",
      value: gpuEnabled ? gpuName : "No GPU",
      filled: gpuEnabled,
      active: step === 4,
    },
    {
      id: "network",
      shortLabel: "NIC",
      icon: Network,
      colorClass: "text-cyan-400",
      glowStyle:
        "border-cyan-500/60 bg-cyan-950/30 shadow-[0_0_14px_rgba(6,182,212,0.22)]",
      dotColor: "bg-cyan-400",
      value: networkName,
      filled: true,
      active: step === 5,
    },
    {
      id: "security",
      shortLabel: "SEC",
      icon: Shield,
      colorClass: "text-rose-400",
      glowStyle:
        "border-rose-500/60 bg-rose-950/30 shadow-[0_0_14px_rgba(244,63,94,0.22)]",
      dotColor: "bg-rose-400",
      value:
        securityCount > 0
          ? `${securityCount} module${securityCount !== 1 ? "s" : ""}`
          : "None",
      filled: securityCount > 0,
      active: step === 6,
    },
  ]

  const isComplete = step === 7
  const anyActive = slots.some((s) => s.active)

  return (
    <div className="rounded-2xl border border-border overflow-hidden bg-card">
      {/* ── Status bar ──────────────────────────────────────────────────── */}
      <div className="px-3 py-2 border-b border-border bg-secondary/30 flex items-center gap-2">
        {/* LEDs */}
        <div className="flex items-center gap-1">
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-emerald-500"
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-blue-400"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          />
          {anyActive && (
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-primary"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
        </div>

        <span className="text-[9px] font-mono text-muted-foreground/60 uppercase tracking-widest flex-1">
          {isWorkstation ? "Workstation" : "Server"} · Live
        </span>

        {/* Ready badge */}
        <AnimatePresence>
          {isComplete && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
              className="w-4 h-4 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center"
            >
              <Check className="w-2.5 h-2.5 text-emerald-400" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-3 space-y-2">
        {/* ── Product header ──────────────────────────────────────────────── */}
        <div className="rounded-lg border border-border/50 bg-secondary/20 px-2.5 py-1.5 text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={productName}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.25 }}
              className="text-[10px] font-semibold text-foreground truncate leading-tight"
            >
              {productName || "Select a product"}
            </motion.p>
          </AnimatePresence>
          <p className="text-[8px] text-muted-foreground/55 mt-0.5 truncate">
            {formFactor}
          </p>
        </div>

        {/* ── Component slots ──────────────────────────────────────────────── */}
        <div className="space-y-1.5">
          {slots.map((slot, i) => (
            <ComponentSlot key={slot.id} slot={slot} index={i} />
          ))}
        </div>

        {/* ── Warranty strip ──────────────────────────────────────────────── */}
        <div
          className={cn(
            "rounded-lg border px-2.5 py-1.5 flex items-center gap-2 transition-all duration-300",
            isComplete
              ? "border-emerald-500/40 bg-emerald-950/20"
              : "border-border/40 bg-secondary/10"
          )}
        >
          <Zap
            className={cn(
              "w-3 h-3 shrink-0 transition-colors duration-300",
              isComplete ? "text-emerald-400" : "text-muted-foreground/35"
            )}
          />
          <div className="flex-1 min-w-0">
            <div className="text-[8px] text-muted-foreground/50 uppercase tracking-widest">
              Warranty
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={warrantyName}
                initial={{ opacity: 0, x: -3 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 3 }}
                transition={{ duration: 0.2 }}
                className="text-[10px] font-medium text-foreground truncate"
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

function ComponentSlot({ slot, index }: { slot: SlotData; index: number }) {
  const Icon = slot.icon

  return (
    <motion.div
      className={cn(
        "relative rounded-lg border-2 overflow-hidden",
        "transition-[border-color,background-color,box-shadow] duration-300",
        slot.active
          ? slot.glowStyle
          : slot.filled
          ? "border-border/50 bg-secondary/15"
          : "border-dashed border-border/25 opacity-45"
      )}
      initial={{ opacity: 0, x: -8 }}
      animate={
        slot.active
          ? { opacity: 1, x: 0, scale: [1, 1.013, 1] }
          : { opacity: slot.filled ? 1 : 0.45, x: 0, scale: 1 }
      }
      transition={
        slot.active
          ? { duration: 2, repeat: Infinity, ease: "easeInOut" }
          : { duration: 0.3, delay: index * 0.04 }
      }
    >
      {/* Scan line */}
      {slot.active && (
        <motion.div
          className="absolute inset-x-0 h-px bg-linear-to-r from-transparent via-primary/55 to-transparent pointer-events-none"
          animate={{ y: [0, 38, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
        />
      )}

      {/* Ambient pulse overlay */}
      {slot.active && (
        <motion.div
          className="absolute inset-0 pointer-events-none bg-primary/4"
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {/* Content */}
      <div className="flex items-center gap-2 px-2.5 py-1.75 relative z-10">
        {/* Icon */}
        <Icon
          className={cn(
            "w-3.5 h-3.5 shrink-0 transition-colors duration-300",
            slot.active
              ? slot.colorClass
              : slot.filled
              ? "text-muted-foreground/50"
              : "text-muted-foreground/20"
          )}
        />

        {/* Label + value */}
        <div className="flex-1 min-w-0">
          <div className="text-[8px] text-muted-foreground/50 uppercase tracking-widest leading-none">
            {slot.shortLabel}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={slot.value}
              initial={{ opacity: 0, y: -2 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 2 }}
              transition={{ duration: 0.15 }}
              className={cn(
                "text-[10px] font-medium truncate leading-tight mt-0.5",
                "transition-colors duration-300",
                slot.active
                  ? slot.colorClass
                  : slot.filled
                  ? "text-foreground/85"
                  : "text-muted-foreground/25 italic"
              )}
            >
              {slot.value}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Status LED */}
        <motion.div
          className={cn(
            "w-1.5 h-1.5 rounded-full shrink-0 transition-colors duration-300",
            slot.active
              ? slot.dotColor
              : slot.filled
              ? "bg-emerald-500/40"
              : "bg-border/30"
          )}
          animate={
            slot.active
              ? { scale: [1, 1.7, 1], opacity: [0.7, 1, 0.7] }
              : {}
          }
          transition={{ duration: 0.9, repeat: slot.active ? Infinity : 0 }}
        />
      </div>
    </motion.div>
  )
}
