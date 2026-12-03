import axios from "axios";
import { getToken } from "./tokenService";
import type { CreateTicket, TicketFilterRequest, PagedTicketResponse, AssignTicketAgent, UpdateTicketStatus, UpdateTicketPriority, GetTicket } from "../types/ticket";

const API_URL = `${process.env.REACT_APP_API_URL}/Tickets`;

const getHeaders = () => ({
    headers: {
        Authorization: `Bearer ${getToken()}`
    }
});

export const createTicket = async (data: CreateTicket) => {
    const response = await axios.post(API_URL, data, getHeaders());
    return response.data;
};

export const getMyTickets = async (filters: TicketFilterRequest): Promise<PagedTicketResponse> => {
    const response = await axios.get<PagedTicketResponse>(API_URL, {
        ...getHeaders(),
        params: filters
    })
    return response.data;
}

// Get all tickets (for Admin)
export const getAllTickets = async (filters: TicketFilterRequest): Promise<PagedTicketResponse> => {
    const response = await axios.get<PagedTicketResponse>(API_URL, {
        ...getHeaders(),
        params: filters
    })
    return response.data;
}

// Get ticket by ID (for Admin and Agent)
export const getTicketById = async (id: number): Promise<GetTicket> => {
    const response = await axios.get<GetTicket>(
        `${API_URL}/${id}`,
        getHeaders()
    );

    return response.data;
};

// Assign a ticket to an agent (for Admin)
export const assignTicketToAgent = async (id: number, data: AssignTicketAgent) => {
    const response = await axios.put(`${API_URL}/${id}/assign`, data, getHeaders());
    return response.data;
}

// Update ticket status (for Admin and Agent)
export const updateTicketStatus = async (id: number, data: UpdateTicketStatus) => {
    const response = await axios.put(`${API_URL}/${id}/status`, data, getHeaders());
    return response.data;
}

// Update ticket priority (for Admin)
export const updateTicketPriority = async (id: number, data: UpdateTicketPriority) => {
    const response = await axios.put(`${API_URL}/${id}/priority`, data, getHeaders());
    return response.data;
}