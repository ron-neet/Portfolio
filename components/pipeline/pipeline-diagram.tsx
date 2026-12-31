"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { pipelineEdges, pipelineNodes } from "@/data/pipeline";
import type { Branch, NodeStatus } from "@/data/pipeline";
import { PipelineNodeCard } from "./pipeline-node-card";

const VB_W = 1500;
const VB_H = 620;

function edgeColor(status: NodeStatus, dimmed: boolean) {
  if (dimmed) return "rgba(255,255,255,0.04)";
  switch (status) {
    case "active":
      return "rgba(182,243,107,0.9)";
    case "success":
      return "rgba(52,211,153,0.6)";
    case "error":
      return "rgba(251,113,133,0.65)";
    case "waiting":
      return "rgba(251,191,36,0.6)";
    case "pending":
      return "rgba(255,255,255,0.07)";
    default:
      return "rgba(255,255,255,0.13)";
  }
}

function edgeGlow(status: NodeStatus) {
  switch (status) {
    case "active":
      return "rgba(182,243,107,0.28)";
    case "success":
      return "rgba(52,211,153,0.2)";
    case "error":
      return "rgba(251,113,133,0.25)";
    case "waiting":
      return "rgba(251,191,36,0.2)";
    default:
      return "transparent";
  }
}

export type EdgeRuntimeState = {
  status: NodeStatus;
  dimmed: boolean;
  showParticle: boolean;
};

export function PipelineDiagram({
  branch,
  nodeStatus,
  edgeState,
  selectedNodeId,
  onSelectNode,
  isRunning,
  ambient = true,
}: {
  branch: Branch;
  nodeStatus: Record<string, NodeStatus>;
  edgeState: Record<string, EdgeRuntimeState>;
  selectedNodeId: string | null;
  onSelectNode: (id: string) => void;
  isRunning: boolean;
  ambient?: boolean;
}) {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w <= 0 || h <= 0) return;
      const s = Math.min(w / VB_W, h / VB_H);
      setScale(s);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  const animateParticles = !reduce && isRunning;

  return (
    <div className="relative h-full w-full min-h-0 overflow-hidden rounded-[2px] border border-white/[0.07] bg-[#101418]/75">
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2px]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_35%,rgba(182,243,107,0.08),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.016)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.016)_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <motion.div
          className="absolute -left-20 top-1/3 h-48 w-48 rounded-full bg-[#b6f36b]/[0.06] blur-3xl"
          animate={reduce ? undefined : { x: [0, 50, 0], y: [0, -25, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[8%] bottom-10 h-40 w-40 rounded-full bg-[#65d9e8]/[0.05] blur-3xl"
          animate={reduce ? undefined : { x: [0, -30, 0], y: [0, 20, 0], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[35%] top-[10%] h-28 w-28 rounded-full bg-emerald-400/[0.04] blur-3xl"
          animate={reduce ? undefined : { x: [0, 20, 0], y: [0, 15, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* HUD labels */}
      <div className="absolute top-2.5 left-3 z-20 flex items-center gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#101418]/85 px-2.5 py-1 text-[9px] font-mono tracking-[0.08em] text-[#a0aab5] uppercase backdrop-blur-sm">
          <span className={`h-1.5 w-1.5 rounded-full ${branch === "dev" ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" : "bg-[#5f636c]"}`} />
          Dev → Staging
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#101418]/85 px-2.5 py-1 text-[9px] font-mono tracking-[0.08em] text-[#a0aab5] uppercase backdrop-blur-sm">
          <span className={`h-1.5 w-1.5 rounded-full ${branch === "main" ? "bg-[#65d9e8] shadow-[0_0_8px_rgba(101,217,232,0.9)]" : "bg-[#5f636c]"}`} />
          Main → Production
        </span>
      </div>

      <div className="absolute top-2.5 right-3 z-20 flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#101418]/85 px-2.5 py-1 backdrop-blur-sm">
        <span className={`h-1.5 w-1.5 rounded-full ${isRunning ? "bg-[#b6f36b] shadow-[0_0_8px_rgba(182,243,107,0.9)]" : "bg-[#5f636c]"}`} />
        <span className="font-mono text-[9px] tracking-[0.1em] text-[#a0aab5] uppercase">
          {isRunning ? "Live simulation" : "Standby"}
        </span>
      </div>

      <div ref={wrapRef} className="absolute inset-0 flex items-center justify-center p-3 pt-10 pb-2">
        <div
          className="relative flex-none"
          style={{
            width: VB_W,
            height: VB_H,
            transform: `scale(${scale})`,
            transformOrigin: "center center",
          }}
        >
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox={`0 0 ${VB_W} ${VB_H}`}
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="glow-green" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="glow-amber" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {pipelineEdges.map((edge) => {
              const es = edgeState[edge.id] || { status: "idle" as NodeStatus, dimmed: false, showParticle: false };
              const color = edgeColor(es.status, es.dimmed);
              const glow = edgeGlow(es.status);
              const isActive = es.status === "active";
              const isDone = es.status === "success";
              const showFlow = es.showParticle && animateParticles;
              return (
                <g key={edge.id}>
                  {(isActive || isDone || es.status === "waiting" || es.status === "error") && (
                    <path
                      d={edge.path}
                      stroke={glow}
                      strokeWidth={isActive ? 6 : 4}
                      strokeLinecap="round"
                      fill="none"
                      filter={isActive ? "url(#glow-cyan)" : isDone ? "url(#glow-green)" : es.status === "waiting" ? "url(#glow-amber)" : undefined}
                    />
                  )}
                  <path
                    d={edge.path}
                    stroke={color}
                    strokeWidth={isActive ? 2.2 : 1.4}
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray={es.dimmed || es.status === "pending" ? "5 5" : "none"}
                    opacity={es.dimmed ? 0.35 : 1}
                  />
                  {showFlow && (
                    <motion.path
                      d={edge.path}
                      stroke={isActive ? "rgba(182,243,107,0.95)" : "rgba(182,243,107,0.5)"}
                      strokeWidth={isActive ? 2.4 : 1.6}
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray="10 18"
                      initial={{ strokeDashoffset: 0 }}
                      animate={{ strokeDashoffset: -56 }}
                      transition={{ duration: isActive ? 0.85 : 1.8, repeat: Infinity, ease: "linear" }}
                    />
                  )}
                  {(isDone && !es.dimmed && !showFlow) && (
                    <path
                      d={edge.path}
                      stroke="rgba(182,243,107,0.26)"
                      strokeWidth={1.4}
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray="6 14"
                    />
                  )}
                  {showFlow && (
                    <g>
                      <circle r="4.5" fill={es.status === "error" ? "#fb7185" : "#b6f36b"} filter="url(#glow-cyan)">
                        <animateMotion dur="1.35s" repeatCount="indefinite" path={edge.path} />
                      </circle>
                      <circle r="2" fill="#ffffff">
                        <animateMotion dur="1.35s" repeatCount="indefinite" path={edge.path} />
                      </circle>
                      <circle r="10" fill={es.status === "error" ? "rgba(251,113,133,0.18)" : "rgba(182,243,107,0.18)"}>
                        <animateMotion dur="1.35s" repeatCount="indefinite" path={edge.path} />
                      </circle>
                    </g>
                  )}
                </g>
              );
            })}

            <text x="1085" y="168" fill={branch === "dev" ? "rgba(182,243,107,0.9)" : "rgba(255,255,255,0.2)"} fontSize="10" fontFamily="var(--font-geist-mono), monospace" letterSpacing="0.08em">
              DEV PATH
            </text>
            <text x="1085" y="452" fill={branch === "main" ? "rgba(101,217,232,0.95)" : "rgba(255,255,255,0.2)"} fontSize="10" fontFamily="var(--font-geist-mono), monospace" letterSpacing="0.08em">
              MAIN PATH
            </text>

            {ambient && !reduce && (
              <>
                {["e-dev-gh","e-gh-wh","e-wh-jk","e-docker-composer","e-composer-migrate","e-migrate-opt","e-opt-queue","e-queue-perms","e-perms-success"].map((id, i) => {
                  const p = pipelineEdges.find(e => e.id === id)?.path || "";
                  return (
                    <circle key={`ambient-${id}`} r="1.8" fill="rgba(101,217,232,0.25)">
                      <animateMotion dur={`${4.2 + i * 0.35}s`} repeatCount="indefinite" path={p} />
                    </circle>
                  );
                })}
              </>
            )}
          </svg>

          <div className="absolute inset-0">
            {pipelineNodes.map((node) => {
              const status = nodeStatus[node.id] || "idle";
              const isOtherBranch =
                (node.branch === "dev" && branch === "main") ||
                (node.branch === "main" && branch === "dev");
              const isBranchDimmed = isOtherBranch && status === "idle";
              return (
                <PipelineNodeCard
                  key={node.id}
                  node={node}
                  status={status}
                  isBranchDimmed={isBranchDimmed}
                  isSelected={selectedNodeId === node.id}
                  onClick={() => onSelectNode(node.id)}
                  showLivePulse={node.id === "jenkins" && (isRunning || status === "active" || status === "success")}
                />
              );
            })}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-2 left-3 right-3 z-20 flex items-center justify-between gap-4 text-[9px] text-[#666a73]">
        <span className="font-mono tracking-[0.04em]">Full pipeline visible · click a stage for details</span>
        <span className="hidden sm:inline font-mono tracking-[0.04em]">Continuous simulation</span>
      </div>
    </div>
  );
}
