import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark sticky-top" style={{ backgroundColor: "#198754" }}> {/* Bootstrap's 'success' green */}
            <div className="container-fluid">
                {/* Brand name */}
                <Link className="navbar-brand fw-bold text-white" to="/">
                    CommunityFunding 🇵🇰
                </Link>

                {/* Toggler for mobile */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                    aria-controls="navbarSupportedContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Navbar links */}
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0">

                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/">
                                Home
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/campaigns">
                                Campaigns
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/admin/login">
                                Login
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/about">
                                About Us
                            </Link>
                        </li>

                    </ul>
                </div>
            </div>
        </nav>
    );
}
