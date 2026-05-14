"use client";

import { motion } from "framer-motion";
import { History, GitCommit, AlertTriangle, CheckCircle, CircleDot } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const eventIcons = {
  milestone: GitCommit,
  action: CircleDot,
  warning: AlertTriangle,
  error: AlertTriangle,
  success: CheckCircle,
};

const eventColors = {
  milestone: "text-accent-primary bg-accent-primary/10",
  action: "text-text-secondary bg-background-card",
  warning: "text-accent-warning bg-accent-warning/10",
  error: "text-accent-error bg-accent-error/10",
  success: "text-accent-success bg-accent-success/10",
};

const demoEvents = [
  { id: "1", time: "12:01", event: "Planner started architecture design", agent: "Planner", type: "milestone" as const },
  { id: "2", time: "12:02", event: "Architecture document completed", agent: "Planner", type: "success" as const },
  { id: "3", time: "12:03", event: "Coder generating Flask routes", agent: "Coder", type: "action" as const },
  { id: "4", time: "12:04", event: "Reviewer found security issue", agent: "Reviewer", type: "warning" as const },
  { id: "5", time: "12:05", event: "Tester creating unit tests", agent: "Tester", type: "action" as const },
];

export default function ExecutionTimeline() {
  const { timelineEvents } = useAppStore();
  const events = timelineEvents.length > 0 ? timelineEvents : demoEvents;

  return (
    <div className="rounded-xl bg-background-card border border-white/10 p-4">
      <h3 className="text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
        <History className="w-4 h-4 text-accent-primary" />
        Execution Timeline
      </h3>

      <div className="relative space-y-0">
        <div className="absolute left-[18px] top-2 bottom-2 w-px bg-white/10" />

        {events.map((event, index) => {
          const Icon = eventIcons[event.type] || CircleDot;
          const colorClass = eventColors[event.type] || eventColors.action;

          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="relative flex items-start gap-3 py-2.5 group"
            >
              <div className={cn(
                "relative z-10 w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 border border-white/10",
                colorClass
              )}>
                <Icon className="w-4 h-4" />
              </div>

              <div className="flex-1 min-w-0 pt-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-text-secondary">{event.time}</span>
                  <span className="text-[10px] font-medium text-accent-primary/70">{event.agent}</span>
                </div>
                <p className="text-xs text-text-primary mt-0.5 leading-relaxed">{event.event}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}