export interface CreateTicket {
    title: string;
    description: string;
    categoryId: number;
    priority: number;
}

export interface GetTicket {
    id: number;
    title: string;
    description: string;
    customerId: number;
    customerName: string;
    customerEmail: string;
    assignedAgentId: number | null;
    assignedAgentName: string | null;
    categoryId: number;
    categoryName: string;
    status: number;
    priority: number;
    createdAt: string;
    updatedAt: string | null;
    resolvedAt: string | null;
}

export interface TicketFilterRequest {
    currentPage: number;
    pageSize: number;
    search?: string;
    status?: number;
    priority?: number;
    categoryId?: number;
}

export interface PagedTicketResponse {
    tickets: GetTicket[];
    currentPage: number;
    pageSize: number;
    totalFilteredRecords: number;
    totalPages: number;
}

export interface AssignTicketAgent {
    agentId: number;
}

export interface UpdateTicketStatus {
    status: number;
}

export interface UpdateTicketPriority {
    priority: number;
}