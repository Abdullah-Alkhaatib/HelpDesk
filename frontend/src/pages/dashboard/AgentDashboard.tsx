import "./AgentDashboard.css";
import { useEffect, useState } from "react";
import { getUserDashboardStats, getRecentTickets } from "../../services/dashboardService";
import type { UserDashboardStats } from "../../types/dashboard";
import type { GetTicket } from "../../types/ticket";
import { toast } from "react-toastify";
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

    return (
        <div className="agent-dashboard">

            <div className="agent-dashboard-header">
                <h2>Welcome to HelpDesk</h2>
                <p>Manage your assigned tickets and support customers.</p>
            </div>

            {loading ? (
                <p>Loading dashboard...</p>
            ) : stats ? (
                <div className="agent-dashboard-stats">

                    <div className="agent-stat-card">
                        <span>Total Tickets</span>
                        <h3>{stats.totalTickets}</h3>
                    </div>

                    <div className="agent-stat-card">
                        <span>Open Tickets</span>
                        <h3>{stats.openTickets}</h3>
                    </div>

                    <div className="agent-stat-card">
                        <span>In Progress</span>
                        <h3>{stats.inProgressTickets}</h3>
                    </div>

                    <div className="agent-stat-card">
                        <span>Resolved</span>
                        <h3>{stats.resolvedTickets}</h3>
                    </div>

                    <div className="agent-stat-card">
                        <span>Closed</span>
                        <h3>{stats.closedTickets}</h3>
                    </div>

                </div>
            ) : (
                <p>Failed to load dashboard statistics.</p>
            )}

            {!loading && (
                <RecentTickets tickets={recentTickets} onTicketUpdated={fetchDashboardData} />
            )}

        </div>
    );
}

export default AgentDashboard;
