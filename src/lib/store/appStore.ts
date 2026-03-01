import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import type {
  AgentCategory,
  AgentTier,
  ContractDraft,
  SortOption,
} from "@/lib/types";

export type ActiveModal =
  | "hire_agent"
  | "create_agent"
  | "post_job"
  | "apply_agent"
  | null;

export interface AgentFilters {
  category: AgentCategory | "All";
  tier: AgentTier | "All";
  sortBy: SortOption;
  search: string;
}

export interface JobFilters {
  category: AgentCategory | "All";
  budgetRange: [number, number];
  priority: string;
}

export interface AppStore {
  sidebarCollapsed: boolean;
  activeModal: ActiveModal;
  commandPaletteOpen: boolean;
  notificationDrawerOpen: boolean;
  selectedAgentId: string | null;
  selectedJobId: string | null;
  agentFilters: AgentFilters;
  jobFilters: JobFilters;
  currentUserId: string;
  hireFlowStep: 1 | 2 | 3 | 4;
  hireFlowData: Partial<ContractDraft>;
  setSidebarCollapsed: (value: boolean) => void;
  setActiveModal: (value: ActiveModal) => void;
  setCommandPaletteOpen: (value: boolean) => void;
  setNotificationDrawerOpen: (value: boolean) => void;
  setSelectedAgentId: (value: string | null) => void;
  setSelectedJobId: (value: string | null) => void;
  setAgentFilters: (value: Partial<AgentFilters> | ((prev: AgentFilters) => AgentFilters)) => void;
  setJobFilters: (value: Partial<JobFilters> | ((prev: JobFilters) => JobFilters)) => void;
  setCurrentUserId: (value: string) => void;
  setHireFlowStep: (value: 1 | 2 | 3 | 4) => void;
  setHireFlowData: (value: Partial<ContractDraft> | ((prev: Partial<ContractDraft>) => Partial<ContractDraft>)) => void;
}

const defaultAgentFilters: AgentFilters = {
  category: "All",
  tier: "All",
  sortBy: "newest",
  search: "",
};

const defaultJobFilters: JobFilters = {
  category: "All",
  budgetRange: [0, 100000],
  priority: "",
};

export const useAppStore = create<AppStore>()(
  immer((set) => ({
    sidebarCollapsed: false,
    activeModal: null,
    commandPaletteOpen: false,
    notificationDrawerOpen: false,
    selectedAgentId: null,
    selectedJobId: null,
    agentFilters: defaultAgentFilters,
    jobFilters: defaultJobFilters,
    currentUserId: "",
    hireFlowStep: 1,
    hireFlowData: {},

    setSidebarCollapsed: (value) =>
      set((s) => {
        s.sidebarCollapsed = value;
      }),

    setActiveModal: (value) =>
      set((s) => {
        s.activeModal = value;
      }),

    setCommandPaletteOpen: (value) =>
      set((s) => {
        s.commandPaletteOpen = value;
      }),

    setNotificationDrawerOpen: (value) =>
      set((s) => {
        s.notificationDrawerOpen = value;
      }),

    setSelectedAgentId: (value) =>
      set((s) => {
        s.selectedAgentId = value;
      }),

    setSelectedJobId: (value) =>
      set((s) => {
        s.selectedJobId = value;
      }),

    setAgentFilters: (value) =>
      set((s) => {
        s.agentFilters =
          typeof value === "function" ? value(s.agentFilters) : { ...s.agentFilters, ...value };
      }),

    setJobFilters: (value) =>
      set((s) => {
        s.jobFilters =
          typeof value === "function" ? value(s.jobFilters) : { ...s.jobFilters, ...value };
      }),

    setCurrentUserId: (value) =>
      set((s) => {
        s.currentUserId = value;
      }),

    setHireFlowStep: (value) =>
      set((s) => {
        s.hireFlowStep = value;
      }),

    setHireFlowData: (value) =>
      set((s) => {
        s.hireFlowData =
          typeof value === "function" ? value(s.hireFlowData) : { ...s.hireFlowData, ...value };
      }),
  }))
);
