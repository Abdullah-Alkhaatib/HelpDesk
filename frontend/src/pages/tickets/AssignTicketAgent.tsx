import "./AssignTicketAgent.css";
import { useEffect, useState } from "react";
import { getAllAgents } from "../../services/userService";
import { assignTicketToAgent } from "../../services/ticketService";
import type { GetUser } from "../../types/user";
import { toast } from "react-toastify";

interface Props {
    ticketId: number;
    onClose: () => void;
    onAssigned: () => void;
}

function AssignTicketAgent({ ticketId, onClose, onAssigned }: Props) {

    const [agents, setAgents] = useState<GetUser[]>([]);
    const [selectedAgentId, setSelectedAgentId] = useState<number>(0);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchAgents();
    }, []);

    const fetchAgents = async () => {
        try {
            const data = await getAllAgents();
            setAgents(data);
        }
        catch (error) {
            console.error("Failed to fetch agents:", error);
            toast.error("Failed to load agents.");
        }
        finally {
            setLoading(false);
        }
    };

    const handleAssign = async () => {
        if (saving) return;
        
        if (selectedAgentId === 0) {
            toast.warning("Please select an agent.");
            return;
        }

        try {
            setSaving(true);

            await assignTicketToAgent(ticketId, {
                agentId: selectedAgentId
            });

            toast.success("Agent assigned successfully.");
            onClose();
            onAssigned();
        }
        catch (error) {
            console.error("Failed to assign agent:", error);
            toast.error("Failed to assign agent.");
        }
        finally {
            setSaving(false);
        }
    };

    return (
        <div className="assign-agent-overlay">
            <div className="assign-agent-modal">
                <h3>Assign Ticket to Agent</h3>

                {loading ? (
                    <p>Loading agents...</p>
                ) : agents.length === 0 ? (
                    <p>No active agents found.</p>
                ) : (
                    <select
                        value={selectedAgentId}
                        onChange={(e) => setSelectedAgentId(Number(e.target.value))}
                    >
                        <option value={0}>Select an agent</option>

                        {agents.map(agent => (
                            <option key={agent.id} value={agent.id}>
                                {agent.fullName} ({agent.email})
                            </option>
                        ))}
                    </select>
                )}

                <div className="assign-agent-actions">
                    <button onClick={onClose} disabled={saving}>
                        Cancel
                    </button>

                    <button
                        onClick={handleAssign}
                        disabled={loading || agents.length === 0 || saving}
                    >
                        {saving ? "Assigning..." : "Assign"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default AssignTicketAgent;
