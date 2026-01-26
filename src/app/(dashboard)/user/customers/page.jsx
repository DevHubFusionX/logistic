"use client";

import { useState } from "react";
import CustomerModal from "@/components/dashboard/CustomerModal/CustomerModal";
import BookingModal from "@/components/dashboard/BookingModal/BookingModal";

export default function CustomersPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    const customers = [
        { id: 1, name: "Michael Corleone", company: "Corleone Imports", email: "michael@corleone.it", phone: "+39 091 123456", shipments: 42, city: "Palermo", icon: "🇮🇹", country: "ITA" },
        { id: 2, name: "Thomas Shelby", company: "Shelby Co Ltd", email: "tom@shelby.uk", phone: "+44 121 496 0123", shipments: 28, city: "Birmingham", icon: "🇬🇧", country: "UK" },
        { id: 3, name: "Tony Stark", company: "Stark Industries", email: "tony@stark.com", phone: "+1 212 555 0199", shipments: 15, city: "Malibu", icon: "🇺🇸", country: "USA" },
        { id: 4, name: "Bruce Wayne", company: "Wayne Enterprises", email: "bruce@wayne.tech", phone: "+1 312 555 0144", shipments: 12, city: "Gotham", icon: "🇺🇸", country: "USA" },
        { id: 5, name: "John Wick", company: "Continental Services", email: "john@continental.com", phone: "+1 646 555 0101", shipments: 9, city: "New York", icon: "🇺🇸", country: "USA" },
        { id: 6, name: "Han Solo", company: "Millennium Freight", email: "han@falcon.space", phone: "Hidden", shipments: 4, city: "Mos Eisley", icon: "🌌", country: "USA" },
    ];

    const handleAddContact = () => {
        setSelectedCustomer(null);
        setIsCustomerModalOpen(true);
    };

    const handleEditContact = (customer) => {
        setSelectedCustomer(customer);
        setIsCustomerModalOpen(true);
    };

    const handleShipNow = (customer) => {
        setSelectedCustomer(customer);
        setIsBookingModalOpen(true);
    };

    return (
        <div className="max-w-[1400px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 px-4 md:px-0">

            <CustomerModal
                isOpen={isCustomerModalOpen}
                onClose={() => setIsCustomerModalOpen(false)}
                customer={selectedCustomer}
            />

            <BookingModal
                isOpen={isBookingModalOpen}
                onClose={() => setIsBookingModalOpen(false)}
                initialRecipient={selectedCustomer}
            />

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight uppercase">My <span className="text-blue-600">Directory</span></h1>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em] mt-2">Manage your saved recipients and recurring shipping partners</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    <div className="relative group flex-1 sm:w-80">
                        <input
                            type="text"
                            placeholder="Search contacts..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white border border-slate-100 rounded-2xl px-6 py-4 text-xs font-bold text-slate-900 shadow-sm focus:ring-2 focus:ring-blue-600/10 outline-none pr-12 transition-all"
                        />
                        <svg className="w-4 h-4 text-slate-400 absolute right-6 top-1/2 -translate-y-1/2 group-focus-within:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    </div>
                    <button
                        onClick={handleAddContact}
                        className="bg-blue-600 text-white rounded-2xl px-10 py-4 text-[10px] font-black uppercase tracking-widest shadow-xl shadow-blue-600/20 hover:bg-blue-700 active:scale-95 transition-all text-center"
                    >
                        Add New Contact
                    </button>
                </div>
            </div>

            {/* Contacts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {customers.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.company.toLowerCase().includes(searchQuery.toLowerCase())).map((customer) => (
                    <div key={customer.id} className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 transition-all group relative overflow-hidden flex flex-col">

                        {/* Status/Badge */}
                        <div className="absolute top-8 right-8 flex items-center gap-2">
                            <div className="text-xl">{customer.icon}</div>
                        </div>

                        {/* Top Info */}
                        <div className="flex items-center gap-5 mb-8">
                            <img src={`https://ui-avatars.com/api/?name=${customer.name}&background=444&color=fff&bold=true`} className="w-16 h-16 rounded-[24px] shadow-sm transform group-hover:scale-110 transition-transform duration-500" />
                            <div>
                                <h3 className="text-lg font-black text-slate-900 tracking-tight leading-none mb-1 group-hover:text-blue-600 transition-colors uppercase">{customer.name}</h3>
                                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{customer.company}</p>
                            </div>
                        </div>

                        {/* Contact Details */}
                        <div className="space-y-4 flex-1">
                            <div className="flex items-center gap-4 group/item">
                                <div className="w-9 h-9 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover/item:text-blue-600 transition-colors">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                </div>
                                <div className="text-[11px] font-bold text-slate-500 group-hover/item:text-slate-900 transition-colors">{customer.email}</div>
                            </div>
                            <div className="flex items-center gap-4 group/item">
                                <div className="w-9 h-9 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover/item:text-blue-600 transition-colors">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                </div>
                                <div className="text-[11px] font-bold text-slate-500 group-hover/item:text-slate-900 transition-colors">{customer.phone}</div>
                            </div>
                        </div>

                        {/* Footer / Stats */}
                        <div className="mt-10 pt-8 border-t border-slate-50 flex items-center justify-between">
                            <div>
                                <div className="text-[9px] font-black text-slate-300 uppercase tracking-widest leading-none mb-1">Total Shipments</div>
                                <div className="text-xl font-black text-slate-900 tracking-tighter">{customer.shipments}</div>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleEditContact(customer)}
                                    className="w-10 h-10 rounded-xl border-2 border-slate-50 flex items-center justify-center text-slate-300 hover:text-blue-600 hover:border-blue-50 transition-all"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                </button>
                                <button
                                    onClick={() => handleShipNow(customer)}
                                    className="px-6 h-10 bg-blue-50 text-blue-600 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-sm active:scale-95 z-30"
                                >
                                    Ship Now
                                </button>
                            </div>
                        </div>

                        {/* Background Decoration */}
                        <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-slate-50 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-700" />
                    </div>
                ))}
            </div>

            {/* Empty State / Load More */}
            <div className="flex flex-col items-center justify-center py-10 opacity-30">
                <div className="w-px h-12 bg-slate-300 mb-6" />
                <button className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] hover:text-slate-900 transition-all">View Archived Contacts</button>
            </div>
        </div>
    );
}
