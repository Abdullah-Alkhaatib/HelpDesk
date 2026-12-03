import "./AgentTickets.css";
import { useEffect, useState, useCallback } from "react";
import { getMyTickets } from "../../services/ticketService";
import type { GetTicket } from "../../types/ticket";
import { toast } from "react-toastify";
import { getCategories } from "../../services/categoryService";
import type { GetCategory } from "../../types/category";
import TicketFilters from "./TicketFilters";
import { useNavigate } from "react-router-dom";
import UpdateTicketStatus from "./UpdateTicketStatus";

function AgentTickets() {

    const [tickets, setTickets] = useState<GetTicket[]>([]);
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState<GetCategory[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const pageSize = 10;
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [priorityFilter, setPriorityFilter] = useState("");
    const [categoryIdFilter, setCategoryIdFilter] = useState("");
    const [selectedStatusTicket, setSelectedStatusTicket] = useState<GetTicket | null>(null);

    const navigate = useNavigate();

    // Fetch Tickets
    const fetchTickets = useCallback(async () => {
        try {
            setLoading(true);

            const data = await getMyTickets({
                currentPage,
                pageSize,
                search: search.trim() || undefined,
                status: statusFilter === "" ? undefined : Number(statusFilter),
                priority: priorityFilter === "" ? undefined : Number(priorityFilter),
                categoryId: categoryIdFilter === "" ? undefined : Number(categoryIdFilter)
            });

            setTickets(data.tickets);
            setTotalPages(data.totalPages);

        } catch (error) {
            console.error("Failed to fetch assigned tickets:", error);
            toast.error("Failed to load assigned tickets.");
        } finally {
            setLoading(false);
        }
    }, [currentPage, pageSize, search, statusFilter, priorityFilter, categoryIdFilter]);

    // Fetch Categories
    useEffect(() => {
        fetchCategories();
    }, []);

    // Fetch tickets when filters change
    useEffect(() => {
        const delay = setTimeout(() => {
            fetchTickets();
        }, 100);

        return () => clearTimeout(delay);
    }, [fetchTickets]);

    const fetchCategories = async () => {
        try {
            const data = await getCategories();
            setCategories(data);
        } catch (error) {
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

    const getStatusClass = (status: number) => {
        switch (status) {
            case 0: return "status-open";
            case 1: return "status-progress";
            case 2: return "status-resolved";
            case 3: return "status-closed";
            default: return "";
        }
    };

    const getPriorityClass = (priority: number) => {
        switch (priority) {
            case 0: return "priority-low";
            case 1: return "priority-medium";
            case 2: return "priority-high";
            case 3: return "priority-urgent";
            default: return "";
        }
    };

    return (
        <div className="agent-tickets-page">

            <div className="agent-tickets-header">
                <div>
                    <h2>Assigned Tickets</h2>
                    <p>View and manage tickets assigned to you.</p>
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

            <div className="agent-tickets-content">

                {loading ? (
                    <div className="tickets-message">
                        Loading tickets...
                    </div>
                ) : tickets.length === 0 ? (
                    <div className="tickets-message">
                        <h3>No assigned tickets</h3>
                        <p>You don't have any tickets assigned to you yet.</p>
                    </div>
                ) : (
                    <div className="tickets-list">

                        {tickets.map(ticket => (
                            <div className="ticket-item" key={ticket.id}
                                onClick={() => navigate(`/tickets/${ticket.id}`)}
                                style={{ cursor: "pointer" }}
                            >

                                <div className="ticket-item-header">
                                    <div>
                                        <span className="ticket-number">
                                            TICKET {tickets.indexOf(ticket) + 1}
                                        </span>

                                        <h3>{ticket.title}</h3>
                                        <p>{ticket.categoryName}</p>

                                        <div className="ticket-customer-info">
                                            <p className="ticket-customer-name">
                                                Customer: {ticket.customerName}
                                            </p>

                                            <span className="ticket-customer-email">
                                                {ticket.customerEmail}
                                            </span>
                                        </div>
                                    </div>

                                    <span className={`ticket-status ${getStatusClass(ticket.status)}`}>
                                        {getStatusName(ticket.status)}
                                    </span>
                                </div>

                                <div className="ticket-item-footer">

                                    <div className="ticket-priority">
                                        <span>Priority:</span>

                                        <span className={`priority-badge ${getPriorityClass(ticket.priority)}`}>
                                            {getPriorityName(ticket.priority)}
                                        </span>
                                    </div>

                                    <span className="ticket-date">
                                        {new Date(ticket.createdAt).toLocaleDateString("en-GB", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric"
                                        })}
                                    </span>

                                </div>

                                <button
                                    className="ticket-update-status-btn"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedStatusTicket(ticket);
                                    }}
                                    disabled={ticket.status === 3}
                                >
                                    Update Status
                                </button>

                            </div>
                        ))}

                    </div>
                )}

            </div>

            {!loading && tickets.length > 0 && (
                <div className="pagination">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(currentPage - 1)}
                    >
                        Previous
                    </button>

                    <span>
                        Page {currentPage} of {totalPages}
                    </span>

                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(currentPage + 1)}
                    >
                        Next
                    </button>
                </div>
            )}

            {selectedStatusTicket && (
                <UpdateTicketStatus
                    ticketId={selectedStatusTicket.id}
                    currentStatus={selectedStatusTicket.status}
                    onClose={() => setSelectedStatusTicket(null)}
                    onUpdated={() => {
                        setSelectedStatusTicket(null);
                        fetchTickets();
                    }}
                />
            )}

        </div>
    );
}

export default AgentTickets;
