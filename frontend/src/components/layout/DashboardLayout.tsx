import "./DashboardLayout.css";
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function DashboardLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="dashboard-layout">

            {/* Mobile overlay – tapping it closes the sidebar */}
            {sidebarOpen && (
                <div className="layout-overlay" onClick={() => setSidebarOpen(false)} />
            )}

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div className="dashboard-content">
                <Navbar toggleSidebar={() => setSidebarOpen((open) => !open)} />

                <main className="dashboard-main">
                    <Outlet />
                </main>
            </div>

        </div>
    );
}

export default DashboardLayout;