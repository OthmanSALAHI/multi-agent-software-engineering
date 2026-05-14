"use client";

import { motion } from "framer-motion";
import { Brain, Zap, Database, Shield, Sparkles } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const categoryIcons: Record<string, React.ReactNode> = {
  framework: <Zap className="w-3.5 h-3.5" />,
  database: <Database className="w-3.5 h-3.5" />,
  security: <Shield className="w-3.5 h-3.5" />,
  default: <Sparkles className="w-3.5 h-3.5" />,
};

const categoryColors: Record<string, string> = {
  framework: "text-accent-warning bg-accent-warning/10",
  database: "text-accent-primary bg-accent-primary/10",
  security: "text-accent-success bg-accent-success/10",
  default: "text-accent-secondary bg-accent-secondary/10",
};

const demoMemory = [
  { id: "1", category: "framework", content: "Flask selected as web framework", confidence: 0.95, timestamp: "12:01" },
  { id: "2", category: "database", content: "PostgreSQL configured for data layer", confidence: 0.92, timestamp: "12:02" },
  { id: "3", category: "security", content: "JWT authentication enabled", confidence: 0.98, timestamp: "12:03" },
  { id: "4", category: "default", content: "RESTful API architecture pattern", confidence: 0.88, timestamp: "12:04" },
];

export default function MemoryPanel() {
  const { memoryItems } = useAppStore();
  const items = memoryItems.length > 0 ? memoryItems : demoMemory;

  return (
    <div className="rounded-xl bg-background-card border border-white/10 p-4">
      <h3 className="text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
        <Brain className="w-4 h-4 text-accent-secondary" />
        AI Memory
      </h3>

      <div className="space-y-2">
        {items.map((item, index) => {
          const icon = categoryIcons[item.category] || categoryIcons.default;
          const colorClass = categoryColors[item.category] || categoryColors.default;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="group p-2.5 rounded-lg bg-background-secondary/30 border border-white/5 hover:border-white/10 transition-all cursor-pointer"
            >
              <div className="flex items-start gap-2.5">
                <div className={cn("p-1.5 rounded-md flex-shrink-0", colorClass)}>
                  {icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-text-primary leading-relaxed">{item.content}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="flex-1 h-1 bg-background-card rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(item.confidence || 0.5) * 100}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className={cn(
                          "h-full rounded-full",
                          (item.confidence || 0) > 0.9 ? "bg-accent-success" :
                          (item.confidence || 0) > 0.7 ? "bg-accent-warning" : "bg-accent-error"
                        )}
                      />
                    </div>
                    <span className="text-[10px] text-text-secondary">
                      {Math.round((item.confidence || 0) * 100)}%
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}