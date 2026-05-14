"use client";

import { motion } from "framer-motion";
import { Play, Square, Wifi, WifiOff, Cpu, ChevronDown } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function Header() {
  const {
    currentProject,
    isRunning,
    isConnected,
    selectedModel,
    setIsRunning,
  } = useAppStore();

  return (
    <header className="h-16 glass-panel border-b border-white/5 px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Left: Project Info */}
      <div className="flex items-center gap-4">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">
            {currentProject?.name || "New Project"}
          </h2>
          <p className="text-xs text-text-secondary">
            {currentProject?.description || "Describe your software requirements..."}
          </p>
        </div>
      </div>

      {/* Center: Model & Status */}
      <div className="flex items-center gap-6">
        {/* Connection Status */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-background-card border border-white/5">
          <motion.div
            animate={isConnected ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {isConnected ? (
              <Wifi className="w-4 h-4 text-accent-success" />
            ) : (
              <WifiOff className="w-4 h-4 text-accent-error" />
            )}
          </motion.div>
          <span className={cn(
            "text-xs font-medium",
            isConnected ? "text-accent-success" : "text-accent-error"
          )}>
            {isConnected ? "Connected" : "Disconnected"}
          </span>
        </div>

        {/* Active Model */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-background-card border border-white/5">
          <Cpu className="w-4 h-4 text-accent-primary" />
          <span className="text-xs font-medium text-text-primary capitalize">
            {selectedModel}
          </span>
          <ChevronDown className="w-3 h-3 text-text-secondary" />
        </div>
      </div>

      {/* Right: Run Controls */}
      <div className="flex items-center gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsRunning(!isRunning)}
          className={cn(
            "flex items-center gap-2 px-5 py-2 rounded-lg font-medium text-sm transition-all duration-200",
            isRunning
              ? "bg-accent-error/10 text-accent-error border border-accent-error/20 hover:bg-accent-error/20"
              : "bg-accent-primary text-white shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)]"
          )}
        >
          {isRunning ? (
            <>
              <Square className="w-4 h-4" />
              Stop
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              Run Agents
            </>
          )}
        </motion.button>
      </div>
    </header>
  );
}