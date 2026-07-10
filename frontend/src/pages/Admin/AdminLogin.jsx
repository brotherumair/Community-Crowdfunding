import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa"; 
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function AdminLogin() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    
    // State for toggling visibility
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Login failed");
            }

            localStorage.setItem("adminToken", data.token);
            navigate("/admin/pending");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar />
            <div
                className="d-flex align-items-center justify-content-center bg-light py-5"
                style={{ minHeight: "calc(100vh - 140px)" }}
            >
                <div
                    className="card shadow-sm border-0"
                    style={{ maxWidth: 420, width: "90%" }}
                >
                    <div className="card-body p-4">
                        <h3 className="card-title text-center mb-3 text-success fw-bold">
                            Community Crowdfunding
                        </h3>

                        <p className="text-center text-muted mb-4 small">
                            Admin Login Panel 🇵🇰
                        </p>

                        {error && (
                            <div className="alert alert-danger py-2 text-center">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            {/* Email Field */}
                            <div className="mb-3">
                                <label htmlFor="email" className="form-label fw-semibold">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    className="form-control"
                                    placeholder="admin@gmail.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Password Field with Floating Toggle */}
                            <div className="mb-4">
                                <label htmlFor="password" className="form-label fw-semibold">
                                    Password
                                </label>
                                <div style={{ position: "relative" }}>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="password"
                                        className="form-control"
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        style={{ paddingRight: "40px" }} // Room for the icon
                                        required
                                    />
                                    
                                    {/* Icon appears only if text is present */}
                                    {formData.password.length > 0 && (
                                        <span
                                            onClick={() => setShowPassword(!showPassword)}
                                            style={{
                                                position: "absolute",
                                                right: "12px",
                                                top: "50%",
                                                transform: "translateY(-50%)",
                                                cursor: "pointer",
                                                color: "#6c757d",
                                                zIndex: 10
                                            }}
                                        >
                                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="d-grid">
                                <button
                                    type="submit"
                                    className="btn btn-success fw-bold py-2"
                                    disabled={loading}
                                >
                                    {loading ? "Logging in..." : "Login"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}