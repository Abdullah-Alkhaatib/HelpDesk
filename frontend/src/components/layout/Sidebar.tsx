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
                        <NavLink to="/users">Users</NavLink>
                        <NavLink to="/agents">Agents</NavLink>
                        <NavLink to="/categories">Categories</NavLink>
                        <NavLink to="/tickets">Tickets</NavLink>
                    </>
                )}

                {role === "Agent" && (
                    <>
                        <NavLink to="/dashboard" end>Dashboard</NavLink>
                        <NavLink to="/agent-tickets">My Tickets</NavLink>
                    </>
                )}

                {role === "Customer" && (
                    <>
                        <NavLink to="/dashboard" end>Dashboard</NavLink>
                        <NavLink to="/my-tickets">My Tickets</NavLink>
                        <NavLink to="/create-ticket">Create Ticket</NavLink>
                    </>
                )}
            </nav>
        </aside>
    );
}

export default Sidebar;