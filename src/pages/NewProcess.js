import React, { useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useProcesses } from "../components/store/useProcesses";

export default function NewProcess() {
  const addProcess = useProcesses((s) => s.addProcess);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [defaultApprover, setDefaultApprover] = useState("");

  const errors = useMemo(() => {
    const e = {};
    if (!name.trim()) e.name = "Name is required";
    if (!description.trim()) e.description = "Description is required";
    if (!defaultApprover) e.defaultApprover = "Select a default approver";
    return e;
  }, [name, description, defaultApprover]);

  function handleCreate(e) {
    e.preventDefault();
    if (Object.keys(errors).length) return;
    const created = addProcess({
      name: name.trim(),
      description: description.trim(),
      status: "active",
      defaultApprover,
    });
    navigate("/process/new/rule", { state: { processId: created.id } });
  }

  return React.createElement(
    "section",
    null,
    React.createElement("h2", null, "New Approval Process"),
    React.createElement(
      "form",
      { className: "form", onSubmit: handleCreate, noValidate: true },
      React.createElement(
        "label",
        null,
        React.createElement("span", null, "Name"),
        React.createElement("input", {
          value: name,
          onChange: (e) => setName(e.target.value),
          placeholder: "e.g., Travel Request",
        }),
        errors.name &&
          React.createElement("em", { className: "error" }, errors.name)
      ),
      React.createElement(
        "label",
        null,
        React.createElement("span", null, "Description"),
        React.createElement("textarea", {
          value: description,
          onChange: (e) => setDescription(e.target.value),
          placeholder: "Describe the process",
        }),
        errors.description &&
          React.createElement("em", { className: "error" }, errors.description)
      ),
      React.createElement(
        "label",
        null,
        React.createElement("span", null, "Default Approver"),
        React.createElement(
          "select",
          {
            value: defaultApprover,
            onChange: (e) => setDefaultApprover(e.target.value),
          },
          React.createElement("option", { value: "" }, "Select..."),
          React.createElement("option", { value: "Client" }, "Client"),
          React.createElement("option", { value: "User" }, "User"),
          React.createElement("option", { value: "Manager" }, "Manager"),
          React.createElement("option", { value: "Director" }, "Director"),
          React.createElement("option", { value: "Finance" }, "Finance"),
          React.createElement("option", { value: "HR" }, "HR")
        ),
        errors.defaultApprover &&
          React.createElement(
            "em",
            { className: "error" },
            errors.defaultApprover
          )
      ),
      React.createElement(
        "div",
        { className: "actions" },
        React.createElement(
          Link,
          { className: "btn ghost", to: "/" },
          "Cancel"
        ),
        React.createElement(
          "button",
          {
            className: "btn",
            type: "submit",
            disabled: Object.keys(errors).length > 0,
          },
          "Add Rule to this Process"
        )
      )
    )
  );
}
