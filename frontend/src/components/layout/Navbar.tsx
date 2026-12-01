import "./Navbar.css";
import { useNavigate, useLocation } from "react-router-dom";
import { getRole, removeToken, getUserName } from "../../services/tokenService";
import { toast } from "react-toastify";
import { Menu, LogOut, ChevronRight } from "lucide-react";

interface NavbarProps {
    toggleSidebar: () => void;
}

function Navbar({ toggleSidebar }: NavbarProps) {
    const navigate = useNavigate();
    const location = useLocation();
    const userName = getUserName();
    const role = getRole();

    const pageTitles: { [key: string]: string } = {
        "/dashboard": "Dashboard",
        "/users": "Users Management",
        "/agents": "Agents Management",
        "/categories": "Categories Management",
        "/tickets": "Tickets Management",
        "/my-tickets": "My Tickets",
        "/agent-tickets": "Assigned Tickets",
        "/create-ticket": "Create Ticket"
    };

    const pageTitle = location.pathname.startsWith("/tickets/")
        ? "Ticket Details"
        : pageTitles[location.pathname] || "Dashboard";

    const handleLogout = () => {
        removeToken();
        toast.success("Logged out successfully.");
        navigate("/login");
    };

    const initials = userName?.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase() || "U";

    return (
        <header className="navbar">
            <div className="navbar-heading">
                <button type="button" className="mobile-menu-btn" onClick={toggleSidebar} aria-label="Toggle menu">
                    <Menu size={20} strokeWidth={2} />
                </button>
                <div className="navbar-breadcrumb">
                    <span>Workspace</span><ChevronRight size={13} /><h2>{pageTitle}</h2>
                </div>
            </div>

            <div className="navbar-actions">
                <div className="user-info">
                    <div className="user-avatar" aria-hidden="true">{initials}</div>
                    <div className="user-details">
                        <span className="user-name">{userName || "User"}</span>
                        <span className="user-role">{role}</span>
                    </div>
                </div>
                <span className="navbar-divider" />
                <button className="navbar-logout-btn" onClick={handleLogout} aria-label="Log out">
                    <LogOut size={16} strokeWidth={1.9} /><span>Log out</span>
                </button>
            </div>
        </header>
    );
}

export default Navbar;
