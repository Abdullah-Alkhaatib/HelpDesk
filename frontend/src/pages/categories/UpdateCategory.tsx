
import { useEffect, useState } from "react";
import { updateCategory } from "../../services/categoryService";
import type { GetCategory, UpdateCategory as UpdateCategoryDto } from "../../types/category";
import { toast } from "react-toastify";
import "./UpdateCategory.css";
import axios from "axios";

interface UpdateCategoryProps {
    category: GetCategory | null;
    isOpen: boolean;
    onClose: () => void;
    onCategoryUpdated: () => void;
}

function UpdateCategory({
    category,
    isOpen,
    onClose,
    onCategoryUpdated
}: UpdateCategoryProps) {

    const [formData, setFormData] = useState<UpdateCategoryDto>({
        name: "",
        description: ""
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (category) {
            setFormData({
                name: category.name,
                description: category.description
            });
        }
    }, [category]);

    if (!isOpen || !category) return null;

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

            await updateCategory(category.id, {
                name: formData.name.trim(),
                description: formData.description?.trim() || null
            });

            toast.success("Category updated successfully!");

            onClose();
            onCategoryUpdated();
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
        <div className="update-category-overlay" onClick={() => !loading && onClose()}>
            <div
                className="update-category-modal"
                onClick={(e) => e.stopPropagation()}
            >

                <div className="update-category-header">
                    <div>
                        <h2>Edit Category</h2>
                        <p>Update the category information.</p>
                    </div>

                    <button
                        type="button"
                        className="update-close-btn"
                        onClick={onClose}
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="update-category-body">

                        <div className="update-form-group">
                            <label htmlFor="update-category-name">
                                Category Name
                            </label>

                            <input
                                id="update-category-name"
                                type="text"
                                name="name"
                                placeholder="Enter category name"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="update-form-group">
                            <label htmlFor="update-category-description">
                                Description
                            </label>

                            <textarea
                                id="update-category-description"
                                name="description"
                                placeholder="Enter category description"
                                rows={4}
                                value={formData.description ?? ""}
                                onChange={handleChange}
                            />
                        </div>

                    </div>

                    <div className="update-category-footer">
                        <button
                            type="button"
                            className="update-cancel-btn"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="update-submit-btn"
                            disabled={loading}
                        >
                            {loading ? "Saving..." : "Save Changes"}
                        </button>
                    </div>

                </form>

            </div>
        </div>
    );
}

export default UpdateCategory;
