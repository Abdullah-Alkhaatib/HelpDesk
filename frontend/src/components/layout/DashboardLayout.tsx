import "./DashboardLayout.css";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function DashboardLayout() {
    return (
        <div className="dashboard-layout">

            <Sidebar />

            <div className="dashboard-content">

                <Navbar />

                <main className="dashboard-main">
                    <Outlet />
                </main>

            </div>

        </div>
    );
}

export default DashboardLayout;