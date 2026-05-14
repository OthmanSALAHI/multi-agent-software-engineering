"use client";

import { motion } from "framer-motion";
import { Bot, CheckCircle2, AlertCircle, Clock } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn, getStatusColor, getStatusGlow } from "@/lib/utils";

const statusConfig = {
  active: { icon: Bot, label: "Active", color: "text-accent-success" },
  idle: { icon: Clock, label: "Idle", color: "text-text-secondary" },
  completed: { icon: CheckCircle2, label: "Done", color: "text-accent-primary" },
  error: { icon: AlertCircle, label: "Error", color: "text-accent-error" },
};

export default function AgentStatus() {
  const { agents } = useAppStore();

  return (
    <div className="rounded-xl bg-background-card border border-white/10 p-4">
      <h3 className="text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
        <Bot className="w-4 h-4 text-accent-primary" />
        Agent Status
      </h3>

      <div className="space-y-3">
        {agents.map((agent, index) => {
          const config = statusConfig[agent.status];
          const StatusIcon = config.icon;

          return (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-3 p-2.5 rounded-lg bg-background-secondary/50 border border-white/5 hover:border-white/10 transition-all group"
            >
              <div className={cn(
                "w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold transition-all",
                agent.status === "active" ? "bg-accent-success/10 text-accent-success" : "bg-background-card text-text-secondary"
              )}>
                {agent.avatar}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-text-primary">{agent.name}</span>
                  <div className={cn("flex items-center gap-1", config.color)}>
                    <StatusIcon className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-medium">{config.label}</span>
                  </div>
                </div>
                <p className="text-xs text-text-secondary truncate mt-0.5">{agent.currentTask}</p>
              </div>

              <motion.div
                animate={agent.status === "active" ? { scale: [1, 1.3, 1] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
                className={cn(
                  "w-2 h-2 rounded-full flex-shrink-0",
                  getStatusColor(agent.status),
                  getStatusGlow(agent.status)
                )}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}