import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { Toaster } from "react-hot-toast";

// Pages
import Home from "./pages/Home";
import CreatePaste from "./pages/CreatePaste";
import Pastes from "./pages/Pastes";
import ViewPaste from "./components/ViewPaste";
import Dashboard from "./pages/Dashboard";

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white">

        <Navbar />

        <div className="flex justify-center">
          <div className="w-full max-w-3xl px-4 py-10">

            <Toaster position="top-right" />

            <Routes>
              {/* 🏠 Home */}
              <Route path="/" element={<Home />} />

              {/* ✨ Create */}
              <Route path="/create" element={<CreatePaste />} />

              {/* 📋 Pastes */}
              <Route path="/pastes" element={<Pastes />} />

              {/* 🔍 View */}
              <Route path="/pastes/:pasteId" element={<ViewPaste />} />

              {/* 📊 Dashboard (FIXED) */}
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>

          </div>
        </div>

      </div>
    </Router>
  );
};

export default App;
