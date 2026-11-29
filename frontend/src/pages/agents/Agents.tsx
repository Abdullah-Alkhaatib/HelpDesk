import "./Agents.css";
import { useEffect, useState } from "react";
import { getAllAgents } from "../../services/userService";
import type { GetUser } from "../../types/user";
import { toast } from "react-toastify";
import UpdateUser from "../users/UpdateUser";
import ToggleUserStatus from "../users/ToggleUserStatus";

function Agents() {

    const [agents, setAgents] = useState<GetUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedAgent, setSelectedAgent] = useState<GetUser | null>(null); // State to hold the agent being edited
    const [selectedStatusAgent, setSelectedStatusAgent] = useState<GetUser | null>(null); // State to hold the agent being activated/deactivated

    useEffect(() => {
        fetchAgents();
    }, []);

    const fetchAgents = async () => {
        try {
            setLoading(true);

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

    return (
        <div className="agents-content">

            <div className="agents-header">
                <div>
                    <h2>Agents Management</h2>
                    <p>View and manage support agents.</p>
                </div>
            </div>

            {loading ? (
                <p>Loading agents...</p>
            ) : agents.length === 0 ? (
                <p>No agents found.</p>
            ) : (
                <div className="agents-table-container">
                    <table className="agents-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Full Name</th>
                                <th>Email</th>
                                <th>Status</th>
                                <th>Created At</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {agents.map(agent => (
                                <tr key={agent.id}>
                                    <td>{agent.id}</td>
                                    <td>{agent.fullName}</td>
                                    <td>{agent.email}</td>

                                    <td>
                                        <span className={agent.isActive ? "agent-active" : "agent-inactive"}>
                                            {agent.isActive ? "Active" : "Inactive"}
                                        </span>
                                    </td>

                                    <td>
                                        {new Date(agent.createdAt).toLocaleDateString("en-GB", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric"
                                        })}
                                    </td>

                                    <td>
                                        <button
                                            className="user-edit-btn"
                                            onClick={() => setSelectedAgent(agent)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className={agent.isActive ? "user-deactivate-btn" : "user-activate-btn"}
                                            onClick={() => setSelectedStatusAgent(agent)}
                                        >
                                            {agent.isActive ? "Deactivate" : "Activate"}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {selectedAgent && (
                <UpdateUser
                    user={selectedAgent}
                    onClose={() => setSelectedAgent(null)}
                    onUpdated={() => {
                        setSelectedAgent(null);
                        fetchAgents();
                    }}
                />
            )}

            {selectedStatusAgent && (
                <ToggleUserStatus
                    user={selectedStatusAgent}
                    onClose={() => setSelectedStatusAgent(null)}
                    onUpdated={() => {
                        setSelectedStatusAgent(null);
                        fetchAgents();
                    }}
                />
            )}

        </div>
    );
}

export default Agents;