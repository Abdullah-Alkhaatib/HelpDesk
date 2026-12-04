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
    const [search, setSearch] = useState("");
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

    const filteredUsers = users.filter(user => {
        const query = search.trim().toLowerCase();
        return user.fullName.toLowerCase().includes(query) ||
            user.email.toLowerCase().includes(query);
    });

    return (
        <div className="users-content">

            <div className="users-header">
                <div>
                    <h2>Users Management</h2>
                    <p>Manage users, roles, and account status.</p>
                </div>
            </div>

            {!loading && users.length > 0 && (
                <label className="users-search">
                    <span aria-hidden="true">⌕</span>
                    <input
                        type="search"
                        aria-label="Search users by name or email"
                        placeholder="Search by name or email..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </label>
            )}

            {loading ? (
                <p>Loading users...</p>
            ) : users.length === 0 ? (
                <p>No users found.</p>
            ) : filteredUsers.length === 0 ? (
                <p className="users-empty">No users match your search.</p>
            ) : (
                <div className="users-table-container">
                    <table className="users-table">
                        <thead>
                            <tr>
                                <th scope="col">ID</th>
                                <th scope="col">Full Name</th>
                                <th scope="col">Email</th>
                                <th scope="col">Role</th>
                                <th scope="col">Status</th>
                                <th scope="col">Created At</th>
                                <th scope="col">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredUsers.map(user => (
                                <tr key={user.id}>
                                    <td data-label="ID">{user.id}</td>
                                    <td data-label="Full Name">{user.fullName}</td>
                                    <td data-label="Email">{user.email}</td>
                                    <td data-label="Role">{user.role}</td>

                                    <td data-label="Status">
                                        <span className={user.isActive ? "user-active" : "user-inactive"}>
                                            {user.isActive ? "Active" : "Inactive"}
                                        </span>
                                    </td>

                                    <td data-label="Created At">
                                        {new Date(user.createdAt).toLocaleDateString("en-GB", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric"
                                        })}
                                    </td>

                                    <td data-label="Actions">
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