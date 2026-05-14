"use client";

import { useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Trash2 } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const typeColors: Record<string, string> = {
  info: "text-accent-primary",
  success: "text-accent-success",
  warning: "text-accent-warning",
  error: "text-accent-error",
};

export default function LiveTerminal() {
  const terminalRef = useRef<HTMLDivElement>(null);
  const { terminalMessages, addTerminalMessage } = useAppStore();

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [terminalMessages]);

  useEffect(() => {
    if (terminalMessages.length === 0) {
      const demoMessages = [
        { agent: "System", message: "AI Software Engineer Team initialized", type: "info" as const },
        { agent: "Planner", message: "Architecture engine ready", type: "success" as const },
        { agent: "Coder", message: "Code generation models loaded", type: "success" as const },
        { agent: "Reviewer", message: "Security scanner active", type: "info" as const },
        { agent: "Tester", message: "Test framework initialized", type: "info" as const },
      ];

      demoMessages.forEach((msg, i) => {
        setTimeout(() => {
          addTerminalMessage({
            id: `demo-${i}`,
            ...msg,
            timestamp: new Date().toISOString(),
          });
        }, i * 300);
      });
    }
  }, []);

  return (
    <div className="rounded-2xl bg-[#0D1117] border border-white/10 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-[#161B22]">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-accent-primary" />
          <span className="text-sm font-medium text-text-primary">Live Terminal</span>
          <motion.div
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-2 h-2 rounded-full bg-accent-success"
          />
        </div>

        <button
          onClick={() => useAppStore.setState({ terminalMessages: [] })}
          className="p-1.5 rounded-md hover:bg-white/5 text-text-secondary hover:text-accent-error transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      <div
        ref={terminalRef}
        className="h-64 overflow-y-auto p-4 space-y-1 font-mono text-sm"
      >
        <AnimatePresence initial={false}>
          {terminalMessages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-start gap-2"
            >
              <span className="text-text-secondary/40 text-xs mt-0.5">
                {new Date(msg.timestamp).toLocaleTimeString()}
              </span>
              <span className={cn("font-semibold text-xs mt-0.5", typeColors[msg.type])}>
                [{msg.agent}]
              </span>
              <span className="text-text-primary/80">{msg.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>

        <motion.div
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className="w-2.5 h-4 bg-accent-primary inline-block ml-1"
        />
      </div>
    </div>
  );
}