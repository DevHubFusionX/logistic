"use client";

import { useState } from "react";
import { X, AlertCircle } from "lucide-react";

export default function CancellationModal({ isOpen, onClose, onConfirm, shipmentId }) {
    const [reason, setReason] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!reason.trim()) return;

        setIsSubmitting(true);
        try {
            await onConfirm(shipmentId, reason);
            setReason("");
            onClose();
        } catch (error) {
            console.error("Cancellation failed:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white rounded-[32px] w-full max-w-md shadow-2xl border border-slate-100 overflow-hidden animate-in zoom-in-95 duration-300">
                <div className="p-8">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-rose-50 rounded-xl flex items-center justify-center text-rose-500 shadow-sm border border-rose-100">
                                <AlertCircle size={20} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 tracking-tight">Cancel Shipment</h3>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <p className="text-sm text-slate-500 font-medium mb-8 leading-relaxed">
                        Are you sure you want to cancel this shipment? Please provide a reason for our records.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">
                                Cancellation Reason
                            </label>
                            <textarea
                                required
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                                placeholder="Why are you cancelling this consignment?"
                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm font-medium text-slate-700 outline-none focus:border-rose-400 focus:ring-4 focus:ring-rose-500/10 transition-all min-h-[120px] resize-none shadow-inner"
                            />
                        </div>

                        <div className="flex gap-3 pt-2">
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest text-slate-500 bg-white border border-slate-200 hover:bg-slate-50 transition-all active:scale-95"
                            >
                                Stay Active
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting || !reason.trim()}
                                className="flex-1 px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest text-white bg-rose-500 hover:bg-rose-600 shadow-lg shadow-rose-500/20 transition-all active:scale-95 disabled:opacity-30 disabled:grayscale"
                            >
                                {isSubmitting ? "Processing..." : "Confirm Cancel"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
