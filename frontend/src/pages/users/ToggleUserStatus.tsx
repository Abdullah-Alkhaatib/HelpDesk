import "./ToggleUserStatus.css";
import { useState } from "react";
import type { GetUser } from "../../types/user";
import { updateUserStatus } from "../../services/userService";
import { toast } from "react-toastify";

interface Props {
    user: GetUser;
    onClose: () => void;
    onUpdated: () => void;
}

function ToggleUserStatus({ user, onClose, onUpdated }: Props) {

    const [loading, setLoading] = useState(false);

    const handleConfirm = async () => {
        if (loading) return;
        
        try {
            setLoading(true);

            await updateUserStatus(user.id, {
                isActive: !user.isActive
            });

            toast.success(
                user.isActive
                    ? "User deactivated successfully."
                    : "User activated successfully."
            );

            onClose();
            onUpdated();
        }
        catch (error) {
            console.error("Failed to update user status:", error);
            toast.error("Failed to update user status.");
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="toggle-user-overlay">
            <div className="toggle-user-modal">

                <h2>
                    {user.isActive ? "Deactivate User" : "Activate User"}
                </h2>

                <p>
                    Are you sure you want to {user.isActive ? "deactivate" : "activate"}{" "}
                    <strong>{user.fullName}</strong>?
                </p>

                <div className="toggle-user-actions">
                    <button
                        type="button"
                        className="toggle-cancel-btn"
                        onClick={onClose}
                        disabled={loading}
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        className="toggle-confirm-btn"
                        onClick={handleConfirm}
                        disabled={loading}
                    >
                        {loading
                            ? "Please wait..."
                            : user.isActive
                                ? "Deactivate"
                                : "Activate"}
                    </button>
                </div>

            </div>
        </div>
    );
}

export default ToggleUserStatus;