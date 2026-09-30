"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

export default function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            if (res.ok) {
                // Hard navigation to flush client router cache and guarantee cookie delivery
                window.location.href = "/admin/dashboard";
            } else {
                const data = await res.json().catch(() => ({}));
                setError(data.error || "Invalid credentials");
                setLoading(false);
            }
        } catch {
            setError("Something went wrong. Please try again.");
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <div className="w-full max-w-md space-y-8 p-8 border border-charcoal/10 bg-white">
                <div className="text-center">
                    <h1 className="font-serif text-2xl">Admin Access</h1>
                    <p className="text-sm text-charcoal/50 mt-2">Enter credentials to manage artworks</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full h-10 px-3 border border-charcoal/20 focus:outline-none focus:border-charcoal transition-colors"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full h-10 px-3 border border-charcoal/20 focus:outline-none focus:border-charcoal transition-colors"
                            required
                        />
                    </div>

                    {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                    <Button type="submit" disabled={loading} className="w-full">
                        {loading ? "Entering Studio..." : "Enter Studio"}
                    </Button>
                </form>
            </div>
        </div>
    );
}
