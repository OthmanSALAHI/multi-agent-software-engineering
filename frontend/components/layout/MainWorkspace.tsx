"use client";

import { motion } from "framer-motion";
import PromptInput from "../features/PromptInput";
import LiveTerminal from "../features/LiveTerminal";
import WorkflowProgress from "../features/WorkflowProgress";
import CodeEditor from "../features/CodeEditor";

export default function MainWorkspace() {
  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Prompt Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <PromptInput />
        </motion.div>

        {/* Workflow Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <WorkflowProgress />
        </motion.div>

        {/* Live Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex-1 min-h-[300px]"
        >
          <LiveTerminal />
        </motion.div>

        {/* Code Editor */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="min-h-[400px]"
        >
          <CodeEditor />
        </motion.div>
      </div>
    </div>
  );
}