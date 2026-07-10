import React, { useState, useEffect } from "react";
import { Table, Button, Badge, Form, InputGroup, Spinner, Alert, Modal, Row, Col, Carousel } from "react-bootstrap";
import { FaTrash, FaEye, FaSearch, FaCheck, FaTimes, FaSync, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";

export default function AllCampaigns() {
    const [campaigns, setCampaigns] = useState([]);
    const [filteredCampaigns, setFilteredCampaigns] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    // NEW: State for the Modal
    const [selectedCampaign, setSelectedCampaign] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const token = localStorage.getItem("adminToken");

    const fetchCampaigns = async () => {
        setLoading(true);
        try {
            const response = await fetch("http://localhost:5000/api/admin/campaigns", {
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await response.json();
            if (response.ok) {
                setCampaigns(data);
                setFilteredCampaigns(data);
            } else {
                setError(data.message || "Failed to fetch campaigns");
            }
        } catch (err) {
            setError("Server connection failed");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCampaigns();
    }, []);

    useEffect(() => {
        let result = campaigns;
        if (statusFilter !== "all") result = result.filter((c) => c.status === statusFilter);
        if (searchTerm) {
            result = result.filter((c) =>
                c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                c._id.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        setFilteredCampaigns(result);
    }, [searchTerm, statusFilter, campaigns]);

    const handleAction = async (id, actionType) => {
        const confirmMsg = actionType === 'delete' ? "Permanently delete?" : `Confirm ${actionType}?`;
        if (!window.confirm(confirmMsg)) return;

        try {
            let url = `http://localhost:5000/api/admin/campaigns/${id}`;
            let method = (actionType === "delete") ? "DELETE" : "PUT";
            if (actionType === "approve") url += "/approve";
            if (actionType === "reject") url += "/reject";

            const response = await fetch(url, {
                method,
                headers: { Authorization: `Bearer ${token}` },
            });

            if (response.ok) {
                if (showModal) setShowModal(false);
                fetchCampaigns();
            }
        } catch (err) {
            alert("Operation failed");
        }
    };

    // Helper to open modal
    const openPreview = (campaign) => {
        setSelectedCampaign(campaign);
        setShowModal(true);
    };

    if (loading) return <div className="text-center p-5"><Spinner animation="border" variant="success" /></div>;

    return (
        <div className="p-2">
            {error && <Alert variant="danger">{error}</Alert>}

            {/* Toolbar */}
            <div className="d-flex flex-column flex-md-row justify-content-between mb-4 gap-3">
                <div className="d-flex gap-2 align-items-center">
                    <Button variant="outline-secondary" onClick={fetchCampaigns} size="sm"><FaSync /></Button>
                    <h5 className="mb-0 fw-bold">Campaign Management</h5>
                </div>
                <div className="d-flex gap-2">
                    <InputGroup size="sm" style={{ maxWidth: '300px' }}>
                        <InputGroup.Text className="bg-white"><FaSearch /></InputGroup.Text>
                        <Form.Control
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </InputGroup>
                    <Form.Select size="sm" style={{ width: '150px' }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                        <option value="all">All Status</option>
                        <option value="approved">Approved</option>
                        <option value="pending">Pending</option>
                        <option value="rejected">Rejected</option>
                    </Form.Select>
                </div>
            </div>

            {/* Table */}
            <div className="table-responsive">
                <Table hover className="align-middle border shadow-sm">
                    <thead className="bg-light text-secondary">
                        <tr>
                            <th>Campaign</th>
                            <th>Target</th>
                            <th>Status</th>
                            <th className="text-end">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredCampaigns.map((c) => (
                            <tr key={c._id}>
                                <td>
                                    <div className="fw-bold">{c.title}</div>
                                    <small className="text-muted">{c.location?.city}</small>
                                </td>
                                <td>Rs {c.goalAmount?.toLocaleString()}</td>
                                <td>
                                    <Badge bg={c.status === 'approved' ? 'success' : c.status === 'pending' ? 'warning' : 'danger'}>
                                        {c.status}
                                    </Badge>
                                </td>
                                <td className="text-end">
                                    <Button variant="light" size="sm" className="me-2" onClick={() => openPreview(c)}>
                                        <FaEye />
                                    </Button>
                                    <Button variant="outline-danger" size="sm" onClick={() => handleAction(c._id, 'delete')}>
                                        <FaTrash />
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>

            {/* ================= PREVIEW MODAL ================= */}
            <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
                {selectedCampaign && (
                    <>
                        <Modal.Header closeButton className="bg-light">
                            <Modal.Title className="h6 fw-bold text-uppercase">
                                Campaign Verification: <span className="text-success">{selectedCampaign._id}</span>
                            </Modal.Title>
                        </Modal.Header>

                        <Modal.Body style={{ maxHeight: '80vh', overflowY: 'auto' }}>
                            <Row className="g-4">
                                <Col lg={7}>
                                    {/* CAROUSEL START */}
                                    {selectedCampaign.images && selectedCampaign.images.length > 0 ? (
                                        <Carousel
                                            interval={null} // Prevents auto-sliding so you can inspect properly
                                            className="shadow-sm rounded overflow-hidden bg-dark"
                                            indicators={selectedCampaign.images.length > 1}
                                        >
                                            {selectedCampaign.images.map((img, index) => (
                                                <Carousel.Item key={index}>
                                                    <img
                                                        className="d-block w-100"
                                                        src={img}
                                                        alt={`Slide ${index}`}
                                                        style={{
                                                            height: '400px',
                                                            objectFit: 'contain', // 'contain' ensures no part of the image is cut off
                                                            backgroundColor: '#1a1a1a'
                                                        }}
                                                    />
                                                    {selectedCampaign.images.length > 1 && (
                                                        <Carousel.Caption className="bg-dark bg-opacity-50 py-1 rounded-pill mx-auto" style={{ width: 'fit-content', px: '15px' }}>
                                                            <small>Image {index + 1} of {selectedCampaign.images.length}</small>
                                                        </Carousel.Caption>
                                                    )}
                                                </Carousel.Item>
                                            ))}
                                        </Carousel>
                                    ) : (
                                        <div className="bg-light d-flex align-items-center justify-content-center border rounded" style={{ height: '300px' }}>
                                            <span className="text-muted">No images available</span>
                                        </div>
                                    )}
                                    {/* CAROUSEL END */}
                                </Col>

                                <Col lg={5}>
                                    <div className="d-flex flex-column h-100">
                                        <h4 className="fw-bold mb-1">{selectedCampaign.title}</h4>
                                        <div className="mb-3 text-muted small">
                                            <FaMapMarkerAlt className="text-danger me-1" />
                                            {selectedCampaign.location?.city}, {selectedCampaign.location?.province}
                                        </div>

                                        <div className="p-3 bg-success border border-success rounded mb-3 shadow-sm">
                                            <div className="small text-white text-opacity-75 fw-bold text-uppercase">
                                                Financial Target
                                            </div>
                                            <h3 className="mb-0 fw-bold text-white">
                                                Rs {selectedCampaign.goalAmount?.toLocaleString()}
                                            </h3>
                                        </div>

                                        <div className="mb-3">
                                            <label className="small text-muted fw-bold d-block mb-1">CONTACT INFO</label>
                                            <div className="d-flex align-items-center gap-2">
                                                <div className="bg-light p-2 rounded flex-grow-1 border">
                                                    <FaWhatsapp className="text-success me-2" />
                                                    {selectedCampaign.whatsapp?.countryCode} {selectedCampaign.whatsapp?.number}
                                                </div>
                                                <Button
                                                    variant="outline-success"
                                                    size="sm"
                                                    onClick={() => window.open(`https://wa.me/${selectedCampaign.whatsapp?.number}`, '_blank')}
                                                >
                                                    Chat
                                                </Button>
                                            </div>
                                        </div>

                                        <div className="mb-0">
                                            <label className="small text-muted fw-bold d-block mb-1">STATUS</label>
                                            <Badge bg={
                                                selectedCampaign.status === 'approved' ? 'success' :
                                                    selectedCampaign.status === 'pending' ? 'warning' : 'danger'
                                            } className="px-3 py-2 text-capitalize">
                                                {selectedCampaign.status}
                                            </Badge>
                                        </div>
                                    </div>
                                </Col>
                            </Row>

                            <hr className="my-4" />

                            <div className="px-2">
                                <h6 className="fw-bold text-dark">Campaign Story / Description</h6>
                                <p className="text-secondary lh-base" style={{ whiteSpace: 'pre-line', fontSize: '0.95rem' }}>
                                    {selectedCampaign.description}
                                </p>
                            </div>
                        </Modal.Body>

                        <Modal.Footer className="bg-light border-top p-3 d-flex justify-content-between">
                            <Button
                                variant="link"
                                className="text-danger p-0"
                                onClick={() => handleAction(selectedCampaign._id, 'delete')}
                            >
                                <FaTrash className="me-2" /> Delete Permanent
                            </Button>

                            <div className="d-flex gap-2">
                                <Button variant="outline-secondary" onClick={() => setShowModal(false)}>
                                    Close
                                </Button>

                                {selectedCampaign.status === 'pending' && (
                                    <>
                                        <Button variant="danger" onClick={() => handleAction(selectedCampaign._id, 'reject')}>
                                            Reject
                                        </Button>
                                        <Button variant="success" onClick={() => handleAction(selectedCampaign._id, 'approve')}>
                                            Approve & Go Live
                                        </Button>
                                    </>
                                )}

                                {selectedCampaign.status === 'rejected' && (
                                    <Button variant="success" onClick={() => handleAction(selectedCampaign._id, 'approve')}>
                                        Re-Approve
                                    </Button>
                                )}
                            </div>
                        </Modal.Footer>
                    </>
                )}
            </Modal>
        </div>
    );
}