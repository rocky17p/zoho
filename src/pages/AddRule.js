import React, { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useProcesses } from "../components/store/useProcesses";

export default function AddRule() {
  const location = useLocation();
  const navigate = useNavigate();
  const addRuleToProcess = useProcesses((s) => s.addRuleToProcess);
  const getLastCreatedProcessId = useProcesses(
    (s) => s.getLastCreatedProcessId
  );

  const processId = location.state?.processId || getLastCreatedProcessId();

  const [criteria, setCriteria] = useState("");
  const [approver, setApprover] = useState("");
  const [onApprove, setOnApprove] = useState("");
  const [onReject, setOnReject] = useState("");

  const errors = useMemo(() => {
    const e = {};
    if (!processId) e.process = "Missing process context";
    if (!criteria.trim()) e.criteria = "Criteria is required";
    if (!approver) e.approvers = "Approver is required";
    if (!onApprove.trim()) e.onApprove = "Approval action is required";
    if (!onReject.trim()) e.onReject = "Rejection action is required";
    return e;
  }, [processId, criteria, approver, onApprove, onReject]);

  function handleAddRule(e) {
    e.preventDefault();
    if (Object.keys(errors).length) return;
    addRuleToProcess(processId, {
      criteria: criteria.trim(),
      approvers: [approver],
      onApprove: onApprove.trim(),
      onReject: onReject.trim(),
    });
    setCriteria("");
    setApprover("");
    setOnApprove("");
    setOnReject("");
  }

  return React.createElement(
    "section",
    null,
    React.createElement("h2", null, "Add Rule"),
    errors.process &&
      React.createElement(
        "p",
        { className: "error" },
        `${errors.process} — please create a process first.`
      ),
    React.createElement(
      "form",
      { className: "form", onSubmit: handleAddRule, noValidate: true },
      React.createElement(
        "label",
        null,
        React.createElement("span", null, "Rule Criteria"),
        React.createElement("input", {
          value: criteria,
          onChange: (e) => setCriteria(e.target.value),
          placeholder: "e.g., Amount > 1000",
        }),
        errors.criteria &&
          React.createElement("em", { className: "error" }, errors.criteria)
      ),
      React.createElement(
        "label",
        null,
        React.createElement("span", null, "Approver"),
        React.createElement(
          "select",
          { value: approver, onChange: (e) => setApprover(e.target.value) },
          React.createElement("option", { value: "" }, "Select..."),
          React.createElement("option", { value: "Client" }, "Client"),
          React.createElement("option", { value: "User" }, "User"),
          React.createElement("option", { value: "Manager" }, "Manager"),
          React.createElement("option", { value: "Director" }, "Director"),
          React.createElement("option", { value: "Finance" }, "Finance"),
          React.createElement("option", { value: "HR" }, "HR")
        ),
        errors.approvers &&
          React.createElement("em", { className: "error" }, errors.approvers)
      ),
      React.createElement(
        "label",
        null,
        React.createElement("span", null, "On Approve (UI action)"),
        React.createElement("input", {
          value: onApprove,
          onChange: (e) => setOnApprove(e.target.value),
          placeholder: "e.g., Email HR",
        }),
        errors.onApprove &&
          React.createElement("em", { className: "error" }, errors.onApprove)
      ),
      React.createElement(
        "label",
        null,
        React.createElement("span", null, "On Reject (UI action)"),
        React.createElement("input", {
          value: onReject,
          onChange: (e) => setOnReject(e.target.value),
          placeholder: "e.g., Notify Employee",
        }),
        errors.onReject &&
          React.createElement("em", { className: "error" }, errors.onReject)
      ),
      React.createElement(
        "div",
        { className: "actions" },
        React.createElement(
          Link,
          { className: "btn ghost", to: "/process/new" },
          "Back"
        ),
        React.createElement(
          "button",
          {
            className: "btn",
            type: "submit",
            disabled: Object.keys(errors).length > 0,
          },
          "Save Rule"
        ),
        React.createElement(
          Link,
          { className: "btn ghost", to: "/process/new/rule" },
          "Add Another Rule"
        ),
        React.createElement(Link, { className: "btn", to: "/" }, "Done")
      )
    )
  );
}
