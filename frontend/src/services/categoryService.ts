import axios from "axios";
import { getToken } from "./tokenService";
import type { GetCategory, CreateCategory, UpdateCategory } from "../types/category";

const API_URL = `${process.env.REACT_APP_API_URL}/Categories`;

const getHeaders = () => {
    return {
        headers: {
            Authorization: `Bearer ${getToken()}`
        }
    }
};

export const getCategories = async (): Promise<GetCategory[]> => {
    const response = await axios.get<GetCategory[]>(API_URL, getHeaders());
    return response.data;
}

export const createCategory = async (data: CreateCategory) => {
    const response = await axios.post(API_URL, data, getHeaders());
    return response.data;
}

export const updateCategory = async (id: number, data: UpdateCategory) => {
    const response = await axios.put(`${API_URL}/${id}`, data, getHeaders());
    return response.data;
}

export const deactivateCategory = async (id: number) => {
    const response = await axios.patch(`${API_URL}/${id}/deactivate`, {}, getHeaders());
    return response.data;
}

export const activateCategory = async (id: number) => {
    const response = await axios.patch(`${API_URL}/${id}/activate`, {}, getHeaders());
    return response.data;
}