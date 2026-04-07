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

const SLOT_COLORS: Record<string, { glow: string; border: string; text: string; bg: string; light: string; accent: string }> = {
  cpu:      { glow: "rgba(59,130,246,0.65)",  border: "#3b82f6", text: "#93c5fd", bg: "rgba(59,130,246,0.12)",  light: "#60a5fa",  accent: "#1d4ed8" },
  ram:      { glow: "rgba(16,185,129,0.65)",  border: "#10b981", text: "#6ee7b7", bg: "rgba(16,185,129,0.12)",  light: "#34d399",  accent: "#065f46" },
  storage:  { glow: "rgba(245,158,11,0.65)",  border: "#f59e0b", text: "#fcd34d", bg: "rgba(245,158,11,0.12)",  light: "#fbbf24",  accent: "#92400e" },
  gpu:      { glow: "rgba(168,85,247,0.65)",  border: "#a855f7", text: "#d8b4fe", bg: "rgba(168,85,247,0.12)",  light: "#c084fc",  accent: "#581c87" },
  network:  { glow: "rgba(6,182,212,0.65)",   border: "#06b6d4", text: "#67e8f9", bg: "rgba(6,182,212,0.12)",   light: "#22d3ee",  accent: "#0e4f5c" },
  security: { glow: "rgba(244,63,94,0.65)",   border: "#f43f5e", text: "#fda4af", bg: "rgba(244,63,94,0.12)",   light: "#fb7185",  accent: "#881337" },
}

const STEP_TO_ID: Record<number, string> = { 1: "cpu", 2: "ram", 3: "storage", 4: "gpu", 5: "network", 6: "security" }

const FLY_TARGETS: Record<string, { left: string; top: string }> = {
  cpu:      { left: "54%",  top: "24%" },
  ram:      { left: "79%",  top: "20%" },
  storage:  { left: "11%",  top: "26%" },
  gpu:      { left: "50%",  top: "61%" },
  network:  { left: "24%",  top: "83%" },
  security: { left: "50%",  top: "83%" },
}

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
    return { isActive: activeId === id, isFlash: flashSlotId === id, color: SLOT_COLORS[id], value: values[id] ?? "" }
  }

  return (
    <div className="select-none">
      {/* 3-D tilt wrapper */}
      <div style={{ perspective: "1100px" }}>
        <motion.div
          animate={{ rotateX: isComplete ? 0 : 7 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          style={{ transformOrigin: "50% 100%", transformStyle: "preserve-3d" }}
        >

          {/* ═══════════════════════════════════════════════════════
              CHASSIS OUTER SHELL  — brushed-aluminium rack unit
          ═══════════════════════════════════════════════════════ */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: "linear-gradient(165deg, #323740 0%, #1e2228 55%, #13161c 100%)",
              border: "2px solid #464c58",
              boxShadow: activeId
                ? `0 36px 90px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.06), 0 0 70px ${SLOT_COLORS[activeId]?.glow}`
                : "0 36px 90px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.06)",
            }}
          >

            {/* ── TOP BEZEL ── */}
            <div
              className="flex items-center gap-3 px-4 py-2.5"
              style={{
                background: "linear-gradient(90deg,#28303a,#30384a,#28303a)",
                borderBottom: "1px solid #464c58",
              }}
            >
              {/* Status LEDs */}
              <div className="flex items-center gap-2">
                <motion.div className="w-2.5 h-2.5 rounded-full bg-emerald-400"
                  style={{ boxShadow: "0 0 6px #34d399" }}
                  animate={{ opacity: [1, 0.3, 1], boxShadow: ["0 0 4px #34d399","0 0 12px #34d399","0 0 4px #34d399"] }}
                  transition={{ duration: 2.5, repeat: Infinity }} />
                <motion.div className="w-2.5 h-2.5 rounded-full bg-sky-400"
                  animate={{ opacity: [0.3, 1, 0.3], boxShadow: ["0 0 2px #38bdf8","0 0 10px #38bdf8","0 0 2px #38bdf8"] }}
                  transition={{ duration: 1.5, repeat: Infinity }} />
                <AnimatePresence>
                  {activeId && (
                    <motion.div key={activeId}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="w-2.5 h-2.5 rounded-full bg-amber-400"
                      style={{ boxShadow: "0 0 10px #fbbf24" }} />
                  )}
                </AnimatePresence>
              </div>

              {/* Model name */}
              <div className="flex-1 text-center min-w-0">
                <AnimatePresence mode="wait">
                  <motion.p key={productName}
                    initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4 }}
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
                    className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center"
                    style={{ boxShadow: "0 0 14px rgba(52,211,153,0.6)" }}>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ═══════════════════════════════════════════════════════
                PCB MOTHERBOARD SURFACE
            ═══════════════════════════════════════════════════════ */}
            <div
              className="relative m-2.5 rounded-xl overflow-hidden"
              style={{
                background: "linear-gradient(155deg, #0c2d18 0%, #0f3820 50%, #091e10 100%)",
                border: "1px solid #1c4a28",
                minHeight: 392,
              }}
            >
              {/* PCB grid pattern */}
              <div className="absolute inset-0 pointer-events-none" style={{
                backgroundImage: `
                  repeating-linear-gradient(90deg, rgba(34,197,94,0.045) 0px, transparent 1px, transparent 24px, rgba(34,197,94,0.045) 25px),
                  repeating-linear-gradient(0deg,  rgba(34,197,94,0.045) 0px, transparent 1px, transparent 24px, rgba(34,197,94,0.045) 25px)
                `,
              }} />

              {/* Copper trace routes */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.14 }}>
                {/* Power plane */}
                <line x1="0" y1="53%" x2="100%" y2="53%" stroke="#b45309" strokeWidth="2.5" />
                {/* Data buses */}
                <line x1="27%" y1="0"   x2="27%" y2="53%" stroke="#b45309" strokeWidth="1.5" />
                <line x1="27%" y1="53%" x2="27%" y2="100%" stroke="#b45309" strokeWidth="1" strokeDasharray="5 5" />
                <line x1="66%" y1="0"   x2="66%" y2="53%" stroke="#b45309" strokeWidth="1.5" />
                <line x1="66%" y1="53%" x2="66%" y2="100%" stroke="#b45309" strokeWidth="1" strokeDasharray="5 5" />
                <line x1="27%" y1="30%" x2="66%" y2="30%" stroke="#b45309" strokeWidth="1" />
                <line x1="27%" y1="14%" x2="66%" y2="14%" stroke="#b45309" strokeWidth="0.8" strokeDasharray="4 6" />
                {/* Silkscreen outlines */}
                <rect x="28%" y="2%"  width="37%" height="28%" rx="3" fill="none" stroke="#22c55e" strokeWidth="0.8" strokeDasharray="4 4" />
                <rect x="66%" y="2%"  width="31%" height="28%" rx="3" fill="none" stroke="#22c55e" strokeWidth="0.8" strokeDasharray="4 4" />
                <rect x="2%"  y="2%"  width="24%" height="48%" rx="3" fill="none" stroke="#22c55e" strokeWidth="0.8" strokeDasharray="4 4" />
                <rect x="2%"  y="54%" width="96%" height="18%" rx="3" fill="none" stroke="#22c55e" strokeWidth="0.8" strokeDasharray="4 4" />
                <rect x="2%"  y="76%" width="96%" height="21%" rx="3" fill="none" stroke="#22c55e" strokeWidth="0.8" strokeDasharray="4 4" />
              </svg>

              {/* PCB labels */}
              <span className="absolute top-1.5 left-2.5 text-[6px] font-mono text-emerald-950 uppercase tracking-widest select-none pointer-events-none" style={{ opacity: 0.7 }}>
                ESA-MB-X99E · REV 3.2 · MAX 512GB ECC
              </span>
              <span className="absolute bottom-1.5 right-2.5 text-[6px] font-mono text-emerald-950 uppercase select-none pointer-events-none" style={{ opacity: 0.6 }}>
                {isWorkstation ? "WS SERIES" : "SRV SERIES"} · MADE FOR ESA
              </span>

              {/* ════ COMPONENT LAYOUT ════ */}
              <div className="relative p-3 pt-5 flex flex-col gap-2.5" style={{ minHeight: 392 }}>

                {/* ROW 1 ─ Drive Bays │ CPU Socket │ RAM DIMMs */}
                <div className="flex gap-2.5" style={{ height: 136 }}>

                  {/* DRIVE BAYS */}
                  <StorageSlot
                    value={values.storage}
                    state={slotState("storage")}
                    onClick={() => onSlotClick(3)}
                  />

                  {/* MOTHERBOARD: CPU + RAM side-by-side */}
                  <div className="flex-1 flex gap-2.5">
                    <CpuSlot value={values.cpu} state={slotState("cpu")} onClick={() => onSlotClick(1)} />
                    <RamSlot value={values.ram} state={slotState("ram")} onClick={() => onSlotClick(2)} />
                  </div>
                </div>

                {/* COOLING FAN ROW */}
                <FanRow />

                {/* GPU PCIe CARD */}
                <GpuSlot
                  value={values.gpu}
                  gpuEnabled={gpuEnabled}
                  state={slotState("gpu")}
                  onClick={() => onSlotClick(4)}
                />

                {/* ROW 3 ─ NIC │ Security │ PSU */}
                <div className="flex gap-2.5" style={{ height: 66 }}>
                  <NicSlot      value={values.network}  state={slotState("network")}  onClick={() => onSlotClick(5)} />
                  <SecuritySlot value={values.security} state={slotState("security")} onClick={() => onSlotClick(6)} />
                  <PsuBlock />
                </div>

              </div>

              {/* ── FLYING COMPONENT — drops from above ── */}
              <AnimatePresence>
                {flashSlotId && FLY_TARGETS[flashSlotId] && (() => {
                  const id  = flashSlotId
                  const col = SLOT_COLORS[id]
                  const tgt = FLY_TARGETS[id]
                  const nm  = values[id]
                  return (
                    <motion.div
                      key={flyTrigger}
                      className="absolute z-50 pointer-events-none -translate-x-1/2 -translate-y-1/2"
                      style={{ left: tgt.left, top: tgt.top }}
                      initial={{ y: -180, scale: 0.45, opacity: 0, rotateX: -65, filter: "blur(4px)" }}
                      animate={{
                        y:       [-180, -50, 12, 0],
                        scale:   [0.45, 1.2, 0.92, 1],
                        opacity: [0, 1, 1, 0],
                        rotateX: [-65, -18, 6, 0],
                        filter:  ["blur(4px)", "blur(0px)", "blur(0px)", "blur(1px)"],
                      }}
                      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1], times: [0, 0.44, 0.76, 1] }}
                    >
                      {/* Drop shadow cast on PCB below */}
                      <motion.div
                        className="absolute inset-0 rounded-xl pointer-events-none"
                        animate={{ opacity: [0, 0.8, 0.5, 0], scale: [0.5, 1.5, 1.15, 0.8], y: [0, 18, 12, 0] }}
                        transition={{ duration: 0.72, times: [0, 0.44, 0.76, 1] }}
                        style={{ background: col.glow, filter: "blur(18px)", transform: "translateY(18px) scaleX(1.6)" }}
                      />
                      {/* Chip label */}
                      <div
                        className="relative flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl whitespace-nowrap font-mono"
                        style={{
                          background: `linear-gradient(135deg, ${col.bg}, rgba(0,0,0,0.4))`,
                          border: `2px solid ${col.border}`,
                          boxShadow: `0 8px 32px ${col.glow}, 0 0 0 1px ${col.border}40, inset 0 1px 0 rgba(255,255,255,0.12)`,
                        }}
                      >
                        <motion.div
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ background: col.light }}
                          animate={{ boxShadow: [`0 0 4px ${col.light}`, `0 0 10px ${col.light}`, `0 0 4px ${col.light}`] }}
                          transition={{ duration: 0.7, repeat: Infinity }}
                        />
                        <span className="text-[11px] font-semibold max-w-40 truncate" style={{ color: col.text }}>
                          {nm || id.toUpperCase()}
                        </span>
                      </div>
                    </motion.div>
                  )
                })()}
              </AnimatePresence>

            </div>{/* end PCB */}

            {/* ── BOTTOM BEZEL — warranty ── */}
            <div
              className="flex items-center gap-3 px-4 py-2.5 transition-all duration-500"
              style={{
                background: isComplete
                  ? "linear-gradient(90deg, rgba(16,185,129,0.12), rgba(16,185,129,0.06))"
                  : "linear-gradient(90deg, #1c2028, #22282e)",
                borderTop: "1px solid #464c58",
              }}
            >
              <Zap className="w-3.5 h-3.5 shrink-0" style={{ color: isComplete ? "#34d399" : "#4b5563" }} />
              <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest flex-1">Support / Warranty</span>
              <AnimatePresence mode="wait">
                <motion.span key={warrantyName}
                  initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 4 }}
                  transition={{ duration: 0.18 }}
                  className="text-[10px] font-medium truncate max-w-[42.5]"
                  style={{ color: isComplete ? "#6ee7b7" : "#94a3b8" }}>
                  {warrantyName}
                </motion.span>
              </AnimatePresence>
            </div>

          </div>{/* end chassis */}
        </motion.div>
      </div>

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

// ─────────────────────────────────────────────────────────────────────────────
// SHARED SLOT BASE
// ─────────────────────────────────────────────────────────────────────────────

interface SlotState {
  isActive: boolean
  isFlash: boolean
  color: typeof SLOT_COLORS[string]
  value: string
}

function SlotBase({ state, onClick, className, style, children }: {
  state: SlotState; onClick: () => void
  className?: string; style?: React.CSSProperties; children: React.ReactNode
}) {
  const { isActive, isFlash, color } = state
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.025, zIndex: 20 }}
      whileTap={{ scale: 0.97 }}
      className={cn("relative overflow-hidden cursor-pointer rounded-xl border-2 transition-colors duration-300", className)}
      style={{
        background: isActive
          ? `linear-gradient(145deg, ${color.bg}, rgba(0,0,0,0.25))`
          : isFlash
          ? "linear-gradient(145deg, rgba(16,185,129,0.1), rgba(0,0,0,0.25))"
          : "linear-gradient(145deg, #0a1e0e, #061408)",
        borderColor: isActive ? color.border : isFlash ? "#10b981" : "#1c4220",
        borderStyle: !state.value && !isActive ? "dashed" : "solid",
        boxShadow: isActive
          ? `0 0 28px ${color.glow}, inset 0 1px 0 rgba(255,255,255,0.06)`
          : isFlash
          ? "0 0 20px rgba(16,185,129,0.45)"
          : "inset 0 1px 0 rgba(255,255,255,0.03)",
        ...style,
      }}
    >
      {/* Active scan line */}
      {isActive && (
        <motion.div
          className="absolute inset-x-0 h-0.5 pointer-events-none z-20"
          style={{ background: `linear-gradient(90deg, transparent, ${color.light}80, transparent)`, top: 0 }}
          animate={{ y: [0, 500] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
        />
      )}
      {/* Green install flash */}
      <AnimatePresence>
        {isFlash && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: [0, 0.5, 0] }} exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 pointer-events-none z-20 rounded-xl"
            style={{ background: "rgba(52,211,153,0.18)" }}
          />
        )}
      </AnimatePresence>
      {/* Active progress bar */}
      {isActive && (
        <motion.div className="absolute bottom-0 left-0 h-0.5 z-30" style={{ background: color.border }}
          animate={{ width: ["0%", "100%", "0%"] }} transition={{ duration: 2.4, repeat: Infinity }} />
      )}
      {isFlash && (
        <motion.div initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 0.5 }}
          className="absolute bottom-0 left-0 h-0.5 z-30 bg-emerald-400" />
      )}
      {children}
    </motion.button>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// CPU SOCKET — top-down heatsink with copper heat pipes
// ─────────────────────────────────────────────────────────────────────────────
function CpuSlot({ value, state, onClick }: { value: string; state: SlotState; onClick: () => void }) {
  const { isActive, isFlash, color } = state
  const hasValue = !!value

  return (
    <SlotBase state={state} onClick={onClick} style={{ width: 108, height: "100%", flexShrink: 0 }}>
      <div className="absolute inset-0 flex flex-col items-center justify-start p-2 gap-1.5">

        {/* Heatsink — top-down view */}
        <div className="relative w-full flex-1 flex flex-col justify-center" style={{ maxWidth: 90 }}>
          {/* Heat pipe horizontal stripe (copper) */}
          <div className="absolute inset-x-0" style={{ top: "38%", height: 6, background: "linear-gradient(90deg, transparent, #92400e80, #b4530980, #92400e80, transparent)", borderRadius: 3 }} />
          <div className="absolute inset-x-0" style={{ top: "58%", height: 6, background: "linear-gradient(90deg, transparent, #92400e80, #b4530980, #92400e80, transparent)", borderRadius: 3 }} />

          {/* Heatsink fins — 10 thin parallel strips */}
          <div className="flex flex-col gap-[2.5px] w-full">
            {Array.from({ length: 10 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-full rounded-sm"
                style={{
                  height: 6,
                  background: isActive
                    ? `linear-gradient(90deg, ${color.accent}80, ${color.light}70, ${color.accent}80)`
                    : isFlash
                    ? "linear-gradient(90deg, #064e3b60, #34d39950, #064e3b60)"
                    : "linear-gradient(90deg, #162a1a, #243e28, #162a1a)",
                  boxShadow: isActive ? `0 0 5px ${color.glow}` : "none",
                }}
                animate={isActive ? { opacity: [0.65, 1, 0.65] } : {}}
                transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.08 }}
              />
            ))}
          </div>

          {/* CPU die center square */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div style={{
              width: 38, height: 38,
              background: isActive
                ? `linear-gradient(135deg, ${color.accent}, ${color.bg})`
                : "linear-gradient(135deg, #0e2614, #162a1c)",
              border: `2px solid ${isActive ? color.border : "#1c4220"}`,
              borderRadius: 5,
              boxShadow: isActive ? `0 0 16px ${color.glow}, inset 0 1px 0 rgba(255,255,255,0.08)` : "none",
            }}>
              {/* IHS surface detail */}
              {isActive && (
                <div className="w-full h-full rounded flex items-center justify-center">
                  <div style={{ width: 18, height: 18, background: color.bg, border: `1px solid ${color.border}60`, borderRadius: 3 }} />
                </div>
              )}
            </div>
          </div>

          {/* LGA pins — small dots around perimeter */}
          <div className="absolute inset-0 pointer-events-none opacity-25">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={`t${i}`} className="absolute rounded-full" style={{
                width: 2.5, height: 2.5,
                left: `${12 + i * 14}%`, top: "4%",
                background: isActive ? color.border : "#3a5a3e",
              }} />
            ))}
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={`b${i}`} className="absolute rounded-full" style={{
                width: 2.5, height: 2.5,
                left: `${12 + i * 14}%`, bottom: "4%",
                background: isActive ? color.border : "#3a5a3e",
              }} />
            ))}
          </div>
        </div>

        {/* Label */}
        <div className="w-full px-1 text-center">
          <p className="text-[6px] font-mono uppercase tracking-widest" style={{ color: "#3a6a3e" }}>CPU Socket</p>
          <AnimatePresence mode="wait">
            <motion.p key={value}
              initial={{ opacity: 0, y: -2 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 2 }}
              transition={{ duration: 0.15 }}
              className="text-[8px] font-semibold truncate leading-tight mt-0.5"
              style={{ color: isActive ? color.text : isFlash ? "#34d399" : hasValue ? "#5a9060" : "#243c28" }}>
              {isFlash ? "✓ Installed" : value || "Empty"}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Active LED */}
      {isActive && (
        <motion.div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full"
          style={{ background: color.light, boxShadow: `0 0 6px ${color.light}` }}
          animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.6, 1] }}
          transition={{ duration: 0.9, repeat: Infinity }} />
      )}
    </SlotBase>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// RAM — 4 DIMM sticks with chips + gold contacts
// ─────────────────────────────────────────────────────────────────────────────
function RamSlot({ value, state, onClick }: { value: string; state: SlotState; onClick: () => void }) {
  const { isActive, isFlash, color } = state
  const hasValue = !!value

  return (
    <SlotBase state={state} onClick={onClick} style={{ flex: 1, height: "100%" }}>
      <div className="absolute inset-0 flex flex-col p-2">
        <p className="text-[6px] font-mono uppercase tracking-widest mb-1.5" style={{ color: "#3a6a3e" }}>
          DDR5 ECC DIMMs
        </p>

        {/* 4 DIMMs */}
        <div className="flex-1 flex gap-1.5 items-stretch">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex-1 flex flex-col rounded"
              style={{
                background: isActive
                  ? `linear-gradient(180deg, ${color.bg}, rgba(0,0,0,0.25))`
                  : isFlash
                  ? "linear-gradient(180deg, rgba(16,185,129,0.12), rgba(0,0,0,0.25))"
                  : "linear-gradient(180deg, #0c2014, #061008)",
                border: `1px solid ${isActive ? color.border : isFlash ? "#10b981" : "#1c4220"}`,
              }}
            >
              {/* DIMM chips */}
              <div className="flex-1 flex flex-col justify-around py-1.5 px-0.5">
                {[0, 1, 2, 3, 4].map((j) => (
                  <motion.div key={j}
                    className="rounded-sm w-full"
                    style={{
                      height: 3.5,
                      background: isActive ? `${color.border}70` : isFlash ? "#10b98145" : "#1a3a1e",
                    }}
                    animate={isActive ? { opacity: [0.35, 1, 0.35] } : {}}
                    transition={{ duration: 1.2, repeat: Infinity, delay: (i * 5 + j) * 0.07 }}
                  />
                ))}
              </div>
              {/* Gold edge connector */}
              <div className="flex gap-px px-0.5 pb-0.5">
                {Array.from({ length: 8 }).map((_, k) => (
                  <div key={k} className="flex-1 rounded-sm" style={{
                    height: 5,
                    background: isActive ? "#d97706" : hasValue ? "#3a3000" : "#1a2000",
                  }} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.p key={value}
            initial={{ opacity: 0, y: -2 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 2 }}
            transition={{ duration: 0.15 }}
            className="text-[8px] font-semibold truncate mt-1.5"
            style={{ color: isActive ? color.text : isFlash ? "#34d399" : hasValue ? "#5a9060" : "#243c28" }}>
            {isFlash ? "✓ Installed" : value || "Empty"}
          </motion.p>
        </AnimatePresence>
      </div>
    </SlotBase>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// STORAGE — hot-swap drive bay column
// ─────────────────────────────────────────────────────────────────────────────
function StorageSlot({ value, state, onClick }: { value: string; state: SlotState; onClick: () => void }) {
  const { isActive, isFlash, color } = state
  const hasValue = !!value

  return (
    <SlotBase state={state} onClick={onClick} style={{ width: 66, height: "100%", flexShrink: 0 }}>
      <div className="absolute inset-0 flex flex-col p-1.5 gap-1">
        <p className="text-[5px] font-mono uppercase tracking-widest text-center" style={{ color: "#3a6a3e" }}>
          NVMe Bays
        </p>
        {/* 4 drive sleds */}
        {[0, 1, 2, 3].map((i) => (
          <motion.div key={i}
            className="flex-1 rounded flex items-center gap-1.5 px-1.5"
            style={{
              background: isActive
                ? `linear-gradient(90deg, ${color.bg}, rgba(0,0,0,0.2))`
                : isFlash
                ? "linear-gradient(90deg, rgba(16,185,129,0.1), rgba(0,0,0,0.2))"
                : "linear-gradient(90deg, #0a1e0e, #061208)",
              border: `1px solid ${isActive ? color.border : isFlash ? "#10b981" : "#1c4220"}`,
              boxShadow: isActive ? `0 0 6px ${color.glow}` : "none",
            }}
          >
            {/* Activity LED */}
            <motion.div className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ background: isActive ? color.light : isFlash ? "#34d399" : hasValue ? "#1c4220" : "#0e2212" }}
              animate={isActive ? { opacity: [0.2, 1, 0.2] } : {}}
              transition={{ duration: 0.55, repeat: Infinity, delay: i * 0.14 }} />
            {/* Slot label */}
            <span className="text-[5px] font-mono leading-none" style={{ color: isActive ? color.text : "#2a4a2e" }}>
              {i < 2 ? `M.2-${i + 1}` : `SSD-${i - 1}`}
            </span>
            {/* Drive pull-tab */}
            <div className="ml-auto shrink-0 rounded-sm" style={{
              width: 4, height: "60%",
              background: isActive ? color.border : "#162a1a",
              opacity: 0.7,
            }} />
          </motion.div>
        ))}
        <AnimatePresence mode="wait">
          <motion.p key={value}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="text-[7px] font-semibold truncate text-center"
            style={{ color: isActive ? color.text : isFlash ? "#34d399" : hasValue ? "#5a9060" : "#243c28" }}>
            {isFlash ? "✓" : value ? value.split(" ").slice(0, 2).join(" ") : "—"}
          </motion.p>
        </AnimatePresence>
      </div>
    </SlotBase>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// COOLING FAN ROW
// ─────────────────────────────────────────────────────────────────────────────
function FanRow() {
  return (
    <div className="flex gap-2" style={{ height: 30 }}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="flex-1 rounded-lg flex items-center justify-center"
          style={{ background: "#08180a", border: "1px solid #162a1a" }}>
          <motion.div
            className="rounded-full"
            style={{
              width: 18, height: 18,
              background: "conic-gradient(from 0deg, #0c1e10, #1a3a22, #0c1e10, #1a3a22, #0c1e10, #1a3a22)",
              border: "1px solid #1e3a26",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1.8 + i * 0.25, repeat: Infinity, ease: "linear" }}
          >
            <div className="w-full h-full rounded-full flex items-center justify-center">
              <div className="rounded-full" style={{ width: 5, height: 5, background: "#08180a" }} />
            </div>
          </motion.div>
        </div>
      ))}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// GPU — full-width PCIe card with heatsink + fans
// ─────────────────────────────────────────────────────────────────────────────
function GpuSlot({ value, gpuEnabled, state, onClick }: {
  value: string; gpuEnabled: boolean; state: SlotState; onClick: () => void
}) {
  const { isActive, isFlash, color } = state
  const active = gpuEnabled || isActive

  return (
    <SlotBase state={state} onClick={onClick}
      style={{ height: 70, borderStyle: active ? "solid" : "dashed" }}>
      <div className="absolute inset-0 flex items-stretch px-2 py-2 gap-2.5">

        {/* PCIe edge connector — gold fingers */}
        <div className="flex flex-col gap-[1.5px] justify-center py-0.5 shrink-0">
          {Array.from({ length: 18 }).map((_, i) => (
            <div key={i} className="rounded-full" style={{
              width: 7, height: 2.5,
              background: isActive ? "#d97706" : active ? "#3a3000" : "#1a2000",
            }} />
          ))}
        </div>

        {/* GPU card body */}
        <div className="flex-1 flex items-center gap-3 rounded-lg px-2"
          style={{ background: isActive ? `${color.bg}` : active ? "#0a1e0e" : "#081208", border: `1px solid ${isActive ? color.border : active ? "#1c4220" : "#0e1a12"}` }}>

          {/* Heatsink fins */}
          <div className="flex gap-0.5 items-center shrink-0" style={{ height: "75%" }}>
            {Array.from({ length: 14 }).map((_, i) => (
              <div key={i} className="rounded-sm" style={{
                width: 4.5, height: "100%",
                background: isActive
                  ? `linear-gradient(180deg, ${color.border}90, ${color.light}80)`
                  : isFlash ? "#10b98155"
                  : active ? "#162a1e" : "#0c180e",
              }} />
            ))}
          </div>

          {/* Fans */}
          <div className="flex gap-2.5 items-center shrink-0">
            {[32, 24].map((sz, fi) => (
              <motion.div key={fi}
                className="rounded-full flex items-center justify-center"
                style={{
                  width: sz, height: sz,
                  background: "conic-gradient(from 0deg, #0c1e10, #1a3a22, #0c1e10, #1a3a22, #0c1e10, #1a3a22, #0c1e10, #1a3a22)",
                  border: `1.5px solid ${isActive ? color.border : active ? "#1e3a26" : "#0e1a12"}`,
                  boxShadow: isActive ? `0 0 10px ${color.glow}` : "none",
                }}
                animate={active || isActive ? { rotate: 360 } : {}}
                transition={{ duration: 1.4 - fi * 0.25, repeat: Infinity, ease: "linear" }}>
                <div className="rounded-full" style={{ width: sz * 0.28, height: sz * 0.28, background: "#08140a" }} />
              </motion.div>
            ))}
          </div>

          {/* Labels */}
          <div className="flex-1 min-w-0">
            <p className="text-[7px] font-mono uppercase tracking-widest" style={{ color: "#3a6a3e" }}>PCIe x16 GPU</p>
            <AnimatePresence mode="wait">
              <motion.p key={value}
                initial={{ opacity: 0, y: -2 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 2 }}
                transition={{ duration: 0.15 }}
                className="text-[10px] font-semibold truncate mt-0.5"
                style={{ color: isActive ? color.text : isFlash ? "#34d399" : active ? "#5a9060" : "#243c28" }}>
                {isFlash ? "✓ Installed" : value || "Empty slot"}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* VRAM badge */}
          {active && (
            <motion.div
              className="text-[6px] font-mono px-1.5 py-0.5 rounded shrink-0"
              style={{
                background: isActive ? color.bg : "#0c1e10",
                border: `1px solid ${isActive ? color.border : "#1c4220"}`,
                color: isActive ? color.text : "#3a6a3e",
              }}
              animate={isActive ? { opacity: [0.5, 1, 0.5] } : {}}
              transition={{ duration: 1.5, repeat: Infinity }}>
              VRAM
            </motion.div>
          )}
        </div>

        {/* Bracket */}
        <div className="shrink-0 flex flex-col gap-1.5 justify-center py-1">
          {[0, 1].map((p) => (
            <div key={p} className="rounded" style={{
              width: 12, height: 10,
              background: isActive ? color.accent : "#0e1e14",
              border: `1px solid ${isActive ? color.border : "#1a3020"}`,
            }} />
          ))}
        </div>
      </div>
    </SlotBase>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// NIC SLOT
// ─────────────────────────────────────────────────────────────────────────────
function NicSlot({ value, state, onClick }: { value: string; state: SlotState; onClick: () => void }) {
  const { isActive, isFlash, color } = state
  return (
    <SlotBase state={state} onClick={onClick} style={{ flex: 1, height: "100%" }}>
      <div className="absolute inset-0 flex items-center gap-2.5 px-2.5">
        {/* RJ-45 port stack */}
        <div className="flex flex-col gap-1.5 shrink-0">
          {[0, 1].map((i) => (
            <div key={i} className="rounded" style={{
              width: 16, height: 10,
              background: isActive ? color.accent : "#0a1a0e",
              border: `1.5px solid ${isActive ? color.border : "#1c4220"}`,
              boxShadow: isActive ? `0 0 6px ${color.glow}` : "none",
            }}>
              <div className="flex gap-px px-0.5 pt-0.5">
                {[0,1,2].map(p => (
                  <div key={p} className="flex-1 rounded-sm" style={{ height: 3, background: isActive ? color.border : "#2a4a2e" }} />
                ))}
              </div>
            </div>
          ))}
        </div>
        {/* Activity LEDs */}
        <div className="flex flex-col gap-1.5 shrink-0">
          {[0, 1].map((i) => (
            <motion.div key={i} className="w-1.5 h-1.5 rounded-full"
              style={{ background: isActive ? color.light : "#1c4220" }}
              animate={isActive ? { opacity: [0.2, 1, 0.2] } : {}}
              transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.35 }} />
          ))}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[6px] font-mono uppercase tracking-widest" style={{ color: "#3a6a3e" }}>10GbE NIC</p>
          <AnimatePresence mode="wait">
            <motion.p key={value} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="text-[8px] font-semibold truncate mt-0.5"
              style={{ color: isActive ? color.text : isFlash ? "#34d399" : "#4a7a4e" }}>
              {isFlash ? "✓" : value || "—"}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </SlotBase>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SECURITY MODULE — TPM chip
// ─────────────────────────────────────────────────────────────────────────────
function SecuritySlot({ value, state, onClick }: { value: string; state: SlotState; onClick: () => void }) {
  const { isActive, isFlash, color } = state
  return (
    <SlotBase state={state} onClick={onClick} style={{ flex: 1, height: "100%" }}>
      <div className="absolute inset-0 flex items-center gap-2.5 px-2.5">
        {/* TPM chip top-down */}
        <div className="shrink-0 rounded flex items-center justify-center"
          style={{
            width: 28, height: 28,
            background: isActive ? color.bg : "#0a1a0e",
            border: `2px solid ${isActive ? color.border : "#1c4220"}`,
            boxShadow: isActive ? `0 0 10px ${color.glow}` : "none",
          }}>
          <div className="grid grid-cols-3 gap-[1.5px]">
            {Array.from({ length: 9 }).map((_, i) => (
              <motion.div key={i} className="rounded-sm"
                style={{ width: 5, height: 5, background: isActive ? color.border : "#1e4224" }}
                animate={isActive ? { opacity: [0.4, 1, 0.4] } : {}}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }} />
            ))}
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[6px] font-mono uppercase tracking-widest" style={{ color: "#3a6a3e" }}>TPM / SEC</p>
          <AnimatePresence mode="wait">
            <motion.p key={value} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="text-[8px] font-semibold truncate mt-0.5"
              style={{ color: isActive ? color.text : isFlash ? "#34d399" : "#4a7a4e" }}>
              {isFlash ? "✓" : value || "—"}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </SlotBase>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// PSU BLOCK — redundant power supply with fan grill
// ─────────────────────────────────────────────────────────────────────────────
function PsuBlock() {
  return (
    <div className="shrink-0 rounded-xl relative overflow-hidden"
      style={{ width: 76, height: "100%", background: "linear-gradient(140deg, #0e1c14, #0a1410)", border: "1px solid #1a3020" }}>
      {/* Fan grill */}
      <div className="absolute inset-1.5 rounded-lg flex items-center justify-center">
        <motion.div className="rounded-full flex items-center justify-center"
          style={{
            width: 46, height: 46,
            background: "conic-gradient(from 0deg, #0c1e14, #1a3a22, #0c1e14, #1a3a22, #0c1e14, #1a3a22, #0c1e14, #1a3a22)",
            border: "1.5px solid #1e3a26",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}>
          <div className="rounded-full" style={{ width: 14, height: 14, background: "#0a1410", border: "1px solid #1a3020" }} />
        </motion.div>
      </div>
      {/* Power connector strip */}
      <div className="absolute bottom-1.5 inset-x-1.5 flex gap-0.5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex-1 rounded-sm" style={{ height: 4, background: "#1a2e1a" }} />
        ))}
      </div>
      <span className="absolute top-1 left-0 right-0 text-center text-[5px] font-mono uppercase tracking-widest" style={{ color: "#2a4a30" }}>
        PSU 2×
      </span>
    </div>
  )
}
