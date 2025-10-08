import React from "react";
import { Routes, Route, Navigate, Link, useLocation } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import NewProcess from "./pages/NewProcess";
import AddRule from "./pages/AddRule";

function Header() {
  const location = useLocation();
  return React.createElement(
    "header",
    { className: "container" },
    React.createElement(
      "nav",
      {
        className:
          "nav bg-white shadow-md rounded-lg p-4 mb-6 border border-gray-200",
      },
      React.createElement(
        Link,
        {
          to: "/",
          className:
            location.pathname === "/"
              ? "active bg-blue-600 text-white px-4 py-2 rounded-md"
              : "text-gray-600 hover:text-blue-600 px-4 py-2 rounded-md hover:bg-blue-50",
        },
        "Dashboard"
      ),
      React.createElement(
        Link,
        {
          to: "/process/new",
          className: location.pathname.startsWith("/process")
            ? "active bg-blue-600 text-white px-4 py-2 rounded-md"
            : "text-gray-600 hover:text-blue-600 px-4 py-2 rounded-md hover:bg-blue-50",
        },
        "Add Approval Process"
      )
    )
  );
}

export default function App() {
  return React.createElement(
    "div",
    null,
    React.createElement(Header, null),
    React.createElement(
      "main",
      {
        className: "container bg-white min-h-screen",
      },
      React.createElement(
        Routes,
        null,
        React.createElement(Route, {
          path: "/",
          element: React.createElement(Dashboard, null),
        }),
        React.createElement(Route, {
          path: "/process/new",
          element: React.createElement(NewProcess, null),
        }),
        React.createElement(Route, {
          path: "/process/new/rule",
          element: React.createElement(AddRule, null),
        }),
        React.createElement(Route, {
          path: "*",
          element: React.createElement(Navigate, { to: "/", replace: true }),
        })
      )
    )
  );
}
