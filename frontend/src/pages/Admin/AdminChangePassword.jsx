import { useState } from "react";
import { toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function AdminChangePassword() {
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    
    // Single state to toggle BOTH fields at once
    const [showAll, setShowAll] = useState(false);

    const token = localStorage.getItem("adminToken");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch("http://localhost:5000/api/admin/change-password", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ currentPassword, newPassword }),
        });

        const data = await res.json();
        if (!res.ok) {
            toast.error(data.message || "Something went wrong");
            return;
        }
        toast.success("Password updated successfully 🎉");
        setCurrentPassword("");
        setNewPassword("");
        setShowAll(false); // Reset visibility after success
    };

    // Helper to render the toggle icon
    const PasswordIcon = () => (
        <span 
            onClick={() => setShowAll(!showAll)}
            style={{
                position: 'absolute',
                right: '15px',
                top: '50%',
                transform: 'translateY(-50%)',
                cursor: 'pointer',
                zIndex: 10,
                color: '#6c757d'
            }}
        >
            {showAll ? <FaEyeSlash /> : <FaEye />}
        </span>
    );

    return (
        <div className="container mt-5">
            <h3 className="text-success mb-4">Change Password</h3>

            <form onSubmit={handleSubmit} className="card p-4 shadow" style={{ maxWidth: "500px" }}>
                
                {/* Current Password Field */}
                <div className="mb-3">
                    <label className="form-label fw-semibold">Current Password</label>
                    <div style={{ position: 'relative' }}>
                        <input
                            type={showAll ? "text" : "password"}
                            className="form-control"
                            style={{ paddingRight: '45px' }} // Space for the icon
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            required
                        />
                        {/* Only show icon if there is text in THIS field */}
                        {currentPassword.length > 0 && <PasswordIcon />}
                    </div>
                </div>

                {/* New Password Field */}
                <div className="mb-4">
                    <label className="form-label fw-semibold">New Password</label>
                    <div style={{ position: 'relative' }}>
                        <input
                            type={showAll ? "text" : "password"}
                            className="form-control"
                            style={{ paddingRight: '45px' }}
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            required
                        />
                        {/* Only show icon if there is text in THIS field */}
                        {newPassword.length > 0 && <PasswordIcon />}
                    </div>
                </div>

                <button className="btn btn-success w-100 fw-bold py-2">
                    Update Password
                </button>
            </form>
        </div>
    );
}