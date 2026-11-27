import "./Sidebar.css";
import { getRole } from "../../services/tokenService";
import { NavLink } from "react-router-dom";

function Sidebar() {
    
    const role = getRole();

    return (
        <aside className="sidebar">
            <NavLink to="/dashboard" className="sidebar-logo">
                HelpDesk
            </NavLink>

            <nav>
                {role === "Admin" && (
                    <>
                        <NavLink to="/dashboard" end>Dashboard</NavLink>
                        <NavLink to="/dashboard/users">Users</NavLink>
                        <NavLink to="/dashboard/agents">Agents</NavLink>
                        <NavLink to="/dashboard/categories">Categories</NavLink>
                        <NavLink to="/dashboard/tickets">Tickets</NavLink>
                    </>
                )}

                {role === "Agent" && (
                    <>
                        <NavLink to="/dashboard" end>Dashboard</NavLink>
                        <NavLink to="/dashboard/agent-tickets">My Tickets</NavLink>
                    </>
                )}

                {role === "Customer" && (
                    <>
                        <NavLink to="/dashboard" end>Dashboard</NavLink>
                        <NavLink to="/dashboard/my-tickets">My Tickets</NavLink>
                        <NavLink to="/dashboard/create-ticket">Create Ticket</NavLink>
                    </>
                )}
            </nav>
        </aside>
    );
}

export default Sidebar;