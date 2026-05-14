"use client";

import { motion } from "framer-motion";
import AgentStatus from "../features/AgentStatus";
import MemoryPanel from "../features/MemoryPanel";
import ExecutionTimeline from "../features/ExecutionTimeline";

export default function RightPanel() {
  return (
    <motion.aside
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="w-[340px] flex-shrink-0 glass-panel border-l border-white/5 overflow-y-auto hidden lg:block"
    >
      <div className="p-4 space-y-4">
        <AgentStatus />
        <MemoryPanel />
        <ExecutionTimeline />
      </div>
    </motion.aside>
  );
}