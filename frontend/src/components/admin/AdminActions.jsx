import { useState } from "react";

export function RejectModal({ isOpen, onClose, onConfirm }) {
    const [reason, setReason] = useState("");

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-6 w-full max-w-md">
                <h3 className="text-xl font-semibold mb-4">Reject Campaign</h3>

                <textarea
                    className="w-full border rounded-xl p-3 mb-4"
                    rows={4}
                    placeholder="Reason for rejection (required)"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                />

                <div className="flex gap-3 justify-end">
                    <button onClick={onClose} className="px-4 py-2">
                        Cancel
                    </button>

                    <button
                        disabled={!reason.trim()}
                        onClick={() => onConfirm(reason)}
                        className="btn btn-danger px-4 py-2 rounded-pill"
                    >
                        Reject
                    </button>
                </div>
            </div>
        </div>
    );
}

export function ConfirmButton({ onConfirm, children, className }) {
    const [confirming, setConfirming] = useState(false);

    const handleClick = () => {
        if (!confirming) {
            setConfirming(true);
            setTimeout(() => setConfirming(false), 3000);
        } else {
            onConfirm();
        }
    };

    return (
        <button onClick={handleClick} className={className}>
            {confirming ? "Click again to confirm" : children}
        </button>
    );
}
