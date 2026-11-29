import { Navigate, Outlet } from "react-router-dom";
import { getRole } from "../../services/tokenService";

interface RoleRouteProps {
    allowedRoles: string[];
}

function RoleRoute({ allowedRoles }: RoleRouteProps) {

    const role = getRole();

    if (!role || !allowedRoles.includes(role)) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}

export default RoleRoute;