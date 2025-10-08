import React, {
  createContext,
  useContext,
  useMemo,
  useState,
  useCallback,
} from "react";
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

const ProcessesContext = createContext(null);

export function ProcessesProvider({ children }) {
  const [processes, setProcesses] = useState(() => getStoredProcesses());

  const addProcess = useCallback(
    (partial) => {
      const next = {
        id: uid(),
        createdAt: new Date().toISOString(),
        status: "draft",
        automationOn: false,
        rules: [],
        ...partial,
      };
      const list = [next, ...processes];
      setProcesses(list);
      setStoredProcesses(list);
      setLastCreatedProcessId(next.id);
      return next;
    },
    [processes]
  );

  const addRuleToProcess = useCallback(
    (processId, rule) => {
      const list = processes.map((p) =>
        p.id === processId
          ? { ...p, rules: [...(p.rules || []), { id: uid(), ...rule }] }
          : p
      );
      setProcesses(list);
      setStoredProcesses(list);
    },
    [processes]
  );

  const toggleAutomation = useCallback(
    (processId) => {
      const list = processes.map((p) => {
        if (p.id !== processId) return p;
        const nextAutomation = !p.automationOn;
        return {
          ...p,
          automationOn: nextAutomation,
          status: nextAutomation ? "active" : "inactive",
        };
      });
      setProcesses(list);
      setStoredProcesses(list);
    },
    [processes]
  );

  const value = useMemo(
    () => ({
      processes,
      addProcess,
      addRuleToProcess,
      toggleAutomation,
      getLastCreatedProcessId,
    }),
    [processes, addProcess, addRuleToProcess, toggleAutomation]
  );

  return React.createElement(ProcessesContext.Provider, { value }, children);
}

export function useProcesses(selector) {
  const ctx = useContext(ProcessesContext);
  if (!ctx)
    throw new Error("useProcesses must be used within ProcessesProvider");
  return selector ? selector(ctx) : ctx;
}
