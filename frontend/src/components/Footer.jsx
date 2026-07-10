import React from "react";
import FooterImg from "../assets/images/Footerimg.png";

export default function Footer() {
    return (
        <footer
            className="text-center text-lg-start text-white py-4"
            style={{
                backgroundColor: "#198754", // green color same as navbar
                backgroundImage: `url(${FooterImg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                backgroundBlendMode: "overlay",
            }}
        >
            <div className="container text-center text-md-start">
                <div className="row mt-3">
                    {/* Brand / About Section */}
                    <div className="col-md-4 col-lg-4 col-xl-4 mb-4">
                        <h6 className="text-uppercase fw-bold mb-3 text-light">
                            CommunityFund Pakistan 🇵🇰
                        </h6>
                        <p className="small">
                            Empowering communities across Pakistan to bring their ideas to life.
                            Join hands to support local initiatives — from education and clean water
                            to women’s empowerment and disaster relief. Together, we build hope. 💚
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mb-4">
                        <h6 className="text-uppercase fw-bold mb-3 text-light">Quick Links</h6>
                        <p className="small mb-1"><a href="/" className="text-reset text-decoration-none">Home</a></p>
                        <p className="small mb-1"><a href="/campaigns" className="text-reset text-decoration-none">Campaigns</a></p>
                        <p className="small mb-1"><a href="/about" className="text-reset text-decoration-none">About Us</a></p>
                    </div>

                    {/* Contact Info */}
                    <div className="col-md-4 col-lg-4 col-xl-4 mx-auto mb-4">
                        <h6 className="text-uppercase fw-bold mb-3 text-light">Contact</h6>
                        <p className="small mb-1">📍 University of Engineering & Technology, Peshawar</p>
                        <p className="small mb-1">✉️ support@communityfund.pk</p>
                        <p className="small mb-1">📞 +92 300 1234567</p>
                        <p className="small mb-1">🌐 www.communityfund.pk</p>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div
                className="text-center pt-3"
                style={{
                    backgroundColor: "rgba(0, 0, 0, 0.3)",
                    fontSize: "0.85rem",
                }}
            >
                © 2025 CommunityFunding Pakistan
            </div>
        </footer>
    );
}
