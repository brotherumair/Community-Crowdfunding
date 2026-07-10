import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBullhorn, FaDonate, FaMoneyBillWave, FaHistory, FaUserCircle } from "react-icons/fa";

export default function AdminStats() {
    const navigate = useNavigate();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const token = localStorage.getItem("adminToken");

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await fetch("http://localhost:5000/api/admin/stats", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.message || "Failed to load stats");
                setStats(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, [token]);

    if (loading) return <div className="p-5 text-center"><div className="spinner-border text-success" /></div>;
    if (error) return <div className="alert alert-danger m-4">{error}</div>;

    return (
        <div className="container-fluid py-4">
            <div className="mb-4">
                <h1 className="h3 fw-bold text-success">Platform Overview</h1>
                <p className="text-muted">Real-time financial and campaign tracking</p>
            </div>

            {/* Stat Cards */}
            <div className="row g-4 mb-5">
                <StatCard title="Total Campaigns" value={stats.totalCampaigns} icon={<FaBullhorn />} color="primary" />
                <StatCard title="Total Donations" value={stats.totalDonations} icon={<FaDonate />} color="info" />
                <StatCard title="Total Collected" value={`Rs ${stats.totalAmount?.toLocaleString()}`} icon={<FaMoneyBillWave />} color="success" />
            </div>

            <div className="row g-4">
                {/* Main Table: Campaign Performance */}
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm rounded-3 h-100">
                        <div className="card-header bg-white py-3">
                            <h5 className="mb-0 fw-bold">Campaign Performance</h5>
                        </div>
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="bg-light">
                                    <tr>
                                        <th className="border-0 px-3">Title</th>
                                        <th className="border-0">Raised</th>
                                        <th className="border-0">Progress</th>
                                        <th className="border-0">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {stats.campaigns.map((c) => {
                                        const progress = c.goalAmount > 0 ? Math.min((c.totalCollected / c.goalAmount) * 100, 100) : 0;
                                        return (
                                            <tr key={c._id}>
                                                <td className="px-3 fw-semibold">{c.title}</td>
                                                <td className="text-success fw-bold">Rs {c.totalCollected?.toLocaleString()}</td>
                                                <td style={{ width: '150px' }}>
                                                    <div className="progress" style={{ height: '6px' }}>
                                                        <div className="progress-bar bg-success" style={{ width: `${progress}%` }} />
                                                    </div>
                                                    <small className="text-muted">{progress.toFixed(0)}%</small>
                                                </td>
                                                <td><StatusBadge status={c.status} /></td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Sidebar: Recent Donations Feed */}
                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm rounded-3 h-100">
                        <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                            <h5 className="mb-0 fw-bold">Recent Activity</h5>
                            <FaHistory className="text-muted" />
                        </div>
                        <div className="card-body p-0">
                            <ul className="list-group list-group-flush">
                                {stats.recentDonations && stats.recentDonations.length > 0 ? (
                                    stats.recentDonations.map((d) => (
                                        <li key={d._id} className="list-group-item border-0 border-bottom p-3">
                                            <div className="d-flex align-items-start gap-3">
                                                <div className="text-success fs-4"><FaUserCircle /></div>
                                                <div className="flex-grow-1">
                                                    <div className="d-flex justify-content-between">
                                                        <span className="fw-bold">{d.donorName || "Anonymous"}</span>
                                                        <span className="text-success fw-bold">+{d.amount}</span>
                                                    </div>
                                                    <div className="small text-muted text-truncate" style={{ maxWidth: '180px' }}>
                                                        {d.campaignId?.title || "Deleted Campaign"}
                                                    </div>
                                                    <div className="x-small text-muted mt-1" style={{ fontSize: '0.7rem' }}>
                                                        {new Date(d.createdAt).toLocaleString()}
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    ))
                                ) : (
                                    <div className="p-4 text-center text-muted">No recent donations.</div>
                                )}
                            </ul>
                        </div>
                        <div className="card-footer bg-white border-0 text-center py-3">
                            <button
                                onClick={() => navigate("/admin/transactions")}
                                className="btn btn-link text-success fw-bold text-decoration-none p-0"
                                style={{ fontSize: '0.875rem' }}
                            >
                                View All Transactions
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ---------- HELPER COMPONENTS ---------- */

function StatCard({ title, value, icon, color }) {
    return (
        <div className="col-md-4">
            <div className="card border-0 shadow-sm rounded-3">
                <div className="card-body d-flex align-items-center gap-3">
                    <div className={`bg-${color} bg-opacity-10 text-${color} rounded p-3 fs-3`}>
                        {icon}
                    </div>
                    <div>
                        <p className="text-muted small mb-0">{title}</p>
                        <h3 className="fw-bold mb-0">{value}</h3>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatusBadge({ status }) {
    const bg = status === 'approved' ? 'success' : status === 'pending' ? 'warning' : 'danger';
    return <span className={`badge rounded-pill bg-${bg} px-2 py-1`} style={{ fontSize: '0.7rem' }}>{status}</span>;
}