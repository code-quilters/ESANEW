"use client"

import React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Check, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

export interface ServerBuildVisualProps {
  step: number
  flashSlotId: string | null
  flyTrigger: number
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
  onSlotClick: (stepIndex: number) => void
}

// ── Per-slot accent colors ─────────────────────────────────────────────────
const SLOT_COLORS: Record<string, { glow: string; border: string; text: string; bg: string; light: string }> = {
  cpu:      { glow: "rgba(59,130,246,0.7)",   border: "#3b82f6", text: "#93c5fd", bg: "rgba(59,130,246,0.15)",  light: "#60a5fa" },
  ram:      { glow: "rgba(16,185,129,0.7)",   border: "#10b981", text: "#6ee7b7", bg: "rgba(16,185,129,0.15)",  light: "#34d399" },
  storage:  { glow: "rgba(245,158,11,0.7)",   border: "#f59e0b", text: "#fcd34d", bg: "rgba(245,158,11,0.15)",  light: "#fbbf24" },
  gpu:      { glow: "rgba(168,85,247,0.7)",   border: "#a855f7", text: "#d8b4fe", bg: "rgba(168,85,247,0.15)",  light: "#c084fc" },
  network:  { glow: "rgba(6,182,212,0.7)",    border: "#06b6d4", text: "#67e8f9", bg: "rgba(6,182,212,0.15)",   light: "#22d3ee" },
  security: { glow: "rgba(244,63,94,0.7)",    border: "#f43f5e", text: "#fda4af", bg: "rgba(244,63,94,0.15)",   light: "#fb7185" },
}

const STEP_TO_ID: Record<number, string> = { 1:"cpu", 2:"ram", 3:"storage", 4:"gpu", 5:"network", 6:"security" }

export function ServerBuildVisual({
  step, flashSlotId, flyTrigger,
  productName, formFactor, isWorkstation,
  cpuName, ramName, storageName, gpuName, gpuEnabled,
  networkName, securityCount, warrantyName,
  onSlotClick,
}: ServerBuildVisualProps) {
  const activeId   = STEP_TO_ID[step] ?? null
  const isComplete = step === 7

  const values: Record<string, string> = {
    cpu:      cpuName,
    ram:      ramName,
    storage:  storageName,
    gpu:      gpuEnabled ? gpuName : "No GPU",
    network:  networkName,
    security: securityCount > 0 ? `${securityCount} module${securityCount !== 1 ? "s" : ""}` : "None",
  }

  function slotState(id: string) {
    return {
      isActive:  activeId === id,
      isFlash:   flashSlotId === id,
      color:     SLOT_COLORS[id],
      value:     values[id] ?? "",
    }
  }

  // ── Flying chip — appears at top of chassis, drops to correct zone ─────────
  // Positions are % of inner board width × height
  const FLY_TARGETS: Record<string, { left: string; top: string }> = {
    cpu:      { left: "48%",  top: "22%" },
    ram:      { left: "78%",  top: "15%" },
    storage:  { left: "13%",  top: "38%" },
    gpu:      { left: "62%",  top: "60%" },
    network:  { left: "20%",  top: "82%" },
    security: { left: "60%",  top: "82%" },
  }

  return (
    <div className="select-none">
      {/* ── Outer perspective wrapper ── */}
      <div style={{ perspective: "900px" }}>
        <motion.div
          animate={{ rotateX: isComplete ? 0 : 6 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ transformOrigin: "50% 100%", transformStyle: "preserve-3d" }}
        >

          {/* ═══ CHASSIS SHELL ═══════════════════════════════════════════════ */}
          <div
            className="rounded-2xl overflow-hidden relative"
            style={{
              background: "linear-gradient(160deg,#292d35 0%,#1c2028 40%,#12161c 100%)",
              border: "2px solid #3a3f4a",
              boxShadow: activeId
                ? `0 30px 80px rgba(0,0,0,0.7), 0 0 60px ${SLOT_COLORS[activeId]?.glow ?? "rgba(0,0,0,0)"}`
                : "0 30px 80px rgba(0,0,0,0.6)",
            }}
          >

            {/* ── Top bezel ── */}
            <div
              className="flex items-center gap-2.5 px-4 py-2.5"
              style={{ background: "linear-gradient(90deg,#1e232b,#252a33)", borderBottom: "1px solid #3a3f4a" }}
            >
              {/* LEDs */}
              <div className="flex items-center gap-1.5">
                <motion.div className="w-2.5 h-2.5 rounded-full bg-emerald-400"
                  animate={{ opacity: [1, 0.3, 1], boxShadow: ["0 0 4px #34d399","0 0 10px #34d399","0 0 4px #34d399"] }}
                  transition={{ duration: 2.5, repeat: Infinity }} />
                <motion.div className="w-2.5 h-2.5 rounded-full bg-sky-400"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.4, repeat: Infinity }} />
                {activeId && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                    className="w-2.5 h-2.5 rounded-full bg-amber-400"
                    style={{ boxShadow: "0 0 8px #fbbf24" }} />
                )}
              </div>
              {/* Model name */}
              <div className="flex-1 text-center min-w-0">
                <AnimatePresence mode="wait">
                  <motion.p key={productName} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.2 }}
                    className="text-[10px] font-mono text-slate-300 uppercase tracking-widest truncate">
                    {productName || "Select a product"}
                  </motion.p>
                </AnimatePresence>
                <p className="text-[8px] text-slate-500 mt-0.5">{isWorkstation ? "Workstation" : "Server"} · {formFactor}</p>
              </div>
              <AnimatePresence>
                {isComplete && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 18 }}
                    className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-400/60 flex items-center justify-center"
                    style={{ boxShadow: "0 0 12px rgba(52,211,153,0.5)" }}>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ── Chassis interior ── */}
            <div className="relative m-3 rounded-xl overflow-hidden" style={{ background: "#0f1a14", border: "1px solid #1a2e1e", minHeight: 340 }}>

              {/* PCB surface texture */}
              <div className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage: `
                    radial-gradient(circle at 50% 50%, rgba(34,197,94,0.03) 0%, transparent 70%),
                    repeating-linear-gradient(90deg, rgba(34,197,94,0.03) 0px, transparent 1px, transparent 19px, rgba(34,197,94,0.03) 20px),
                    repeating-linear-gradient(0deg,  rgba(34,197,94,0.03) 0px, transparent 1px, transparent 19px, rgba(34,197,94,0.03) 20px)
                  `
                }} />
              {/* PCB silkscreen traces */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.07]">
                <line x1="32%" y1="0%" x2="32%" y2="68%" stroke="#22c55e" strokeWidth="1.5" />
                <line x1="32%" y1="0%" x2="32%" y2="8%" stroke="#22c55e" strokeWidth="1.5" />
                <line x1="0%" y1="68%" x2="100%" y2="68%" stroke="#22c55e" strokeWidth="1.5" />
                <line x1="62%" y1="44%" x2="62%" y2="68%" stroke="#22c55e" strokeWidth="1.5" />
                <line x1="32%" y1="30%" x2="48%" y2="30%" stroke="#22c55e" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="62%" y1="12%" x2="100%" y2="12%" stroke="#22c55e" strokeWidth="1" strokeDasharray="4 4" />
              </svg>
              {/* PCB revision */}
              <span className="absolute bottom-1.5 right-2 text-[6px] font-mono opacity-20 text-emerald-400 uppercase tracking-widest pointer-events-none">
                ESA-MB REV3 · {isWorkstation ? "WS" : "SRV"}
              </span>

              {/* ════ LAYOUT GRID ════════════════════════════════════════════ */}
              <div className="relative w-full h-full p-3 flex flex-col gap-2" style={{ minHeight: 340 }}>

                {/* ROW 1: Drive bays (left) + CPU + RAM (right) */}
                <div className="flex gap-2" style={{ height: 128 }}>

                  {/* DRIVE BAYS — left column */}
                  <StorageSlot
                    value={values.storage}
                    state={slotState("storage")}
                    onClick={() => onSlotClick(3)}
                  />

                  {/* MOTHERBOARD area — right */}
                  <div className="flex-1 flex gap-2">
                    {/* CPU Socket */}
                    <CpuSlot
                      value={values.cpu}
                      state={slotState("cpu")}
                      onClick={() => onSlotClick(1)}
                    />
                    {/* RAM DIMMs */}
                    <RamSlot
                      value={values.ram}
                      state={slotState("ram")}
                      onClick={() => onSlotClick(2)}
                    />
                  </div>
                </div>

                {/* ROW 2: GPU PCIe slot — full width */}
                <GpuSlot
                  value={values.gpu}
                  gpuEnabled={gpuEnabled}
                  state={slotState("gpu")}
                  onClick={() => onSlotClick(4)}
                />

                {/* ROW 3: NIC + Security + PSU */}
                <div className="flex gap-2" style={{ height: 60 }}>
                  <NicSlot value={values.network} state={slotState("network")} onClick={() => onSlotClick(5)} />
                  <SecuritySlot value={values.security} state={slotState("security")} onClick={() => onSlotClick(6)} />
                  <PsuBlock />
                </div>

              </div>

              {/* ── Flying component — drops from above into slot ── */}
              <AnimatePresence>
                {flashSlotId && FLY_TARGETS[flashSlotId] && (() => {
                  const id   = flashSlotId
                  const col  = SLOT_COLORS[id]
                  const tgt  = FLY_TARGETS[id]
                  const name = values[id]
                  return (
                    <motion.div
                      key={flyTrigger}
                      className="absolute z-50 pointer-events-none -translate-x-1/2 -translate-y-1/2"
                      style={{ left: tgt.left, top: tgt.top, transformOrigin: "center center" }}
                      initial={{ y: -140, scale: 0.55, opacity: 0, rotateX: -50, filter: "blur(2px)" }}
                      animate={{
                        y:       [-140, -30, 8, 0],
                        scale:   [0.55, 1.1, 0.95, 1],
                        opacity: [0, 1, 1, 0],
                        rotateX: [-50, -10, 4, 0],
                        filter:  ["blur(2px)", "blur(0px)", "blur(0px)", "blur(1px)"],
                      }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], times: [0, 0.45, 0.75, 1] }}
                    >
                      {/* Shadow cast on board as part descends */}
                      <motion.div
                        className="absolute inset-0 rounded-lg pointer-events-none"
                        animate={{ opacity: [0, 0.6, 0.3, 0], scale: [0.5, 1.3, 1.1, 0.8], y: [0, 12, 8, 0] }}
                        transition={{ duration: 0.7, times: [0, 0.45, 0.75, 1] }}
                        style={{ background: col.glow, filter: "blur(14px)", transform: "translateY(14px) scaleX(1.4)" }}
                      />
                      {/* Component chip */}
                      <div
                        className="relative flex items-center gap-2 px-3.5 py-2.5 rounded-xl whitespace-nowrap font-mono"
                        style={{ background: col.bg, border: `2px solid ${col.border}`, boxShadow: `0 4px 24px ${col.glow}, 0 0 0 1px ${col.border}40` }}
                      >
                        <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: col.light }} />
                        <span className="text-[11px] font-semibold max-w-[160px] truncate" style={{ color: col.text }}>
                          {name || id.toUpperCase()}
                        </span>
                      </div>
                    </motion.div>
                  )
                })()}
              </AnimatePresence>

            </div>{/* end PCB */}

            {/* ── Bottom bezel: warranty ── */}
            <div
              className="flex items-center gap-3 px-4 py-2 transition-colors duration-500"
              style={{ background: isComplete ? "rgba(16,185,129,0.1)" : "#171c22", borderTop: "1px solid #3a3f4a" }}
            >
              <Zap className="w-3.5 h-3.5 shrink-0" style={{ color: isComplete ? "#34d399" : "#475569" }} />
              <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest flex-1">Support / Warranty</span>
              <AnimatePresence mode="wait">
                <motion.span key={warrantyName} initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 4 }} transition={{ duration: 0.18 }}
                  className="text-[10px] font-medium truncate max-w-[170px]" style={{ color: isComplete ? "#6ee7b7" : "#94a3b8" }}>
                  {warrantyName}
                </motion.span>
              </AnimatePresence>
            </div>

          </div>{/* end chassis */}
        </motion.div>
      </div>

      {/* hint */}
      <AnimatePresence>
        {step > 0 && step < 7 && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="text-center text-[10px] text-muted-foreground mt-2.5">
            Click any component to switch step
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// SUB-COMPONENTS
// ═══════════════════════════════════════════════════════════════════════════

interface SlotState { isActive: boolean; isFlash: boolean; color: typeof SLOT_COLORS[string]; value: string }

// ── Shared slot wrapper ────────────────────────────────────────────────────
function SlotBase({ state, onClick, className, style, children }: {
  state: SlotState; onClick: () => void
  className?: string; style?: React.CSSProperties; children: React.ReactNode
}) {
  const { isActive, isFlash, color } = state
  const borderColor  = isActive ? color.border : isFlash ? "#10b981" : "#1f3a22"
  const bgColor      = isActive ? color.bg     : isFlash ? "rgba(16,185,129,0.1)" : "rgba(10,24,14,0.8)"
  const shadowStyle  = isActive ? `0 0 22px ${color.glow}, 0 0 0 1px ${color.border}50`
                     : isFlash  ? "0 0 18px rgba(16,185,129,0.5)"
                     : "none"

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.03, zIndex: 10 }}
      whileTap={{ scale: 0.97 }}
      className={cn("relative overflow-hidden cursor-pointer transition-colors duration-300 rounded-xl border-2", className)}
      style={{ background: bgColor, borderColor, boxShadow: shadowStyle, borderStyle: !state.value && !isActive ? "dashed" : "solid", ...style }}
    >
      {/* Scan line when active */}
      {isActive && (
        <motion.div
          className="absolute inset-x-0 h-px pointer-events-none z-20 bg-linear-to-r from-transparent via-white/30 to-transparent"
          animate={{ y: [0, 999, 0] }}
          style={{ top: 0 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
      )}
      {/* Green flash */}
      <AnimatePresence>
        {isFlash && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: [0, 0.45, 0] }} exit={{ opacity: 0 }} transition={{ duration: 1.0 }}
            className="absolute inset-0 pointer-events-none z-20 rounded-xl"
            style={{ background: "rgba(52,211,153,0.2)" }} />
        )}
      </AnimatePresence>
      {/* Progress bar */}
      {isActive && (
        <motion.div className="absolute bottom-0 left-0 h-0.5 z-30" style={{ background: color.border }}
          animate={{ width: ["0%","100%","0%"] }} transition={{ duration: 2.4, repeat: Infinity }} />
      )}
      {isFlash && (
        <motion.div initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 0.45 }}
          className="absolute bottom-0 left-0 h-0.5 z-30 bg-emerald-400" />
      )}
      {children}
    </motion.button>
  )
}

// ── CPU Socket ─────────────────────────────────────────────────────────────
function CpuSlot({ value, state, onClick }: { value: string; state: SlotState; onClick: () => void }) {
  const { isActive, isFlash, color } = state
  const installed = !!value
  const pinColor = isActive ? color.light : isFlash ? "#34d399" : "#1e4a28"

  return (
    <SlotBase state={state} onClick={onClick} className="flex flex-col items-center justify-between p-2" style={{ width: 100, height: "100%" }}>
      {/* CPU Die — top-down view */}
      <div className="relative flex-1 flex items-center justify-center w-full">
        {/* IHS (Integrated Heat Spreader) */}
        <motion.div
          animate={isActive ? { boxShadow: [`0 0 0px ${color.border}`, `0 0 16px ${color.border}`, `0 0 0px ${color.border}`] } : {}}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="w-14 h-14 rounded-md relative flex items-center justify-center"
          style={{ background: isActive ? `linear-gradient(135deg,${color.bg},rgba(15,26,20,0.9))` : isFlash ? "rgba(16,185,129,0.15)" : installed ? "#162a1c" : "#0d1e12", border: `1px solid ${isActive ? color.border : isFlash ? "#10b981" : "#1f3a22"}` }}
        >
          {/* Die grid */}
          <div className="grid grid-cols-4 gap-[2px]">
            {Array.from({ length: 16 }).map((_, i) => (
              <motion.div key={i} className="w-2 h-2 rounded-[1px]"
                style={{ background: isActive ? color.border : isFlash ? "#34d399" : installed ? "#2a4a30" : "#162a1c" }}
                animate={isActive ? { opacity: [0.4, 1, 0.4] } : {}}
                transition={{ duration: 1.2, repeat: Infinity, delay: (i % 4) * 0.15 }} />
            ))}
          </div>
          {/* Heatsink fins (installed only) */}
          {(installed || isActive) && (
            <div className="absolute inset-0 flex flex-col justify-center gap-[2px] px-1 pointer-events-none opacity-30">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-px w-full rounded-full" style={{ background: color.light }} />
              ))}
            </div>
          )}
          {/* Install checkmark */}
          {isFlash && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: [0,1.3,1] }} transition={{ duration: 0.4, type: "spring" }}
              className="absolute inset-0 flex items-center justify-center">
              <Check className="w-6 h-6 text-emerald-400" />
            </motion.div>
          )}
        </motion.div>
        {/* Corner alignment pins */}
        {["-top-1 -left-1","-top-1 -right-1","-bottom-1 -left-1","-bottom-1 -right-1"].map((pos,i) => (
          <div key={i} className={`absolute w-1.5 h-1.5 rounded-full ${pos}`} style={{ background: pinColor }} />
        ))}
      </div>
      {/* Label */}
      <div className="text-center mt-1 w-full">
        <p className="text-[7px] font-mono uppercase tracking-widest" style={{ color: "#4a7a52" }}>CPU Socket</p>
        <AnimatePresence mode="wait">
          <motion.p key={value} initial={{ opacity: 0, y: -2 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 2 }} transition={{ duration: 0.15 }}
            className="text-[8px] font-semibold truncate leading-tight mt-0.5"
            style={{ color: isActive ? color.text : isFlash ? "#6ee7b7" : installed ? "#86a88c" : "#3a5a3f" }}>
            {isFlash ? "✓ Installed" : value || "Empty"}
          </motion.p>
        </AnimatePresence>
      </div>
    </SlotBase>
  )
}

// ── RAM DIMMs ──────────────────────────────────────────────────────────────
function RamSlot({ value, state, onClick }: { value: string; state: SlotState; onClick: () => void }) {
  const { isActive, isFlash, color } = state
  const installed = !!value

  return (
    <SlotBase state={state} onClick={onClick} className="flex flex-col gap-1.5 p-2 justify-center" style={{ width: 56, height: "100%" }}>
      {[0,1,2,3].map((i) => (
        <motion.div key={i}
          className="w-full rounded-sm relative overflow-hidden"
          style={{ height: 20, background: isActive ? color.bg : isFlash ? "rgba(16,185,129,0.12)" : installed ? "#132a18" : "#0c1a10", border: `1px solid ${isActive ? color.border : isFlash ? "#10b981" : "#1f3a22"}` }}
          animate={isActive ? { opacity: [0.6, 1, 0.6], boxShadow: [`0 0 0px ${color.border}`, `0 0 8px ${color.border}60`, `0 0 0px ${color.border}`] } : {}}
          transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.2 }}
        >
          {/* Memory chips on stick */}
          <div className="absolute inset-0 flex items-center justify-around px-0.5">
            {Array.from({ length: 3 }).map((_, j) => (
              <div key={j} className="w-2.5 h-3 rounded-[1px]" style={{ background: isActive ? color.border : isFlash ? "#34d399" : installed ? "#1e4a24" : "#0f2014" }} />
            ))}
          </div>
        </motion.div>
      ))}
      <div className="text-center">
        <p className="text-[6px] font-mono uppercase tracking-widest" style={{ color: "#4a7a52" }}>DIMM</p>
        <AnimatePresence mode="wait">
          <motion.p key={value} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}
            className="text-[7px] font-semibold truncate leading-tight"
            style={{ color: isActive ? color.text : isFlash ? "#6ee7b7" : installed ? "#86a88c" : "#3a5a3f" }}>
            {isFlash ? "✓" : value ? "OK" : "—"}
          </motion.p>
        </AnimatePresence>
      </div>
    </SlotBase>
  )
}

// ── Drive Bays ─────────────────────────────────────────────────────────────
function StorageSlot({ value, state, onClick }: { value: string; state: SlotState; onClick: () => void }) {
  const { isActive, isFlash, color } = state
  const installed = !!value

  return (
    <SlotBase state={state} onClick={onClick} className="flex flex-col gap-1.5 p-2 justify-between" style={{ width: 72, height: "100%" }}>
      {/* 3 drive bays */}
      {[0,1,2].map((i) => (
        <div key={i} className="w-full rounded-sm flex items-center gap-1.5 px-1.5"
          style={{ height: 32, background: "rgba(0,0,0,0.4)", border: `1px solid ${isActive ? color.border : isFlash ? "#10b981" : "#1a2e1e"}` }}>
          {/* Drive activity LED */}
          <motion.div className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ background: isActive ? color.light : isFlash ? "#34d399" : installed ? "#2a7a3a" : "#1a3a22" }}
            animate={isActive && i === 0 ? { opacity: [1, 0.2, 1] } : {}}
            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }} />
          {/* Drive slot lines */}
          <div className="flex-1 flex flex-col gap-0.5">
            {[0,1].map((j) => (
              <div key={j} className="h-px w-full rounded-full"
                style={{ background: isActive ? `${color.border}50` : installed ? "#1e3a22" : "#121e14" }} />
            ))}
          </div>
        </div>
      ))}
      <div className="text-center">
        <p className="text-[6px] font-mono uppercase tracking-widest" style={{ color: "#4a7a52" }}>Storage</p>
        <AnimatePresence mode="wait">
          <motion.p key={value} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}
            className="text-[7px] font-semibold truncate"
            style={{ color: isActive ? color.text : isFlash ? "#6ee7b7" : installed ? "#86a88c" : "#3a5a3f" }}>
            {isFlash ? "✓" : value ? "IN" : "—"}
          </motion.p>
        </AnimatePresence>
      </div>
    </SlotBase>
  )
}

// ── GPU PCIe Slot ──────────────────────────────────────────────────────────
function GpuSlot({ value, gpuEnabled, state, onClick }: { value: string; gpuEnabled: boolean; state: SlotState; onClick: () => void }) {
  const { isActive, isFlash, color } = state

  return (
    <SlotBase state={state} onClick={onClick} className="flex items-center gap-3 px-4" style={{ height: 62 }}>
      {/* PCIe connector fingers */}
      <div className="flex gap-0.5 items-end shrink-0" style={{ height: 36 }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div key={i} className="w-1 rounded-t-sm"
            style={{ height: i % 3 === 0 ? 36 : 28, background: isActive ? color.border : isFlash ? "#34d399" : gpuEnabled ? "#3a5a3f" : "#1a2e1e" }}
            animate={isActive ? { opacity: [0.5, 1, 0.5] } : {}}
            transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.06 }} />
        ))}
      </div>
      {/* GPU board area */}
      <div className="flex-1 flex items-center gap-4 min-w-0">
        {/* Fan circles */}
        <div className="flex gap-2 shrink-0">
          {[36, 28].map((size, i) => (
            <motion.div key={i} className="rounded-full flex items-center justify-center"
              style={{ width: size, height: size, background: isActive ? color.bg : gpuEnabled ? "rgba(168,85,247,0.06)" : "rgba(10,20,14,0.8)", border: `1.5px solid ${isActive ? color.border : isFlash ? "#10b981" : gpuEnabled ? "#3d1a6e" : "#1a2e1e"}` }}
              animate={isActive ? { rotate: 360 } : {}}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}>
              <div className="rounded-full" style={{ width: size * 0.35, height: size * 0.35, background: isActive ? color.border : gpuEnabled ? "#3d1a6e" : "#1a2e1e" }} />
            </motion.div>
          ))}
        </div>
        {/* Label */}
        <div className="min-w-0">
          <p className="text-[7px] font-mono uppercase tracking-widest" style={{ color: "#4a7a52" }}>GPU PCIe x16</p>
          <AnimatePresence mode="wait">
            <motion.p key={value} initial={{ opacity: 0, y: -2 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 2 }} transition={{ duration: 0.15 }}
              className="text-[10px] font-semibold truncate mt-0.5"
              style={{ color: isActive ? color.text : isFlash ? "#6ee7b7" : gpuEnabled ? "#c084fc" : "#3a4a3e" }}>
              {isFlash ? "✓ Installed" : value}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
      {isActive && <motion.div animate={{ scale:[1,1.8,1], opacity:[0.6,1,0.6] }} transition={{ duration: 0.9, repeat: Infinity }}
        className="w-2 h-2 rounded-full shrink-0" style={{ background: color.light }} />}
    </SlotBase>
  )
}

// ── NIC Card ───────────────────────────────────────────────────────────────
function NicSlot({ value, state, onClick }: { value: string; state: SlotState; onClick: () => void }) {
  const { isActive, isFlash, color } = state
  return (
    <SlotBase state={state} onClick={onClick} className="flex-1 flex flex-col justify-center p-2.5">
      <div className="flex items-center gap-2">
        {/* Port symbol */}
        <div className="w-6 h-5 rounded-sm flex items-center justify-center shrink-0" style={{ background: isActive ? color.bg : "rgba(0,0,0,0.4)", border: `1px solid ${isActive ? color.border : "#1a2e1e"}` }}>
          <div className="grid grid-cols-2 gap-0.5">
            {Array.from({length:4}).map((_,i) => <div key={i} className="w-1 h-1 rounded-[1px]" style={{ background: isActive ? color.light : "#2a4a3a" }} />)}
          </div>
        </div>
        <div className="min-w-0">
          <p className="text-[7px] font-mono uppercase tracking-widest" style={{ color: "#4a7a52" }}>Network</p>
          <AnimatePresence mode="wait">
            <motion.p key={value} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}
              className="text-[8px] font-semibold truncate" style={{ color: isActive ? color.text : isFlash ? "#6ee7b7" : "#6a9a74" }}>
              {isFlash ? "✓" : value || "—"}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </SlotBase>
  )
}

// ── Security Module ────────────────────────────────────────────────────────
function SecuritySlot({ value, state, onClick }: { value: string; state: SlotState; onClick: () => void }) {
  const { isActive, isFlash, color } = state
  return (
    <SlotBase state={state} onClick={onClick} className="flex-1 flex flex-col justify-center p-2.5">
      <div className="flex items-center gap-2">
        <motion.div className="w-6 h-6 rounded shrink-0 flex items-center justify-center"
          style={{ background: isActive ? color.bg : "rgba(0,0,0,0.4)", border: `1px solid ${isActive ? color.border : "#1a2e1e"}` }}
          animate={isActive ? { boxShadow: [`0 0 0px ${color.border}`, `0 0 10px ${color.border}`, `0 0 0px ${color.border}`] } : {}}
          transition={{ duration: 1.2, repeat: Infinity }}>
          <div className="w-2.5 h-2.5 rounded-[2px]" style={{ background: isActive ? color.light : "#2a4a3a" }} />
        </motion.div>
        <div className="min-w-0">
          <p className="text-[7px] font-mono uppercase tracking-widest" style={{ color: "#4a7a52" }}>Security</p>
          <AnimatePresence mode="wait">
            <motion.p key={value} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}
              className="text-[8px] font-semibold truncate" style={{ color: isActive ? color.text : isFlash ? "#6ee7b7" : "#6a9a74" }}>
              {isFlash ? "✓" : value || "—"}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </SlotBase>
  )
}

// ── PSU Block (decorative) ─────────────────────────────────────────────────
function PsuBlock() {
  return (
    <div className="rounded-xl overflow-hidden flex flex-col" style={{ width: 68, height: "100%", background: "#0c1810", border: "1px solid #1a2e1e" }}>
      <div className="flex-1 flex items-center justify-center">
        {/* Fan grill */}
        <motion.div className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ border: "1px solid #1e3a22" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}>
          <div className="w-6 h-6 rounded-full" style={{ border: "1px solid #1e3a22" }}>
            <div className="w-full h-full rounded-full flex items-center justify-center">
              <div className="w-2 h-2 rounded-full" style={{ background: "#1e3a22" }} />
            </div>
          </div>
        </motion.div>
      </div>
      <p className="text-center text-[6px] font-mono uppercase tracking-widest py-1 pb-1.5" style={{ color: "#2a4a2e" }}>PSU</p>
    </div>
  )
}
