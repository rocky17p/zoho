import { create } from "zustand";
import {
  getStoredProcesses,
  setStoredProcesses,
  seedIfEmpty,
  uid,
  setLastCreatedProcessId,
  getLastCreatedProcessId,
} from "./storage";

const HARDCODED = [
  {
    id: "seed-1",
    name: "Leave Approval",
    description: "Standard leave request approval with manager and HR.",
    createdAt: new Date().toISOString(),
    status: "active",
    automationOn: true,
    rules: [
      {
        id: "r-1",
        criteria: "Days > 3",
        approvers: ["Manager"],
        onApprove: "Email HR",
        onReject: "Notify Employee",
      },
    ],
  },
  {
    id: "seed-2",
    name: "Expense Approval",
    description: "Approval for expenses based on amount thresholds.",
    createdAt: new Date().toISOString(),
    status: "active",
    automationOn: false,
    rules: [
      {
        id: "r-2",
        criteria: "Amount > 1000",
        approvers: ["Finance"],
        onApprove: "Reimburse",
        onReject: "Request Clarification",
      },
    ],
  },
];

seedIfEmpty(HARDCODED);

export const useProcesses = create((set, get) => ({
  processes: getStoredProcesses(),
  addProcess: (partial) => {
    const next = {
      id: uid(),
      createdAt: new Date().toISOString(),
      status: "draft",
      automationOn: false,
      rules: [],
      ...partial,
    };
    const list = [next, ...get().processes];
    set({ processes: list });
    setStoredProcesses(list);
    setLastCreatedProcessId(next.id);
    return next;
  },
  getLastCreatedProcessId: () => getLastCreatedProcessId(),
  addRuleToProcess: (processId, rule) => {
    const list = get().processes.map((p) =>
      p.id === processId
        ? { ...p, rules: [...(p.rules || []), { id: uid(), ...rule }] }
        : p
    );
    set({ processes: list });
    setStoredProcesses(list);
  },
  toggleAutomation: (processId) => {
    const list = get().processes.map((p) => {
      if (p.id !== processId) return p;
      const nextAutomation = !p.automationOn;
      return {
        ...p,
        automationOn: nextAutomation,
        status: nextAutomation ? "active" : "inactive",
      };
    });
    set({ processes: list });
    setStoredProcesses(list);
  },
}));
