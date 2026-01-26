"use client";

import { useState } from "react";

export default function SettingsPage() {
    const [settings, setSettings] = useState({
        emailNotifications: true,
        pushNotifications: true,
        darkMode: false,
        apiAccess: true,
        twoFactorAuth: false
    });

    const toggleSetting = (key) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="max-w-[1000px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 px-4 md:px-0">

            {/* Header */}
            <div>
                <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight uppercase">Platform <span className="text-blue-600">Settings</span></h1>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em] mt-2">Customize your dashboard experience and platform integrations</p>
            </div>

            {/* Settings Sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Communication Preferences */}
                <div className="bg-white p-8 md:p-10 rounded-[48px] border border-slate-100 shadow-sm space-y-8">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                        </div>
                        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Communication</h3>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-center justify-between group">
                            <div>
                                <h4 className="text-xs font-black text-slate-900 uppercase tracking-tight">Email Notifications</h4>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Updates on shipment status</p>
                            </div>
                            <button
                                onClick={() => toggleSetting('emailNotifications')}
                                className={`w-14 h-8 rounded-full transition-all relative ${settings.emailNotifications ? 'bg-blue-600' : 'bg-slate-100 border border-slate-200'}`}
                            >
                                <div className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-lg transition-all ${settings.emailNotifications ? 'left-7' : 'left-1'}`} />
                            </button>
                        </div>
                        <div className="flex items-center justify-between group">
                            <div>
                                <h4 className="text-xs font-black text-slate-900 uppercase tracking-tight">Mobile Push Alerts</h4>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Real-time geofencing alerts</p>
                            </div>
                            <button
                                onClick={() => toggleSetting('pushNotifications')}
                                className={`w-14 h-8 rounded-full transition-all relative ${settings.pushNotifications ? 'bg-blue-600' : 'bg-slate-100 border border-slate-200'}`}
                            >
                                <div className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-lg transition-all ${settings.pushNotifications ? 'left-7' : 'left-1'}`} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* System & Interface */}
                <div className="bg-white p-8 md:p-10 rounded-[48px] border border-slate-100 shadow-sm space-y-8">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
                        </div>
                        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Interface</h3>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-center justify-between group">
                            <div>
                                <h4 className="text-xs font-black text-slate-900 uppercase tracking-tight">Advanced Analytics</h4>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Enable complex network maps</p>
                            </div>
                            <button
                                onClick={() => toggleSetting('darkMode')}
                                className={`w-14 h-8 rounded-full transition-all relative ${settings.darkMode ? 'bg-blue-600' : 'bg-slate-100 border border-slate-200'}`}
                            >
                                <div className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-lg transition-all ${settings.darkMode ? 'left-7' : 'left-1'}`} />
                            </button>
                        </div>
                        <div className="flex items-center justify-between group">
                            <div>
                                <h4 className="text-xs font-black text-slate-900 uppercase tracking-tight">API Access</h4>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Integration with external ERPs</p>
                            </div>
                            <button
                                onClick={() => toggleSetting('apiAccess')}
                                className={`w-14 h-8 rounded-full transition-all relative ${settings.apiAccess ? 'bg-blue-600' : 'bg-slate-100 border border-slate-200'}`}
                            >
                                <div className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-lg transition-all ${settings.apiAccess ? 'left-7' : 'left-1'}`} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Account Security */}
                <div className="bg-white p-8 md:p-10 rounded-[48px] border border-slate-100 shadow-sm space-y-8 md:col-span-2">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                            </div>
                            <div>
                                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Enhanced Security</h3>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Multi-factor authentication management</p>
                            </div>
                        </div>
                        <button
                            onClick={() => toggleSetting('twoFactorAuth')}
                            className={`px-10 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${settings.twoFactorAuth ? 'bg-green-600 text-white shadow-xl shadow-green-600/20' : 'bg-slate-900 text-white shadow-xl shadow-slate-900/10'}`}
                        >
                            {settings.twoFactorAuth ? '2FA Enabled' : 'Enable 2FA'}
                        </button>
                    </div>
                </div>

                {/* Data Management */}
                <div className="bg-slate-50 p-8 md:p-10 rounded-[48px] border border-slate-100 space-y-6 md:col-span-2">
                    <div>
                        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Danger Zone</h3>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1 font-black">Permanent actions cannot be undone</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="flex-1 py-4 border-2 border-slate-200 text-slate-500 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-slate-900 transition-all">Clear Metadata Cache</button>
                        <button className="flex-1 py-4 border-2 border-red-100 text-red-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-50 hover:text-red-600 transition-all">Delete Account Data</button>
                    </div>
                </div>

            </div>
        </div>
    );
}
