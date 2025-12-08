import React from "react";
import { Box, Typography, Avatar } from "@mui/material";
import { Link, useLocation } from "react-router-dom";

import {
  Dashboard as DashboardIcon,
  People,
  CalendarToday,
  MedicalServices,
  Settings,
} from "@mui/icons-material";

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { label: "Dashboard", icon: <DashboardIcon />, path: "/" },
    { label: "Patients", icon: <People />, path: "/patients" },
    { label: "Appointments", icon: <CalendarToday />, path: "/appointments" },
    { label: "Doctors", icon: <MedicalServices />, path: "/doctors" },
    { label: "Settings", icon: <Settings />, path: "/settings" },
  ];

  return (
    <Box
      sx={{
        width: 260,
        bgcolor: "white",
        p: 3,
        height: "100vh",
        borderRight: "1px solid #e5e5e5",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Logo */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 4 }}>
        <Avatar sx={{ bgcolor: "#0d47a1", mr: 1 }}>D</Avatar>
        <Typography variant="h6" fontWeight="bold">
          Dashboard
        </Typography>
      </Box>

      {/* Navigation Menu */}
      {menuItems.map((item) => {
        const active = location.pathname === item.path;

        return (
          <Link
            key={item.label}
            to={item.path}
            style={{ textDecoration: "none" }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                p: 1.6,
                mb: 1,
                borderRadius: 2,
                cursor: "pointer",
                color: active ? "white" : "#333",
                bgcolor: active ? "#0d47a1" : "transparent",
                "&:hover": {
                  bgcolor: active ? "#08306b" : "#e9f1ff",
                },
              }}
            >
              {item.icon}
              <Typography sx={{ ml: 2 }}>{item.label}</Typography>
            </Box>
          </Link>
        );
      })}

      {/* Gender Stats Box (optional) */}
      <Box
        sx={{
          mt: "auto",
          p: 2,
          bgcolor: "#e8f2ff",
          borderRadius: 3,
          mb: 2,
        }}
      >
        <Typography fontWeight="bold">Gender Statistics</Typography>

        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}>
          <Typography>Male</Typography>
          <Typography color="#0d47a1" fontWeight="bold">
            60%
          </Typography>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography>Female</Typography>
          <Typography color="#0d47a1" fontWeight="bold">
            35%
          </Typography>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography>Others</Typography>
          <Typography color="#0d47a1" fontWeight="bold">
            5%
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
