import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Public components
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

// Public pages
import Home from "./Home.jsx";
import Campaigns from "./pages/Campaigns.jsx";
import About from "./pages/About.jsx";
import Donate from "./pages/Donate.jsx";

// Admin pages
import AdminChangePassword from "./pages/Admin/AdminChangePassword";
import AdminLogin from "./pages/Admin/AdminLogin";
import PendingCampaigns from "./pages/Admin/PendingCampaigns";
import AllCampaigns from "./pages/Admin/AllCampaigns";
import AdminStats from "./pages/Admin/AdminStats";
import { AdminLayout } from "./components/AdminLayout";
import AllTransactions from "./pages/Admin/AllTransactions";

// Guard component to protect admin routes
const AdminRoute = ({ children }) => {
  const token = localStorage.getItem("adminToken");
  return token ? children : <Navigate to="/admin/login" replace />;
};

export default function App() {
  return (
    <>
      {/* ADD THIS: ToastContainer outside your Router so it works globally */}
      <ToastContainer position="top-right" autoClose={3000} />

      <Router>
        <Routes>
          {/* ================= PUBLIC WEBSITE ================= */}
          <Route
            path="/*"
            element={
              <div className="d-flex flex-column min-vh-100">
                <Navbar />
                <main className="flex-fill">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/campaigns" element={<Campaigns />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/donate/:id" element={<Donate />} />
                  </Routes>
                </main>
                <Footer />
              </div>
            }
          />

          {/* ================= ADMIN AUTH ================= */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* ================= ADMIN PANEL (PROTECTED) ================= */}

          <Route
            path="/admin/all-campaigns"
            element={
              <AdminRoute>
                <AdminLayout>
                  <AllCampaigns />
                </AdminLayout>
              </AdminRoute>
            }
          />

          <Route
            path="/admin/pending"
            element={
              <AdminRoute>
                <AdminLayout>
                  <PendingCampaigns />
                </AdminLayout>
              </AdminRoute>
            }
          />

          <Route
            path="/admin/stats"
            element={
              <AdminRoute>
                <AdminLayout>
                  <AdminStats />
                </AdminLayout>
              </AdminRoute>
            }
          />

          <Route
            path="/admin/transactions"
            element={
              <AdminRoute>
                <AdminLayout>
                  <AllTransactions />
                </AdminLayout>
              </AdminRoute>
            }
          />


          <Route
            path="/admin/change-password"
            element={
              <AdminRoute>
                <AdminLayout>
                  <AdminChangePassword />
                </AdminLayout>
              </AdminRoute>
            }
          />

          {/* Fallback for undefined admin routes */}
          <Route path="/admin/*" element={<Navigate to="/admin/stats" replace />} />
        </Routes>
      </Router>
    </>
  );
}