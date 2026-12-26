"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  GitBranch,
  Github,
  Webhook,
  Workflow,
  Package,
  ShieldCheck,
  Rocket,
  Database,
  CheckCircle2,
  XCircle,
  Clock,
  User,
  Box,
  Lock,
  Server,
  RefreshCw,
  KeyRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { NodeStatus, PipelineNode } from "@/data/pipeline";

const iconById: Record<string, LucideIcon> = {
  developer: User,
  github: Github,
  webhook: Webhook,
  jenkins: Workflow,
  "ci-deps": Package,
  "php-lint": ShieldCheck,
  "laravel-validation": CheckCircle2,
  "dev-branch": GitBranch,
  "main-branch": GitBranch,
  staging: Server,
  approval: Lock,
  "db-backup": Database,
  "docker-deploy": Box,
  "composer-install": Package,
  "db-migration": Database,
  "laravel-optimize": Rocket,
  "queue-restart": RefreshCw,
  permissions: KeyRound,
  success: CheckCircle2,
};

function statusStyles(status: NodeStatus, isBranchDimmed: boolean) {
  if (isBranchDimmed) {
    return {
      wrap: "border-white/[0.04] bg-[#101114]/35 opacity-35",
      icon: "bg-white/[0.03] text-[#55585f] ring-white/[0.05]",
      label: "text-[#666970]",
      sub: "text-[#4f535a]",
      glow: "",
      dot: "bg-[#3a3d45]",
    };
  }
  switch (status) {
    case "active":
      return {
        wrap: "border-[#7ee7c0]/45 bg-[#121824]/95 shadow-[0_0_0_1px_rgba(126,231,192,0.15),0_0_32px_rgba(126,231,192,0.12),0_12px_30px_rgba(0,0,0,0.35)]",
        icon: "bg-[#7ee7c0]/12 text-[#b9f3df] ring-[#7ee7c0]/30",
        label: "text-[#f2f4f8]",
        sub: "text-[#8ea6c7]",
        glow: "ring-1 ring-[#7ee7c0]/20",
        dot: "bg-[#7ee7c0] shadow-[0_0_10px_rgba(126,231,192,0.9)]",
      };
    case "success":
      return {
        wrap: "border-emerald-400/30 bg-[#101713]/90 shadow-[0_0_0_1px_rgba(52,211,153,0.08),0_10px_28px_rgba(0,0,0,0.25)]",
        icon: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20",
        label: "text-[#eef6f2]",
        sub: "text-[#7fb59a]",
        glow: "",
        dot: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]",
      };
    case "error":
      return {
        wrap: "border-rose-400/35 bg-[#1a1214]/95 shadow-[0_0_0_1px_rgba(251,113,133,0.1),0_0_28px_rgba(251,113,133,0.1)]",
        icon: "bg-rose-400/10 text-rose-300 ring-rose-400/20",
        label: "text-[#f8eeee]",
        sub: "text-[#d89aa3]",
        glow: "",
        dot: "bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.8)]",
      };
    case "waiting":
      return {
        wrap: "border-amber-400/35 bg-[#18150f]/95 shadow-[0_0_0_1px_rgba(251,191,36,0.1),0_0_28px_rgba(251,191,36,0.08)]",
        icon: "bg-amber-400/10 text-amber-300 ring-amber-400/20",
        label: "text-[#f8f4ea]",
        sub: "text-[#d6c48a]",
        glow: "",
        dot: "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]",
      };
    case "pending":
      return {
        wrap: "border-white/[0.05] bg-[#111216]/55 opacity-60",
        icon: "bg-white/[0.03] text-[#6b6f78] ring-white/[0.06]",
        label: "text-[#9a9da5]",
        sub: "text-[#63676f]",
        glow: "",
        dot: "bg-[#4a4d55]",
      };
    case "skipped":
      return {
        wrap: "border-white/[0.04] bg-[#101114]/35 opacity-30",
        icon: "bg-white/[0.02] text-[#55585f] ring-white/[0.04]",
        label: "text-[#666970]",
        sub: "text-[#4a4e55]",
        glow: "",
        dot: "bg-[#3a3d45]",
      };
    case "idle":
    default:
      return {
        wrap: "border-white/[0.08] bg-[#141519]/85 hover:border-white/[0.14]",
        icon: "bg-white/[0.04] text-[#a8aab8] ring-white/[0.08]",
        label: "text-[#e6e7ea]",
        sub: "text-[#879190]",
        glow: "",
        dot: "bg-[#5a5d66]",
      };
  }
}

export function PipelineNodeCard({
  node,
  status,
  isBranchDimmed,
  isSelected,
  onClick,
  showLivePulse,
}: {
  node: PipelineNode;
  status: NodeStatus;
  isBranchDimmed: boolean;
  isSelected: boolean;
  onClick: () => void;
  showLivePulse?: boolean;
}) {
  const reduce = useReducedMotion();
  const Icon = iconById[node.id] || Box;
  const s = statusStyles(status, isBranchDimmed);
  const isJenkins = node.id === "jenkins";

  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={`absolute text-left rounded-xl border backdrop-blur-sm transition-colors duration-300 ${s.wrap} ${s.glow} ${
        isSelected ? "ring-2 ring-[#7ee7c0]/50 ring-offset-0" : ""
      }`}
      style={{
        left: node.x,
        top: node.y,
        width: node.width,
        height: node.height,
      }}
      whileHover={reduce || isBranchDimmed ? undefined : { y: -2, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      aria-label={`${node.label} stage. Status: ${status}. Click for details.`}
      aria-pressed={isSelected}
    >
      {/* active pulse ring */}
      {status === "active" && !reduce && (
        <motion.span
          className="pointer-events-none absolute -inset-px rounded-xl border border-[#7ee7c0]/40"
          animate={{ opacity: [0.2, 0.7, 0.2], scale: [1, 1.015, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      {/* jenkins special pulse */}
      {isJenkins && showLivePulse && !reduce && (
        <motion.span
          className="pointer-events-none absolute -inset-2 rounded-2xl bg-[#7ee7c0]/10 blur-md"
          animate={{ opacity: [0.15, 0.45, 0.15], scale: [0.98, 1.04, 0.98] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      {/* waiting pulse */}
      {status === "waiting" && !reduce && (
        <motion.span
          className="pointer-events-none absolute -inset-px rounded-xl border border-amber-400/40"
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      <div className="flex h-full items-center gap-2.5 px-3 py-2">
        <div className={`relative flex h-8 w-8 flex-none items-center justify-center rounded-lg ring-1 ${s.icon}`}>
          {status === "active" && !reduce ? (
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-lg border border-transparent border-t-current opacity-40"
            />
          ) : null}
          {status === "success" ? (
            <CheckCircle2 className="h-4 w-4" />
          ) : status === "error" ? (
            <XCircle className="h-4 w-4" />
          ) : status === "waiting" ? (
            <Clock className="h-4 w-4" />
          ) : (
            <Icon className="h-4 w-4" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className={`truncate text-[12px] font-semibold leading-tight tracking-[-0.01em] ${s.label}`}>
            {node.label}
          </p>
          {node.sublabel && (
            <p className={`mt-0.5 truncate text-[10px] leading-tight ${s.sub}`}>{node.sublabel}</p>
          )}
        </div>
        <span className={`mt-0.5 h-1.5 w-1.5 flex-none self-start rounded-full ${s.dot}`} />
      </div>
    </motion.button>
  );
}
