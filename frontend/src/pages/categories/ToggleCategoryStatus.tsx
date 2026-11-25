
import { useState } from "react";
import {
    activateCategory,
    deactivateCategory
} from "../../services/categoryService";
import type { GetCategory } from "../../types/category";
import { toast } from "react-toastify";
import "./ToggleCategoryStatus.css";

interface ToggleCategoryStatusProps {
    category: GetCategory;
    onStatusChanged: () => void;
}

function ToggleCategoryStatus({
    category,
    onStatusChanged
}: ToggleCategoryStatusProps) {

    const [showConfirm, setShowConfirm] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleToggleStatus = async () => {
        try {
            setLoading(true);

            if (category.isActive) {
                await deactivateCategory(category.id);
                toast.success("Category deactivated successfully!");
            }
            else {
                await activateCategory(category.id);
                toast.success("Category activated successfully!");
            }

            setShowConfirm(false);
            onStatusChanged();
        }
        catch (error) {
            console.error("Failed to change category status:", error);
            toast.error("Failed to change category status.");
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <>
            <button
                className={
                    category.isActive
                        ? "deactivate-category-btn"
                        : "activate-category-btn"
                }
                onClick={() => setShowConfirm(true)}
            >
                {category.isActive ? "Deactivate" : "Activate"}
            </button>

            {showConfirm && (
                <div
                    className="status-modal-overlay"
                    onClick={() => !loading && setShowConfirm(false)}
                >
                    <div
                        className="status-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className={`status-modal-icon ${category.isActive ? "deactivate" : "activate"}`}>
                            {category.isActive ? "!" : "✓"}
                        </div>

                        <h2>
                            {category.isActive
                                ? "Deactivate Category?"
                                : "Activate Category?"}
                        </h2>

                        <p>
                            Are you sure you want to {category.isActive ? "deactivate" : "activate"}{" "}
                            <strong>{category.name}</strong>?
                        </p>

                        <div className="status-modal-actions">
                            <button
                                className="status-cancel-btn"
                                onClick={() => setShowConfirm(false)}
                                disabled={loading}
                            >
                                Cancel
                            </button>

                            <button
                                className={`status-confirm-btn ${category.isActive ? "deactivate" : "activate"}`}
                                onClick={handleToggleStatus}
                                disabled={loading}
                            >
                                {loading
                                    ? "Processing..."
                                    : category.isActive
                                        ? "Yes, Deactivate"
                                        : "Yes, Activate"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default ToggleCategoryStatus;
