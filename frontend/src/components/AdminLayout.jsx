import { Link, useNavigate, useLocation } from "react-router-dom";
import {
    FaCheckCircle,
    FaChartBar,
    FaSignOutAlt,
    FaLeaf,
    FaListUl,
    FaLock,
    FaExchangeAlt
} from "react-icons/fa";

export function AdminLayout({ children }) {
    const navigate = useNavigate();
    const location = useLocation();

    const logout = () => {
        localStorage.removeItem("adminToken");
        navigate("/admin/login");
    };

    // Helper to determine active styling for Bootstrap
    const getLinkClasses = (path) => {
        const baseClasses = "nav-link d-flex align-items-center gap-2 mb-2 px-3 py-2 rounded transition-all";
        if (location.pathname === path) {
            return `${baseClasses} bg-white text-success fw-bold shadow-sm`;
        } else {
            return `${baseClasses} text-white hover-overlay`;
        }
    };

    // Updated page title logic to include new routes
    const pageTitle =
        location.pathname === "/admin/pending"
            ? "Pending Campaigns"
            : location.pathname === "/admin/all-campaigns"
                ? "All Campaigns"
                : location.pathname === "/admin/stats"
                    ? "Statistics"
                    : location.pathname === "/admin/transactions"
                        ? "Transaction History"
                        : location.pathname === "/admin/change-password"
                            ? "Change Password"
                            : "Admin Dashboard";

    return (
        <div className="d-flex bg-light min-vh-100">

            {/* ================= SIDEBAR ================= */}
            <aside
                className="bg-success text-white d-none d-md-flex flex-column flex-shrink-0 shadow"
                style={{ width: '260px', minHeight: '100vh', position: 'sticky', top: 0 }}
            >

                {/* Logo */}
                <div className="p-4 border-bottom border-success border-opacity-50 d-flex align-items-center gap-3">
                    <FaLeaf className="fs-4" />
                    <div>
                        <h2 className="h5 fw-bold mb-0">Admin Panel</h2>
                        <small className="text-white-50" style={{ fontSize: '0.75rem' }}>
                            Community Crowdfunding
                        </small>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-fill p-3">
                    <Link to="/admin/stats" className={getLinkClasses("/admin/stats")}>
                        <FaChartBar />
                        <span>Statistics</span>
                    </Link>

                    <Link to="/admin/all-campaigns" className={getLinkClasses("/admin/all-campaigns")}>
                        <FaListUl />
                        <span>All Campaigns</span>
                    </Link>

                    <Link to="/admin/pending" className={getLinkClasses("/admin/pending")}>
                        <FaCheckCircle />
                        <span>Pending Approvals</span>
                    </Link>

                    <Link to="/admin/transactions" className={getLinkClasses("/admin/transactions")}>
                        <FaExchangeAlt />
                        <span>Transactions</span>
                    </Link>

                    {/* Change Password Link */}
                    <div className="mt-4 mb-2 small text-white-50 px-3 text-uppercase fw-bold" style={{ fontSize: '0.65rem' }}>
                        Settings
                    </div>
                    <Link to="/admin/change-password" className={getLinkClasses("/admin/change-password")}>
                        <FaLock />
                        <span>Change Password</span>
                    </Link>
                </nav>

                {/* Logout */}
                <div className="p-3 border-top border-success border-opacity-50">
                    <button
                        onClick={logout}
                        className="btn btn-light w-100 d-flex align-items-center justify-content-center gap-2 text-success fw-semibold shadow-sm"
                    >
                        <FaSignOutAlt />
                        Logout
                    </button>
                </div>
            </aside>

            {/* ================= MAIN CONTENT AREA ================= */}
            <main className="flex-grow-1 d-flex flex-column" style={{ overflowX: 'hidden' }}>

                {/* Topbar */}
                <header className="bg-white shadow-sm px-4 py-3 d-flex justify-content-between align-items-center border-bottom">
                    <div>
                        <h1 className="h5 fw-bold text-success mb-0">
                            {pageTitle}
                        </h1>
                        <small className="text-muted">
                            Manage campaigns & platform activity
                        </small>
                    </div>
                </header>

                {/* Content Body */}
                <section className="flex-fill p-3 p-md-4 bg-light">
                    <div className="bg-white rounded-3 shadow p-4" style={{ minHeight: '80vh' }}>
                        {children}
                    </div>
                </section>
            </main>
        </div>
    );
}