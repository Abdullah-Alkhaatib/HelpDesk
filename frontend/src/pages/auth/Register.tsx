import "./Register.css";
import { useState } from "react";
import { register } from "../../services/authService";
import type { RegisterDto } from "../../types/auth";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState<RegisterDto>({
        fullName: "",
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

        const trimmedData = {
            fullName: formData.fullName.trim(),
            email: formData.email.trim(),
            password: formData.password
        };

        if (!trimmedData.fullName || !trimmedData.email || !trimmedData.password) {
            toast.error("Please fill in all fields.");
            return;
        }

        setLoading(true);

        try {
            const response = await register(trimmedData);
            toast.success(response.message);

            setFormData({
                fullName: "",
                email: "",
                password: ""
            });

            navigate("/login");

        } catch (err) {
            if (err instanceof Error) {
                toast.error(err.message);
            } else {
                toast.error("Registration failed.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page">
            <div className="register-container">

                <div className="register-banner">
                    <div className="banner-content">
                        <h1>HelpDesk</h1>
                        <h2>Support made simple.</h2>
                        <p>
                            Manage your support requests, communicate with our team,
                            and get the help you need, all in one place.
                        </p>
                    </div>

                    <div className="banner-footer">
                        Your support journey starts here.
                    </div>
                </div>

                <div className="register-form-section">
                    <div className="register-form-container">
                        <span className="welcome-text">GET STARTED</span>

                        <h2>Create your account</h2>
                        <p className="form-description">
                            Enter your details to create your HelpDesk account.
                        </p>

                        <form className="register-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="fullName">Full Name</label>
                                <input
                                    type="text"
                                    id="fullName"
                                    name="fullName"
                                    placeholder="Enter your full name"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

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
                                    placeholder="Create a password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="register-button"
                                disabled={loading}
                            >
                                {loading ? "Creating Account..." : "Create Account"}
                            </button>
                        </form>

                        <p className="login-text">
                            Already have an account? <Link to="/login">Sign in</Link>
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Register;
