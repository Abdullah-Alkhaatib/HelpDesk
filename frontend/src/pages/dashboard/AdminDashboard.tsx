import "./AdminDashboard.css";
import { useEffect, useState } from "react";
import { getDashboardStats } from "../../services/dashboardService";
import type { DashboardStats } from "../../types/dashboard";
import { toast } from "react-toastify";
import { Ticket, FolderOpen, Clock, CheckCircle, Lock, Users, Headset } from "lucide-react";

function AdminDashboard() {

    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            setLoading(true);

            const data = await getDashboardStats();
            setStats(data);
        }
        catch (error) {
            console.error("Failed to fetch dashboard stats:", error);
            toast.error("Failed to load dashboard statistics.");
        }
        finally {
            setLoading(false);
        }
    };

    const dashboardCards = [
        { title: "Total Tickets", value: stats?.totalTickets, className: "total-tickets", icon: Ticket },
        { title: "Open Tickets", value: stats?.openTickets, className: "open-tickets", icon: FolderOpen },
        { title: "In Progress", value: stats?.inProgressTickets, className: "in-progress-tickets", icon: Clock },
        { title: "Resolved Tickets", value: stats?.resolvedTickets, className: "resolved-tickets", icon: CheckCircle },
        { title: "Closed Tickets", value: stats?.closedTickets, className: "closed-tickets", icon: Lock },
        { title: "Total Customers", value: stats?.totalCustomers, className: "total-customers", icon: Users },
        { title: "Total Agents", value: stats?.totalAgents, className: "total-agents", icon: Headset }
    ];

    return (
        <div className="admin-dashboard-content">

            <div className="admin-dashboard-header">
                <h2>Dashboard Overview</h2>
                <p>Welcome to HelpDesk Admin Panel.</p>
            </div>

            {loading ? (
                <p>Loading dashboard...</p>
            ) : stats === null ? (
                <p>Failed to load dashboard statistics.</p>
            ) : (
                <div className="dashboard-stats-grid">
                    {dashboardCards.map(card => (
                        <div className="dashboard-stat-card" key={card.className}>
                            <div className={`dashboard-stat-icon ${card.className}`}>
                                <card.icon size={24} />
                            </div>

                            <div>
                                <p>{card.title}</p>
                                <h3>{card.value}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            )}

        </div>
    );
}

export default AdminDashboard;