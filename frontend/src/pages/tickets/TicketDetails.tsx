import "./TicketDetails.css";
import { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { getTicketById } from "../../services/ticketService";
import type { GetTicket } from "../../types/ticket";
import { toast } from "react-toastify";
import { getRole } from "../../services/tokenService";
import UpdateTicketStatus from "./UpdateTicketStatus";
import TicketChat from "../ticketMessage/TicketChat";

function TicketDetails() {

    const { id } = useParams();

    const [ticket, setTicket] = useState<GetTicket | null>(null);
    const [loading, setLoading] = useState(true);
    const [showUpdateStatusModal, setShowUpdateStatusModal] = useState(false);

    const fetchTicket = useCallback(async () => {
        try {
            setLoading(true);

            const ticketId = Number(id);
            if (!Number.isInteger(ticketId) || ticketId <= 0) {
                setTicket(null);
                return;
            }

            const data = await getTicketById(ticketId);
            setTicket(data);

        } catch (error) {
            console.error("Failed to fetch ticket:", error);
            toast.error("Failed to load ticket details.");
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchTicket();
    }, [fetchTicket]);

    if (loading) {
        return <div className="ticket-details-message">Loading ticket...</div>;
    }

    if (!ticket) {
        return <div className="ticket-details-message">Ticket not found.</div>;
    }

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
        <div className="ticket-details-page">

            <div className="ticket-details-header">
                <div>
                    <span className="ticket-number">
                        TICKET {ticket.id}
                    </span>

                    <h2>{ticket.title}</h2>
                    <p>{ticket.description}</p>
                </div>
            </div>

            {getRole() === "Agent" && (
                <button
                    disabled={ticket.status === 3}
                    className="ticket-update-status-btn"
                    onClick={() => setShowUpdateStatusModal(true)}
                >
                    Update Status
                </button>
            )}

            <div className="ticket-details-info">

                <div className="ticket-info-item">
                    <span>Category</span>
                    <strong>{ticket.categoryName}</strong>
                </div>

                <div className="ticket-info-item">
                    <span>Status</span>
                    <strong>{getStatusName(ticket.status)}</strong>
                </div>

                <div className="ticket-info-item">
                    <span>Priority</span>
                    <strong>{getPriorityName(ticket.priority)}</strong>
                </div>

                <div className="ticket-info-item">
                    <span>Customer</span>
                    <strong>{ticket.customerName}</strong>
                    <small className="ticket-customer-email">
                        {ticket.customerEmail}
                    </small>
                </div>

                <div className="ticket-info-item">
                    <span>Assigned Agent</span>
                    <strong>{ticket.assignedAgentName || "Unassigned"}</strong>
                </div>

                <div className="ticket-info-item">
                    <span>Created At</span>
                    <strong>{new Date(ticket.createdAt).toLocaleString("en-GB", {
                        dateStyle: "medium",
                        timeStyle: "short"
                    })}</strong>
                </div>

            </div>

            <TicketChat ticketId={ticket.id} />

            {showUpdateStatusModal && (
                <UpdateTicketStatus
                    ticketId={ticket.id}
                    currentStatus={ticket.status}
                    onClose={() => setShowUpdateStatusModal(false)}
                    onUpdated={fetchTicket}
                />
            )}

        </div>
    );
}

export default TicketDetails;
