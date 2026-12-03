import axios from "axios";
import { getToken } from "./tokenService";
import type { GetUser, UpdateUser, UpdateUserStatus } from "../types/user";

const API_URL = `${process.env.REACT_APP_API_URL}/Users`;

const getHeaders = () => ({
    headers: {
        Authorization: `Bearer ${getToken()}`
    }
});

// Get all users
export const getAllUsers = async (): Promise<GetUser[]> => {
    const response = await axios.get<GetUser[]>(API_URL, getHeaders());
    return response.data;
};

// Update user
export const updateUser = async (id: number, data: UpdateUser) => {
    const response = await axios.put(`${API_URL}/${id}`, data, getHeaders());
    return response.data;
};

// Update user status
export const updateUserStatus = async (id: number, data: UpdateUserStatus) => {
    const response = await axios.patch(`${API_URL}/${id}/status`, data, getHeaders());
    return response.data;
};

// Get all active Agents
export const getAllAgents = async (): Promise<GetUser[]> => {
    const response = await axios.get<GetUser[]>(`${API_URL}/agents`, getHeaders());
    return response.data;
};