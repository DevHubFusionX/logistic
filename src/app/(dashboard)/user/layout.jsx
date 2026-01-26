"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar/Sidebar";
import BookingModal from "@/components/dashboard/BookingModal/BookingModal";
import { ProtectedRoute } from "@/components/auth";

export default function UserDashboardLayout({ children }) {
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

    return (
        <ProtectedRoute requiredRole="user">
            <div className="flex min-h-screen bg-slate-50 font-sans">
                {/* Extended Booking Modal */}
                <BookingModal
                    isOpen={isBookingModalOpen}
                    onClose={() => setIsBookingModalOpen(false)}
                />

                {/* Primary Sidebar (Responsive) */}
                <Sidebar userType="user" />

                {/* Main Content Area */}
                <main className="flex-1 flex flex-col min-h-screen pt-16 lg:pt-0">
                    {/* Page Content */}
                    <div className="flex-1 p-4 md:p-8 overflow-y-auto w-full max-w-[1920px] mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </ProtectedRoute>
    );
}
