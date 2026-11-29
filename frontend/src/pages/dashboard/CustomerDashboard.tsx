import "./CustomerDashboard.css";
import { useEffect, useState } from "react";
import { getUserDashboardStats, getRecentTickets } from "../../services/dashboardService";
import type { UserDashboardStats } from "../../types/dashboard";
import { toast } from "react-toastify";
import type { GetTicket } from "../../types/ticket";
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

    return (
        <div className="customer-dashboard">

            <div className="customer-dashboard-header">
                <h2>Welcome to HelpDesk</h2>
                <p>Track your support requests and stay updated.</p>
            </div>

            {loading ? (
                <p>Loading dashboard...</p>
            ) : stats ? (
                <div className="customer-dashboard-stats">

                    <div className="customer-stat-card">
                        <span>Total Tickets</span>
                        <h3>{stats.totalTickets}</h3>
                    </div>

                    <div className="customer-stat-card">
                        <span>Open Tickets</span>
                        <h3>{stats.openTickets}</h3>
                    </div>

                    <div className="customer-stat-card">
                        <span>In Progress</span>
                        <h3>{stats.inProgressTickets}</h3>
                    </div>

                    <div className="customer-stat-card">
                        <span>Resolved</span>
                        <h3>{stats.resolvedTickets}</h3>
                    </div>

                    <div className="customer-stat-card">
                        <span>Closed</span>
                        <h3>{stats.closedTickets}</h3>
                    </div>

                </div>
            ) : (
                <p>Failed to load dashboard statistics.</p>
            )}

            {!loading && (
                <RecentTickets tickets={recentTickets} onTicketUpdated={fetchStats} />
            )}

        </div>
    );
}

export default CustomerDashboard;
