
"use client";

import { useState, useEffect } from "react";
import {
    X,
    Truck,
    ArrowRight,
    MapPin,
    Package,
    Check,
    ChevronLeft,
    Loader2,
    User,
    Phone,
    Mail,
    FileText,
    Zap,
    Clock,
    Scale,
    Calendar
} from "lucide-react";
import { shipmentService, pricingService } from "@/services";

/**
 * BookingModal - Creates shipments via the backend API
 * 
 * API Endpoint: POST /api/shipments
 * Required Fields:
 *   - origin: string (pickup location)
 *   - destination: string (delivery location)
 *   - receiverName: string 
 *   - receiverEmail: string (optional)
 *   - receiverPhone: string (optional)
 *   - weight: number (in kg)
 *   - dimensions: string (optional, e.g., "30x20x15cm")
 *   - serviceType: string ('standard' | 'express' | 'overnight')
 *   - description: string (optional)
 *   - declaredValue: number (optional, for insurance)
 *   - specialInstructions: string (optional)
 */

export default function BookingModal({ isOpen, onClose, onSuccess, initialRecipient }) {
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [estimatedPrice, setEstimatedPrice] = useState(null);
    const [isPricingLoading, setIsPricingLoading] = useState(false);
    const [estimatedDelivery, setEstimatedDelivery] = useState(null);

    // Validation helpers
    const isValidPhone = (phone) => /^[+]?[\d\s-]{10,}$/.test(phone.replace(/\s/g, ''));
    const isValidEmail = (email) => !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    // Form data matching API requirements exactly
    const [formData, setFormData] = useState({
        origin: '',
        destination: '',
        receiverName: '',
        receiverEmail: '',
        receiverPhone: '',
        weight: '',
        packageType: 'parcel',
        dimensions: { length: '', width: '', height: '' },
        serviceType: 'standard',
        description: '',
        declaredValue: '',
        specialInstructions: ''
    });

    // Reset form when modal opens
    useEffect(() => {
        if (isOpen) {
            setStep(1);
            setError(null);
            setIsSubmitting(false);
            if (!initialRecipient) {
                setFormData({
                    origin: '',
                    destination: '',
                    receiverName: '',
                    receiverEmail: '',
                    receiverPhone: '',
                    weight: '',
                    dimensions: { length: '', width: '', height: '' },
                    serviceType: 'standard',
                    description: '',
                    declaredValue: '',
                    specialInstructions: ''
                });
            }
        }
    }, [isOpen, initialRecipient]);

    // Apply initial recipient if provided
    useEffect(() => {
        if (initialRecipient && isOpen) {
            setFormData(prev => ({
                ...prev,
                receiverName: initialRecipient.name || '',
                receiverEmail: initialRecipient.email || '',
                receiverPhone: initialRecipient.phone || '',
                destination: initialRecipient.address || ''
            }));
        }
    }, [initialRecipient, isOpen]);

    // Fetch price from backend when service type or weight changes
    useEffect(() => {
        const fetchPrice = async () => {
            if (!formData.serviceType || !formData.weight || parseFloat(formData.weight) <= 0) {
                return;
            }

            setIsPricingLoading(true);
            try {
                const result = await pricingService.calculate({
                    serviceType: formData.serviceType,
                    weight: parseFloat(formData.weight),
                    distance: 0
                });
                setEstimatedPrice(result.estimatedPrice);

                // Calculate estimated delivery date
                const daysMap = { standard: 5, express: 2, priority: 1 };
                const days = daysMap[formData.serviceType] || 5;
                const eta = new Date();
                eta.setDate(eta.getDate() + days);
                setEstimatedDelivery(eta);
            } catch (err) {
                console.error('Failed to fetch pricing:', err);
                // Fallback to local calculation if API fails
                const fallbackPrices = { standard: 1000, express: 2500, priority: 1800 };
                const base = fallbackPrices[formData.serviceType] || 1000;
                const weight = parseFloat(formData.weight) || 0;
                setEstimatedPrice(base + (weight * 50));
            } finally {
                setIsPricingLoading(false);
            }
        };

        // Debounce the API call
        const timeoutId = setTimeout(fetchPrice, 300);
        return () => clearTimeout(timeoutId);
    }, [formData.serviceType, formData.weight]);

    if (!isOpen) return null;

    const nextStep = () => setStep(s => Math.min(s + 1, 3));
    const prevStep = () => setStep(s => Math.max(s - 1, 1));

    // Get display price
    const getDisplayPrice = () => {
        if (isPricingLoading) return '...';
        if (estimatedPrice !== null) {
            return estimatedPrice.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }
        return '0.00';
    };

    // Submit to API
    const handleSubmit = async () => {
        setIsSubmitting(true);
        setError(null);

        try {
            const dimensionsStr = (formData.dimensions.length && formData.dimensions.width && formData.dimensions.height)
                ? `${formData.dimensions.length}x${formData.dimensions.width}x${formData.dimensions.height}cm`
                : null;

            const shipmentData = {
                origin: formData.origin,
                destination: formData.destination,
                receiverName: formData.receiverName,
                receiverEmail: formData.receiverEmail || null,
                receiverPhone: formData.receiverPhone || null,
                weight: parseFloat(formData.weight) || 0.5,
                packageType: formData.packageType,
                dimensions: dimensionsStr,
                serviceType: formData.serviceType,
                description: formData.description || null,
                declaredValue: formData.declaredValue ? parseFloat(formData.declaredValue) : null,
                specialInstructions: formData.specialInstructions || null
            };

            await shipmentService.create(shipmentData);

            if (onSuccess) {
                onSuccess();
            } else {
                onClose();
            }
        } catch (err) {
            console.error("Failed to create shipment:", err);
            setError(err.message || "Failed to create shipment. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const steps = [
        { id: 1, title: 'Route', icon: MapPin },
        { id: 2, title: 'Cargo', icon: Package },
        { id: 3, title: 'Confirm', icon: Check }
    ];

    const isStepValid = () => {
        switch (step) {
            case 1:
                const hasRequiredFields = formData.origin.trim() && formData.destination.trim() && formData.receiverName.trim() && formData.receiverPhone.trim();
                const phoneValid = isValidPhone(formData.receiverPhone);
                const emailValid = isValidEmail(formData.receiverEmail);
                return hasRequiredFields && phoneValid && emailValid;
            case 2:
                return formData.weight && parseFloat(formData.weight) > 0;
            case 3:
                return true;
            default:
                return true;
        }
    };

    // Get validation error message for step 1
    const getStep1Error = () => {
        if (!formData.receiverPhone.trim()) return null;
        if (!isValidPhone(formData.receiverPhone)) return 'Please enter a valid phone number (min 10 digits)';
        if (formData.receiverEmail && !isValidEmail(formData.receiverEmail)) return 'Please enter a valid email address';
        return null;
    };

    const inputClass = "w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-800 focus:border-[#b3a2f2] focus:ring-4 focus:ring-[#b3a2f2]/10 outline-none transition-all placeholder:text-slate-400";
    const labelClass = "block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2";

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose} />

            <div className="relative bg-white w-full max-w-2xl rounded-[32px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col max-h-[90vh] border border-slate-100">

                {/* Header */}
                <div className="px-8 py-6 border-b border-slate-50 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-black text-slate-900 tracking-tighter">New Booking</h2>
                        <div className="flex items-center gap-1.5 mt-1.5">
                            {steps.map((s, i) => (
                                <div key={s.id} className="flex items-center">
                                    <span className={`text-[10px] font-black uppercase tracking-widest transition-colors ${step >= s.id ? 'text-[#b3a2f2]' : 'text-slate-300'}`}>
                                        {s.title}
                                    </span>
                                    {i < steps.length - 1 && <ChevronLeft size={10} className="mx-2 rotate-180 text-slate-200" />}
                                </div>
                            ))}
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-50 rounded-full text-slate-400 transition-colors">
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar">

                    {/* Error Message */}
                    {error && (
                        <div className="bg-rose-50 border border-rose-100 rounded-2xl p-4 text-rose-600 text-xs font-bold animate-in slide-in-from-top-2">
                            Error: {error}
                        </div>
                    )}

                    {/* Step 1: Route & Recipient */}
                    {step === 1 && (
                        <div className="space-y-8">
                            {/* Section A: Pickup Info */}
                            <div className="space-y-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center text-[#b3a2f2] border border-slate-100 shadow-sm font-black text-xs">A</div>
                                    <h3 className="text-sm font-bold text-slate-900 tracking-tight">Pickup Information</h3>
                                </div>
                                <div className="space-y-1">
                                    <label className="block text-xs font-semibold text-slate-500 mb-1">Pickup Address (Origin) *</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-4 h-4" />
                                        <input
                                            className={inputClass + " pl-11"}
                                            placeholder="Where should the driver pick up?"
                                            value={formData.origin}
                                            onChange={e => setFormData({ ...formData, origin: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Section B: Delivery Info */}
                            <div className="space-y-6 pt-6 border-t border-slate-50">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center text-[#b3a2f2] border border-slate-100 shadow-sm font-black text-xs">B</div>
                                    <h3 className="text-sm font-bold text-slate-900 tracking-tight">Delivery Information</h3>
                                </div>
                                <div className="space-y-4">
                                    <div className="space-y-1">
                                        <label className="block text-xs font-semibold text-slate-500 mb-1">Recipient Address (Destination) *</label>
                                        <div className="relative">
                                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-[#b3a2f2] w-4 h-4" />
                                            <input
                                                className={inputClass + " pl-11"}
                                                placeholder="Who is receiving the package?"
                                                value={formData.destination}
                                                onChange={e => setFormData({ ...formData, destination: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <label className="block text-xs font-semibold text-slate-500 mb-1">Recipient Name *</label>
                                            <div className="relative">
                                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-4 h-4" />
                                                <input className={inputClass + " pl-11"} placeholder="Full Name" value={formData.receiverName} onChange={e => setFormData({ ...formData, receiverName: e.target.value })} />
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="block text-xs font-semibold text-slate-500 mb-1">Recipient Phone *</label>
                                            <div className="relative">
                                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-4 h-4" />
                                                <input className={inputClass + " pl-11"} placeholder="Phone Number" value={formData.receiverPhone} onChange={e => setFormData({ ...formData, receiverPhone: e.target.value })} />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="block text-xs font-semibold text-slate-500 mb-1">Recipient Email (Optional)</label>
                                        <div className="relative">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-4 h-4" />
                                            <input className={inputClass + " pl-11"} placeholder="Email for tracking updates" value={formData.receiverEmail} onChange={e => setFormData({ ...formData, receiverEmail: e.target.value })} />
                                        </div>
                                    </div>
                                    {getStep1Error() && (
                                        <div className="text-xs text-rose-500 font-medium mt-2">
                                            {getStep1Error()}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Package & Service */}
                    {step === 2 && (
                        <div className="space-y-8">
                            {/* Package Selection */}
                            <div className="space-y-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-[#b3a2f2] border border-slate-100 shadow-sm">
                                        <Package size={18} />
                                    </div>
                                    <h3 className="text-sm font-bold text-slate-900 tracking-tight">What are you sending?</h3>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    {[
                                        { id: 'envelope', label: 'Envelope', desc: 'Documents', icon: FileText, weight: 0.5 },
                                        { id: 'parcel', label: 'Small Box', desc: 'Up to 5kg', icon: Package, weight: 2 },
                                        { id: 'pallet', label: 'Large Item', desc: 'Pallet/Crate', icon: Truck, weight: 50 },
                                        { id: 'heavy_load', label: 'Heavy/Ton', desc: 'Bulky Loads', icon: Scale, weight: 1000 },
                                    ].map(type => (
                                        <button
                                            key={type.id}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, packageType: type.id, weight: type.weight })}
                                            className={`p-4 rounded-2xl border-2 text-left transition-all ${formData.packageType === type.id
                                                ? 'border-[#b3a2f2] bg-[#b3a2f2]/5'
                                                : 'border-slate-100 bg-white hover:border-slate-200'}`}
                                        >
                                            <type.icon size={20} className={formData.packageType === type.id ? 'text-[#b3a2f2]' : 'text-slate-400'} />
                                            <div className="font-bold text-sm mt-3 text-slate-900 leading-none">{type.label}</div>
                                            <div className="text-[10px] text-slate-500 mt-1">{type.desc}</div>
                                        </button>
                                    ))}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4">
                                    <div className="space-y-1">
                                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Weight (KG)</label>
                                        <div className="relative">
                                            <Scale className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 w-3 h-3" />
                                            <input
                                                type="number"
                                                className={inputClass + " pl-9 py-2"}
                                                placeholder="0.00"
                                                value={formData.weight}
                                                onChange={e => setFormData({ ...formData, weight: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Length</label>
                                        <input className={inputClass + " py-2"} placeholder="CM" value={formData.dimensions.length} onChange={e => setFormData({ ...formData, dimensions: { ...formData.dimensions, length: e.target.value } })} />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Width</label>
                                        <input className={inputClass + " py-2"} placeholder="CM" value={formData.dimensions.width} onChange={e => setFormData({ ...formData, dimensions: { ...formData.dimensions, width: e.target.value } })} />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Height</label>
                                        <input className={inputClass + " py-2"} placeholder="CM" value={formData.dimensions.height} onChange={e => setFormData({ ...formData, dimensions: { ...formData.dimensions, height: e.target.value } })} />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="block text-xs font-semibold text-slate-500 mb-1">Brief Description</label>
                                    <textarea
                                        className={inputClass + " py-2 resize-none h-20"}
                                        placeholder="e.g. Fragile glass items, electronics..."
                                        value={formData.description}
                                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-6 pt-6 border-t border-slate-50">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-[#b3a2f2] border border-slate-100 shadow-sm">
                                        <Zap size={18} />
                                    </div>
                                    <h3 className="text-sm font-bold text-slate-900 tracking-tight">Delivery Speed</h3>
                                </div>
                                <div className="grid grid-cols-3 gap-3">
                                    {[
                                        { id: 'standard', label: 'Standard', time: '3-5 Days', icon: Truck },
                                        { id: 'express', label: 'Express', time: '1-2 Days', icon: Zap },
                                        { id: 'priority', label: 'Priority', time: 'Next Day', icon: Clock }
                                    ].map(srv => (
                                        <button
                                            key={srv.id}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, serviceType: srv.id })}
                                            className={`p-4 border-2 rounded-2xl text-center transition-all ${formData.serviceType === srv.id
                                                ? 'border-[#b3a2f2] bg-[#b3a2f2]/5 shadow-sm'
                                                : 'border-slate-50 bg-white hover:border-slate-100'
                                                }`}
                                        >
                                            <srv.icon size={20} className={`mx-auto mb-2 ${formData.serviceType === srv.id ? 'text-[#b3a2f2]' : 'text-slate-300'}`} />
                                            <div className={`text-[10px] font-black uppercase tracking-tight ${formData.serviceType === srv.id ? 'text-[#b3a2f2]' : 'text-slate-500'}`}>{srv.label}</div>
                                            <div className="text-[9px] text-slate-400 font-bold mt-0.5">{srv.time}</div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Confirmation */}
                    {step === 3 && (
                        <div className="space-y-6">
                            <div className="bg-slate-900 rounded-[32px] p-8 text-white relative overflow-hidden shadow-2xl">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-[#b3a2f2]/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
                                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                    <div className="space-y-1">
                                        <h3 className="text-2xl font-black tracking-tighter mb-1">Final Review</h3>
                                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest leading-loose">Your tracking number will be generated instantly after confirmation.</p>
                                    </div>
                                    <div className="bg-white/10 backdrop-blur-md px-8 py-4 rounded-[24px] border border-white/5 text-right">
                                        <div className="text-[10px] font-black text-[#b3a2f2] uppercase tracking-widest mb-1">Estimated Cost</div>
                                        <div className="text-3xl font-black tracking-tighter">₦{getDisplayPrice()}</div>
                                        {estimatedDelivery && (
                                            <div className="text-[10px] text-slate-400 mt-2 flex items-center justify-end gap-1">
                                                <Calendar size={10} />
                                                Est. {estimatedDelivery.toLocaleDateString('en-NG', { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-slate-50 rounded-[24px] p-5 border border-slate-100 flex gap-4">
                                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#b3a2f2] border border-slate-100 shadow-sm shrink-0">
                                        <MapPin size={18} />
                                    </div>
                                    <div className="space-y-1 min-w-0">
                                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Route</span>
                                        <p className="text-sm font-bold text-slate-700 leading-tight truncate">From: {formData.origin}</p>
                                        <p className="text-sm font-bold text-slate-900 leading-tight truncate">To: {formData.destination}</p>
                                    </div>
                                </div>
                                <div className="bg-slate-50 rounded-[24px] p-5 border border-slate-100 flex gap-4">
                                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#b3a2f2] border border-slate-100 shadow-sm shrink-0">
                                        <User size={18} />
                                    </div>
                                    <div className="space-y-1 min-w-0">
                                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Recipient</span>
                                        <p className="text-sm font-bold text-slate-900 leading-tight truncate">{formData.receiverName}</p>
                                        <p className="text-xs font-bold text-slate-500 truncate">{formData.receiverPhone}</p>
                                    </div>
                                </div>
                                <div className="bg-slate-50 rounded-[24px] p-5 border border-slate-100 flex gap-4">
                                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#b3a2f2] border border-slate-100 shadow-sm shrink-0">
                                        <Package size={18} />
                                    </div>
                                    <div className="space-y-1">
                                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Package</span>
                                        <p className="text-sm font-bold text-slate-900 leading-tight capitalize">{formData.packageType.replace('_', ' ')}</p>
                                        <p className="text-xs font-bold text-slate-500">{formData.weight} KG</p>
                                    </div>
                                </div>
                                <div className="bg-slate-50 rounded-[24px] p-5 border border-slate-100 flex gap-4">
                                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#b3a2f2] border border-slate-100 shadow-sm shrink-0">
                                        <Zap size={18} />
                                    </div>
                                    <div className="space-y-1">
                                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Service</span>
                                        <p className="text-sm font-bold text-slate-900 leading-tight capitalize">{formData.serviceType}</p>
                                        <p className="text-xs font-bold text-slate-500">
                                            {formData.serviceType === 'standard' && '3-5 Days'}
                                            {formData.serviceType === 'express' && '1-2 Days'}
                                            {formData.serviceType === 'priority' && 'Next Day'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="px-8 py-6 border-t border-slate-50 bg-slate-50/50 flex justify-between items-center">
                    <button
                        type="button"
                        onClick={prevStep}
                        disabled={step === 1 || isSubmitting}
                        className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${step === 1 || isSubmitting
                            ? 'text-slate-300 cursor-not-allowed opacity-0'
                            : 'text-slate-500 hover:bg-white hover:text-[#b3a2f2] shadow-sm'
                            }`}
                    >
                        <ChevronLeft size={16} /> Back
                    </button>

                    <div className="flex items-center gap-6">
                        {step === 3 && (
                            <div className="hidden sm:block text-right">
                                <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Final Amount</div>
                                <div className="text-xl font-black text-slate-900 tracking-tighter leading-none">₦{getDisplayPrice()}</div>
                            </div>
                        )}
                        <button
                            type="button"
                            onClick={step === 3 ? handleSubmit : nextStep}
                            disabled={!isStepValid() || isSubmitting}
                            className="flex items-center gap-3 bg-[#b3a2f2] hover:bg-[#9a89e0] text-white px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-[#b3a2f2]/20 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? (
                                <><Loader2 size={16} className="animate-spin" /> Finalizing...</>
                            ) : step === 3 ? (
                                <><Check size={16} /> Confirm Booking</>
                            ) : (
                                <>Next Phase <ArrowRight size={16} /></>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
