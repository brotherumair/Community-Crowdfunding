import { useEffect, useRef, useState } from "react";
import { RejectModal, ConfirmButton } from "../../components/admin/AdminActions";
import { FaCheck, FaTimes } from "react-icons/fa";

export default function PendingCampaigns() {
    const [campaigns, setCampaigns] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [rejectingId, setRejectingId] = useState(null);

    const rejectRef = useRef(null);
    const token = localStorage.getItem("adminToken");

    /* ===============================
       FETCH PENDING CAMPAIGNS
    =============================== */
    const fetchPending = async () => {
        try {
            const res = await fetch(
                "http://localhost:5000/api/admin/campaigns/pending",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await res.json();
            if (!res.ok) throw new Error(data.message);

            setCampaigns(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPending();
    }, []);

    useEffect(() => {
        if (rejectingId && rejectRef.current) {
            rejectRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [rejectingId]);

    /* ===============================
       APPROVE
    =============================== */
    const approveCampaign = async (id) => {
        await fetch(
            `http://localhost:5000/api/admin/campaigns/${id}/approve`,
            {
                method: "PUT",
                headers: { Authorization: `Bearer ${token}` },
            }
        );

        setCampaigns((prev) => prev.filter((c) => c._id !== id));
    };

    /* ===============================
       REJECT
    =============================== */
    const rejectCampaign = async (id, reason) => {
        await fetch(
            `http://localhost:5000/api/admin/campaigns/${id}/reject`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ reason }),
            }
        );

        setCampaigns((prev) => prev.filter((c) => c._id !== id));
        setRejectingId(null);
    };

    if (loading)
        return (
            <div className="p-5 text-center text-muted">
                <div className="spinner-border text-success mb-2" />
                <p>Loading pending campaigns...</p>
            </div>
        );

    if (error)
        return <div className="alert alert-danger m-4">{error}</div>;

    return (
        <div className="container-fluid p-0">
            <h1 className="h3 fw-bold text-success mb-3">Pending Campaigns</h1>

            {campaigns.length === 0 && (
                <div className="card p-5 text-center shadow-sm">
                    <h5 className="text-muted">🎉 No pending campaigns</h5>
                </div>
            )}

            <div className="row g-4">
                {campaigns.map((c) => (
                    <div key={c._id} className="col-md-6 col-lg-4">
                        <div className="card h-100 shadow-sm">
                            <img
                                src={c.images[0]}
                                alt={c.title}
                                className="card-img-top"
                                style={{ height: 200, objectFit: "cover" }}
                            />

                            <div className="card-body d-flex flex-column">
                                <h5 className="fw-bold">{c.title}</h5>
                                <p className="text-muted small flex-fill">
                                    {c.description}
                                </p>

                                <p className="small text-muted mb-1">
                                    Location: {c.location?.city}, {c.location?.province}
                                </p>

                                <p className="small text-muted mb-2">
                                    Whatsapp: {c.whatsapp?.countryCode} {c.whatsapp?.number}
                                </p>

                                <div className="fw-bold text-success mb-2">
                                    Rs {c.goalAmount}
                                </div>

                                <div className="mt-auto d-flex gap-2">
                                    <ConfirmButton
                                        onConfirm={() => approveCampaign(c._id)}
                                        className="btn btn-success flex-grow-1"
                                    >
                                        <FaCheck /> Approve
                                    </ConfirmButton>

                                    <button
                                        className="btn btn-danger flex-grow-1"
                                        onClick={() => setRejectingId(c._id)}
                                    >
                                        <FaTimes /> Reject
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {rejectingId && (
                <div ref={rejectRef} className="mt-5">
                    <RejectModal
                        isOpen={true}
                        onClose={() => setRejectingId(null)}
                        onConfirm={(reason) =>
                            rejectCampaign(rejectingId, reason)
                        }
                    />
                </div>
            )}
        </div>
    );
}
