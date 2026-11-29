import "./UpdateUser.css";
import { useEffect, useState } from "react";
import type { GetUser, UpdateUser as UpdateUserDto } from "../../types/user";
import { updateUser } from "../../services/userService";
import { toast } from "react-toastify";

interface Props {
    user: GetUser;
    onClose: () => void;
    onUpdated: () => void;
}

function UpdateUser({ user, onClose, onUpdated }: Props) {

    const [formData, setFormData] = useState<UpdateUserDto>({
        fullName: user.fullName,
        email: user.email,
        role: user.role
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setFormData({
            fullName: user.fullName,
            email: user.email,
            role: user.role
        });
    }, [user]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if(!formData.fullName.trim()) {
            toast.error("Full name is required.");
            return;
        }

        if(!formData.email.trim()) {
            toast.error("Email is required.");
            return;
        }

        try {
            setLoading(true);

            await updateUser(user.id, formData);

            toast.success("User updated successfully.");
            onClose();
            onUpdated();
        }
        catch (error) {
            console.error("Failed to update user:", error);
            toast.error("Failed to update user.");
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="update-user-overlay">
            <div className="update-user-modal">

                <div className="update-user-header">
                    <h2>Update User</h2>
                    <button type="button" onClick={onClose}>×</button>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="update-user-field">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="update-user-field">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="update-user-field">
                        <label>Role</label>
                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                        >
                            <option value="Customer">Customer</option>
                            <option value="Agent">Agent</option>
                        </select>
                    </div>

                    <div className="update-user-actions">
                        <button type="button" onClick={onClose} className="cancel-btn">
                            Cancel
                        </button>

                        <button type="submit" disabled={loading} className="save-btn">
                            {loading ? "Saving..." : "Save Changes"}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default UpdateUser;