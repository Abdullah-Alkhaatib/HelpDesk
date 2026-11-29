import "./NotFound.css";
import { useNavigate } from "react-router-dom";
import { getToken } from "../services/tokenService";

function NotFound() {
    const navigate = useNavigate();

    return (
        <div className="not-found-page">
            <div className="not-found-content">
                <span className="not-found-code">404</span>

                <h1>Page Not Found</h1>

                <p>
                    Oops! The page you're looking for doesn't exist
                    or may have been moved.
                </p>

                <button onClick={() => navigate(getToken() ? "/dashboard" : "/login")}>
                    Back to Home
                </button>
            </div>
        </div>
    );
}

export default NotFound;