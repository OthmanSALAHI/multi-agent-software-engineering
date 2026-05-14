"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Thermometer, Users, Sparkles, ChevronDown } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const models = [
  { id: "openai/gpt-4o", label: "GPT-4o", icon: "🧠", hint: "Balanced reasoning" },
  { id: "openai/gpt-4.1-mini", label: "GPT-4.1 Mini", icon: "⚡", hint: "Fast and sharp" },
  { id: "meta/Llama-3.3-70B-Instruct", label: "Llama 3.3", icon: "🦙", hint: "Open-weight creativity" },
  { id: "mistral-ai/Mistral-large", label: "Mistral Large", icon: "🌪️", hint: "Structured output" },
  { id: "anthropic/claude-3.5-sonnet", label: "Claude 3.5 Sonnet", icon: "🎨", hint: "Creative synthesis" },
  { id: "custom", label: "Custom", icon: "⚙️", hint: "Type any GitHub Models ID" },
] as const;

const modes = [
  { id: "auto", label: "Auto", desc: "Agents decide workflow" },
  { id: "collaborative", label: "Collaborative", desc: "Parallel execution" },
  { id: "sequential", label: "Sequential", desc: "Step-by-step" },
] as const;

export default function PromptInput() {
  const [prompt, setPrompt] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [customModelId, setCustomModelId] = useState("openai/gpt-4o");
  const {
    selectedModel,
    temperature,
    agentMode,
    isRunning,
    setSelectedModel,
    setTemperature,
    setAgentMode,
    setIsRunning,
    addTerminalMessage,
    updateAgentStatus,
    updateWorkflowStep,
    addTimelineEvent,
    addFile,
  } = useAppStore();

  const stripCodeFence = (value: string) =>
    value
      .replace(/^```[a-zA-Z0-9_-]*\n/, "")
      .replace(/\n```$/, "")
      .trim();

  const handleSubmit = async () => {
    if (!prompt.trim() || isRunning) return;

    setIsRunning(true);

    useAppStore.setState({
      terminalMessages: [],
      timelineEvents: [],
      files: [],
      workflowSteps: [
        { id: "planning", label: "Planning", status: "pending" },
        { id: "coding", label: "Coding", status: "pending" },
        { id: "reviewing", label: "Reviewing", status: "pending" },
        { id: "testing", label: "Testing", status: "pending" },
        { id: "documentation", label: "Documentation", status: "pending" },
      ],
      agents: [
        {
          id: "planner",
          name: "Planner",
          role: "Architecture Designer",
          avatar: "P",
          status: "idle",
          currentTask: "Waiting for task...",
          progress: 0,
        },
        {
          id: "coder",
          name: "Coder",
          role: "Full-Stack Developer",
          avatar: "C",
          status: "idle",
          currentTask: "Waiting for task...",
          progress: 0,
        },
        {
          id: "reviewer",
          name: "Reviewer",
          role: "Code Reviewer",
          avatar: "R",
          status: "idle",
          currentTask: "Waiting for task...",
          progress: 0,
        },
        {
          id: "tester",
          name: "Tester",
          role: "QA Engineer",
          avatar: "T",
          status: "idle",
          currentTask: "Waiting for task...",
          progress: 0,
        },
      ],
    });

    addTerminalMessage({
      id: Date.now().toString(),
      agent: "System",
      message: `Starting new project: "${prompt}"`,
      timestamp: new Date().toISOString(),
      type: "info",
    });

    const startStep = (agent: "planner" | "coder" | "reviewer" | "tester", step: "planning" | "coding" | "reviewing" | "testing", task: string) => {
      updateAgentStatus(agent, "active", task);
      updateWorkflowStep(step, "in-progress");
      addTimelineEvent({
        id: `${Date.now()}-${agent}-start`,
        time: new Date().toLocaleTimeString(),
        event: task,
        agent: agent.charAt(0).toUpperCase() + agent.slice(1),
        type: "action",
      });
      addTerminalMessage({
        id: `${Date.now()}-${agent}-msg`,
        agent: agent.charAt(0).toUpperCase() + agent.slice(1),
        message: task,
        timestamp: new Date().toISOString(),
        type: "info",
      });
    };

    const completeStep = (agent: "planner" | "coder" | "reviewer" | "tester", step: "planning" | "coding" | "reviewing" | "testing", task: string) => {
      updateAgentStatus(agent, "completed", task);
      updateWorkflowStep(step, "completed");
      addTimelineEvent({
        id: `${Date.now()}-${agent}-done`,
        time: new Date().toLocaleTimeString(),
        event: task,
        agent: agent.charAt(0).toUpperCase() + agent.slice(1),
        type: "milestone",
      });
      addTerminalMessage({
        id: `${Date.now()}-${agent}-done-msg`,
        agent: agent.charAt(0).toUpperCase() + agent.slice(1),
        message: task,
        timestamp: new Date().toISOString(),
        type: "success",
      });
    };

    try {
      startStep("planner", "planning", "Planning started...");

      const selectedBackendModel = selectedModel === "custom" ? customModelId.trim() || "openai/gpt-4o" : selectedModel;

      const response = await fetch("/backend-api/run/stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, model: selectedBackendModel, temperature, mode: agentMode }),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.detail || body.error || "Backend request failed");
      }

      if (!response.body) {
        throw new Error("Streaming not supported in this browser");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      const handleEvent = (event: Record<string, unknown>) => {
        const eventType = event.event;

        if (eventType === "status") {
          const message = String(event.message || "Processing...");
          addTerminalMessage({
            id: `${Date.now()}-status`,
            agent: "System",
            message,
            timestamp: new Date().toISOString(),
            type: "info",
          });

          if (message.includes("Coder started")) {
            completeStep("planner", "planning", "Planning completed");
            startStep("coder", "coding", "Code generation started...");
          }
          if (message.includes("Reviewer started")) {
            completeStep("coder", "coding", "Code generation completed");
            startStep("reviewer", "reviewing", "Code review started...");
          }
          if (message.includes("Tester started")) {
            completeStep("reviewer", "reviewing", "Code review completed");
            startStep("tester", "testing", "Test generation started...");
          }
          return;
        }

        if (eventType === "plan") {
          const content = String(event.data || "");
          addFile({ id: "plan", name: "plan.md", path: "outputs/plan.md", language: "markdown", content });
          addTerminalMessage({
            id: `${Date.now()}-plan`,
            agent: "Planner",
            message: "Plan delivered to workspace.",
            timestamp: new Date().toISOString(),
            type: "success",
          });
          return;
        }

        if (eventType === "code") {
          const content = stripCodeFence(String(event.data || ""));
          addFile({ id: "code", name: "implementation.py", path: "outputs/implementation.py", language: "python", content });
          return;
        }

        if (eventType === "review") {
          const content = String(event.data || "");
          addFile({ id: "review", name: "review.md", path: "outputs/review.md", language: "markdown", content });
          return;
        }

        if (eventType === "tests") {
          const content = String(event.data || "");
          addFile({ id: "tests", name: "tests.md", path: "outputs/tests.md", language: "markdown", content });
          return;
        }

        if (eventType === "complete") {
          completeStep("tester", "testing", "Test generation completed");
          updateWorkflowStep("documentation", "completed");
          addTerminalMessage({
            id: `${Date.now()}-done`,
            agent: "System",
            message: "All tasks completed successfully!",
            timestamp: new Date().toISOString(),
            type: "success",
          });
          return;
        }

        if (eventType === "error") {
          throw new Error(String(event.detail || "Pipeline failed"));
        }
      };

      while (true) {
        const { value, done } = await reader.read();
        if (done) {
          break;
        }

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (!line.trim()) {
            continue;
          }
          handleEvent(JSON.parse(line));
        }
      }

      if (buffer.trim()) {
        handleEvent(JSON.parse(buffer));
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown execution error";
      addTerminalMessage({
        id: `${Date.now()}-error`,
        agent: "System",
        message: `Execution failed: ${message}`,
        timestamp: new Date().toISOString(),
        type: "error",
      });
      ["planner", "coder", "reviewer", "tester"].forEach((agentId) => {
        updateAgentStatus(agentId, "error", "Execution interrupted");
      });
    } finally {
      setIsRunning(false);
    }

    setPrompt("");
  };

  return (
    <div className="space-y-4">
      <div className="relative glow-border rounded-2xl">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe the software you want the AI team to build..."
          className={cn(
            "w-full h-32 bg-background-card border border-white/10 rounded-2xl p-4 pr-14",
            "text-text-primary placeholder:text-text-secondary/50",
            "focus:outline-none focus:border-accent-primary/50 resize-none",
            "transition-all duration-300"
          )}
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.metaKey) handleSubmit();
          }}
        />

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleSubmit}
          disabled={!prompt.trim() || isRunning}
          className={cn(
            "absolute bottom-4 right-4 w-10 h-10 rounded-xl flex items-center justify-center transition-all",
            prompt.trim() && !isRunning
              ? "bg-accent-primary text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]"
              : "bg-background-secondary text-text-secondary cursor-not-allowed"
          )}
        >
          <Send className="w-5 h-5" />
        </motion.button>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-background-card border border-white/10 text-xs text-text-secondary hover:text-text-primary transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Settings
          <ChevronDown className={cn("w-3 h-3 transition-transform", showSettings && "rotate-180")} />
        </button>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-background-card border border-white/10">
          <Thermometer className="w-3.5 h-3.5 text-accent-warning" />
          <span className="text-xs text-text-secondary">Temp: {temperature}</span>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-background-card border border-white/10">
          <Users className="w-3.5 h-3.5 text-accent-primary" />
          <span className="text-xs text-text-secondary capitalize">{agentMode}</span>
        </div>
      </div>

      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 rounded-xl bg-background-card border border-white/10 space-y-4">
              <div>
                <label className="text-xs font-medium text-text-secondary mb-2 block">Model</label>
                <div className="grid grid-cols-2 gap-2">
                  {models.map((model) => (
                    <button
                      key={model.id}
                      onClick={() => setSelectedModel(model.id)}
                      className={cn(
                        "flex items-center gap-2 px-3 py-2 rounded-lg text-xs transition-all text-left",
                        selectedModel === model.id
                          ? "bg-accent-primary/20 text-accent-primary border border-accent-primary/30"
                          : "bg-background-secondary text-text-secondary border border-white/5 hover:border-white/10"
                      )}
                    >
                      <span>{model.icon}</span>
                      <span className="flex flex-col items-start">
                        <span>{model.label}</span>
                        <span className="text-[10px] opacity-70">{model.hint}</span>
                      </span>
                    </button>
                  ))}
                </div>
                {selectedModel === "custom" && (
                  <div className="mt-3">
                    <label className="text-xs font-medium text-text-secondary mb-2 block">Custom GitHub Models ID</label>
                    <input
                      type="text"
                      value={customModelId}
                      onChange={(e) => setCustomModelId(e.target.value)}
                      placeholder="openai/gpt-4o or another GitHub Models ID"
                      className="w-full px-3 py-2 rounded-lg bg-background-secondary border border-white/10 text-xs text-text-primary"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="text-xs font-medium text-text-secondary mb-2 block">
                  Temperature: {temperature}
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-background-secondary rounded-full appearance-none cursor-pointer accent-accent-primary"
                />
                <div className="flex justify-between text-[10px] text-text-secondary mt-1">
                  <span>Precise</span>
                  <span>Creative</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-text-secondary mb-2 block">Agent Mode</label>
                <div className="space-y-2">
                  {modes.map((mode) => (
                    <button
                      key={mode.id}
                      onClick={() => setAgentMode(mode.id)}
                      className={cn(
                        "w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-all",
                        agentMode === mode.id
                          ? "bg-accent-primary/20 text-accent-primary border border-accent-primary/30"
                          : "bg-background-secondary text-text-secondary border border-white/5 hover:border-white/10"
                      )}
                    >
                      <span className="font-medium">{mode.label}</span>
                      <span className="text-text-secondary/60">{mode.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}