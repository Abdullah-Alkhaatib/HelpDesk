import "./Login.css";
import { useState } from "react";
import type React from "react";
import { login } from "../../services/authService";
import type { LoginDto } from "../../types/auth";
import { setRole, setToken, setUserName } from "../../services/tokenService";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState<LoginDto>({
        email: "",
        password: ""
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if(!formData.email.trim() || !formData.password.trim()) {
            toast.error("Please fill in all fields.");
            return;
        }

        setLoading(true);

        try {
            const response = await login(formData);

            setToken(response.token);
            setRole(response.role);
            setUserName(response.fullName);

            toast.success("Login successful!");

            navigate("/dashboard");

        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message);
            } else {
                toast.error("Failed to login.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">

                <div className="login-banner">
                    <div className="banner-content">
                        <h1>HelpDesk</h1>
                        <h2>Welcome back.</h2>
                        <p>
                            Sign in to manage your support tickets,
                            communicate with your support team,
                            and stay updated.
                        </p>
                    </div>

                    <div className="banner-footer">
                        We're here to help you.
                    </div>
                </div>

                <div className="login-form-section">
                    <div className="login-form-container">
                        <span className="welcome-text">WELCOME BACK</span>

                        <h2>Sign in to your account</h2>
                        <p className="form-description">
                            Enter your credentials to access your account.
                        </p>

                        <form className="login-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="password">Password</label>
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="login-button"
                                disabled={loading}
                            >
                                {loading ? "Signing In..." : "Sign In"}
                            </button>
                        </form>

                        <p className="register-text">
                            Don't have an account?{" "}
                            <Link to="/register">Create account</Link>
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Login;
