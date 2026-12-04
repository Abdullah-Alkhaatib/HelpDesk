import type { AuthResponse, LoginDto, RegisterDto, RegisterResponse } from "../types/auth";

const API_URL = `${process.env.REACT_APP_API_URL}/Auth`;

export const register = async (data: RegisterDto): Promise<RegisterResponse> => {
    const response = await fetch(`${API_URL}/Register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to register");
    }

    return response.json();
}

export const login = async (data: LoginDto): Promise<AuthResponse> => {
    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to login");
    }

    return response.json();
}

export const refreshToken = async (): Promise<AuthResponse> => {
    const response = await fetch(`${API_URL}/refresh`, {
        method: "POST",
        credentials: "include"
    });

    if (!response.ok) {
        throw new Error("Failed to refresh token");
    }

    return response.json();
};