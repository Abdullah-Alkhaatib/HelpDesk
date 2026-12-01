import "./AdminDashboard.css";
import { useEffect, useState } from "react";
import { getDashboardStats, getRecentTickets } from "../../services/dashboardService";
import type { DashboardStats } from "../../types/dashboard";
import type { GetTicket } from "../../types/ticket";
import { toast } from "react-toastify";
import { Ticket, FolderOpen, Clock, CheckCircle, Lock, Users, Headset, RefreshCw } from "lucide-react";
import RecentTickets from "../../components/dashboard/RecentTickets";

function AdminDashboard() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [recentTickets, setRecentTickets] = useState<GetTicket[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);

            const [statsData, ticketsData] = await Promise.all([
                getDashboardStats(),
                getRecentTickets()
            ]);

            setStats(statsData);
            setRecentTickets(ticketsData);
        }
        catch (error) {
            console.error("Failed to fetch dashboard data:", error);
            toast.error("Failed to load dashboard data.");
        }
        finally {
            setLoading(false);
        }
    };

    const dashboardCards = [
        { title: "Total tickets", value: stats?.totalTickets, className: "total-tickets", icon: Ticket, description: "All support requests" },
        { title: "Open tickets", value: stats?.openTickets, className: "open-tickets", icon: FolderOpen, description: "Waiting for an agent" },
        { title: "In progress", value: stats?.inProgressTickets, className: "in-progress-tickets", icon: Clock, description: "Currently being handled" },
        { title: "Resolved", value: stats?.resolvedTickets, className: "resolved-tickets", icon: CheckCircle, description: "Successfully resolved" },
        { title: "Closed", value: stats?.closedTickets, className: "closed-tickets", icon: Lock, description: "Completed requests" },
        { title: "Customers", value: stats?.totalCustomers, className: "total-customers", icon: Users, description: "Registered customers" },
        { title: "Support agents", value: stats?.totalAgents, className: "total-agents", icon: Headset, description: "Your support team" }
    ];

    return (
        <div className="admin-dashboard-content">
            <div className="admin-dashboard-header">
                <div>
                    <span className="dashboard-eyebrow">YOUR WORKSPACE</span>
                    <h1>Dashboard overview</h1>
                    <p>Here’s what’s happening across your support team today.</p>
                </div>
                <button
                    type="button"
                    className="dashboard-refresh-btn"
                    onClick={fetchDashboardData}
                    disabled={loading}
                >
                    <RefreshCw size={16} className={loading ? "is-spinning" : ""} />
                    <span>{loading ? "Refreshing" : "Refresh"}</span>
                </button>
            </div>

            <section className="dashboard-overview" aria-labelledby="overview-title">
                <div className="dashboard-section-heading">
                    <div>
                        <h2 id="overview-title">Support at a glance</h2>
                        <p>Live overview of your help desk</p>
                    </div>
                    {!loading && stats && <span className="dashboard-live-indicator">Live data</span>}
                </div>

                {loading ? (
                    <div className="dashboard-stats-grid" aria-label="Loading statistics">
                        {dashboardCards.map(card => (
                            <div className="dashboard-stat-card dashboard-stat-skeleton" key={card.className}>
                                <span className="skeleton-icon" />
                                <span className="skeleton-copy"><i /><i /></span>
                            </div>
                        ))}
                    </div>
                ) : stats === null ? (
                    <div className="dashboard-error-state">
                        <p>We couldn’t load your dashboard statistics.</p>
                        <button type="button" onClick={fetchDashboardData}>Try again</button>
                    </div>
                ) : (
                    <div className="dashboard-stats-grid">
                        {dashboardCards.map((card, index) => (
                            <article className={`dashboard-stat-card ${index === 0 ? "dashboard-stat-featured" : ""}`} key={card.className}>
                                <div className="dashboard-stat-card-top">
                                    <div className={`dashboard-stat-icon ${card.className}`}>
                                        <card.icon size={19} strokeWidth={2} />
                                    </div>
                                </div>
                                <p className="dashboard-stat-title">{card.title}</p>
                                <div className="dashboard-stat-value-row">
                                    <h3>{card.value ?? 0}</h3>
                                    <span className="dashboard-stat-description">{card.description}</span>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>

            {!loading && (
                <RecentTickets
                    tickets={recentTickets}
                    onTicketUpdated={fetchDashboardData}
                />
            )}
        </div>
    );
}

export default AdminDashboard;
