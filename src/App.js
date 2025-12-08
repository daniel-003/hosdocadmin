import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Login from "./pages/Login";
import Layout from "./layout/Layout";

import DashboardHome from "./pages/Dashboard"; 
import Patients from "./pages/Patients";
import PatientDetails from "./pages/PatientDetails";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <Routes>
        
        {/* LOGIN */}
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />

        {/* PROTECTED LAYOUT */}
        <Route
          path="/"
          element={
            isLoggedIn ? <Layout /> : <Navigate to="/login" />
          }
        >

          {/* CHILD ROUTES INSIDE LAYOUT */}
          <Route index element={<DashboardHome />} />
          <Route path="patients" element={<Patients />} />
          <Route path="patients/:id" element={<PatientDetails />} />

        </Route>

      </Routes>
    </Router>
  );
}

export default App;
