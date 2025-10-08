import React, {
  createContext,
  useContext,
  useMemo,
  useState,
  useCallback,
} from "react";
// Simple utility functions for temporary storage
function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function setLastCreatedProcessId(id) {
  // Store in sessionStorage for temporary persistence during session
  sessionStorage.setItem("approval_last_created", id || "");
}

function getLastCreatedProcessId() {
  return sessionStorage.getItem("approval_last_created") || "";
}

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

// No longer using localStorage for seeding

const ProcessesContext = createContext(null);

export function ProcessesProvider({ children }) {
  const [hardcodedProcesses] = useState(() => HARDCODED);
  const [tempProcesses, setTempProcesses] = useState([]);

  // Combine hardcoded and temporary processes
  const processes = useMemo(
    () => [...tempProcesses, ...hardcodedProcesses],
    [tempProcesses, hardcodedProcesses]
  );

  const addProcess = useCallback((partial) => {
    const next = {
      id: uid(),
      createdAt: new Date().toISOString(),
      status: "draft",
      automationOn: false,
      rules: [],
      ...partial,
    };
    setTempProcesses((prev) => [next, ...prev]);
    setLastCreatedProcessId(next.id);
    return next;
  }, []);

  const addRuleToProcess = useCallback((processId, rule) => {
    setTempProcesses((prev) =>
      prev.map((p) =>
        p.id === processId
          ? { ...p, rules: [...(p.rules || []), { id: uid(), ...rule }] }
          : p
      )
    );
  }, []);

  const toggleAutomation = useCallback((processId) => {
    setTempProcesses((prev) =>
      prev.map((p) => {
        if (p.id !== processId) return p;
        const nextAutomation = !p.automationOn;
        return {
          ...p,
          automationOn: nextAutomation,
          status: nextAutomation ? "active" : "inactive",
        };
      })
    );
  }, []);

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
