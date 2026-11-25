export interface GetCategory {
    id: number;
    name: string;
    description: string | null;
    isActive: boolean;
}

export interface CreateCategory {
    name: string;
    description: string | null;
}

export interface UpdateCategory {
    name: string;
    description: string | null;
}