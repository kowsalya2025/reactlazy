// src/pages/Dashboard.jsx
import { Suspense, lazy } from "react";

// Lazy load Sidebar normally
const Sidebar = lazy(() => import("../components/Sidebar"));

// Lazy load Header with 2-second delay to visualize loading
const Header = lazy(() =>
  new Promise((resolve) => {
    setTimeout(() => resolve(import("../components/Header")), 2000); // 2 sec delay
  })
);

// Lazy load Content normally
const DashboardContent = lazy(() => import("../components/DashboardContent"));

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Suspense fallback={<div className="w-64 bg-gray-200 p-4">Loading Sidebar...</div>}>
        <Sidebar />
      </Suspense>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1">
        {/* Header */}
        <Suspense fallback={<div className="h-16 bg-white shadow p-4">Loading Header...</div>}>
          <Header />
        </Suspense>

        {/* Content */}
        <main className="flex-1 p-6 overflow-auto">
          <Suspense fallback={<div>Loading Content...</div>}>
            <DashboardContent />
          </Suspense>
        </main>
      </div>
    </div>
  );
}

