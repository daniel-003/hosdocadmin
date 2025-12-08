import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Button,
} from "@mui/material";

import {
  Monitor,
  Schedule,
  PersonAdd,
  KeyboardArrowUp,
  KeyboardArrowDown,
} from "@mui/icons-material";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Demo Data
const stats = [
  { label: "New Patients This Week", value: 11, icon: <Monitor /> },
  { label: "Total Appointments Today", value: 23, icon: <Schedule /> },
  { label: "Pending Tests Today", value: 51, icon: <PersonAdd /> },
];

const appointments = [
  { name: "Boomam", role: "Appointment", time: "12am", color: "#32d974" },
  { name: "Boomam", role: "Appointment", time: "4pm", color: "#f9c94e" },
  { name: "Bcomam", role: "Appointment", time: "8pm", color: "#32d974" },
];

const monthlyData = [
  { month: "Feb", patients: 40 },
  { month: "Mar", patients: 60 },
  { month: "Apr", patients: 30 },
  { month: "May", patients: 80 },
  { month: "Jun", patients: 70 },
];

export default function Dashboard() {
  return (
    <Box sx={{ p: 4, width: "100%" }}>
      {/* Title */}
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Welcome Back, Admin!
      </Typography>

      {/* API Warning */}
      <Box
        sx={{
          bgcolor: "#fff4e5",
          p: 2,
          borderRadius: 2,
          border: "1px solid #ffe1b3",
          mb: 3,
          fontSize: "15px",
        }}
      >
        ⚠ Backend not found — using demo data
      </Box>

      {/* Top Stats Cards */}
      <Grid container spacing={3} mb={4}>
        {stats.map((item, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Card
              sx={{
                borderRadius: 4,
                boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
              }}
            >
              <CardContent
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  minHeight: 140,
                }}
              >
                <Box>
                  <Typography color="gray" fontSize={15}>
                    {item.label}
                  </Typography>
                  <Typography fontSize={36} fontWeight="bold">
                    {item.value}
                  </Typography>
                </Box>

                <Avatar
                  sx={{
                    bgcolor: "#0d47a1",
                    width: 56,
                    height: 56,
                  }}
                >
                  {item.icon}
                </Avatar>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Bottom Section */}
      <Grid container spacing={3}>
        {/* Upcoming Hours */}
        <Grid item xs={12} md={7}>
          <Card sx={{ p: 3, borderRadius: 4 }}>
            <Typography variant="h6" fontWeight="bold">
              Upcoming Hours
            </Typography>
            <Typography color="gray" sx={{ mb: 2 }}>
              Overview
            </Typography>

            {/* Up & Down Buttons */}
            <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
              <Avatar sx={{ bgcolor: "#e9edff", cursor: "pointer" }}>
                <KeyboardArrowUp />
              </Avatar>
              <Avatar sx={{ bgcolor: "#e9edff", cursor: "pointer" }}>
                <KeyboardArrowDown />
              </Avatar>
            </Box>

            <List>
              {appointments.map((appt, index) => (
                <ListItem
                  key={index}
                  sx={{
                    bgcolor: "#f8f9ff",
                    borderRadius: 3,
                    mb: 1,
                    py: 2,
                  }}
                >
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: "#d8e0ff" }}>
                      {appt.name.charAt(0)}
                    </Avatar>
                  </ListItemAvatar>

                  <ListItemText
                    primary={appt.name}
                    secondary={`${appt.role} • ${appt.time}`}
                  />

                  <Button
                    variant="contained"
                    sx={{
                      bgcolor: appt.color,
                      px: 3,
                      fontWeight: "bold",
                      textTransform: "none",
                    }}
                  >
                    View
                  </Button>
                </ListItem>
              ))}
            </List>
          </Card>
        </Grid>

        {/* Chart */}
        <Grid item xs={12} md={5}>
          <Card sx={{ p: 3, borderRadius: 4 }}>
            <Typography variant="h6" fontWeight="bold">
              Monthly Patient Intake
            </Typography>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.4} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="patients" fill="#0d47a1" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
