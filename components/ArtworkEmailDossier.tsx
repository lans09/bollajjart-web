"use client";

import { useEffect, useState } from "react";

const STORAGE_EMAIL_KEY = "bollajj_collector_email";
const SESSION_AUTO_SENT_KEY = "bollajj_auto_notified_artworks";

// Prevents React Strict Mode double-invoke in dev from sending two emails on mount
const inFlightArtworks = new Set<string>();

interface ArtworkEmailDossierProps {
    artworkId: string;
    artworkTitle: string;
    autoSendOnView?: boolean;
    compact?: boolean;
}

function hasAutoSentThisSession(artworkId: string): boolean {
    try {
        const raw = sessionStorage.getItem(SESSION_AUTO_SENT_KEY);
        if (!raw) return false;
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.includes(artworkId);
    } catch {
        return false;
    }
}

function markAutoSentThisSession(artworkId: string) {
    try {
        const raw = sessionStorage.getItem(SESSION_AUTO_SENT_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        const list = Array.isArray(parsed) ? parsed : [];
        if (!list.includes(artworkId)) {
            list.push(artworkId);
            sessionStorage.setItem(SESSION_AUTO_SENT_KEY, JSON.stringify(list));
        }
    } catch {
        // Ignore storage errors in private browsing
    }
}

export function ArtworkEmailDossier({
    artworkId,
    artworkTitle,
    autoSendOnView = false,
    compact = false,
}: ArtworkEmailDossierProps) {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
    const [feedback, setFeedback] = useState("");

    // Automatically email full artwork details to the configured recipient on full detail view
    useEffect(() => {
        if (!autoSendOnView) return;
        if (inFlightArtworks.has(artworkId) || hasAutoSentThisSession(artworkId)) return;

        inFlightArtworks.add(artworkId);
        markAutoSentThisSession(artworkId);

        fetch("/api/email/artwork-details", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ artworkId }),
        })
            .then(async (res) => {
                if (!res.ok) {
                    const data = await res.json().catch(() => ({}));
                    console.error("[ArtworkEmailDossier] Auto-send failed:", data?.error || res.status);
                }
            })
            .catch((err) => {
                console.error("[ArtworkEmailDossier] Auto-send network error:", err);
            })
            .finally(() => {
                inFlightArtworks.delete(artworkId);
            });
    }, [artworkId, autoSendOnView]);

    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_EMAIL_KEY);
            if (stored) setEmail(stored);
        } catch {
            // Ignore storage errors
        }
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = email.trim();
        if (!trimmed) return;

        setStatus("sending");
        setFeedback("");

        try {
            const response = await fetch("/api/email/artwork-details", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: trimmed,
                    artworkId,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setStatus("error");
                setFeedback(data?.error || "Could not send artwork details.");
                return;
            }

            try {
                localStorage.setItem(STORAGE_EMAIL_KEY, trimmed);
            } catch {
                // Ignore storage errors
            }

            setStatus("sent");
            setFeedback(`Full details for "${artworkTitle}" sent to ${trimmed}`);
        } catch {
            setStatus("error");
            setFeedback("Network error while sending email. Please try again.");
        }
    };

    return (
        <div className={compact ? "pt-3 border-t border-neutral-200/80" : "pt-5 border-t border-neutral-200"}>
            <div className="flex items-center gap-2 mb-2.5">
                <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-neutral-500 shrink-0"
                    aria-hidden="true"
                >
                    <rect x="2.5" y="4.5" width="19" height="15" rx="1.5" />
                    <path d="M3.5 6l8.5 6.5L20.5 6" />
                </svg>
                <span className="text-[10px] font-sans uppercase tracking-[0.22em] text-neutral-500 font-medium">
                    Email Artwork Dossier
                </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-2">
                <div className="flex flex-col sm:flex-row gap-2">
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        aria-label="Email address for artwork dossier"
                        className="flex-1 min-w-0 bg-transparent border-b border-neutral-300 focus:border-neutral-900 outline-none py-2 px-1 text-xs font-sans text-neutral-900 placeholder:text-neutral-400 transition-colors"
                    />
                    <button
                        type="submit"
                        disabled={status === "sending"}
                        className="px-4 py-2 border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white disabled:opacity-50 transition-colors font-sans text-[10px] uppercase tracking-[0.22em] font-medium shrink-0 cursor-pointer"
                    >
                        {status === "sending" ? "Sending..." : "Send Details"}
                    </button>
                </div>

                {status === "sent" && feedback && (
                    <p className="text-[11px] font-sans text-neutral-600">{feedback}</p>
                )}

                {status === "error" && feedback && (
                    <p className="text-[11px] font-sans text-red-700">{feedback}</p>
                )}
            </form>
        </div>
    );
}
