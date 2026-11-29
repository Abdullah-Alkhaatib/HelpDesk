import "./Users.css";
import { useEffect, useState } from "react";
import { getAllUsers } from "../../services/userService";
import type { GetUser } from "../../types/user";
import { toast } from "react-toastify";
import UpdateUser from "./UpdateUser";
import ToggleUserStatus from "./ToggleUserStatus";

function Users() {

    const [users, setUsers] = useState<GetUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedUser, setSelectedUser] = useState<GetUser | null>(null); // State to hold the user being edited
    const [selectedStatusUser, setSelectedStatusUser] = useState<GetUser | null>(null); // State to hold the user being activated/deactivated

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);

            const data = await getAllUsers();
            setUsers(data);
        }
        catch (error) {
            console.error("Failed to fetch users:", error);
            toast.error("Failed to load users.");
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="users-content">

            <div className="users-header">
                <div>
                    <h2>Users Management</h2>
                    <p>Manage users, roles, and account status.</p>
                </div>
            </div>

            {loading ? (
                <p>Loading users...</p>
            ) : users.length === 0 ? (
                <p>No users found.</p>
            ) : (
                <div className="users-table-container">
                    <table className="users-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Full Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Created At</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map(user => (
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.fullName}</td>
                                    <td>{user.email}</td>
                                    <td>{user.role}</td>

                                    <td>
                                        <span className={user.isActive ? "user-active" : "user-inactive"}>
                                            {user.isActive ? "Active" : "Inactive"}
                                        </span>
                                    </td>

                                    <td>
                                        {new Date(user.createdAt).toLocaleDateString("en-GB", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric"
                                        })}
                                    </td>

                                    <td>
                                        {user.role !== "Admin" ? (
                                            <>
                                                <button
                                                    className="user-edit-btn"
                                                    onClick={() => setSelectedUser(user)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className={user.isActive ? "user-deactivate-btn" : "user-activate-btn"}
                                                    onClick={() => setSelectedStatusUser(user)}
                                                >
                                                    {user.isActive ? "Deactivate" : "Activate"}
                                                </button>
                                            </>
                                        ) : (
                                            <span>—</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {selectedUser && (
                <UpdateUser
                    user={selectedUser}
                    onClose={() => setSelectedUser(null)}
                    onUpdated={() => {
                        setSelectedUser(null);
                        fetchUsers();
                    }}
                />
            )}

            {selectedStatusUser && (
                <ToggleUserStatus
                    user={selectedStatusUser}
                    onClose={() => setSelectedStatusUser(null)}
                    onUpdated={() => {
                        setSelectedStatusUser(null);
                        fetchUsers();
                    }}
                />
            )}

        </div>
    );
}

export default Users;