import "./CustomerDashboard.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUserDashboardStats, getRecentTickets } from "../../services/dashboardService";
import type { UserDashboardStats } from "../../types/dashboard";
import { toast } from "react-toastify";
import type { GetTicket } from "../../types/ticket";
import { Ticket, FolderOpen, Clock3, CheckCircle2, LockKeyhole, RefreshCw, CirclePlus, ArrowUpRight } from "lucide-react";
import RecentTickets from "../../components/dashboard/RecentTickets";

function CustomerDashboard() {
    const [stats, setStats] = useState<UserDashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [recentTickets, setRecentTickets] = useState<GetTicket[]>([]);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            setLoading(true);
            const [statsData, recentTicketsData] = await Promise.all([
                getUserDashboardStats(),
                getRecentTickets()
            ]);
            setStats(statsData);
            setRecentTickets(recentTicketsData);
        } catch (error) {
            console.error("Failed to fetch dashboard data:", error);
            toast.error("Failed to load dashboard data.");
        } finally {
            setLoading(false);
        }
    };

    const dashboardCards = [
        { title: "Total tickets", value: stats?.totalTickets, className: "customer-total", icon: Ticket, description: "All your requests" },
        { title: "Open tickets", value: stats?.openTickets, className: "customer-open", icon: FolderOpen, description: "Waiting for support" },
        { title: "In progress", value: stats?.inProgressTickets, className: "customer-progress", icon: Clock3, description: "Being worked on" },
        { title: "Resolved", value: stats?.resolvedTickets, className: "customer-resolved", icon: CheckCircle2, description: "Successfully solved" },
        { title: "Closed", value: stats?.closedTickets, className: "customer-closed", icon: LockKeyhole, description: "Completed requests" }
    ];

    return (
        <div className="customer-dashboard">
            <div className="customer-dashboard-header">
                <div>
                    <span className="customer-dashboard-eyebrow">CUSTOMER PORTAL</span>
                    <h1>Your support overview</h1>
                    <p>Track your requests, see the latest updates, and get help when you need it.</p>
                </div>
                <button
                    type="button"
                    className="customer-dashboard-refresh"
                    onClick={fetchStats}
                    disabled={loading}
                >
                    <RefreshCw size={16} className={loading ? "customer-refresh-spin" : ""} />
                    <span>{loading ? "Refreshing" : "Refresh"}</span>
                </button>
            </div>

            <section className="customer-help-card" aria-label="Create a support ticket">
                <div className="customer-help-content">
                    <span className="customer-help-eyebrow">HERE TO HELP</span>
                    <h2>Need a hand with something?</h2>
                    <p>Send our team a request and we’ll help you find a solution.</p>
                    <Link to="/create-ticket" className="customer-create-ticket-btn">
                        <CirclePlus size={17} /><span>Create a ticket</span><ArrowUpRight size={15} />
                    </Link>
                </div>
                <div className="customer-help-art" aria-hidden="true">
                    <div className="customer-art-orbit customer-art-orbit-one" />
                    <div className="customer-art-orbit customer-art-orbit-two" />
                    <div className="customer-art-icon"><Ticket size={37} strokeWidth={1.55} /></div>
                </div>
            </section>

            <section className="customer-stats-section" aria-labelledby="customer-stats-title">
                <div className="customer-stats-heading">
                    <div>
                        <h2 id="customer-stats-title">Your ticket activity</h2>
                        <p>Keep an eye on the progress of your support requests</p>
                    </div>
                </div>

                {loading ? (
                    <div className="customer-dashboard-stats" aria-label="Loading statistics">
                        {dashboardCards.map(card => (
                            <div className="customer-stat-card customer-stat-skeleton" key={card.className}>
                                <i /><i /><i />
                            </div>
                        ))}
                    </div>
                ) : stats ? (
                    <div className="customer-dashboard-stats">
                        {dashboardCards.map((card, index) => (
                            <article className={`customer-stat-card ${index === 0 ? "customer-stat-featured" : ""}`} key={card.className}>
                                <div className="customer-stat-topline">
                                    <span className={`customer-stat-icon ${card.className}`}><card.icon size={18} strokeWidth={2} /></span>
                                </div>
                                <span className="customer-stat-title">{card.title}</span>
                                <div className="customer-stat-value-row">
                                    <h3>{card.value ?? 0}</h3>
                                    <span>{card.description}</span>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="customer-dashboard-error">
                        <span>We couldn’t load your ticket statistics.</span>
                        <button type="button" onClick={fetchStats}>Try again</button>
                    </div>
                )}
            </section>

            {!loading && (
                <RecentTickets tickets={recentTickets} onTicketUpdated={fetchStats} />
            )}
        </div>
    );
}

export default CustomerDashboard;
