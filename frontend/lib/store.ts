import { create } from "zustand";
import {
  Agent,
  WorkflowStep,
  TerminalMessage,
  MemoryItem,
  TimelineEvent,
  ProjectFile,
  Project,
  ModelType,
  AgentMode,
} from "./types";

interface AppState {
  sidebarOpen: boolean;
  activeTab: string;
  activeFile: string | null;
  currentProject: Project | null;
  projects: Project[];
  agents: Agent[];
  workflowSteps: WorkflowStep[];
  terminalMessages: TerminalMessage[];
  memoryItems: MemoryItem[];
  timelineEvents: TimelineEvent[];
  files: ProjectFile[];
  selectedModel: ModelType;
  temperature: number;
  agentMode: AgentMode;
  isRunning: boolean;
  isConnected: boolean;

  toggleSidebar: () => void;
  setActiveTab: (tab: string) => void;
  setActiveFile: (fileId: string | null) => void;
  setCurrentProject: (project: Project | null) => void;
  addTerminalMessage: (message: TerminalMessage) => void;
  updateAgentStatus: (agentId: string, status: Agent["status"], task: string) => void;
  updateWorkflowStep: (stepId: string, status: WorkflowStep["status"]) => void;
  addMemoryItem: (item: MemoryItem) => void;
  addTimelineEvent: (event: TimelineEvent) => void;
  setSelectedModel: (model: ModelType) => void;
  setTemperature: (temp: number) => void;
  setAgentMode: (mode: AgentMode) => void;
  setIsRunning: (running: boolean) => void;
  setIsConnected: (connected: boolean) => void;
  addFile: (file: ProjectFile) => void;
  updateFileContent: (fileId: string, content: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  sidebarOpen: true,
  activeTab: "dashboard",
  activeFile: null,
  currentProject: null,
  projects: [],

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

  workflowSteps: [
    { id: "planning", label: "Planning", status: "pending" },
    { id: "coding", label: "Coding", status: "pending" },
    { id: "reviewing", label: "Reviewing", status: "pending" },
    { id: "testing", label: "Testing", status: "pending" },
    { id: "documentation", label: "Documentation", status: "pending" },
  ],

  terminalMessages: [],
  memoryItems: [],
  timelineEvents: [],
  files: [],

  selectedModel: "openai/gpt-4o",
  temperature: 0.7,
  agentMode: "collaborative",
  isRunning: false,
  isConnected: true,

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setActiveTab: (tab) => set({ activeTab: tab }),
  setActiveFile: (fileId) => set({ activeFile: fileId }),
  setCurrentProject: (project) => set({ currentProject: project }),

  addTerminalMessage: (message) =>
    set((state) => ({
      terminalMessages: [...state.terminalMessages.slice(-50), message],
    })),

  updateAgentStatus: (agentId, status, task) =>
    set((state) => ({
      agents: state.agents.map((a) =>
        a.id === agentId ? { ...a, status, currentTask: task } : a
      ),
    })),

  updateWorkflowStep: (stepId, status) =>
    set((state) => ({
      workflowSteps: state.workflowSteps.map((s) =>
        s.id === stepId ? { ...s, status } : s
      ),
    })),

  addMemoryItem: (item) =>
    set((state) => ({
      memoryItems: [item, ...state.memoryItems].slice(0, 20),
    })),

  addTimelineEvent: (event) =>
    set((state) => ({
      timelineEvents: [event, ...state.timelineEvents].slice(0, 50),
    })),

  setSelectedModel: (model) => set({ selectedModel: model }),
  setTemperature: (temp) => set({ temperature: temp }),
  setAgentMode: (mode) => set({ agentMode: mode }),
  setIsRunning: (running) => set({ isRunning: running }),
  setIsConnected: (connected) => set({ isConnected: connected }),

  addFile: (file) =>
    set((state) => ({
      files: [...state.files, file],
      activeFile: state.activeFile || file.id,
    })),

  updateFileContent: (fileId, content) =>
    set((state) => ({
      files: state.files.map((f) =>
        f.id === fileId ? { ...f, content } : f
      ),
    })),
}));