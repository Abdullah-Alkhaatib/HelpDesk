export interface RegisterDto {
    fullName: string;
    email: string;
    password: string;
}

export interface LoginDto {
    email: string;
    password: string;
}

export interface AuthResponse {
    id: number;
    fullName: string;
    email: string;
    role: string;
    token: string;
}

export interface RegisterResponse {
    message: string;
}