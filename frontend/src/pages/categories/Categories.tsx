import "./Categories.css";
import { useEffect, useState } from "react";
import { getCategories } from "../../services/categoryService";
import type { GetCategory } from "../../types/category";
import AddCategory from "./AddCategory";
import UpdateCategory from "./UpdateCategory";
import ToggleCategoryStatus from "./ToggleCategoryStatus";

function Categories() {

    const [categories, setCategories] = useState<GetCategory[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<GetCategory | null>(null); // عشان نقدر نحدد الكاتيجوري اللي عايزين نعدله
    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [error, setError] = useState(false);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            setError(false);
            setLoading(true);

            const data = await getCategories();
            setCategories(data);
        }
        catch (error) {
            console.error("Failed to fetch categories:", error);
            setError(true);
        }
        finally {
            setLoading(false);
        }
    };

    const filteredCategories = categories.filter(category =>
        category.name.toLowerCase().includes(search.toLowerCase()) ||
        category.description?.toLowerCase().includes(search.toLowerCase())
    );

    const activeCount = categories.filter(category => category.isActive).length;
    const inactiveCount = categories.filter(category => !category.isActive).length;

    return (
        <div className="categories-page">

            <div className="categories-header">
                <div className="categories-heading">
                    <span className="page-subtitle">MANAGEMENT</span>
                    <h1>Categories</h1>
                    <p>
                        Manage and organize your support categories
                        in one place.
                    </p>
                </div>

                <button className="add-category-btn" onClick={() => setShowModal(true)}>
                    <span>+</span>
                    Add Category
                </button>
            </div>

            <div className="categories-stats">

                <div className="category-stat-card">
                    <div className="stat-icon total-icon">▦</div>
                    <div className="stat-info">
                        <span>Total Categories</span>
                        <h2>{categories.length}</h2>
                    </div>
                </div>

                <div className="category-stat-card">
                    <div className="stat-icon active-icon">✓</div>
                    <div className="stat-info">
                        <span>Active Categories</span>
                        <h2>{activeCount}</h2>
                    </div>
                </div>

                <div className="category-stat-card">
                    <div className="stat-icon inactive-icon">◷</div>
                    <div className="stat-info">
                        <span>Inactive Categories</span>
                        <h2>{inactiveCount}</h2>
                    </div>
                </div>

            </div>

            <div className="categories-content">

                <div className="categories-content-header">
                    <div>
                        <h2>All Categories</h2>
                        <p>
                            View and manage all support categories.
                        </p>
                    </div>

                    <div className="categories-search">
                        <span>⌕</span>
                        <input
                            type="text"
                            placeholder="Search categories..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                {loading ? (
                    <div className="categories-message">
                        Loading categories...
                    </div>
                ) : error ? (
                    <div className="categories-message">
                        Failed to load categories. Please try again.
                        <button className="retry-btn" onClick={fetchCategories} disabled={loading}>
                            Retry
                        </button>
                    </div>
                ) : (
                    <div className="categories-table-wrapper">
                        <table className="categories-table">
                            <thead>
                                <tr>
                                    <th>Category Name</th>
                                    <th>Description</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredCategories.length > 0 ? (
                                    filteredCategories.map(category => (
                                        <tr key={category.id}>
                                            <td>
                                                <div className="category-name-cell">
                                                    <div className="category-avatar">
                                                        {category.name.charAt(0).toUpperCase()}
                                                    </div>
                                                    <span>{category.name}</span>
                                                </div>
                                            </td>

                                            <td className="category-description">
                                                {category.description || "No description"}
                                            </td>

                                            <td>
                                                <span className={`category-status ${category.isActive ? "active" : "inactive"}`}>
                                                    <span className="status-dot"></span>
                                                    {category.isActive ? "Active" : "Inactive"}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="category-actions">

                                                    <button
                                                        className="edit-category-btn"
                                                        onClick={() => {
                                                            setSelectedCategory(category);
                                                            setShowUpdateModal(true);
                                                        }}
                                                    >
                                                        Edit
                                                    </button>

                                                    <ToggleCategoryStatus
                                                        category={category}
                                                        onStatusChanged={fetchCategories}
                                                    />

                                                </div>

                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={4}>
                                            <div className="categories-empty">
                                                <span>⌕</span>
                                                <h3>No categories found</h3>
                                                <p>
                                                    Try searching with a different name.
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {!loading && !error && (
                    <div className="categories-footer">
                        Showing <strong>{filteredCategories.length}</strong> of{" "}
                        <strong>{categories.length}</strong> categories
                    </div>
                )}

            </div>

            <AddCategory
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                onCategoryCreated={fetchCategories}
            />

            <UpdateCategory
                category={selectedCategory}
                isOpen={showUpdateModal}
                onClose={() => {
                    setShowUpdateModal(false);
                    setSelectedCategory(null);
                }}
                onCategoryUpdated={fetchCategories}
            />

        </div>
    );
}

export default Categories;
