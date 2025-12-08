import React, { useState, useMemo } from "react";
import {
  Box,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Button,
  Chip,
  TextField,
  InputAdornment,
} from "@mui/material";

import { Search, Edit } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

// Dummy data (replace with API later)
const patientList = [
  { id: "#73847", name: "Liam Johnson", gender: "Male", dob: "1985-04-12", appointment: "2024-10-15" },
  { id: "#73848", name: "Olivia Williams", gender: "Female", dob: "1992-08-23", appointment: "2024-11-02" },
  { id: "#73849", name: "Noah Brown", gender: "Male", dob: "1978-11-30", appointment: "2024-12-10" },
  { id: "#73850", name: "Emma Davis", gender: "Female", dob: "2001-01-15", appointment: "2024-09-20" },
  { id: "#73851", name: "Oliver Garcia", gender: "Male", dob: "1965-07-09", appointment: "2024-12-25" },
];

// Calculate age
const calculateAge = (dob) => {
  const birth = new Date(dob);
  const now = new Date();
  return now.getFullYear() - birth.getFullYear();
};

export default function Patients() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [activeFilters, setActiveFilters] = useState([]);

  const filterOptions = ["Male", "Female", "Under 20", "Above 50", "Above 75"];

  // Toggle filter
  const handleFilterClick = (option) => {
    setActiveFilters((prev) =>
      prev.includes(option)
        ? prev.filter((f) => f !== option)
        : [...prev, option]
    );
  };

  // Filtering logic
  const filteredPatients = useMemo(() => {
    return patientList.filter((p) => {
      const age = calculateAge(p.dob);

      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.id.toLowerCase().includes(search.toLowerCase());

      const matchFilter = activeFilters.every((f) => {
        if (f === "Male") return p.gender === "Male";
        if (f === "Female") return p.gender === "Female";
        if (f === "Under 20") return age < 20;
        if (f === "Above 50") return age > 50;
        if (f === "Above 75") return age > 75;
        return true;
      });

      return matchSearch && matchFilter;
    });
  }, [search, activeFilters]);

  return (
    <Box sx={{ p: 4, width: "100%" }}>
      {/* Page Title */}
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Patient Management
      </Typography>

      {/* Search Bar */}
      <Paper
        sx={{
          p: 1.5,
          display:"-ms-flexbox" ,
          alignItems: "center",
          borderRadius: 6,
          mb: 3,
        }}
      >
        <TextField
          variant="standard"
          placeholder="Search..."
          fullWidth
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            disableUnderline: true,
            startAdornment: (
              <InputAdornment position="start">
                <Search sx={{ opacity: 0.6 }} />
              </InputAdornment>
            ),
          }}
          sx={{ ml: 1 }}
        />
      </Paper>

      {/* Filter Chips */}
      <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mb: 3 }}>
        {filterOptions.map((option) => (
          <Chip
            key={option}
            label={option}
            onClick={() => handleFilterClick(option)}
            color={activeFilters.includes(option) ? "primary" : "default"}
            variant={activeFilters.includes(option) ? "filled" : "outlined"}
            sx={{ fontWeight: 600, cursor: "pointer" }}
          />
        ))}
      </Box>

      {/* Table */}
      <Paper sx={{ borderRadius: 3, overflow: "hidden" }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr 2fr 1.5fr 1.5fr 1fr",
            p: 1,
            bgcolor: "#f4f6f9",
            fontWeight: "bold",
          }}
        >
          <Typography>PATIENT ID</Typography>
          <Typography>FULL NAME</Typography>
          <Typography>DATE OF BIRTH</Typography>
          <Typography>LAST APPOINTMENT ON</Typography>
          <Typography>GENDER</Typography>
        </Box>

        <List>
          {filteredPatients.map((p) => (
            <ListItem
              key={p.id}
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 2fr 1.5fr 1fr 1fr",
                alignItems: "center",
                cursor: "pointer",
                "&:hover": { bgcolor: "#f1f4ff" },
                py: 1.2,
              }}
              onClick={() => navigate(`/patientdetails/${p.id}`)}
            >
              <Typography>{p.id}</Typography>
              <Typography fontWeight="600">{p.name}</Typography>
              <Typography>{p.dob}</Typography>
              <Typography>{p.appointment}</Typography>
              <Typography>{p.gender}</Typography>
              
            </ListItem>
          ))}

          {filteredPatients.length === 0 && (
            <Typography textAlign="center" py={3} color="gray">
              No patients found.
            </Typography>
          )}
        </List>
      </Paper>
    </Box>
  );
}
