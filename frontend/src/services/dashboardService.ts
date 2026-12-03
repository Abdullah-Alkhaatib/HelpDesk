import axios from "axios";
import { getToken } from "./tokenService";
import type { DashboardStats, UserDashboardStats } from "../types/dashboard";
import { GetTicket } from "../types/ticket";

const API_URL = `${process.env.REACT_APP_API_URL}/Dashboard`;

const getHeaders = () => ({
    headers: {
        Authorization: `Bearer ${getToken()}`
    }
});

export const getDashboardStats = async (): Promise<DashboardStats> => {
    const response = await axios.get<DashboardStats>(`${API_URL}/stats`,
        getHeaders()
    );

    return response.data;
};


export const getUserDashboardStats = async (): Promise<UserDashboardStats> => {
    const response = await axios.get<UserDashboardStats>(
        `${API_URL}/user-stats`,
        getHeaders()
    );

    return response.data;
};

// getRecentTickets for a user (customer or agent)
export const getRecentTickets = async (): Promise<GetTicket[]> => {
    const response = await axios.get<GetTicket[]>(
        `${API_URL}/recent-tickets`,
        getHeaders()
    );

    return response.data;
};