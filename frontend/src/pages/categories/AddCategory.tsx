import "./AddCategory.css";
import { useState } from "react";
import { createCategory } from "../../services/categoryService";
import type { CreateCategory } from "../../types/category";
import { toast } from "react-toastify";
import axios from "axios";

interface AddCategoryProps {
    isOpen: boolean;
    onClose: () => void;
    onCategoryCreated: () => void;
}

function AddCategory({ isOpen, onClose, onCategoryCreated }: AddCategoryProps) {

    const [formData, setFormData] = useState<CreateCategory>({
        name: "",
        description: ""
    });

    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            toast.error("Category name is required.");
            return;
        }

        try {
            setLoading(true);

            await createCategory({
                name: formData.name.trim(),
                description: formData.description?.trim() || null
            });

            toast.success("Category created successfully!");

            setFormData({
                name: "",
                description: ""
            });

            onClose();
            onCategoryCreated();
        }
        catch (error: unknown) {
            console.error("Failed to update category:", error);

            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data?.message || "Failed to update category.");
            }
            else {
                toast.error("Something went wrong.");
            }
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="category-modal-overlay" onClick={() => !loading && onClose()}>
            <div className="category-modal" onClick={(e) => e.stopPropagation()}>

                <div className="category-modal-header">
                    <div>
                        <h2>Add New Category</h2>
                        <p>Create a new support category.</p>
                    </div>

                    <button
                        type="button"
                        className="modal-close-btn"
                        onClick={onClose}
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="category-modal-body">

                        <div className="form-group">
                            <label htmlFor="category-name">Category Name</label>
                            <input
                                id="category-name"
                                type="text"
                                name="name"
                                placeholder="Enter category name"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="category-description">Description</label>
                            <textarea
                                id="category-description"
                                name="description"
                                placeholder="Enter category description"
                                rows={4}
                                value={formData.description ?? ""}
                                onChange={handleChange}
                            />
                        </div>

                    </div>

                    <div className="category-modal-footer">
                        <button
                            type="button"
                            className="modal-cancel-btn"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="modal-submit-btn"
                            disabled={loading}
                        >
                            {loading ? "Creating..." : "Create Category"}
                        </button>
                    </div>

                </form>

            </div>
        </div>
    );
}

export default AddCategory;
