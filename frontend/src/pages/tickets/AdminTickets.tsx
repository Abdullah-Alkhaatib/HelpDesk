import "./AdminTickets.css";
import { useEffect, useState, useCallback } from "react";
import { getAllTickets } from "../../services/ticketService";
import type { GetTicket } from "../../types/ticket";
import { toast } from "react-toastify";
import AssignTicketAgent from "./AssignTicketAgent";
import UpdateTicketStatus from "./UpdateTicketStatus";
import UpdateTicketPriority from "./UpdateTicketPriority";
import type { GetCategory } from "../../types/category";
import { getCategories } from "../../services/categoryService";
import TicketFilters from "./TicketFilters";
import { useNavigate } from "react-router-dom";

function AdminTickets() {

    const [tickets, setTickets] = useState<GetTicket[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null); // State to track the selected ticket for assignment
    const [selectedStatusTicket, setSelectedStatusTicket] = useState<number | null>(null); // State to track the selected ticket for status update
    const [selectedPriorityTicket, setSelectedPriorityTicket] = useState<number | null>(null); // State to track the selected ticket for priority update
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [pageSize] = useState(10); // You can adjust the page size as needed
    const [categories, setCategories] = useState<GetCategory[]>([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [priorityFilter, setPriorityFilter] = useState("");
    const [categoryIdFilter, setCategoryIdFilter] = useState("");

    const navigate = useNavigate();

    // Fetch Tickets
    const fetchTickets = useCallback(async () => {
        try {
            setLoading(true);

            const data = await getAllTickets({
                currentPage,
                pageSize,
                search: search.trim() || undefined,
                status: statusFilter === "" ? undefined : Number(statusFilter),
                priority: priorityFilter === "" ? undefined : Number(priorityFilter),
                categoryId: categoryIdFilter === "" ? undefined : Number(categoryIdFilter)
            });

            setTickets(data.tickets);
            setTotalPages(Math.max(1, data.totalPages));
        }
        catch (error) {
            console.error("Failed to fetch tickets:", error);
            toast.error("Failed to load tickets.");
        }
        finally {
            setLoading(false);
        }
    }, [currentPage, pageSize, search, statusFilter, priorityFilter, categoryIdFilter]);

    // Fetch tickets when filters change
    useEffect(() => {
        const delay = setTimeout(() => {
            fetchTickets();
        }, 100);

        return () => clearTimeout(delay);
    }, [fetchTickets]);

    // Fetch Categories
    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const data = await getCategories();
            setCategories(data);
        }
        catch (error) {
            console.error("Failed to fetch categories:", error);
            toast.error("Failed to load categories.");
        }
    };

    const getStatusName = (status: number) => {
        switch (status) {
            case 0: return "Open";
            case 1: return "In Progress";
            case 2: return "Resolved";
            case 3: return "Closed";
            default: return "Unknown";
        }
    };

    const getPriorityName = (priority: number) => {
        switch (priority) {
            case 0: return "Low";
            case 1: return "Medium";
            case 2: return "High";
            case 3: return "Urgent";
            default: return "Unknown";
        }
    };

    return (
        <div className="admin-tickets-content">

            <div className="admin-tickets-header">
                <div>
                    <h2>Tickets Management</h2>
                    <p>View and manage all support tickets.</p>
                </div>
            </div>

            <TicketFilters
                categories={categories}
                search={search}
                status={statusFilter}
                priority={priorityFilter}
                categoryId={categoryIdFilter}
                onSearchChange={(value) => {
                    setSearch(value);
                    setCurrentPage(1);
                }}
                onStatusChange={(value) => {
                    setStatusFilter(value);
                    setCurrentPage(1);
                }}
                onPriorityChange={(value) => {
                    setPriorityFilter(value);
                    setCurrentPage(1);
                }}
                onCategoryChange={(value) => {
                    setCategoryIdFilter(value);
                    setCurrentPage(1);
                }}
                onClearFilters={() => {
                    setSearch("");
                    setStatusFilter("");
                    setPriorityFilter("");
                    setCategoryIdFilter("");
                    setCurrentPage(1);
                }}
            />

            {loading ? (
                <p>Loading tickets...</p>
            ) : tickets.length === 0 ? (
                <p>No tickets found.</p>
            ) : (
                <div className="admin-tickets-list">
                    {tickets.map(ticket => (
                        <article className="admin-ticket-card" key={ticket.id}>
                            <div className="admin-ticket-card-header">
                                <div className="admin-ticket-heading">
                                    <span className="admin-ticket-id">Ticket {ticket.id}</span>
                                    <h3>{ticket.title}</h3>
                                </div>
                                <div className="admin-ticket-badges">
                                    <span className={`admin-ticket-status status-${ticket.status}`}>
                                        {getStatusName(ticket.status)}
                                    </span>
                                    <span className={`admin-ticket-priority priority-${ticket.priority}`}>
                                        {getPriorityName(ticket.priority)}
                                    </span>
                                </div>
                            </div>

                            <dl className="admin-ticket-details">
                                <div>
                                    <dt>Customer</dt>
                                    <dd>{ticket.customerName}</dd>
                                </div>
                                <div>
                                    <dt>Category</dt>
                                    <dd>{ticket.categoryName}</dd>
                                </div>
                                <div>
                                    <dt>Assigned Agent</dt>
                                    <dd>{ticket.assignedAgentName || "Unassigned"}</dd>
                                </div>
                                <div>
                                    <dt>Created At</dt>
                                    <dd>
                                        {new Date(ticket.createdAt).toLocaleDateString("en-GB", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric"
                                        })}
                                    </dd>
                                </div>
                            </dl>

                            <div className="admin-ticket-actions">
                                <button
                                    className="assign-ticket-btn"
                                    onClick={() => setSelectedTicketId(ticket.id)}
                                >
                                    {ticket.assignedAgentId ? "Reassign" : "Assign"}
                                </button>
                                <button
                                    className="update-status-btn"
                                    onClick={() => setSelectedStatusTicket(ticket.id)}
                                    disabled={ticket.status === 3}
                                >
                                    {ticket.status === 3 ? "Closed" : "Update Status"}
                                </button>
                                <button
                                    className="update-priority-btn"
                                    onClick={() => setSelectedPriorityTicket(ticket.id)}
                                    disabled={ticket.status === 3}
                                >
                                    Update Priority
                                </button>
                                <button
                                    className="view-chat-btn"
                                    onClick={() => navigate(`/tickets/${ticket.id}`)}
                                >
                                    View Chat
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            )}

            {selectedTicketId !== null && (
                <AssignTicketAgent
                    ticketId={selectedTicketId}
                    onClose={() => setSelectedTicketId(null)}
                    onAssigned={fetchTickets}
                />
            )}

            {selectedStatusTicket !== null && (
                <UpdateTicketStatus
                    ticketId={selectedStatusTicket}
                    currentStatus={tickets.find(t => t.id === selectedStatusTicket)!.status}
                    onClose={() => setSelectedStatusTicket(null)}
                    onUpdated={fetchTickets}
                />
            )}

            {selectedPriorityTicket !== null && (
                <UpdateTicketPriority
                    ticketId={selectedPriorityTicket}
                    currentPriority={tickets.find(t => t.id === selectedPriorityTicket)!.priority}
                    onClose={() => setSelectedPriorityTicket(null)}
                    onUpdated={fetchTickets}
                />
            )}

            <div className="pagination">
                <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                >
                    Previous
                </button>

                <span>
                    Page {currentPage} of {Math.max(1, totalPages)}
                </span>

                <button
                    disabled={currentPage >= totalPages || tickets.length === 0}
                    onClick={() => setCurrentPage(currentPage + 1)}
                >
                    Next
                </button>
            </div>

        </div>
    );
}

export default AdminTickets;