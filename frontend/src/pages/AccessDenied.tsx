import { removeToken } from "../services/tokenService";
import "./AccessDenied.css";
import { useNavigate } from "react-router-dom";

function AccessDenied() {
    const navigate = useNavigate();

    return (
        <div className="access-denied-page">
            <div className="access-denied-content">
                <span className="access-denied-code">403</span>

                <h1>Access Denied</h1>

                <p>
                    Sorry, you don't have permission to access this page.
                </p>

                <button onClick={() => {
                    removeToken();
                    navigate("/login");
                }}>
                    Back to Login
                </button>
            </div>
        </div>
    );
}

export default AccessDenied;
