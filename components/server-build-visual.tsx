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

const ACCENT: Record<string, { glow: string; border: string; text: string; bg: string; light: string }> = {
  cpu:      { glow: "rgba(59,130,246,0.6)",  border: "#3b82f6", text: "#93c5fd", bg: "rgba(59,130,246,0.18)",  light: "#60a5fa" },
  ram:      { glow: "rgba(16,185,129,0.6)",  border: "#10b981", text: "#6ee7b7", bg: "rgba(16,185,129,0.18)",  light: "#34d399" },
  storage:  { glow: "rgba(245,158,11,0.6)",  border: "#f59e0b", text: "#fcd34d", bg: "rgba(245,158,11,0.18)",  light: "#fbbf24" },
  gpu:      { glow: "rgba(168,85,247,0.6)",  border: "#a855f7", text: "#d8b4fe", bg: "rgba(168,85,247,0.18)",  light: "#c084fc" },
  network:  { glow: "rgba(6,182,212,0.6)",   border: "#06b6d4", text: "#67e8f9", bg: "rgba(6,182,212,0.18)",   light: "#22d3ee" },
  security: { glow: "rgba(244,63,94,0.6)",   border: "#f43f5e", text: "#fda4af", bg: "rgba(244,63,94,0.18)",   light: "#fb7185" },
}
const STEP_TO_ID: Record<number, string> = { 1:"cpu", 2:"ram", 3:"storage", 4:"gpu", 5:"network", 6:"security" }

// Where the flying part lands on the PCB board (% position)
const FLY_TARGETS: Record<string, { left: string; top: string }> = {
  storage:  { left: "12%", top: "14%" },
  cpu:      { left: "28%", top: "42%" },
  ram:      { left: "52%", top: "38%" },
  gpu:      { left: "50%", top: "68%" },
  network:  { left: "22%", top: "86%" },
  security: { left: "50%", top: "86%" },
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

  const ss = (id: string) => ({
    isActive: activeId === id,
    isFlash:  flashSlotId === id,
    ac:       ACCENT[id],
    value:    values[id] ?? "",
  })

  return (
    <div className="select-none">
      {/* Strong overhead perspective — like the photo */}
      <div style={{ perspective: "900px" }}>
        <motion.div
          animate={{ rotateX: isComplete ? 0 : 20 }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ transformOrigin: "50% 100%", transformStyle: "preserve-3d" }}
        >

          {/* ══ CHASSIS SHELL ══════════════════════════════════════════════ */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: "linear-gradient(170deg,#2a2e38 0%,#1c1f26 55%,#12141a 100%)",
              border: "2.5px solid #42474f",
              boxShadow: activeId
                ? `0 40px 100px rgba(0,0,0,0.9), 0 0 80px ${ACCENT[activeId]?.glow}`
                : "0 40px 100px rgba(0,0,0,0.8)",
            }}
          >

            {/* ── TOP BEZEL ── */}
            <div className="flex items-center gap-3 px-4 py-2.5"
              style={{ background: "linear-gradient(90deg,#252b34,#2e3545,#252b34)", borderBottom: "1.5px solid #42474f" }}>
              <div className="flex items-center gap-2">
                <motion.div className="w-2.5 h-2.5 rounded-full bg-emerald-400"
                  animate={{ opacity:[1,0.25,1], boxShadow:["0 0 4px #34d399","0 0 12px #34d399","0 0 4px #34d399"] }}
                  transition={{ duration:2.5, repeat:Infinity }} />
                <motion.div className="w-2.5 h-2.5 rounded-full bg-sky-400"
                  animate={{ opacity:[0.25,1,0.25], boxShadow:["0 0 2px #38bdf8","0 0 10px #38bdf8","0 0 2px #38bdf8"] }}
                  transition={{ duration:1.5, repeat:Infinity }} />
                <AnimatePresence>
                  {activeId && (
                    <motion.div key={activeId} initial={{scale:0,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:0,opacity:0}}
                      className="w-2.5 h-2.5 rounded-full bg-amber-400" style={{ boxShadow:"0 0 10px #fbbf24" }} />
                  )}
                </AnimatePresence>
              </div>
              <div className="flex-1 text-center min-w-0">
                <AnimatePresence mode="wait">
                  <motion.p key={productName} initial={{opacity:0,y:-4}} animate={{opacity:1,y:0}} exit={{opacity:0,y:4}}
                    transition={{duration:0.2}} className="text-[10px] font-mono text-slate-300 uppercase tracking-widest truncate">
                    {productName || "Select a product"}
                  </motion.p>
                </AnimatePresence>
                <p className="text-[8px] text-slate-500 mt-0.5">{isWorkstation ? "Workstation" : "Server"} · {formFactor}</p>
              </div>
              <AnimatePresence>
                {isComplete && (
                  <motion.div initial={{scale:0}} animate={{scale:1}} exit={{scale:0}}
                    transition={{type:"spring",stiffness:400,damping:18}}
                    className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center"
                    style={{boxShadow:"0 0 14px rgba(52,211,153,0.6)"}}>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ══ PCB MOTHERBOARD — dark green, like the photo ═══════════ */}
            <div className="relative m-2.5 rounded-xl overflow-hidden"
              style={{
                background: "linear-gradient(158deg,#0e3020 0%,#0a2016 50%,#071510 100%)",
                border: "1px solid #1a4a2a",
                minHeight: 410,
              }}
            >
              {/* Fine PCB grid */}
              <div className="absolute inset-0 pointer-events-none" style={{
                backgroundImage: `
                  repeating-linear-gradient(90deg, rgba(34,197,94,0.04) 0px, transparent 1px, transparent 22px, rgba(34,197,94,0.04) 23px),
                  repeating-linear-gradient(0deg,  rgba(34,197,94,0.04) 0px, transparent 1px, transparent 22px, rgba(34,197,94,0.04) 23px)
                `,
              }} />

              {/* Gold/copper trace routes */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{opacity:0.16}}>
                <line x1="0"   y1="52%" x2="100%" y2="52%" stroke="#b45309" strokeWidth="2.5" />
                <line x1="22%" y1="0"   x2="22%"  y2="52%" stroke="#b45309" strokeWidth="1.5" />
                <line x1="56%" y1="0"   x2="56%"  y2="52%" stroke="#b45309" strokeWidth="1.5" />
                <line x1="22%" y1="25%" x2="56%"  y2="25%" stroke="#b45309" strokeWidth="1" />
                <line x1="22%" y1="52%" x2="22%"  y2="100%" stroke="#b45309" strokeWidth="1" strokeDasharray="5 5" />
                <line x1="56%" y1="52%" x2="56%"  y2="100%" stroke="#b45309" strokeWidth="1" strokeDasharray="5 5" />
              </svg>

              <span className="absolute top-1.5 left-2.5 text-[6px] font-mono select-none pointer-events-none"
                style={{color:"#1a5a2a",opacity:0.8,letterSpacing:"0.1em"}}>
                ESA-MB-X99E · REV 3.2 · DUAL SOCKET · MAX 512GB ECC
              </span>

              {/* ══ COMPONENT LAYOUT ══ */}
              <div className="relative p-3 pt-6 flex flex-col gap-2.5" style={{minHeight:410}}>

                {/* ─── ROW 1: drive bays top-left + top-right info ─── */}
                <StorageBays value={values.storage} s={ss("storage")} onClick={() => onSlotClick(3)} />

                {/* ─── ROW 2: HEATSINK LEFT │ RAM DIMMs │ HEATSINK RIGHT ─── */}
                <div className="flex gap-2.5" style={{height:148}}>
                  <Heatsink id="cpu" value={values.cpu} s={ss("cpu")} onClick={() => onSlotClick(1)} side="left" />
                  <RamBank value={values.ram} s={ss("ram")} onClick={() => onSlotClick(2)} />
                  <Heatsink id="cpu" value="" s={{isActive:false,isFlash:false,ac:ACCENT.cpu,value:""}} onClick={() => onSlotClick(1)} side="right" />
                </div>

                {/* ─── ROW 3: GPU PCIe card ─── */}
                <GpuCard value={values.gpu} gpuEnabled={gpuEnabled} s={ss("gpu")} onClick={() => onSlotClick(4)} />

                {/* ─── ROW 4: expansion cards + PSU ─── */}
                <div className="flex gap-2.5" style={{height:66}}>
                  <NicCard   value={values.network}  s={ss("network")}  onClick={() => onSlotClick(5)} />
                  <SecCard   value={values.security} s={ss("security")} onClick={() => onSlotClick(6)} />
                  <PsuUnit />
                </div>

              </div>

              {/* ── FLYING PART — drops from above ── */}
              <AnimatePresence>
                {flashSlotId && FLY_TARGETS[flashSlotId] && (() => {
                  const id  = flashSlotId
                  const ac  = ACCENT[id]
                  const tgt = FLY_TARGETS[id]
                  const nm  = values[id]
                  return (
                    <motion.div key={flyTrigger}
                      className="absolute z-50 pointer-events-none -translate-x-1/2 -translate-y-1/2"
                      style={{left:tgt.left, top:tgt.top}}
                      initial={{y:-200,scale:0.4,opacity:0,rotateX:-70,filter:"blur(5px)"}}
                      animate={{
                        y:[-200,-55,14,0], scale:[0.4,1.25,0.9,1],
                        opacity:[0,1,1,0], rotateX:[-70,-20,8,0],
                        filter:["blur(5px)","blur(0px)","blur(0px)","blur(1px)"],
                      }}
                      transition={{duration:0.72,ease:[0.22,1,0.36,1],times:[0,0.44,0.76,1]}}
                    >
                      {/* Cast shadow on PCB */}
                      <motion.div className="absolute inset-0 rounded-xl pointer-events-none"
                        animate={{opacity:[0,0.9,0.5,0],scale:[0.4,1.6,1.2,0.8],y:[0,20,12,0]}}
                        transition={{duration:0.72,times:[0,0.44,0.76,1]}}
                        style={{background:ac.glow,filter:"blur(20px)",transform:"translateY(20px) scaleX(1.7)"}} />
                      {/* Label chip */}
                      <div className="relative flex items-center gap-2.5 px-4 py-2.5 rounded-xl whitespace-nowrap font-mono"
                        style={{
                          background:`linear-gradient(135deg,${ac.bg},rgba(0,0,0,0.45))`,
                          border:`2px solid ${ac.border}`,
                          boxShadow:`0 8px 36px ${ac.glow},0 0 0 1px ${ac.border}40,inset 0 1px 0 rgba(255,255,255,0.12)`,
                        }}>
                        <motion.div className="w-2 h-2 rounded-full shrink-0"
                          style={{background:ac.light}}
                          animate={{boxShadow:[`0 0 4px ${ac.light}`,`0 0 12px ${ac.light}`,`0 0 4px ${ac.light}`]}}
                          transition={{duration:0.7,repeat:Infinity}} />
                        <span className="text-[11px] font-semibold max-w-40 truncate" style={{color:ac.text}}>
                          {nm || id.toUpperCase()}
                        </span>
                      </div>
                    </motion.div>
                  )
                })()}
              </AnimatePresence>

            </div>{/* end PCB */}

            {/* ── BOTTOM BEZEL ── */}
            <div className="flex items-center gap-3 px-4 py-2.5 transition-all duration-500"
              style={{
                background: isComplete ? "rgba(16,185,129,0.1)" : "linear-gradient(90deg,#1c2028,#22282e)",
                borderTop:"1px solid #42474f",
              }}>
              <Zap className="w-3.5 h-3.5 shrink-0" style={{color:isComplete?"#34d399":"#4b5563"}} />
              <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest flex-1">Support / Warranty</span>
              <AnimatePresence mode="wait">
                <motion.span key={warrantyName}
                  initial={{opacity:0,x:-4}} animate={{opacity:1,x:0}} exit={{opacity:0,x:4}}
                  transition={{duration:0.18}}
                  className="text-[10px] font-medium truncate max-w-44"
                  style={{color:isComplete?"#6ee7b7":"#94a3b8"}}>
                  {warrantyName}
                </motion.span>
              </AnimatePresence>
            </div>

          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {step > 0 && step < 7 && (
          <motion.p initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            className="text-center text-[10px] text-muted-foreground mt-2.5">
            Click any component to switch step
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SLOT BASE WRAPPER
// ─────────────────────────────────────────────────────────────────────────────
type SS = { isActive: boolean; isFlash: boolean; ac: typeof ACCENT[string]; value: string }

function Base({ s, onClick, className, style, children }: {
  s: SS; onClick: () => void; className?: string; style?: React.CSSProperties; children: React.ReactNode
}) {
  const { isActive, isFlash, ac } = s
  return (
    <motion.button type="button" onClick={onClick}
      whileHover={{scale:1.02,zIndex:20}} whileTap={{scale:0.97}}
      className={cn("relative overflow-hidden cursor-pointer rounded-xl border-2 transition-colors duration-300", className)}
      style={{
        background: isActive ? `linear-gradient(145deg,${ac.bg},rgba(0,0,0,0.3))` : isFlash ? "rgba(16,185,129,0.1)" : "rgba(8,18,12,0.9)",
        borderColor: isActive ? ac.border : isFlash ? "#10b981" : "#1c4a28",
        borderStyle: !s.value && !isActive ? "dashed" : "solid",
        boxShadow: isActive ? `0 0 30px ${ac.glow},inset 0 1px 0 rgba(255,255,255,0.07)` : isFlash ? "0 0 20px rgba(16,185,129,0.4)" : "inset 0 1px 0 rgba(255,255,255,0.03)",
        ...style,
      }}
    >
      {/* Scan line */}
      {isActive && (
        <motion.div className="absolute inset-x-0 h-0.5 pointer-events-none z-20"
          style={{background:`linear-gradient(90deg,transparent,${ac.light}90,transparent)`,top:0}}
          animate={{y:[0,600]}} transition={{duration:2,repeat:Infinity,ease:"linear"}} />
      )}
      <AnimatePresence>
        {isFlash && (
          <motion.div initial={{opacity:0}} animate={{opacity:[0,0.5,0]}} exit={{opacity:0}}
            transition={{duration:1.3}} className="absolute inset-0 pointer-events-none z-20 rounded-xl"
            style={{background:"rgba(52,211,153,0.2)"}} />
        )}
      </AnimatePresence>
      {isActive && (
        <motion.div className="absolute bottom-0 left-0 h-0.5 z-30" style={{background:ac.border}}
          animate={{width:["0%","100%","0%"]}} transition={{duration:2.4,repeat:Infinity}} />
      )}
      {isFlash && (
        <motion.div initial={{width:"0%"}} animate={{width:"100%"}} transition={{duration:0.5}}
          className="absolute bottom-0 left-0 h-0.5 z-30 bg-emerald-400" />
      )}
      {children}
    </motion.button>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// STORAGE BAYS — top strip, looks like front-panel NVMe sleds
// ─────────────────────────────────────────────────────────────────────────────
function StorageBays({ value, s, onClick }: { value: string; s: SS; onClick: () => void }) {
  const { isActive, isFlash, ac } = s
  return (
    <Base s={s} onClick={onClick} style={{height:44}}>
      <div className="absolute inset-0 flex items-center gap-2 px-3">
        {/* 6 drive sleds */}
        {[0,1,2,3,4,5].map((i) => (
          <motion.div key={i} className="flex-1 h-7 rounded flex items-center justify-between px-1.5"
            style={{
              background: isActive ? `linear-gradient(90deg,${ac.bg},rgba(0,0,0,0.2))` : "linear-gradient(90deg,#0c2a18,#081810)",
              border:`1px solid ${isActive ? ac.border : isFlash ? "#10b981" : "#1c4a28"}`,
              boxShadow: isActive ? `0 0 6px ${ac.glow}` : "none",
            }}>
            {/* LED */}
            <motion.div className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{background: isActive ? ac.light : isFlash ? "#34d399" : !!value ? "#1c5a28" : "#0e2a14"}}
              animate={isActive ? {opacity:[0.2,1,0.2]} : {}}
              transition={{duration:0.5,repeat:Infinity,delay:i*0.12}} />
            {/* Pull tab */}
            <div className="shrink-0 rounded-sm" style={{width:3,height:"60%",background:isActive?ac.border:"#1a3a22"}} />
          </motion.div>
        ))}
        <div className="ml-2 shrink-0 min-w-0">
          <p className="text-[6px] font-mono uppercase tracking-widest whitespace-nowrap" style={{color:"#2a6a3a"}}>NVMe Bays</p>
          <AnimatePresence mode="wait">
            <motion.p key={value} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
              className="text-[8px] font-semibold truncate max-w-28"
              style={{color: isActive ? ac.text : isFlash ? "#34d399" : value ? "#4a8a56" : "#1c3a24"}}>
              {isFlash ? "✓ Installed" : value || "—"}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </Base>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// HEATSINK — the dominant visual element, like the big grey fin arrays in photo
// ─────────────────────────────────────────────────────────────────────────────
function Heatsink({ id, value, s, onClick, side }: {
  id: string; value: string; s: SS; onClick: () => void; side: "left" | "right"
}) {
  const { isActive, isFlash, ac } = s
  const NUM_FINS = 16

  return (
    <Base s={s} onClick={onClick} style={{width:112, height:"100%", flexShrink:0}}>
      <div className="absolute inset-0 flex flex-col p-2 gap-1.5">

        {/* Fin array — the main visual */}
        <div className="flex-1 flex flex-col gap-[2px]">
          {Array.from({length: NUM_FINS}).map((_, i) => (
            <motion.div key={i}
              className="w-full rounded-sm relative overflow-hidden"
              style={{
                flex: 1,
                background: isActive
                  ? `linear-gradient(90deg,${ac.border}60,${ac.light}50,${ac.border}60)`
                  : isFlash
                  ? "linear-gradient(90deg,#065f4660,#34d39950,#065f4660)"
                  : "linear-gradient(90deg,#6b7280,#9ca3af,#8b9399,#6b7280)",
                boxShadow: isActive
                  ? `0 0 6px ${ac.glow}`
                  : `inset 0 1px 0 rgba(255,255,255,0.3), inset 0 -1px 0 rgba(0,0,0,0.4)`,
              }}
              animate={isActive ? {opacity:[0.6,1,0.6]} : {}}
              transition={{duration:1.8,repeat:Infinity,delay:i*0.07}}
            >
              {/* Fin surface highlight */}
              {!isActive && (
                <div className="absolute inset-0" style={{
                  background: "linear-gradient(180deg,rgba(255,255,255,0.25) 0%,transparent 40%,rgba(0,0,0,0.2) 100%)"
                }} />
              )}
            </motion.div>
          ))}
        </div>

        {/* Copper heat pipes — visible at bottom, like the photo */}
        <div className="flex gap-1 px-1">
          {[0,1,2].map((j) => (
            <motion.div key={j} className="flex-1 rounded-full"
              style={{
                height: 5,
                background: isActive
                  ? `linear-gradient(90deg,${ac.border},${ac.light})`
                  : "linear-gradient(90deg,#92400e,#d97706,#b45309)",
                boxShadow: isActive ? `0 0 8px ${ac.glow}` : "0 0 4px rgba(180,83,9,0.6)",
              }}
              animate={isActive ? {boxShadow:[`0 0 4px ${ac.glow}`,`0 0 14px ${ac.glow}`,`0 0 4px ${ac.glow}`]} : {}}
              transition={{duration:1.5,repeat:Infinity,delay:j*0.3}} />
          ))}
        </div>

        {/* Label — only on left (primary CPU) */}
        {side === "left" && (
          <div className="text-center">
            <p className="text-[5px] font-mono uppercase tracking-widest" style={{color:"#2a6a3a"}}>CPU</p>
            <AnimatePresence mode="wait">
              <motion.p key={value} initial={{opacity:0,y:-2}} animate={{opacity:1,y:0}} exit={{opacity:0,y:2}}
                transition={{duration:0.15}} className="text-[7px] font-semibold truncate"
                style={{color: isActive ? ac.text : isFlash ? "#34d399" : value ? "#4a8a56" : "#1c3a24"}}>
                {isFlash ? "✓ Installed" : value || "Empty"}
              </motion.p>
            </AnimatePresence>
          </div>
        )}
        {side === "right" && (
          <p className="text-center text-[5px] font-mono uppercase tracking-widest" style={{color:"#1c3a24"}}>CPU 2</p>
        )}
      </div>

      {/* Active LED */}
      {isActive && (
        <motion.div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
          style={{background:ac.light,boxShadow:`0 0 8px ${ac.light}`}}
          animate={{opacity:[0.4,1,0.4],scale:[1,1.6,1]}}
          transition={{duration:0.9,repeat:Infinity}} />
      )}
    </Base>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// RAM BANK — tall DIMMs with black heat spreaders, like the photo
// ─────────────────────────────────────────────────────────────────────────────
function RamBank({ value, s, onClick }: { value: string; s: SS; onClick: () => void }) {
  const { isActive, isFlash, ac } = s
  const hasValue = !!value

  return (
    <Base s={s} onClick={onClick} style={{flex:1, height:"100%"}}>
      <div className="absolute inset-0 flex flex-col p-2 gap-1">
        <p className="text-[6px] font-mono uppercase tracking-widest" style={{color:"#2a6a3a"}}>DDR5 ECC</p>

        {/* DIMM sticks — 6 sticks like a real dual-socket server */}
        <div className="flex-1 flex gap-1.5 items-stretch">
          {[0,1,2,3,4,5].map((i) => (
            <div key={i} className="flex-1 flex flex-col rounded overflow-hidden"
              style={{
                background: isActive
                  ? `linear-gradient(180deg,${ac.bg},rgba(0,0,0,0.3))`
                  : "linear-gradient(180deg,#111827,#0d1117)",
                border:`1.5px solid ${isActive ? ac.border : isFlash ? "#10b981" : "#1e3a2a"}`,
                boxShadow: isActive ? `0 0 8px ${ac.glow}` : "none",
              }}>
              {/* Black heat spreader top */}
              <div className="shrink-0" style={{
                height:8,
                background: isActive
                  ? `linear-gradient(90deg,${ac.border}60,${ac.light}50,${ac.border}60)`
                  : "linear-gradient(90deg,#1f2937,#374151,#1f2937)",
                borderBottom:`1px solid ${isActive ? ac.border : "#374151"}`,
              }} />
              {/* PCB green body with chips */}
              <div className="flex-1 flex flex-col justify-around py-1 px-0.5"
                style={{background:"linear-gradient(180deg,#0f2a18,#0a1e10)"}}>
                {[0,1,2,3,4].map((j) => (
                  <motion.div key={j} className="w-full rounded-sm"
                    style={{
                      height:3,
                      background: isActive ? `${ac.border}80` : isFlash ? "#10b98150" : "#1a3a22",
                    }}
                    animate={isActive ? {opacity:[0.3,1,0.3]} : {}}
                    transition={{duration:1,repeat:Infinity,delay:(i*5+j)*0.06}} />
                ))}
              </div>
              {/* Gold contacts at bottom */}
              <div className="flex gap-px px-0.5 pb-0.5">
                {Array.from({length:8}).map((_,k) => (
                  <div key={k} className="flex-1 rounded-sm" style={{
                    height:5,
                    background: hasValue || isActive ? "#d97706" : "#2d2400",
                  }} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.p key={value} initial={{opacity:0,y:-2}} animate={{opacity:1,y:0}} exit={{opacity:0,y:2}}
            transition={{duration:0.15}} className="text-[8px] font-semibold truncate mt-0.5"
            style={{color: isActive ? ac.text : isFlash ? "#34d399" : hasValue ? "#4a8a56" : "#1c3a24"}}>
            {isFlash ? "✓ Installed" : value || "Empty"}
          </motion.p>
        </AnimatePresence>
      </div>
    </Base>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// GPU CARD — full-width PCIe card
// ─────────────────────────────────────────────────────────────────────────────
function GpuCard({ value, gpuEnabled, s, onClick }: {
  value: string; gpuEnabled: boolean; s: SS; onClick: () => void
}) {
  const { isActive, isFlash, ac } = s
  const live = gpuEnabled || isActive

  return (
    <Base s={s} onClick={onClick}
      style={{height:72, borderStyle: live ? "solid" : "dashed"}}>
      <div className="absolute inset-0 flex items-stretch px-2 py-2 gap-2.5">

        {/* PCIe edge — gold fingers */}
        <div className="flex flex-col gap-[1.5px] justify-center shrink-0">
          {Array.from({length:20}).map((_,i) => (
            <div key={i} className="rounded-full"
              style={{width:8,height:2.5,background: isActive ? "#d97706" : live ? "#3a3000" : "#151a0c"}} />
          ))}
        </div>

        {/* Card body */}
        <div className="flex-1 flex items-center gap-3 rounded-lg px-2.5"
          style={{
            background: isActive ? ac.bg : live ? "#0c1e12" : "#081008",
            border:`1px solid ${isActive ? ac.border : live ? "#1c4a24" : "#0e180a"}`,
          }}>
          {/* Heatsink fins on GPU */}
          <div className="flex gap-[2px] items-center shrink-0" style={{height:"75%"}}>
            {Array.from({length:16}).map((_,i) => (
              <div key={i} className="rounded-sm" style={{
                width:4, height:"100%",
                background: isActive
                  ? `linear-gradient(180deg,${ac.border}90,${ac.light}80)`
                  : live
                  ? "linear-gradient(180deg,#6b7280,#4b5563)"
                  : "linear-gradient(180deg,#1a2a1a,#0c180c)",
                boxShadow: isActive ? `0 0 4px ${ac.glow}` : live ? "inset 0 1px 0 rgba(255,255,255,0.2)" : "none",
              }} />
            ))}
          </div>
          {/* Spinning fans */}
          <div className="flex gap-3 items-center shrink-0">
            {[34,25].map((sz,fi) => (
              <motion.div key={fi} className="rounded-full flex items-center justify-center"
                style={{
                  width:sz, height:sz,
                  background:"conic-gradient(from 0deg,#0c1e10,#1a3a20,#0c1e10,#1a3a20,#0c1e10,#1a3a20,#0c1e10,#1a3a20)",
                  border:`1.5px solid ${isActive ? ac.border : live ? "#1e3a24" : "#0e180a"}`,
                  boxShadow: isActive ? `0 0 12px ${ac.glow}` : "none",
                }}
                animate={live ? {rotate:360} : {}}
                transition={{duration:1.4-fi*0.3,repeat:Infinity,ease:"linear"}}>
                <div className="rounded-full" style={{width:sz*0.28,height:sz*0.28,background:"#08100a"}} />
              </motion.div>
            ))}
          </div>
          {/* Text */}
          <div className="flex-1 min-w-0">
            <p className="text-[7px] font-mono uppercase tracking-widest" style={{color:"#2a6a3a"}}>PCIe x16 GPU</p>
            <AnimatePresence mode="wait">
              <motion.p key={value} initial={{opacity:0,y:-2}} animate={{opacity:1,y:0}} exit={{opacity:0,y:2}}
                transition={{duration:0.15}} className="text-[10px] font-semibold truncate mt-0.5"
                style={{color: isActive ? ac.text : isFlash ? "#34d399" : live ? "#4a8a56" : "#1c3a24"}}>
                {isFlash ? "✓ Installed" : value || "Empty slot"}
              </motion.p>
            </AnimatePresence>
          </div>
          {live && (
            <motion.div className="text-[6px] font-mono px-1.5 py-0.5 rounded shrink-0"
              style={{background:isActive?ac.bg:"#0c1e12",border:`1px solid ${isActive?ac.border:"#1c4a24"}`,color:isActive?ac.text:"#2a6a3a"}}
              animate={isActive?{opacity:[0.5,1,0.5]}:{}}
              transition={{duration:1.5,repeat:Infinity}}>
              VRAM
            </motion.div>
          )}
        </div>
        {/* Port bracket */}
        <div className="flex flex-col gap-1.5 justify-center py-1 shrink-0">
          {[0,1].map((p) => (
            <div key={p} className="rounded" style={{
              width:14, height:11,
              background: isActive ? "#1d4ed8" : live ? "#0e1e14" : "#081008",
              border:`1px solid ${isActive ? ac.border : live ? "#1c4a24" : "#0e180a"}`,
            }} />
          ))}
        </div>
      </div>
    </Base>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// NIC CARD
// ─────────────────────────────────────────────────────────────────────────────
function NicCard({ value, s, onClick }: { value: string; s: SS; onClick: () => void }) {
  const { isActive, isFlash, ac } = s
  return (
    <Base s={s} onClick={onClick} style={{flex:1,height:"100%"}}>
      <div className="absolute inset-0 flex items-center gap-2.5 px-2.5">
        <div className="flex flex-col gap-1.5 shrink-0">
          {[0,1].map((i) => (
            <div key={i} className="rounded" style={{
              width:18,height:11,
              background: isActive ? "#0e4f5c" : "#0a1a12",
              border:`1.5px solid ${isActive ? ac.border : "#1c4a28"}`,
              boxShadow: isActive ? `0 0 6px ${ac.glow}` : "none",
            }}>
              <div className="flex gap-px px-0.5 pt-0.5">
                {[0,1,2].map(p => (
                  <div key={p} className="flex-1 rounded-sm" style={{height:3,background:isActive?ac.border:"#2a4a2e"}} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-1.5 shrink-0">
          {[0,1].map((i) => (
            <motion.div key={i} className="w-1.5 h-1.5 rounded-full"
              style={{background: isActive ? ac.light : "#1c4a28"}}
              animate={isActive?{opacity:[0.2,1,0.2]}:{}}
              transition={{duration:0.7,repeat:Infinity,delay:i*0.35}} />
          ))}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[6px] font-mono uppercase tracking-widest" style={{color:"#2a6a3a"}}>10GbE NIC</p>
          <AnimatePresence mode="wait">
            <motion.p key={value} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
              className="text-[8px] font-semibold truncate mt-0.5"
              style={{color: isActive ? ac.text : isFlash ? "#34d399" : "#3a7a46"}}>
              {isFlash ? "✓" : value || "—"}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </Base>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SECURITY / TPM MODULE
// ─────────────────────────────────────────────────────────────────────────────
function SecCard({ value, s, onClick }: { value: string; s: SS; onClick: () => void }) {
  const { isActive, isFlash, ac } = s
  return (
    <Base s={s} onClick={onClick} style={{flex:1,height:"100%"}}>
      <div className="absolute inset-0 flex items-center gap-2.5 px-2.5">
        <div className="shrink-0 rounded flex items-center justify-center"
          style={{
            width:30,height:30,
            background: isActive ? ac.bg : "#0a1a0e",
            border:`2px solid ${isActive ? ac.border : "#1c4a28"}`,
            boxShadow: isActive ? `0 0 12px ${ac.glow}` : "none",
          }}>
          <div className="grid grid-cols-3 gap-[1.5px]">
            {Array.from({length:9}).map((_,i) => (
              <motion.div key={i} className="rounded-sm"
                style={{width:5,height:5,background: isActive ? ac.border : "#1e4a28"}}
                animate={isActive?{opacity:[0.4,1,0.4]}:{}}
                transition={{duration:1,repeat:Infinity,delay:i*0.1}} />
            ))}
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[6px] font-mono uppercase tracking-widest" style={{color:"#2a6a3a"}}>TPM / SEC</p>
          <AnimatePresence mode="wait">
            <motion.p key={value} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
              className="text-[8px] font-semibold truncate mt-0.5"
              style={{color: isActive ? ac.text : isFlash ? "#34d399" : "#3a7a46"}}>
              {isFlash ? "✓" : value || "—"}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </Base>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// PSU UNIT
// ─────────────────────────────────────────────────────────────────────────────
function PsuUnit() {
  return (
    <div className="shrink-0 rounded-xl relative overflow-hidden"
      style={{width:78,height:"100%",background:"linear-gradient(140deg,#0e1c14,#0a1410)",border:"1px solid #1a3a22"}}>
      <div className="absolute inset-2 rounded-lg flex items-center justify-center">
        <motion.div className="rounded-full flex items-center justify-center"
          style={{
            width:48,height:48,
            background:"conic-gradient(from 0deg,#0c1e14,#1a3a22,#0c1e14,#1a3a22,#0c1e14,#1a3a22,#0c1e14,#1a3a22)",
            border:"1.5px solid #1e3a26",
          }}
          animate={{rotate:360}} transition={{duration:6,repeat:Infinity,ease:"linear"}}>
          <div className="rounded-full" style={{width:14,height:14,background:"#0a1410",border:"1px solid #1a3020"}} />
        </motion.div>
      </div>
      <div className="absolute bottom-1.5 inset-x-1.5 flex gap-px">
        {Array.from({length:7}).map((_,i) => (
          <div key={i} className="flex-1 rounded-sm" style={{height:4,background:"#1a2e1a"}} />
        ))}
      </div>
      <span className="absolute top-1 left-0 right-0 text-center text-[5px] font-mono uppercase tracking-widest" style={{color:"#1e4a26"}}>
        PSU 2×
      </span>
    </div>
  )
}
