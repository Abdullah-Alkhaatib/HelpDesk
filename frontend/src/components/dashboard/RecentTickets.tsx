import "./RecentTickets.css";
import type { GetTicket } from "../../types/ticket";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { getRole } from "../../services/tokenService";
import UpdateTicketStatus from "../../pages/tickets/UpdateTicketStatus";

interface RecentTicketsProps {
    tickets: GetTicket[];
    onTicketUpdated: () => void;
}

function RecentTickets({ tickets, onTicketUpdated }: RecentTicketsProps) {

    const role = getRole();

    const navigate = useNavigate();

    const [selectedTicket, setSelectedTicket] = useState<GetTicket | null>(null);

    return (
        <div className="recent-tickets-section">

            <div className="recent-tickets-header">
                <h3>Recent Tickets</h3>
                <span>Last 5 tickets</span>
            </div>

            {tickets.length === 0 ? (
                <p className="no-tickets">
                    {role === "Agent"
                        ? "You don't have any assigned tickets yet."
                        : role === "Admin"
                            ? "No tickets have been created yet."
                            : "You haven't created any tickets yet."
                    }
                </p>
            ) : (
                <div className="recent-tickets-list">
                    {tickets.map((ticket) => (
                        <div
                            className="recent-ticket-card"
                            key={ticket.id}
                            onClick={() => navigate(`/tickets/${ticket.id}`)}
                        >
                            <div>
                                <span>Ticket {tickets.indexOf(ticket) + 1}</span>
                                <h4>{ticket.title}</h4>
                                <p>{ticket.categoryName}</p>
                                <p className="ticket-customer-name">
                                    Customer: {ticket.customerName}
                                </p>
                            </div>

                            {role === "Agent" && (
                                <button
                                    className="recent-ticket-status-btn"
                                    disabled={ticket.status === 3}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedTicket(ticket);
                                    }}
                                >
                                    Update Status
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {selectedTicket && (
                <UpdateTicketStatus
                    ticketId={selectedTicket.id}
                    currentStatus={selectedTicket.status}
                    onClose={() => setSelectedTicket(null)}
                    onUpdated={() => {
                        setSelectedTicket(null);
                        onTicketUpdated();
                    }}
                />
            )}

        </div>
    );
}

export default RecentTickets;
