import React from "react";

export default function About() {
    return (
        <div className="container py-5">

            {/* Page Heading */}
            <div className="text-center mb-5">
                <h2 className="fw-bold text-success">About Us</h2>
                <div
                    style={{
                        width: "100%",
                        height: "5px",
                        backgroundColor: "#28a745",
                        borderRadius: "9px",
                        marginBottom: "16px",
                    }}
                />
                <p className="text-muted">
                    Empowering local communities through transparent and accessible crowdfunding.
                </p>
            </div>

            {/* Who We Are */}
            <div className="row mb-5 p-4 rounded shadow-sm" style={{ backgroundColor: "#e9f7ef" }}>
                <div className="col-md-12">
                    <h3 className="fw-bold text-success">Who We Are</h3>
                    <p>
                        We are a community-driven crowdfunding platform designed to help individuals,
                        families, and small local projects receive direct support from donors.
                        Whether it’s building a village well, supporting a small business, or
                        assisting a struggling family — our platform connects people who need help
                        with those willing to contribute.
                    </p>
                </div>
            </div>

            {/* Problem Section */}
            <div className="row mb-5 p-4 rounded shadow-sm" style={{ backgroundColor: "#f0fff4" }}>
                <div className="col-md-12">
                    <h3 className="fw-bold text-success">The Problem We Solve</h3>
                    <p>
                        Many small and rural communities lack access to large fundraising platforms.
                        Their causes often go unnoticed because they do not reach the global audience.
                        Additionally, trust issues and lack of transparency make it difficult for donors
                        to confidently support local projects.
                    </p>
                    <p>
                        We solve this by offering a simple, verified, and transparent system where every
                        donation — big or small — makes immediate local impact.
                    </p>
                </div>
            </div>

            {/* Our Mission */}
            <div className="text-center mb-5 p-4 rounded shadow-sm" style={{ backgroundColor: "#e8fce8" }}>
                <h3 className="fw-bold text-success">Our Mission</h3>
                <p className="col-md-8 mx-auto">
                    To empower underserved communities by providing a safe, easy-to-use crowdfunding
                    platform where donors can directly support meaningful local causes.
                </p>
            </div>

            {/* Values Section */}
            <div className="row text-center mb-5">
                <div className="col-md-4">
                    <div className="p-4 border rounded shadow-sm" style={{ backgroundColor: "#f3fff3" }}>
                        <i className="bi bi-people-fill display-5 text-success"></i>
                        <h5 className="fw-bold mt-3">Community First</h5>
                        <p>We focus on real local problems and real people who need help.</p>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="p-4 border rounded shadow-sm" style={{ backgroundColor: "#ebffef" }}>
                        <i className="bi bi-shield-check display-5 text-success"></i>
                        <h5 className="fw-bold mt-3">Transparency</h5>
                        <p>Every project is verified to build trust between donors and creators.</p>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="p-4 border rounded shadow-sm" style={{ backgroundColor: "#eaffea" }}>
                        <i className="bi bi-heart-fill display-5 text-success"></i>
                        <h5 className="fw-bold mt-3">Empathy</h5>
                        <p>We believe small contributions can create big change in someone’s life.</p>
                    </div>
                </div>
            </div>

            {/* How it Works */}
            <div className="text-center mb-4">
                <h3 className="fw-bold text-success">How It Works</h3>
            </div>

            <div className="row text-center">
                <div className="col-md-4 mb-4">
                    <div className="p-4 rounded shadow-sm" style={{ backgroundColor: "#e8ffee" }}>
                        <i className="bi bi-upload display-5 text-success"></i>
                        <h6 className="fw-bold mt-3">1. Create Campaign</h6>
                        <p>Users can submit their local causes with details.</p>
                    </div>
                </div>

                <div className="col-md-4 mb-4">
                    <div className="p-4 rounded shadow-sm" style={{ backgroundColor: "#e6ffe6" }}>
                        <i className="bi bi-people display-5 text-success"></i>
                        <h6 className="fw-bold mt-3">2. Get Donors</h6>
                        <p>Donors browse verified local causes and contribute easily.</p>
                    </div>
                </div>

                <div className="col-md-4 mb-4">
                    <div className="p-4 rounded shadow-sm" style={{ backgroundColor: "#f0fff0" }}>
                        <i className="bi bi-emoji-smile display-5 text-success"></i>
                        <h6 className="fw-bold mt-3">3. Make Impact</h6>
                        <p>Every donation helps uplift a community in a meaningful way.</p>
                    </div>
                </div>
            </div>

        </div>
    );
}
