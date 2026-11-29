
import "./UpdateTicketPriority.css";
import { useState } from "react";
import { updateTicketPriority } from "../../services/ticketService";
import { toast } from "react-toastify";

interface Props {
    ticketId: number;
    currentPriority: number;
    onClose: () => void;
    onUpdated: () => void;
}

function UpdateTicketPriority({ ticketId, currentPriority, onClose, onUpdated }: Props) {

    const [priority, setPriority] = useState<number>(currentPriority);
    const [saving, setSaving] = useState(false);

    const handleUpdate = async () => {
        if (saving) return;
        
        try {
            setSaving(true);

            await updateTicketPriority(ticketId, { priority });

            toast.success("Ticket priority updated successfully.");
            onClose();
            onUpdated();
        }
        catch (error) {
            console.error("Failed to update ticket priority:", error);
            toast.error("Failed to update ticket priority.");
        }
        finally {
            setSaving(false);
        }
    };

    return (
        <div className="update-priority-overlay">
            <div className="update-priority-modal">
                <h3>Update Ticket Priority</h3>

                <select
                    value={priority}
                    onChange={(e) => setPriority(Number(e.target.value))}
                >
                    <option value={0}>Low</option>
                    <option value={1}>Medium</option>
                    <option value={2}>High</option>
                    <option value={3}>Urgent</option>
                </select>

                <div className="update-priority-actions">
                    <button onClick={onClose} disabled={saving}>
                        Cancel
                    </button>

                    <button
                        onClick={handleUpdate}
                        disabled={saving || priority === currentPriority}
                    >
                        {saving ? "Updating..." : "Update"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default UpdateTicketPriority;
