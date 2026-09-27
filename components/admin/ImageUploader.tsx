"use client";

import { useState, useRef } from "react";
import Image from "next/image";

interface ImageUploaderProps {
    value: string;
    onChange: (url: string) => void;
    label?: string;
}

export function ImageUploader({ value, onChange, label = "Artwork Image" }: ImageUploaderProps) {
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = async (file: File) => {
        if (!file.type.startsWith("image/")) {
            setError("Please select a valid image file (PNG, JPG, WebP).");
            return;
        }

        setError(null);
        setUploading(true);

        try {
            const formData = new FormData();
            formData.append("file", file);

            const res = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Failed to upload image.");
            }

            onChange(data.url);
        } catch (err: any) {
            console.error("Upload error:", err);
            setError(err.message || "Failed to upload image. Please try again.");
        } finally {
            setUploading(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileChange(e.dataTransfer.files[0]);
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    return (
        <div className="space-y-2">
            <label className="text-sm font-medium text-charcoal">{label}</label>

            {/* Image Preview & Upload Container */}
            <div className="flex flex-col sm:flex-row items-start gap-4">
                {/* Image Thumbnail Box */}
                {value ? (
                    <div className="relative w-36 h-36 border border-charcoal/15 rounded-md overflow-hidden bg-gray-50 flex-shrink-0 group">
                        <Image
                            src={value}
                            alt="Artwork Preview"
                            fill
                            unoptimized
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="px-2 py-1 bg-white/90 text-charcoal text-xs rounded hover:bg-white transition-colors"
                            >
                                Replace
                            </button>
                            <button
                                type="button"
                                onClick={() => onChange("")}
                                className="px-2 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700 transition-colors"
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ) : null}

                {/* Drag-and-Drop Dropzone */}
                <div
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onClick={() => fileInputRef.current?.click()}
                    className={`flex-1 w-full min-h-[9rem] border-2 border-dashed rounded-md p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${
                        isDragging
                            ? "border-accent bg-accent/5"
                            : "border-charcoal/20 hover:border-charcoal/40 bg-gray-50/50"
                    }`}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                                handleFileChange(e.target.files[0]);
                            }
                        }}
                    />

                    {uploading ? (
                        <div className="flex flex-col items-center space-y-2">
                            <div className="w-6 h-6 border-2 border-charcoal/30 border-t-charcoal rounded-full animate-spin" />
                            <span className="text-xs text-charcoal/70 font-medium">Uploading image...</span>
                        </div>
                    ) : (
                        <div className="space-y-1">
                            <svg
                                className="mx-auto h-8 w-8 text-charcoal/40"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                                />
                            </svg>
                            <p className="text-xs text-charcoal/70 font-medium">
                                <span className="text-accent underline font-semibold">Click to upload</span> or drag and drop
                            </p>
                            <p className="text-[10px] text-charcoal/40">PNG, JPG, WebP up to 10MB</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Direct URL Input Fallback */}
            <div className="pt-2 flex items-center gap-2">
                <span className="text-xs text-charcoal/40 uppercase tracking-wider font-semibold whitespace-nowrap">Or Image URL:</span>
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="https://... or /images/..."
                    className="w-full h-8 px-2 text-xs border border-charcoal/20 bg-white font-mono rounded-sm"
                />
            </div>

            {error && <p className="text-xs text-red-600 font-medium">{error}</p>}
        </div>
    );
}
