import "./CreateTicket.css";
import { useEffect, useState } from "react";
import { getCategories } from "../../services/categoryService";
import type { GetCategory } from "../../types/category";
import axios from "axios";
import { toast } from "react-toastify";
import { createTicket } from "../../services/ticketService";

function CreateTicket() {

    const [categories, setCategories] = useState<GetCategory[]>([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        categoryId: 0,
        priority: 1
    });

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const data = await getCategories();
            setCategories(data);
        } catch (error) {
            toast.error("Failed to load categories.");
            console.error("Failed to fetch categories:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: name === "categoryId" || name === "priority"
                ? Number(value)
                : value
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (formData.categoryId === 0) {
            toast.error("Please select a category.");
            return;
        }

        if (!formData.title.trim()) {
            toast.error("Please enter a title.");
            return;
        }

        if (!formData.description.trim()) {
            toast.error("Please enter a description.");
            return;
        }

        if (formData.categoryId === 0) {
            toast.error("Please select a category.");
            return;
        }

        try {
            setSubmitting(true);

            await createTicket(formData);

            toast.success("Ticket created successfully!");

            setFormData({
                title: "",
                description: "",
                categoryId: 0,
                priority: 1
            });

        } catch (error: unknown) {
            console.error("Failed to create ticket:", error);

            if (axios.isAxiosError(error)) {
                toast.error(
                    error.response?.data?.message || "Failed to create ticket."
                );
            } else {
                toast.error("Something went wrong.");
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="create-ticket-page">

            <h2>Create New Ticket</h2>

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter ticket title"
                    />
                </div>

                <div>
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Describe your issue"
                    />
                </div>

                <div>
                    <label>Category</label>

                    <select
                        name="categoryId"
                        value={formData.categoryId}
                        onChange={handleChange}
                        disabled={loading}
                    >
                        <option value={0}>Select Category</option>

                        {categories.map(category => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label>Priority</label>

                    <select
                        name="priority"
                        value={formData.priority}
                        onChange={handleChange}
                    >
                        <option value={0}>Low</option>
                        <option value={1}>Medium</option>
                        <option value={2}>High</option>
                        <option value={3}>Urgent</option>
                    </select>
                </div>

                <button type="submit" disabled={submitting || loading}>
                    {submitting ? "Creating..." : "Create Ticket"}
                </button>

            </form>

        </div>
    );
}

export default CreateTicket;