import "./Navbar.css";
import { useNavigate, useLocation } from "react-router-dom";
import { getRole, removeToken, getUserName } from "../../services/tokenService";
import { toast } from "react-toastify";
import { Menu } from "lucide-react";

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

    const pageTitle =
        location.pathname.startsWith("/tickets/")
            ? "Ticket Details"
            : pageTitles[location.pathname] || "Dashboard";

    const handleLogout = () => {
        removeToken();
        toast.success("Logged out successfully.");
        navigate("/login");
    };

    return (
        <header className="navbar">
            <button type="button" className="mobile-menu-btn" onClick={toggleSidebar} aria-label="Toggle menu">
                <Menu size={22} strokeWidth={2} />
            </button>

            <h2>{pageTitle}</h2>

            <div className="navbar-actions">

                <div className="user-info">
                    <div className="user-details">
                        <span className="user-name">{userName}</span>
                        <span className="user-role">{role}</span>
                    </div>
                </div>

                <button onClick={handleLogout}>
                    Logout
                </button>

            </div>

        </header>
    );
}

export default Navbar;