"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function RegisterPage() {
    const router = useRouter();

    useEffect(() => {
        router.replace("/signup");
    }, [router]);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-white">
            <div className="flex flex-col items-center gap-4">
                <Loader2 className="w-10 h-10 text-[#1E3A8A] animate-spin" />
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Redirecting to Launchpad...</p>
            </div>
        </div>
    );
}
