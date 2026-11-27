import "./TicketFilters.css";
import type { GetCategory } from "../../types/category";

interface TicketFiltersProps {
    categories: GetCategory[];
    search: string;
    status: string;
    priority: string;
    categoryId: string;

    onSearchChange: (value: string) => void;
    onStatusChange: (value: string) => void;
    onPriorityChange: (value: string) => void;
    onCategoryChange: (value: string) => void;
    onClearFilters: () => void;
}

function TicketFilters({
    categories,
    search,
    status,
    priority,
    categoryId,
    onSearchChange,
    onStatusChange,
    onPriorityChange,
    onCategoryChange,
    onClearFilters
}: TicketFiltersProps) {

    return (
        <div className="ticket-filters">

            <input
                type="text"
                placeholder="Search tickets by title..."
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
            />

            <select
                value={status}
                onChange={(e) => onStatusChange(e.target.value)}
            >
                <option value="">All Statuses</option>
                <option value="0">Open</option>
                <option value="1">In Progress</option>
                <option value="2">Resolved</option>
                <option value="3">Closed</option>
            </select>

            <select
                value={priority}
                onChange={(e) => onPriorityChange(e.target.value)}
            >
                <option value="">All Priorities</option>
                <option value="0">Low</option>
                <option value="1">Medium</option>
                <option value="2">High</option>
                <option value="3">Urgent</option>
            </select>

            <select
                value={categoryId}
                onChange={(e) => onCategoryChange(e.target.value)}
            >
                <option value="">All Categories</option>

                {categories.map(category => (
                    <option key={category.id} value={category.id}>
                        {category.name}
                    </option>
                ))}
            </select>

            <button
                type="button"
                onClick={onClearFilters}
            >
                Clear Filters
            </button>

        </div>
    );
}

export default TicketFilters;