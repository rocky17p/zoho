import React from "react";
import { Link } from "react-router-dom";
import { useProcesses } from "../components/store/useProcesses";

export default function Dashboard() {
  const processes = useProcesses((s) => s.processes);
  const toggleAutomation = useProcesses((s) => s.toggleAutomation);

  return React.createElement(
    "section",
    { className: "p-6 bg-white" },
    React.createElement(
      "div",
      { className: "between mb-6" },
      React.createElement(
        "h2",
        { className: "text-2xl font-bold text-black" },
        "Approval Processes"
      ),
      React.createElement(
        Link,
        {
          className:
            "btn bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition-all duration-200",
          to: "/process/new",
        },
        "Add Approval Process"
      )
    ),
    processes.length === 0
      ? React.createElement(
          "p",
          { className: "text-black text-center py-8 text-lg" },
          "No processes yet."
        )
      : React.createElement(
          "div",
          {
            className:
              "bg-white border border-gray-200 rounded-lg overflow-hidden",
          },
          React.createElement(
            "table",
            { className: "w-full" },
            React.createElement(
              "thead",
              { className: "bg-gray-50 border-b border-gray-200" },
              React.createElement(
                "tr",
                null,
                React.createElement(
                  "th",
                  {
                    className:
                      "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider",
                  },
                  "Process Name"
                ),
                React.createElement(
                  "th",
                  {
                    className:
                      "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider",
                  },
                  "Module"
                ),
                React.createElement(
                  "th",
                  {
                    className:
                      "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider",
                  },
                  "Execute On"
                ),
                React.createElement(
                  "th",
                  {
                    className:
                      "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider",
                  },
                  "Rules"
                ),
                React.createElement(
                  "th",
                  {
                    className:
                      "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider",
                  },
                  "Status"
                )
              )
            ),
            React.createElement(
              "tbody",
              { className: "bg-white divide-y divide-gray-200" },
              processes.map((p, index) =>
                React.createElement(
                  "tr",
                  {
                    key: p.id,
                    className: index % 2 === 0 ? "bg-white" : "bg-gray-50",
                  },
                  React.createElement(
                    "td",
                    { className: "px-6 py-4 whitespace-nowrap" },
                    React.createElement(
                      "span",
                      {
                        className:
                          "text-blue-600 hover:text-blue-800 cursor-pointer font-medium",
                      },
                      p.name
                    )
                  ),
                  React.createElement(
                    "td",
                    {
                      className:
                        "px-6 py-4 whitespace-nowrap text-sm text-gray-900",
                    },
                    "Purchase Orders"
                  ),
                  React.createElement(
                    "td",
                    {
                      className:
                        "px-6 py-4 whitespace-nowrap text-sm text-gray-900",
                    },
                    "Create"
                  ),
                  React.createElement(
                    "td",
                    {
                      className:
                        "px-6 py-4 whitespace-nowrap text-sm text-gray-900",
                    },
                    p.rules?.length || 0
                  ),
                  React.createElement(
                    "td",
                    { className: "px-6 py-4 whitespace-nowrap" },
                    React.createElement(
                      "label",
                      { className: "switch" },
                      React.createElement("input", {
                        type: "checkbox",
                        checked: !!p.automationOn,
                        onChange: () => toggleAutomation(p.id),
                      }),
                      React.createElement("span", { className: "slider" })
                    )
                  )
                )
              )
            )
          )
        )
  );
}
