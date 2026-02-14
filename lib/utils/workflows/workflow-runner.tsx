// components/workflows/workflow-runner.tsx
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Play, Loader2 } from "lucide-react";

type Run = {
  id: string;
  workflowId: string;
  status: string | null;
  startedAt?: string | null;
  completedAt?: string | null;
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function StatusPill({ status }: { status: string | null | undefined }) {
  const s = (status ?? "queued").toLowerCase();
  const style =
    s === "success"
      ? "bg-green-500/15 text-green-300 border-green-500/20"
      : s === "error"
      ? "bg-red-500/15 text-red-200 border-red-500/20"
      : s === "running"
      ? "bg-indigo-500/15 text-indigo-200 border-indigo-500/20"
      : "bg-white/10 text-white/70 border-white/10";

  return (
    <span className={cn("rounded-full border px-3 py-1 text-xs", style)}>
      {s}
    </span>
  );
}

export default function WorkflowRunner({ workflowId }: { workflowId: string }) {
  const [isRunning, setIsRunning] = useState(false);
  const [runId, setRunId] = useState<string | null>(null);
  const [runs, setRuns] = useState<Run[]>([]);

  const loadRuns = async () => {
    const res = await fetch(
      `/api/runs?workflowId=${encodeURIComponent(workflowId)}&limit=15`,
      { cache: "no-store" }
    );
    if (!res.ok) return;
    const json = await res.json();
    setRuns(json.runs ?? []);
  };

  useEffect(() => {
    loadRuns();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [workflowId]);

  const runWorkflow = async () => {
    setIsRunning(true);
    setRunId(null);

    // Minimal demo nodes/edges (replace with your ReactFlow graph)
    const nodes = [
      { id: "n1", type: "trigger", data: { label: "Webhook" }, position: { x: 0, y: 0 } },
      { id: "n2", type: "ai", data: { label: "AI Agent" }, position: { x: 0, y: 0 } },
      { id: "n3", type: "action", data: { label: "Send HTTP" }, position: { x: 0, y: 0 } },
    ];
    const edges = [
      { id: "e1", source: "n1", target: "n2" },
      { id: "e2", source: "n2", target: "n3" },
    ];

    const res = await fetch("/api/workflows/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ workflowId, nodes, edges }),
    });

    const json = await res.json().catch(() => ({}));
    setRunId(json?.runId ?? null);

    setTimeout(() => loadRuns(), 650);
    setIsRunning(false);
  };

  return (
    <div className="space-y-6">
      {/* CTA row */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-sm text-white/55">Workflow</div>
          <div className="text-lg font-semibold text-white/90">{workflowId}</div>
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          disabled={isRunning}
          onClick={runWorkflow}
          className={cn(
            "inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-sm font-semibold",
            "shadow-[0_14px_40px_rgba(99,102,241,0.25)] hover:opacity-95",
            isRunning && "opacity-70 cursor-not-allowed"
          )}
        >
          {isRunning ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Play className="h-4 w-4" />
          )}
          {isRunning ? "Running…" : "Run workflow"}
        </motion.button>
      </div>

      {/* RunId */}
      {runId ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/70">
          Run started: <span className="text-white/90 font-medium">{runId}</span>
        </div>
      ) : null}

      {/* Recent runs */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]">
        <div className="border-b border-white/10 px-5 py-4 text-sm font-medium text-white/85">
          Recent runs
        </div>

        <div className="divide-y divide-white/5">
          {runs.length ? (
            runs.map((r) => (
              <div key={r.id} className="flex items-center justify-between px-5 py-4">
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-white/85">{r.id}</div>
                  <div className="mt-1 text-xs text-white/50">
                    started: {r.startedAt ? new Date(r.startedAt).toLocaleString() : "—"}
                  </div>
                </div>
                <StatusPill status={r.status} />
              </div>
            ))
          ) : (
            <div className="px-5 py-6 text-sm text-white/60">
              No runs yet. Click “Run workflow”.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
