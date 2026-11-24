import { getRole } from "../../services/tokenService";
import AdminDashboard from "./AdminDashboard";
import AgentDashboard from "./AgentDashboard";
import CustomerDashboard from "./CustomerDashboard";

function Dashboard() {
    const role = getRole();

    switch (role) {
        case "Admin":
            return <AdminDashboard />;

        case "Agent":
            return <AgentDashboard />;

        case "Customer":
            return <CustomerDashboard />;

        default:
            return <div>Unauthorized</div>;
    }
}

export default Dashboard;