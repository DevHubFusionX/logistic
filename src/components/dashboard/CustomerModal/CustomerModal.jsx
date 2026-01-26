"use client";

import { useState, useEffect } from "react";
import { User, Building, Mail, Phone, MapPin, X, Save } from "lucide-react";

export default function CustomerModal({ isOpen, onClose, customer }) {
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        phone: '',
        city: '',
        country: 'USA'
    });

    useEffect(() => {
        if (customer) {
            setFormData({
                name: customer.name || '',
                company: customer.company || '',
                email: customer.email || '',
                phone: customer.phone || '',
                city: customer.city || '',
                country: customer.country || 'USA'
            });
        } else {
            setFormData({ name: '', company: '', email: '', phone: '', city: '', country: 'USA' });
        }
    }, [customer, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[#0F172A]/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose} />

            <form onSubmit={handleSubmit} className="relative bg-white w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col max-h-[90vh]">

                {/* Header */}
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white z-10">
                    <div>
                        <h2 className="text-lg font-bold text-[#1E3A8A]">{customer ? 'Edit Contact' : 'New Contact'}</h2>
                        <p className="text-xs text-slate-500 font-medium">Manage your address book details</p>
                    </div>
                    <button type="button" onClick={onClose} className="p-2 hover:bg-slate-50 rounded-full text-slate-400 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-slate-200 space-y-6">

                    {/* Identity */}
                    <div className="space-y-3">
                        <h3 className="section-title">Identity</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="input-group">
                                <User className="input-icon" />
                                <input
                                    placeholder="Full Name"
                                    className="input-field pl-10"
                                    required
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="input-group">
                                <Building className="input-icon" />
                                <input
                                    placeholder="Company Name"
                                    className="input-field pl-10"
                                    value={formData.company}
                                    onChange={e => setFormData({ ...formData, company: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Contact */}
                    <div className="space-y-3">
                        <h3 className="section-title">Contact Info</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="input-group">
                                <Mail className="input-icon" />
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    className="input-field pl-10"
                                    required
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                            <div className="input-group">
                                <Phone className="input-icon" />
                                <input
                                    placeholder="Phone Number"
                                    className="input-field pl-10"
                                    value={formData.phone}
                                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Location */}
                    <div className="space-y-3">
                        <h3 className="section-title">Location</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="input-group">
                                <MapPin className="input-icon" />
                                <input
                                    placeholder="City"
                                    className="input-field pl-10"
                                    value={formData.city}
                                    onChange={e => setFormData({ ...formData, city: e.target.value })}
                                />
                            </div>
                            <div className="input-group">
                                <select
                                    className="input-field appearance-none"
                                    value={formData.country}
                                    onChange={e => setFormData({ ...formData, country: e.target.value })}
                                >
                                    <option value="USA">United States</option>
                                    <option value="UK">United Kingdom</option>
                                    <option value="GER">Germany</option>
                                    <option value="ITA">Italy</option>
                                    <option value="JPN">Japan</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3 z-10">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 rounded-lg text-sm font-bold text-slate-500 hover:bg-slate-100 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="flex items-center gap-2 bg-[#0D9488] hover:bg-teal-700 text-white px-6 py-2 rounded-lg text-sm font-bold shadow-lg shadow-teal-900/10 active:scale-95 transition-all"
                    >
                        <Save className="w-4 h-4" />
                        {customer ? 'Update Contact' : 'Save Contact'}
                    </button>
                </div>

            </form>

            <style jsx>{`
                .section-title {
                    @apply text-xs font-bold text-slate-400 uppercase tracking-widest pl-1;
                }
                .input-group {
                    @apply relative;
                }
                .input-icon {
                    @apply absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400;
                }
                .input-field {
                    @apply w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-800 focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] outline-none transition-all placeholder:text-slate-400;
                }
            `}</style>
        </div>
    );
}
