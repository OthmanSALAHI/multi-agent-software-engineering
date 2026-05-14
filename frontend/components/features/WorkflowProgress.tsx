"use client";

import { motion } from "framer-motion";
import { Check, Loader2, Circle, AlertCircle } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn, getStatusColor, getStatusGlow } from "@/lib/utils";

const stepIcons = {
  completed: Check,
  "in-progress": Loader2,
  pending: Circle,
  error: AlertCircle,
};

export default function WorkflowProgress() {
  const { workflowSteps, isRunning } = useAppStore();

  return (
    <div className="rounded-2xl bg-background-card border border-white/10 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-text-primary">Workflow Progress</h3>
        {isRunning && (
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-2 text-xs text-accent-primary"
          >
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            Processing...
          </motion.div>
        )}
      </div>

      <div className="relative">
        <div className="absolute top-5 left-5 right-5 h-0.5 bg-background-secondary">
          <motion.div
            className="h-full bg-gradient-to-r from-accent-primary to-accent-secondary"
            initial={{ width: "0%" }}
            animate={{
              width: `${(workflowSteps.filter((s) => s.status === "completed" || s.status === "in-progress").length / workflowSteps.length) * 100}%`,
            }}
            transition={{ duration: 0.5 }}
          />
        </div>

        <div className="relative flex justify-between">
          {workflowSteps.map((step, index) => {
            const Icon = stepIcons[step.status];
            const isCompleted = step.status === "completed";
            const isInProgress = step.status === "in-progress";

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center gap-2"
              >
                <motion.div
                  animate={isInProgress ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 relative z-10",
                    isCompleted
                      ? "bg-accent-primary border-accent-primary text-white"
                      : isInProgress
                      ? "bg-background-card border-accent-warning text-accent-warning"
                      : "bg-background-card border-background-secondary text-text-secondary"
                  )}
                >
                  <Icon className={cn("w-5 h-5", isInProgress && "animate-spin")} />

                  {isInProgress && (
                    <motion.div
                      className={cn(
                        "absolute inset-0 rounded-full border-2 border-accent-warning",
                        getStatusGlow("in-progress")
                      )}
                      animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </motion.div>

                <span className={cn(
                  "text-xs font-medium",
                  isCompleted ? "text-accent-primary" : isInProgress ? "text-accent-warning" : "text-text-secondary"
                )}>
                  {step.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}