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
      { className: "nav" },
      React.createElement(
        Link,
        { to: "/", className: location.pathname === "/" ? "active" : "" },
        "Dashboard"
      ),
      React.createElement(
        Link,
        {
          to: "/process/new",
          className: location.pathname.startsWith("/process") ? "active" : "",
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
      { className: "container" },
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
