"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Play, Pause, RotateCcw, CheckCircle2, XCircle, ShieldAlert, GitBranch, Clock, Activity, Server, Database, Workflow, Info, Github, Radio } from "lucide-react";
import { getExecutionPlan, pipelineConfig, pipelineEdges, pipelineNodes, TIMING } from "@/data/pipeline";
import type { Branch, NodeStatus, PipelineRunStatus } from "@/data/pipeline";
import { PipelineDiagram } from "./pipeline-diagram";

type RunState = {
  runStatus: PipelineRunStatus;
  branch: Branch;
  stepIndex: number;
  nodeStatus: Record<string, NodeStatus>;
  activeEdgeIds: string[];
  selectedNodeId: string | null;
  buildNumber: number;
  elapsedSeconds: number;
  failAtStepId: string | null;
  message: string;
  autoLoop: boolean;
  autoApprove: boolean;
  approvalCountdown: number | null;
};

function makeInitialNodeStatus(): Record<string, NodeStatus> {
  const map: Record<string, NodeStatus> = {};
  for (const n of pipelineNodes) map[n.id] = "idle";
  return map;
}

function createInitialState(branch: Branch = "main", keep?: Partial<RunState>): RunState {
  return {
    runStatus: "idle",
    branch,
    stepIndex: -1,
    nodeStatus: makeInitialNodeStatus(),
    activeEdgeIds: [],
    selectedNodeId: "jenkins",
    buildNumber: 42,
    elapsedSeconds: 0,
    failAtStepId: null,
    message: "Continuous simulation ready.",
    autoLoop: true,
    autoApprove: true,
    approvalCountdown: null,
    ...keep,
  };
}

function formatTime(total: number) {
  const m = Math.floor(total / 60).toString().padStart(2, "0");
  const s = (total % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function statusLabel(status: PipelineRunStatus) {
  switch (status) {
    case "running": return "Running";
    case "paused": return "Paused";
    case "awaiting_approval": return "Awaiting Approval";
    case "success": return "Success";
    case "failed": return "Failed";
    default: return "Idle";
  }
}

function statusTone(status: PipelineRunStatus) {
  switch (status) {
    case "running": return "text-[#b6f36b] bg-[#b6f36b]/10 border-[#b6f36b]/20";
    case "paused": return "text-amber-200 bg-amber-400/10 border-amber-400/20";
    case "awaiting_approval": return "text-amber-200 bg-amber-400/10 border-amber-400/20";
    case "success": return "text-emerald-200 bg-emerald-400/10 border-emerald-400/20";
    case "failed": return "text-rose-200 bg-rose-400/10 border-rose-400/20";
    default: return "text-[#a0aab5] bg-white/[0.04] border-white/[0.08]";
  }
}

export function JenkinsPipeline() {
  const reduce = useReducedMotion();
  const [state, setState] = useState<RunState>(() => createInitialState("main"));
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const approvalTickRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  const commit = (updater: RunState | ((s: RunState) => RunState)) => {
    setState((prev) => {
      const next = typeof updater === "function" ? (updater as (s: RunState) => RunState)(prev) : updater;
      stateRef.current = next;
      return next;
    });
  };

  const plan = useMemo(() => getExecutionPlan(state.branch), [state.branch]);
  const planRef = useRef(plan);
  planRef.current = plan;

  const clearMainTimer = useCallback(() => { if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; } }, []);
  const clearTick = useCallback(() => { if (tickRef.current) { clearInterval(tickRef.current); tickRef.current = null; } }, []);
  const clearApprovalTick = useCallback(() => { if (approvalTickRef.current) { clearInterval(approvalTickRef.current); approvalTickRef.current = null; } }, []);

  useEffect(() => () => { clearMainTimer(); clearTick(); clearApprovalTick(); }, [clearMainTimer, clearTick, clearApprovalTick]);

  useEffect(() => {
    if (state.runStatus === "running" || state.runStatus === "awaiting_approval") {
      if (!tickRef.current) tickRef.current = setInterval(() => commit((s) => ({ ...s, elapsedSeconds: s.elapsedSeconds + 1 })), 1000);
    } else clearTick();
    return clearTick;
  }, [state.runStatus, clearTick]);

  const setStepNodes = (nodeStatus: Record<string, NodeStatus>, nodeIds: string[], value: NodeStatus) => {
    for (const id of nodeIds) nodeStatus[id] = value;
  };

  const finishAsSuccess = useCallback(() => {
    clearApprovalTick();
    commit((s) => {
      const m = { ...s.nodeStatus };
      planRef.current.forEach((step) => setStepNodes(m, step.nodeIds, "success"));
      return {
        ...s,
        runStatus: "success",
        stepIndex: planRef.current.length,
        activeEdgeIds: [],
        approvalCountdown: null,
        nodeStatus: m,
        message: s.branch === "dev" ? "Dev pipeline complete. Staging deployment simulated successfully." : "Main pipeline complete. Production deployment simulated successfully.",
      };
    });
  }, [clearApprovalTick]);

  const scheduleNext = useCallback((index: number) => {
    clearMainTimer();
    const p = planRef.current;
    const step = p[index];
    if (!step) { finishAsSuccess(); return; }
    commit((s) => {
      const m = { ...s.nodeStatus };
      setStepNodes(m, step.nodeIds, "active");
      return { ...s, runStatus: "running", stepIndex: index, activeEdgeIds: step.edgeIds, selectedNodeId: step.nodeIds[step.nodeIds.length - 1] ?? s.selectedNodeId, nodeStatus: m, message: `Running: ${step.label}.` };
    });
    timerRef.current = setTimeout(() => {
      const current = stateRef.current;
      if (current.runStatus !== "running") return;
      if (current.failAtStepId === step.id) {
        clearApprovalTick();
        commit((s) => {
          const m = { ...s.nodeStatus };
          setStepNodes(m, step.nodeIds, "error");
          for (let i = index + 1; i < planRef.current.length; i++) {
            for (const id of planRef.current[i].nodeIds) { if (m[id] === "pending" || m[id] === "idle") m[id] = "idle"; }
          }
          return { ...s, runStatus: "failed", activeEdgeIds: [], approvalCountdown: null, nodeStatus: m, message: `Failed at ${step.label}. Simulation stopped.` };
        });
        return;
      }
      if (step.requiresApproval) {
        const willAuto = current.autoApprove && current.branch === "main";
        commit((s) => {
          const m = { ...s.nodeStatus };
          setStepNodes(m, step.nodeIds, "waiting");
          return { ...s, runStatus: "awaiting_approval", activeEdgeIds: [], nodeStatus: m, message: willAuto ? "Awaiting manual approval. Auto-approval will trigger shortly (simulated)." : "Awaiting manual approval. Click “Approve & Deploy” to continue.", approvalCountdown: willAuto ? Math.ceil(TIMING.autoApproveDelay / 1000) : null };
        });
        return;
      }
      commit((s) => {
        const m = { ...s.nodeStatus };
        setStepNodes(m, step.nodeIds, "success");
        return { ...s, nodeStatus: m, activeEdgeIds: step.edgeIds };
      });
      timerRef.current = setTimeout(() => {
        if (stateRef.current.runStatus !== "running") return;
        scheduleNext(index + 1);
      }, 320);
    }, TIMING.stepDuration);
  }, [clearMainTimer, clearApprovalTick, finishAsSuccess]);

  const startRun = useCallback((opts?: { branch?: Branch; failAtStepId?: string | null; auto?: boolean; buildNumber?: number; }) => {
    const branch = opts?.branch ?? stateRef.current.branch;
    const p = getExecutionPlan(branch);
    clearMainTimer(); clearApprovalTick();
    const nodeStatus = makeInitialNodeStatus();
    p.forEach((step) => { for (const id of step.nodeIds) if (nodeStatus[id] === "idle") nodeStatus[id] = "pending"; });
    commit({
      runStatus: "running",
      branch,
      stepIndex: 0,
      nodeStatus,
      activeEdgeIds: [],
      selectedNodeId: p[0]?.nodeIds[0] ?? "jenkins",
      buildNumber: opts?.buildNumber ?? (opts?.auto ? stateRef.current.buildNumber + 1 : stateRef.current.buildNumber),
      elapsedSeconds: 0,
      failAtStepId: opts?.failAtStepId ?? null,
      message: opts?.failAtStepId ? "Simulation started (failure mode enabled)." : opts?.auto ? "Restarting simulated pipeline run..." : "Pipeline started.",
      autoLoop: stateRef.current.autoLoop,
      autoApprove: stateRef.current.autoApprove,
      approvalCountdown: null,
    });
    planRef.current = p;
    setTimeout(() => scheduleNext(0), 120);
  }, [clearMainTimer, clearApprovalTick, scheduleNext]);

  useEffect(() => {
    if (state.runStatus !== "awaiting_approval" || !state.autoApprove || state.branch !== "main") { clearApprovalTick(); return; }
    if (state.approvalCountdown == null) return;
    if (state.approvalCountdown <= 0) {
      clearApprovalTick();
      const current = stateRef.current;
      const idx = current.stepIndex;
      commit((s) => {
        const m = { ...s.nodeStatus };
        const step = planRef.current[idx];
        if (step) setStepNodes(m, step.nodeIds, "success");
        return { ...s, runStatus: "running", approvalCountdown: null, nodeStatus: m, message: "Approval auto-granted (simulated). Deploying to production..." };
      });
      timerRef.current = setTimeout(() => { if (stateRef.current.runStatus === "running") scheduleNext(idx + 1); }, 450);
      return;
    }
    approvalTickRef.current = setTimeout(() => {
      commit((s) => (s.runStatus === "awaiting_approval" && s.approvalCountdown != null ? { ...s, approvalCountdown: s.approvalCountdown - 1 } : s));
    }, 1000);
    return clearApprovalTick;
  }, [state.runStatus, state.autoApprove, state.branch, state.approvalCountdown, clearApprovalTick, scheduleNext]);

  useEffect(() => {
    if (state.runStatus !== "success" || !state.autoLoop) return;
    timerRef.current = setTimeout(() => {
      if (stateRef.current.runStatus === "success" && stateRef.current.autoLoop) {
        startRun({ branch: stateRef.current.branch, auto: true, failAtStepId: null, buildNumber: stateRef.current.buildNumber + 1 });
      }
    }, TIMING.successHold + TIMING.loopRestartDelay);
    return clearMainTimer;
  }, [state.runStatus, state.autoLoop, startRun, clearMainTimer]);

  useEffect(() => {
    const t = setTimeout(() => { if (stateRef.current.runStatus === "idle") startRun({ branch: "main", auto: true, buildNumber: 42 }); }, 900);
    return () => clearTimeout(t);
  }, [startRun]);

  const pause = () => { clearMainTimer(); clearApprovalTick(); commit((s) => s.runStatus === "running" ? { ...s, runStatus: "paused", message: "Pipeline paused." } : s); };
  const resume = () => { const s = stateRef.current; if (s.runStatus !== "paused") return; const next = s.stepIndex < 0 ? 0 : s.stepIndex; commit((x) => ({ ...x, runStatus: "running", message: "Pipeline resumed." })); setTimeout(() => scheduleNext(next), 100); };
  const approve = () => {
    const s = stateRef.current; if (s.runStatus !== "awaiting_approval") return; clearApprovalTick();
    const idx = s.stepIndex;
    commit((x) => {
      const m = { ...x.nodeStatus };
      const step = planRef.current[idx];
      if (step) setStepNodes(m, step.nodeIds, "success");
      return { ...x, runStatus: "running", approvalCountdown: null, nodeStatus: m, message: "Approval granted. Deploying to production..." };
    });
    timerRef.current = setTimeout(() => { if (stateRef.current.runStatus === "running") scheduleNext(idx + 1); }, 450);
  };
  const reset = (branch = stateRef.current.branch) => { clearMainTimer(); clearTick(); clearApprovalTick(); commit(createInitialState(branch, { autoLoop: stateRef.current.autoLoop, autoApprove: stateRef.current.autoApprove, buildNumber: stateRef.current.buildNumber })); };
  const onSelectBranch = (branch: Branch) => { if (branch === state.branch) return; if (state.runStatus === "running" || state.runStatus === "paused" || state.runStatus === "awaiting_approval") return; reset(branch); };
  const triggerFailure = () => { const idx = Math.min(4, Math.max(2, stateRef.current.stepIndex)); const p = getExecutionPlan(stateRef.current.branch); startRun({ branch: stateRef.current.branch, failAtStepId: p[idx]?.id || "validate", buildNumber: stateRef.current.buildNumber + 1 }); };

  const selectedNode = pipelineNodes.find((n) => n.id === state.selectedNodeId) ?? pipelineNodes[1];
  const selectedStatus = state.nodeStatus[selectedNode.id] ?? "idle";
  const completedCount = plan.filter((p) => p.nodeIds.every((id) => state.nodeStatus[id] === "success")).length;
  const progressPct = plan.length ? (state.runStatus === "success" ? 100 : Math.max(0, Math.round((completedCount / plan.length) * 100))) : 0;
  const activeStep = state.stepIndex >= 0 ? plan[state.stepIndex] : null;
  const edgeState = useMemo(() => {
    const m: Record<string, { status: NodeStatus; dimmed: boolean; showParticle: boolean }> = {};
    for (const e of pipelineEdges) {
      const sourceStatus = state.nodeStatus[e.from] ?? "idle";
      const targetStatus = state.nodeStatus[e.to] ?? "idle";
      const dimmed = (e.branch === "dev" && state.branch !== "dev") || (e.branch === "main" && state.branch !== "main");
      const isActiveEdge = state.activeEdgeIds.includes(e.id) && (state.runStatus === "running" || state.runStatus === "awaiting_approval");
      let status: NodeStatus = "idle";
      if (targetStatus === "success" || sourceStatus === "success") status = "success";
      if (targetStatus === "active" || isActiveEdge) status = "active";
      if (targetStatus === "waiting") status = "waiting";
      if (targetStatus === "error" || sourceStatus === "error") status = "error";
      if (dimmed) status = "idle";
      m[e.id] = { status, dimmed, showParticle: (isActiveEdge || (sourceStatus === "active" && !dimmed)) && state.runStatus === "running" };
    }
    return m;
  }, [state.nodeStatus, state.activeEdgeIds, state.branch, state.runStatus]);

  const canRun = state.runStatus === "idle" || state.runStatus === "success" || state.runStatus === "failed";
  const isMain = state.branch === "main";

  return (
    <section id="pipeline" className="relative min-h-[100svh] overflow-hidden bg-[#080a0c] px-4 py-6 text-white sm:px-6 lg:px-8 lg:py-7">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_25%,rgba(182,243,107,0.08),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:44px_44px]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-white/10" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100svh-3rem)] max-w-[1760px] flex-col gap-3">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-[980px]">
            <div className="flex flex-wrap items-center gap-3">
              <p className="inline-flex items-center gap-3 font-display text-[11px] font-600 tracking-[0.24em] text-[#b6f36b] uppercase">
                <span className="h-px w-7 bg-[#b6f36b]" />
                CI/CD Pipeline
              </p>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-[#f5f7fa]">
                <span className={`h-1.5 w-1.5 rounded-full ${state.runStatus === "running" ? "bg-[#b6f36b] animate-pulse" : state.runStatus === "awaiting_approval" ? "bg-amber-400 animate-pulse" : state.runStatus === "success" ? "bg-emerald-400" : state.runStatus === "failed" ? "bg-rose-400" : "bg-[#6f7776]"}`} />
                LIVE SIMULATION
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-[#6d7883]">
                <Info className="h-3 w-3" />
                Simulated pipeline / not connected to a real Jenkins server
              </span>
            </div>
            <h2 className="mt-3 font-display text-[clamp(2rem,4.6vw,4.2rem)] font-700 leading-[0.92] tracking-[-0.045em] text-white">
              Deployment pipeline,
              <span className="block text-[#b6f36b]">always in motion.</span>
            </h2>
            <p className="mt-3 max-w-[900px] text-[13px] leading-6 text-[#a0aab5] sm:text-[14px]">
              A real-feeling Jenkins flow for <span className="text-[#f5f7fa]">{pipelineConfig.repo}</span>: push triggers CI, validates the app, then deploys to staging or production with the guarded steps from the actual shell workflow.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.03] p-1">
              {(["dev", "main"] as Branch[]).map((b) => {
                const active = state.branch === b;
                const disabled = state.runStatus === "running" || state.runStatus === "paused" || state.runStatus === "awaiting_approval";
                return (
                  <button key={b} type="button" onClick={() => onSelectBranch(b)} disabled={disabled} className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-display text-[11px] font-600 tracking-[0.08em] uppercase transition-all ${active ? "bg-[#b6f36b] text-[#0f1a18] shadow-[0_8px_24px_rgba(182,243,107,0.2)]" : "text-[#a0aab5] hover:text-white"} ${disabled ? "cursor-not-allowed opacity-60" : ""}`}>
                    <GitBranch className="h-3.5 w-3.5" />
                    {b}
                  </button>
                );
              })}
            </div>
            <button type="button" onClick={() => commit((s) => ({ ...s, autoLoop: !s.autoLoop }))} className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12px] font-medium transition-all ${state.autoLoop ? "border-[#b6f36b]/30 bg-[#b6f36b]/10 text-[#e5ffc2]" : "border-white/10 bg-white/[0.03] text-[#a0aab5] hover:text-white"}`}>
              <Radio className={`h-3.5 w-3.5 ${state.autoLoop ? "text-[#b6f36b]" : ""}`} />
              Auto loop {state.autoLoop ? "on" : "off"}
            </button>
            <button type="button" onClick={() => commit((s) => ({ ...s, autoApprove: !s.autoApprove }))} className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12px] font-medium transition-all ${state.autoApprove ? "border-[#b6f36b]/30 bg-[#b6f36b]/10 text-[#e5ffc2]" : "border-white/10 bg-white/[0.03] text-[#a0aab5] hover:text-white"}`}>
              <ShieldAlert className={`h-3.5 w-3.5 ${state.autoApprove ? "text-[#b6f36b]" : ""}`} />
              Auto approve {state.autoApprove ? "on" : "off"}
            </button>
          </div>
        </div>

        <div className="grid gap-2.5 md:grid-cols-4">
          <div className="rounded-[2px] border border-white/[0.08] bg-white/[0.03] px-4 py-3">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#6d7883] uppercase">Status</p>
              <Activity className="h-3.5 w-3.5 text-[#6d7883]" />
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium ${statusTone(state.runStatus)}`}>{statusLabel(state.runStatus)}</span>
              {state.runStatus === "awaiting_approval" && state.approvalCountdown != null && <span className="font-mono text-[10px] text-amber-200/80">auto in {state.approvalCountdown}s</span>}
            </div>
          </div>
          <div className="rounded-[2px] border border-white/[0.08] bg-white/[0.03] px-4 py-3">
            <div className="flex items-center justify-between gap-3"><p className="font-mono text-[10px] tracking-[0.16em] text-[#6d7883] uppercase">Active stage</p><Workflow className="h-3.5 w-3.5 text-[#6d7883]" /></div>
            <p className="mt-2 truncate text-[14px] font-medium text-[#f5f7fa]">{activeStep?.label ?? (state.runStatus === "success" ? "Deployment complete" : state.runStatus === "failed" ? "Stopped on error" : "Ready")}</p>
          </div>
          <div className="rounded-[2px] border border-white/[0.08] bg-white/[0.03] px-4 py-3">
            <div className="flex items-center justify-between gap-3"><p className="font-mono text-[10px] tracking-[0.16em] text-[#6d7883] uppercase">Build / time</p><Clock className="h-3.5 w-3.5 text-[#6d7883]" /></div>
            <p className="mt-2 text-[14px] font-medium text-[#f5f7fa]">#{state.buildNumber} <span className="mx-2 text-white/20">/</span> <span className="font-mono text-[13px] text-[#d6dad9]">{formatTime(state.elapsedSeconds)}</span></p>
          </div>
          <div className="rounded-[2px] border border-white/[0.08] bg-white/[0.03] px-4 py-3">
            <div className="flex items-center justify-between gap-3"><p className="font-mono text-[10px] tracking-[0.16em] text-[#6d7883] uppercase">Environment</p><Server className="h-3.5 w-3.5 text-[#6d7883]" /></div>
            <p className="mt-2 text-[14px] font-medium text-[#f5f7fa]">{isMain ? pipelineConfig.productionContainer : pipelineConfig.stagingContainer}</p>
          </div>
        </div>

        <div className="grid min-h-0 flex-1 gap-3 xl:grid-cols-[minmax(0,1fr)_320px]">
          <div className="flex min-h-[54vh] min-w-0 flex-col xl:min-h-0">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#6d7883] uppercase">Pipeline flow</p>
                <p className="truncate text-[11px] text-[#a0aab5]">{state.message}</p>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-mono text-[#6d7883]">
                <span className="hidden sm:inline">progress</span>
                <div className="h-1.5 w-28 overflow-hidden rounded-full bg-white/[0.06]"><motion.div className="h-full rounded-full bg-gradient-to-r from-[#b6f36b] to-emerald-400" animate={{ width: `${progressPct}%` }} transition={{ duration: 0.4, ease: "easeOut" }} /></div>
                <span className="w-8 text-right text-[#cfd6d4]">{progressPct}%</span>
              </div>
            </div>

            <div className="relative min-h-0 flex-1">
              <PipelineDiagram branch={state.branch} nodeStatus={state.nodeStatus} edgeState={edgeState} selectedNodeId={state.selectedNodeId} onSelectNode={(id) => commit((s) => ({ ...s, selectedNodeId: id }))} isRunning={state.runStatus === "running" || state.runStatus === "awaiting_approval"} />
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {canRun ? (
                <button type="button" onClick={() => startRun({ failAtStepId: null })} className="inline-flex items-center gap-2 rounded-full bg-[#b6f36b] px-4 py-2.5 font-display text-[11px] font-700 tracking-[0.1em] text-[#10211d] uppercase transition-all hover:-translate-y-0.5 hover:bg-[#c9fa84]">
                  <Play className="h-3.5 w-3.5" />{state.runStatus === "idle" ? "Start Pipeline" : "Run Again"}
                </button>
              ) : state.runStatus === "running" ? (
                <button type="button" onClick={pause} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-[12px] font-medium text-[#f5f7fa] transition-all hover:bg-white/[0.08]"><Pause className="h-3.5 w-3.5" />Pause</button>
              ) : state.runStatus === "paused" ? (
                <button type="button" onClick={resume} className="inline-flex items-center gap-2 rounded-full bg-[#b6f36b] px-4 py-2.5 font-display text-[11px] font-700 tracking-[0.1em] text-[#10211d] uppercase transition-all hover:bg-[#c9fa84]"><Play className="h-3.5 w-3.5" />Resume</button>
              ) : (
                <button type="button" onClick={approve} className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-4 py-2.5 font-display text-[11px] font-700 tracking-[0.1em] text-[#1f1a0f] uppercase transition-all hover:bg-amber-200"><ShieldAlert className="h-3.5 w-3.5" />Approve & Deploy</button>
              )}

              <button type="button" onClick={() => reset(state.branch)} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-[12px] font-medium text-[#a0aab5] transition-all hover:bg-white/[0.07] hover:text-white"><RotateCcw className="h-3.5 w-3.5" />Restart</button>

              {isMain && state.runStatus !== "running" && state.runStatus !== "paused" && state.runStatus !== "awaiting_approval" && (
                <button type="button" onClick={() => startRun({ branch: "main", failAtStepId: null, buildNumber: state.buildNumber + 1 })} className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-4 py-2.5 text-[12px] font-medium text-emerald-100 transition-all hover:bg-emerald-400/[0.14]"><CheckCircle2 className="h-3.5 w-3.5" />Simulate Success</button>
              )}
              {state.runStatus !== "running" && state.runStatus !== "awaiting_approval" && (
                <button type="button" onClick={triggerFailure} className="inline-flex items-center gap-2 rounded-full border border-rose-400/20 bg-rose-400/[0.08] px-4 py-2.5 text-[12px] font-medium text-rose-100 transition-all hover:bg-rose-400/[0.14]"><XCircle className="h-3.5 w-3.5" />Simulate Failure</button>
              )}
            </div>
          </div>

          <div className="min-h-0 rounded-[2px] border border-white/[0.08] bg-[#101418]/80 p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#6d7883] uppercase">Stage details</p>
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-[10px] font-mono uppercase tracking-[0.08em] ${selectedStatus === "success" ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-200" : selectedStatus === "active" ? "border-[#b6f36b]/25 bg-[#b6f36b]/10 text-[#e5ffc2]" : selectedStatus === "waiting" ? "border-amber-400/25 bg-amber-400/10 text-amber-200" : selectedStatus === "error" ? "border-rose-400/25 bg-rose-400/10 text-rose-200" : "border-white/10 bg-white/[0.04] text-[#b8bfbd]"}`}>{selectedStatus}</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={selectedNode.id} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }} transition={{ duration: 0.2 }} className="mt-4">
                <p className="font-display text-[22px] font-600 leading-tight tracking-[-0.02em] text-white">{selectedNode.label}</p>
                <p className="mt-1 text-[13px] text-[#b6f36b]">{(selectedNode.sublabel ?? "")}</p>
                <p className="mt-4 text-[13px] leading-6 text-[#a0aab5]">{selectedNode.meta ?? "Pipeline stage"}</p>
                <div className="mt-4 space-y-2">
                  {selectedNode.details.map((d) => (
                    <div key={d} className="flex gap-2.5 text-[12px] leading-5 text-[#a0aab5]"><span className="mt-[7px] h-1 w-1 flex-none rounded-full bg-[#b6f36b]/80" /><span>{d}</span></div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-5 border-t border-white/[0.07] pt-4">
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#6d7883] uppercase">Live context</p>
              <div className="mt-3 space-y-2.5 text-[12px]">
                <div className="flex items-center justify-between gap-3"><span className="text-[#6d7883]">Branch</span><span className="font-mono text-[#f5f7fa]">{state.branch}</span></div>
                <div className="flex items-center justify-between gap-3"><span className="text-[#6d7883]">Target</span><span className="font-mono text-[#f5f7fa]">{isMain ? "production" : "staging"}</span></div>
                <div className="flex items-center justify-between gap-3"><span className="text-[#6d7883]">Container</span><span className="font-mono text-[#f5f7fa]">{isMain ? pipelineConfig.productionContainer : pipelineConfig.stagingContainer}</span></div>
                <div className="flex items-center justify-between gap-3"><span className="text-[#6d7883]">Repo</span><span className="inline-flex items-center gap-1.5 font-mono text-[#f5f7fa]"><Github className="h-3 w-3 text-[#6d7883]" />{pipelineConfig.repo}</span></div>
                <div className="flex items-center justify-between gap-3"><span className="text-[#6d7883]">DB (prod)</span><span className="inline-flex items-center gap-1.5 font-mono text-[#f5f7fa]"><Database className="h-3 w-3 text-[#6d7883]" />{pipelineConfig.productionDbContainer}</span></div>
              </div>
            </div>

            <div className="mt-5 rounded-[2px] border border-white/[0.07] bg-white/[0.02] p-3">
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#6d7883] uppercase">How it works</p>
              <p className="mt-2 text-[11px] leading-5 text-[#a0aab5]">
                {state.branch === "dev" ? "Dev runs automatically after CI: deploy to staging, migrate, optimize, and restart queue." : state.autoApprove ? "Main runs CI, then simulates a manual approval after a short delay, then performs backup + production deploy steps." : "Main runs CI, then waits for manual approval before backup + production deploy steps."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
