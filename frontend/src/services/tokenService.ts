const TOKEN_KEY = "token";
const Role_KEY = "role";
const USER_NAME_KEY = "userName";

export const setToken = (token: string) => {
    localStorage.setItem(TOKEN_KEY, token);
};

export const getToken = () => {
    return localStorage.getItem(TOKEN_KEY);
};

export const setRole = (role: string) => {
    localStorage.setItem(Role_KEY, role);
};

export const getRole = () => {
    return localStorage.getItem(Role_KEY);
};

export const setUserName = (userName: string) => {
    localStorage.setItem(USER_NAME_KEY, userName);
}

export const getUserName = () => {
    return localStorage.getItem(USER_NAME_KEY);
}

export const removeToken = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(Role_KEY);
    localStorage.removeItem(USER_NAME_KEY);
};