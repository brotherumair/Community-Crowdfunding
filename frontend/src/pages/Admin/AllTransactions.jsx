import React, { useState, useEffect } from "react";
import { Table, Form, InputGroup, Badge, Spinner, Button } from "react-bootstrap";
import { FaSearch, FaReceipt, FaWallet, FaArrowLeft, FaCheckCircle, FaUserShield } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function AllTransactions() {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    const navigate = useNavigate();
    const token = localStorage.getItem("adminToken");

    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                const res = await fetch("http://localhost:5000/api/admin/transactions", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const data = await res.json();
                setTransactions(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchTransactions();
    }, [token]);

    const filtered = transactions.filter(t =>
        t.donorName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.payerNumber?.includes(searchTerm) || // Search by sender phone/account
        t.reference?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <div className="text-center p-5"><Spinner animation="border" variant="success" /></div>;

    return (
        <div className="p-4 bg-light min-vh-100">
            {/* Header Section */}
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-3">
                <div>
                    <Button
                        variant="link"
                        size="sm"
                        className="mb-2 p-0 text-decoration-none text-muted"
                        onClick={() => navigate("/admin/stats")}
                    >
                        <FaArrowLeft className="me-2" /> Back to Dashboard
                    </Button>
                    <h2 className="fw-bold mb-0 text-dark">
                        <FaReceipt className="me-2 text-success" />
                        Donation Logs
                    </h2>
                    <p className="text-muted small mb-0">Cross-verify incoming transfers with bank statements</p>
                </div>

                <InputGroup style={{ maxWidth: '400px' }} className="shadow-sm">
                    <InputGroup.Text className="bg-white border-end-0">
                        <FaSearch className="text-muted" />
                    </InputGroup.Text>
                    <Form.Control
                        className="border-start-0 ps-0"
                        placeholder="Search name, phone, or reference..."
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </InputGroup>
            </div>

            {/* Table Section */}
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                <div className="table-responsive">
                    <Table hover className="align-middle mb-0">
                        <thead className="bg-white border-bottom">
                            <tr>
                                <th className="px-4 py-3 text-uppercase small fw-bold text-muted">Transaction Date</th>
                                <th className="py-3 text-uppercase small fw-bold text-muted">Donor Details</th>
                                <th className="py-3 text-uppercase small fw-bold text-muted">Campaign</th>
                                <th className="py-3 text-uppercase small fw-bold text-muted">Amount</th>
                                <th className="py-3 text-uppercase small fw-bold text-muted">Sender Account</th>
                                <th className="py-3 text-uppercase small fw-bold text-muted">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length > 0 ? (
                                filtered.map((t) => (
                                    <tr key={t._id}>
                                        <td className="px-4">
                                            <div className="small fw-bold text-dark">
                                                {new Date(t.createdAt).toLocaleDateString(undefined, {
                                                    month: 'short', day: 'numeric', year: 'numeric'
                                                })}
                                            </div>
                                            <div className="smaller text-muted" style={{ fontSize: '0.75rem' }}>
                                                {new Date(t.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </div>
                                        </td>
                                        <td>
                                            <div className="fw-bold text-primary">{t.donorName || "Guest"}</div>
                                            <div className="text-muted smaller">Ref: {t.reference}</div>
                                        </td>
                                        <td>
                                            <div className="text-truncate" style={{ maxWidth: '180px' }}>
                                                {t.campaignId?.title || <span className="text-danger small italic">Deleted Campaign</span>}
                                            </div>
                                        </td>
                                        <td>
                                            <div className="fw-bold text-success">
                                                Rs {t.amount?.toLocaleString()}
                                            </div>
                                        </td>
                                        <td>
                                            <Badge bg="light" text="dark" className="border fw-normal px-2 py-1">
                                                <FaWallet className="me-1 text-muted" /> {t.method}: <span className="fw-bold">{t.payerNumber}</span>
                                            </Badge>
                                        </td>
                                        <td>
                                            {t.otpVerified ? (
                                                <Badge bg="success-subtle" className="text-success border border-success-subtle px-3 py-2 rounded-pill">
                                                    <FaCheckCircle className="me-1" /> OTP Verified
                                                </Badge>
                                            ) : (
                                                <Badge bg="warning-subtle" className="text-warning border border-warning-subtle px-3 py-2 rounded-pill">
                                                    Manual Entry
                                                </Badge>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="text-center py-5 text-muted">
                                        No transaction history found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </Table>
                </div>
            </div>
        </div>
    );
}