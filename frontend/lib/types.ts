export interface Agent {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: "active" | "idle" | "completed" | "error";
  currentTask: string;
  progress: number;
}

export interface WorkflowStep {
  id: string;
  label: string;
  status: "pending" | "in-progress" | "completed" | "error";
  timestamp?: string;
  details?: string;
}

export interface TerminalMessage {
  id: string;
  agent: string;
  message: string;
  timestamp: string;
  type: "info" | "success" | "warning" | "error";
}

export interface MemoryItem {
  id: string;
  category: string;
  content: string;
  confidence: number;
  timestamp: string;
}

export interface TimelineEvent {
  id: string;
  time: string;
  event: string;
  agent: string;
  type: "milestone" | "action" | "warning" | "error";
}

export interface ProjectFile {
  id: string;
  name: string;
  path: string;
  language: string;
  content: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: "planning" | "coding" | "reviewing" | "testing" | "completed";
  createdAt: string;
  updatedAt: string;
}

export type ModelType =
  | "openai/gpt-4o"
  | "openai/gpt-4.1-mini"
  | "meta/Llama-3.3-70B-Instruct"
  | "mistral-ai/Mistral-large"
  | "anthropic/claude-3.5-sonnet"
  | "custom";
export type AgentMode = "auto" | "collaborative" | "sequential";