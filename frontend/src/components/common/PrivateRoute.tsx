
import { Navigate, Outlet } from "react-router-dom";
import { getToken, removeToken } from "../../services/tokenService";

function PrivateRoute() {
    const token = getToken();

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        const isExpired = payload.exp * 1000 < Date.now();

        if (isExpired) {
            removeToken();
            return <Navigate to="/login" replace />;
        }
    } catch {
        removeToken();
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default PrivateRoute;
