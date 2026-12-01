import "./Sidebar.css";
import { getRole } from "../../services/tokenService";
import { NavLink } from "react-router-dom";
import { X, LayoutDashboard, Users, Headset, Tags, Ticket, LifeBuoy, ShieldCheck } from "lucide-react";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

function Sidebar({ isOpen, onClose }: SidebarProps) {
    const role = getRole();

    const navLink = (to: string, label: string, Icon: typeof LayoutDashboard, end = false) => (
        <NavLink to={to} end={end} onClick={onClose}>
            <Icon size={18} strokeWidth={1.9} />
            <span>{label}</span>
        </NavLink>
    );

    return (
        <aside className={`sidebar ${isOpen ? "open" : ""}`}>
            <button type="button" className="sidebar-close-btn" onClick={onClose} aria-label="Close menu">
                <X size={20} strokeWidth={2} />
            </button>

            <NavLink to="/dashboard" className="sidebar-logo" onClick={onClose}>
                <span className="sidebar-brand-icon"><LifeBuoy size={21} strokeWidth={2.2} /></span>
                <span className="sidebar-brand-copy"><strong>HelpDesk</strong><small>SUPPORT CENTER</small></span>
            </NavLink>

            <div className="sidebar-section-label">WORKSPACE</div>
            <nav>
                {role === "Admin" && (
                    <>
                        {navLink("/dashboard", "Dashboard", LayoutDashboard, true)}
                        {navLink("/tickets", "Tickets", Ticket)}
                        {navLink("/users", "Users", Users)}
                        {navLink("/agents", "Agents", Headset)}
                        {navLink("/categories", "Categories", Tags)}
                    </>
                )}

                {role === "Agent" && (
                    <>
                        {navLink("/dashboard", "Dashboard", LayoutDashboard, true)}
                        {navLink("/agent-tickets", "My Tickets", Ticket)}
                    </>
                )}

                {role === "Customer" && (
                    <>
                        {navLink("/dashboard", "Dashboard", LayoutDashboard, true)}
                        {navLink("/my-tickets", "My Tickets", Ticket)}
                        {navLink("/create-ticket", "Create Ticket", Tags)}
                    </>
                )}
            </nav>

            {role === "Admin" && (
                <div className="sidebar-help-card">
                    <span className="sidebar-help-icon"><ShieldCheck size={17} /></span>
                    <strong>Admin workspace</strong>
                    <p>Your support operations, all in one place.</p>
                </div>
            )}

            <div className="sidebar-footer"><span className="sidebar-status-dot" />All systems operational</div>
        </aside>
    );
}

export default Sidebar;
