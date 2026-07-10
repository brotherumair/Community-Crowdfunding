import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";

export default function Donate() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [campaign, setCampaign] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [receiptData, setReceiptData] = useState(null);

    const [otpSent, setOtpSent] = useState(false);
    const [sessionId, setSessionId] = useState(null);
    const [userEnteredOtp, setUserEnteredOtp] = useState("");

    const [form, setForm] = useState({
        donorName: "",
        amount: "",
        method: "JazzCash",
        payerNumber: "",
    });

    // ================= FETCH CAMPAIGN =================
    useEffect(() => {
        const fetchCampaign = async () => {
            try {
                const response = await fetch(
                    `http://localhost:5000/api/campaigns/${id}`
                );
                const data = await response.json();
                setCampaign(data);
            } catch (err) {
                console.error("Error fetching campaign:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchCampaign();
    }, [id]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // ================= OTP REQUEST =================
    const handleRequestOtp = async () => {
        if (!form.payerNumber || !form.amount) {
            alert("Enter amount and number first.");
            return;
        }

        const newSessionId = Date.now().toString();
        setSessionId(newSessionId);

        try {
            const response = await fetch(
                `http://localhost:5000/api/donations/${id}/generate-otp`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ sessionId: newSessionId }),
                }
            );

            const data = await response.json();

            if (response.ok) {
                alert(`DEMO OTP: ${data.otp}`);
                setOtpSent(true);
            } else {
                alert(data.message || "OTP generation failed");
            }
        } catch {
            alert("Failed to generate OTP");
        }
    };

    // ================= SUBMIT DONATION =================
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const payload = {
            ...form,
            otp: userEnteredOtp,
            sessionId,
            reference: "WEB-REF-" + Date.now(),
        };

        try {
            const response = await fetch(
                `http://localhost:5000/api/donations/${id}`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                }
            );

            const result = await response.json();

            if (response.ok) {
                const receipt = {
                    donorName: form.donorName,
                    amount: form.amount,
                    method: form.method,
                    campaign: result.campaignTitle || campaign?.title || "Campaign Donation",
                    date: new Date().toLocaleString(),
                    reference: payload.reference,
                };

                setReceiptData(receipt);
                setShowModal(true);
            } else {
                alert(result.message || "Donation failed");
            }
        } catch {
            alert("Connection error");
        } finally {
            setIsSubmitting(false);
        }
    };

    // ================= PDF GENERATION =================
    const generateReceiptPDF = () => {
        const pdf = new jsPDF();

        pdf.setFontSize(18);
        pdf.text("Donation Receipt", 20, 20);

        pdf.setFontSize(12);
        pdf.text(`Campaign: ${receiptData.campaign}`, 20, 40);
        pdf.text(`Donor: ${receiptData.donorName}`, 20, 50);
        pdf.text(`Amount: PKR ${receiptData.amount}`, 20, 60);
        pdf.text(`Method: ${receiptData.method}`, 20, 70);
        pdf.text(`Reference: ${receiptData.reference}`, 20, 80);
        pdf.text(`Date: ${receiptData.date}`, 20, 90);

        pdf.save("Donation_Receipt.pdf");
    };

    // ================= LOADING STATE =================
    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                <div className="spinner-border text-success"></div>
            </div>
        );
    }

    return (
        <div className="container py-5">
            <div className="row justify-content-center">

                {/* ================= CAMPAIGN CARD DISPLAY ================= */}
                {campaign && (
                    <div className="col-md-6 mb-4">
                        <div className="card shadow border-success">
                            <img
                                src={
                                    campaign.images?.length > 0
                                        ? campaign.images[0]
                                        : "https://via.placeholder.com/400"
                                }
                                className="card-img-top"
                                style={{ height: "250px", objectFit: "cover" }}
                                alt={campaign.title}
                            />
                            <div className="card-body">
                                <h4 className="fw-bold text-success">
                                    {campaign.title}
                                </h4>

                                <p className="text-muted">
                                    {campaign.location?.city},{" "}
                                    {campaign.location?.province}
                                </p>

                                <p className="fw-bold text-success">
                                    Goal: PKR{" "}
                                    {Number(campaign.goalAmount).toLocaleString()}
                                </p>

                                <p>{campaign.description}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* ================= DONATION FORM ================= */}
                <div className="col-md-6">
                    <div className="card shadow-lg border-success">
                        <div className="card-header bg-success text-white text-center">
                            <h4 className="mb-1">Make a Donation</h4>
                            <small>{campaign?.title}</small>
                        </div>

                        <div className="card-body">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Your Name</label>
                                    <input
                                        type="text"
                                        className="form-control border-success"
                                        name="donorName"
                                        value={form.donorName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="row mb-3">
                                    <div className="col-7">
                                        <label className="form-label">Amount (PKR)</label>
                                        <input
                                            type="number"
                                            className="form-control border-success"
                                            name="amount"
                                            value={form.amount}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-5">
                                        <label className="form-label">Method</label>
                                        <select
                                            className="form-select border-success"
                                            name="method"
                                            value={form.method}
                                            onChange={handleChange}
                                        >
                                            <option value="JazzCash">JazzCash</option>
                                            <option value="EasyPaisa">EasyPaisa</option>
                                            <option value="BankTransfer">Bank</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Your{" "}
                                        {form.method === "BankTransfer"
                                            ? "Account/IBAN"
                                            : "Account Number"}
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control border-success"
                                        name="payerNumber"
                                        value={form.payerNumber}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                {!otpSent ? (
                                    <button
                                        type="button"
                                        className="btn btn-success w-100"
                                        onClick={handleRequestOtp}
                                    >
                                        Verify & Proceed
                                    </button>
                                ) : (
                                    <>
                                        <div className="mb-3">
                                            <label className="form-label">Enter OTP</label>
                                            <input
                                                type="text"
                                                maxLength="4"
                                                className="form-control text-center border-success"
                                                value={userEnteredOtp}
                                                onChange={(e) =>
                                                    setUserEnteredOtp(e.target.value)
                                                }
                                                required
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            className="btn btn-success w-100"
                                            disabled={isSubmitting}
                                        >
                                            {isSubmitting
                                                ? "Processing..."
                                                : "Confirm Donation"}
                                        </button>
                                    </>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* ================= RECEIPT MODAL ================= */}
            {showModal && receiptData && (
                <div
                    className="modal show fade d-block"
                    tabIndex="-1"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                    <div className="modal-dialog">
                        <div className="modal-content p-4">
                            <div className="text-center">
                                <h4 className="text-success mb-3">
                                    Donation Successful 🎉
                                </h4>
                            </div>

                            <div className="border rounded p-3 mb-3 bg-light">
                                <h6 className="text-success">Receipt Details</h6>
                                <hr />
                                <p><strong>Campaign:</strong> {receiptData.campaign}</p>
                                <p><strong>Donor:</strong> {receiptData.donorName}</p>
                                <p><strong>Amount:</strong> PKR {receiptData.amount}</p>
                                <p><strong>Method:</strong> {receiptData.method}</p>
                                <p><strong>Reference:</strong> {receiptData.reference}</p>
                                <p><strong>Date:</strong> {receiptData.date}</p>
                            </div>

                            <button
                                className="btn btn-success w-100 mb-2"
                                onClick={generateReceiptPDF}
                            >
                                Download PDF Receipt
                            </button>

                            <button
                                className="btn btn-outline-success w-100"
                                onClick={() => navigate("/campaigns")}
                            >
                                Back to Campaigns
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}