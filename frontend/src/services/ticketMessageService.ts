import axios from "axios";
import { getToken } from "./tokenService";
import type { TicketMessage, SendTicketMessage } from "../types/ticketMessage";

const API_URL = `${process.env.REACT_APP_API_URL}/TicketMessage`;

const getHeaders = () => ({
    headers: {
        Authorization: `Bearer ${getToken()}`
    }
});

// Get messages by ticket ID
export const getTicketMessages = async (ticketId: number): Promise<TicketMessage[]> => {
    const response = await axios.get<TicketMessage[]>(
        `${API_URL}/${ticketId}/messages`,
        getHeaders()
    );

    return response.data;
};

// Send message
export const sendTicketMessage = async (
    ticketId: number,
    data: SendTicketMessage
): Promise<TicketMessage> => {
    const response = await axios.post<TicketMessage>(
        `${API_URL}/${ticketId}/messages`,
        data,
        getHeaders()
    );

    return response.data;
};