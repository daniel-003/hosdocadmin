import React from "react";
import Sidebar from "../components/Sidebar"; // Your existing sidebar
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ flex: 1, overflowY: "auto", height: "100vh" }}>
        <Outlet /> {/* Right side content will load here */}
      </div>
    </div>
  );
}
