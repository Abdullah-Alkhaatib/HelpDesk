export interface GetUser {
    id: number;
    fullName: string;
    email: string;
    role: string;
    createdAt: string;
    isActive: boolean;
}

export interface UpdateUser {
    fullName: string;
    email: string;
    role: string;
}

export interface UpdateUserStatus {
    isActive: boolean;
}