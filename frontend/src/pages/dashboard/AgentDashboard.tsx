import "./AgentDashboard.css";
import { useEffect, useState } from "react";
import { getUserDashboardStats, getRecentTickets } from "../../services/dashboardService";
import type { UserDashboardStats } from "../../types/dashboard";
import type { GetTicket } from "../../types/ticket";
import { toast } from "react-toastify";
import { Ticket, FolderOpen, Clock3, CheckCircle2, LockKeyhole, RefreshCw, Headset } from "lucide-react";
import RecentTickets from "../../components/dashboard/RecentTickets";

function AgentDashboard() {
    const [stats, setStats] = useState<UserDashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [recentTickets, setRecentTickets] = useState<GetTicket[]>([]);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            const [statsData, ticketsData] = await Promise.all([
                getUserDashboardStats(),
                getRecentTickets()
            ]);
            setStats(statsData);
            setRecentTickets(ticketsData);
        } catch (error) {
            console.error("Failed to fetch agent dashboard:", error);
            toast.error("Failed to load dashboard data.");
        } finally {
            setLoading(false);
        }
    };

    const dashboardCards = [
        { title: "Total tickets", value: stats?.totalTickets, className: "agent-total", icon: Ticket, description: "Assigned to you" },
        { title: "Open tickets", value: stats?.openTickets, className: "agent-open", icon: FolderOpen, description: "Need your attention" },
        { title: "In progress", value: stats?.inProgressTickets, className: "agent-progress", icon: Clock3, description: "You’re working on" },
        { title: "Resolved", value: stats?.resolvedTickets, className: "agent-resolved", icon: CheckCircle2, description: "Successfully solved" },
        { title: "Closed", value: stats?.closedTickets, className: "agent-closed", icon: LockKeyhole, description: "Completed tickets" }
    ];

    return (
        <div className="agent-dashboard">
            <div className="agent-dashboard-header">
                <div>
                    <span className="agent-dashboard-eyebrow">AGENT WORKSPACE</span>
                    <h1>Your support desk</h1>
                    <p>Stay on top of your assigned tickets and help customers move forward.</p>
                </div>
                <button
                    type="button"
                    className="agent-dashboard-refresh"
                    onClick={fetchDashboardData}
                    disabled={loading}
                >
                    <RefreshCw size={16} className={loading ? "agent-refresh-spin" : ""} />
                    <span>{loading ? "Refreshing" : "Refresh"}</span>
                </button>
            </div>

            <section className="agent-stats-section" aria-labelledby="agent-stats-title">
                <div className="agent-stats-heading">
                    <div>
                        <h2 id="agent-stats-title">Ticket overview</h2>
                        <p>A quick look at your ticket activity</p>
                    </div>
                    {!loading && stats && <span className="agent-live-badge">Updated now</span>}
                </div>

                {loading ? (
                    <div className="agent-dashboard-stats" aria-label="Loading statistics">
                        {dashboardCards.map(card => (
                            <div className="agent-stat-card agent-stat-skeleton" key={card.className}>
                                <i /><i /><i />
                            </div>
                        ))}
                    </div>
                ) : stats ? (
                    <div className="agent-dashboard-stats">
                        {dashboardCards.map((card, index) => (
                            <article className={`agent-stat-card ${index === 0 ? "agent-stat-featured" : ""}`} key={card.className}>
                                <div className="agent-stat-topline">
                                    <span className={`agent-stat-icon ${card.className}`}><card.icon size={18} strokeWidth={2} /></span>
                                </div>
                                <span className="agent-stat-title">{card.title}</span>
                                <div className="agent-stat-value-row">
                                    <h3>{card.value ?? 0}</h3>
                                    <span>{card.description}</span>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="agent-dashboard-error">
                        <span>We couldn’t load your ticket statistics.</span>
                        <button type="button" onClick={fetchDashboardData}>Try again</button>
                    </div>
                )}
            </section>

            {!loading && (
                <RecentTickets tickets={recentTickets} onTicketUpdated={fetchDashboardData} />
            )}
        </div>
    );
}

export default AgentDashboard;
