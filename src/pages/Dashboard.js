import React from "react";
import { Link } from "react-router-dom";
import { useProcesses } from "../components/store/useProcesses";

export default function Dashboard() {
  const processes = useProcesses((s) => s.processes);
  const toggleAutomation = useProcesses((s) => s.toggleAutomation);

  return React.createElement(
    "section",
    null,
    React.createElement(
      "div",
      { className: "between" },
      React.createElement("h2", null, "Approval Processes"),
      React.createElement(
        Link,
        { className: "btn", to: "/process/new" },
        "Add Approval Process"
      )
    ),
    processes.length === 0
      ? React.createElement("p", null, "No processes yet.")
      : React.createElement(
          "div",
          { className: "grid" },
          processes.map((p) =>
            React.createElement(
              "article",
              { key: p.id, className: "card" },
              React.createElement(
                "header",
                { className: "card-header" },
                React.createElement("h3", null, p.name),
                React.createElement(
                  "span",
                  { className: `badge ${p.status}` },
                  p.status
                )
              ),
              React.createElement("p", null, p.description),
              React.createElement(
                "div",
                { className: "muted" },
                `Rules: ${p.rules?.length || 0}`
              ),
              React.createElement(
                "div",
                { className: "toggle-row" },
                React.createElement(
                  "label",
                  { className: "switch" },
                  React.createElement("input", {
                    type: "checkbox",
                    checked: !!p.automationOn,
                    onChange: () => toggleAutomation(p.id),
                  }),
                  React.createElement("span", { className: "slider" })
                ),
                React.createElement(
                  "small",
                  { className: "muted" },
                  `Automation ${p.automationOn ? "On" : "Off"}`
                )
              ),
              React.createElement(
                "footer",
                { className: "card-footer" },
                React.createElement(
                  "small",
                  null,
                  `Created: ${new Date(p.createdAt).toLocaleString()}`
                )
              )
            )
          )
        )
  );
}
