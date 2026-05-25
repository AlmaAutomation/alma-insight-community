import React from "react";
import { Routes, Route, Navigate, Link } from "react-router-dom";

import AlmaScanDashboard from "./components/AlmaScanDashboard";
import AIB_AlmaScanDashboard from "./components/AIB_AlmaScanDashboard";

export default function App() {
  return (
    <>
      <header className="px-4 py-2 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
        <div className="text-sm font-semibold">Alma Scanner</div>
        <nav className="flex gap-3 text-sm">
          <Link to="/dashboard" className="text-indigo-600 dark:text-indigo-300 hover:underline">
            Scanner (Only)
          </Link>
          <Link to="/ews-analysis" className="text-emerald-600 dark:text-emerald-300 hover:underline">
            EWS + Analysis
          </Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<AlmaScanDashboard />} />
          <Route path="/ews-analysis" element={<AIB_AlmaScanDashboard />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </>
  );
}

