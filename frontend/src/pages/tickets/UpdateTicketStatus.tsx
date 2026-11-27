
import "./UpdateTicketStatus.css";
import { useState } from "react";
import { updateTicketStatus } from "../../services/ticketService";
import { toast } from "react-toastify";

interface Props {
    ticketId: number;
    currentStatus: number;
    onClose: () => void;
    onUpdated: () => void;
}

function UpdateTicketStatus({ ticketId, currentStatus, onClose, onUpdated }: Props) {

    const [status, setStatus] = useState<number>(currentStatus);
    const [saving, setSaving] = useState(false);

    const handleUpdate = async () => {
        try {
            setSaving(true);

            await updateTicketStatus(ticketId, { status });

            toast.success("Ticket status updated successfully.");
            onUpdated();
            onClose();
        }
        catch (error) {
            console.error("Failed to update ticket status:", error);
            toast.error("Failed to update ticket status.");
        }
        finally {
            setSaving(false);
        }
    };

    return (
        <div className="update-status-overlay">
            <div className="update-status-modal">
                <h3>Update Ticket Status</h3>

                <select
                    value={status}
                    onChange={(e) => setStatus(Number(e.target.value))}
                >
                    <option value={0}>Open</option>
                    <option value={1}>In Progress</option>
                    <option value={2}>Resolved</option>
                    <option value={3}>Closed</option>
                </select>

                <div className="update-status-actions">
                    <button onClick={onClose} disabled={saving}>
                        Cancel
                    </button>

                    <button onClick={handleUpdate} disabled={saving || status === currentStatus}>
                        {saving ? "Updating..." : "Update"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default UpdateTicketStatus;
