import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { getSiteSettings } from "@/lib/db";

export const metadata: Metadata = {
    title: "About Bolaji | Bollajj Artistry",
    description: "Self-taught Nigerian artist with a degree in Building. Exploring the beauty in the struggle, human expressions, and untold stories through charcoal and mixed mediums.",
    openGraph: {
        title: "About Bolaji | Bollajj Artistry",
        description: "Self-taught Nigerian artist with a degree in Building. Exploring the beauty in the struggle through charcoal.",
        images: ["/images/bolaji.jpg"],
    },
};

export const dynamic = 'force-dynamic';

export default async function AboutPage() {
    const settings = await getSiteSettings();
    const whatsappNumber = (settings.whatsappNumber || "447000000000").replace(/\D/g, "");
    const inquiryUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello Bolaji, I would like to inquire about your art practice, exhibitions, or a bespoke commission.")}`;

    return (
        <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A]">
            {/* 1. Grand Atelier Hero Section */}
            <section className="relative py-16 md:py-24 bg-[#111111] text-white border-b border-neutral-800 overflow-hidden">
                {/* Atmospheric Ambient Background */}
                <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
                    <div
                        className="w-full h-full bg-cover bg-center filter grayscale contrast-125"
                        style={{ backgroundImage: `url(${settings.heroImage || '/images/hero_bg_2.jpg'})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/90 to-[#111111]" />
                </div>

                <Container className="relative z-10 max-w-6xl mx-auto">
                    {/* Editorial Breadcrumbs */}
                    <div className="flex items-center gap-3 mb-8 text-[11px] font-sans uppercase tracking-[0.25em] text-neutral-400">
                        <Link href="/" className="hover:text-white transition-colors">
                            Portfolio
                        </Link>
                        <span className="text-neutral-600">•</span>
                        <span className="text-[#D4AF37] font-medium">
                            Artist Profile &amp; Atelier
                        </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                        {/* Left Column: Typographic Narrative */}
                        <div className="lg:col-span-7 space-y-7">
                            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37] text-[10px] font-sans uppercase tracking-[0.25em]">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
                                Visual Artist &amp; Chronicler
                            </div>

                            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-normal tracking-tight text-white leading-[1.05]">
                                Bolaji
                            </h1>

                            <p className="text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-neutral-400 font-medium">
                                Self-Taught Nigerian Artist <span className="text-[#D4AF37] mx-1.5">•</span> Degree in Building
                            </p>

                            {/* The 4 Studio Pillars Badge from his studio wall */}
                            <div className="p-4 bg-neutral-900/90 border border-neutral-800 flex flex-wrap items-center justify-between gap-3 text-xs font-sans tracking-[0.2em] uppercase text-neutral-300">
                                <span className="text-white font-medium">ART</span>
                                <span className="text-neutral-600">•</span>
                                <span className="text-white font-medium">PEOPLE</span>
                                <span className="text-neutral-600">•</span>
                                <span className="text-white font-medium">ENVIRONMENT</span>
                                <span className="text-neutral-600">•</span>
                                <span className="text-[#D4AF37] font-semibold">STORIES</span>
                            </div>

                            <p className="text-base sm:text-lg text-neutral-300 font-serif italic leading-relaxed font-light">
                                &ldquo;My art centers around humans, using their expressions and postures to tell untold stories. Exploring the beauty in the struggle through charcoal and mixed mediums.&rdquo;
                            </p>

                            {/* Key Credentials Strip */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 border-t border-neutral-800 text-xs font-sans">
                                <div>
                                    <span className="text-neutral-500 uppercase tracking-[0.15em] block text-[10px]">Primary Medium</span>
                                    <span className="text-white font-medium">Charcoal &amp; Carbon</span>
                                </div>
                                <div>
                                    <span className="text-neutral-500 uppercase tracking-[0.15em] block text-[10px]">Studio Base</span>
                                    <span className="text-white font-medium">Lagos, Nigeria</span>
                                </div>
                                <div className="col-span-2 sm:col-span-1">
                                    <span className="text-neutral-500 uppercase tracking-[0.15em] block text-[10px]">Discipline</span>
                                    <span className="text-white font-medium">Figurative &amp; Portraiture</span>
                                </div>
                            </div>

                            {/* Action CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <a
                                    href={inquiryUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-8 py-3.5 bg-[#D4AF37] text-neutral-950 font-sans text-[11px] uppercase tracking-[0.25em] hover:bg-[#c49f2b] transition-all text-center font-semibold"
                                >
                                    Direct Artist Inquiry
                                </a>
                                <Link
                                    href="/#gallery"
                                    className="px-8 py-3.5 border border-neutral-700 text-neutral-300 hover:border-white hover:text-white font-sans text-[11px] uppercase tracking-[0.25em] transition-all text-center font-medium"
                                >
                                    Explore Portfolio
                                </Link>
                            </div>
                        </div>

                        {/* Right Column: Museum Framing of Bolaji's Studio Portrait */}
                        <div className="lg:col-span-5">
                            <div className="relative mx-auto max-w-md lg:max-w-none">
                                {/* Decorative subtle gold accent glow */}
                                <div className="absolute -inset-1 bg-gradient-to-b from-[#D4AF37]/20 via-transparent to-[#D4AF37]/10 blur-xs -z-10" />

                                <div className="bg-[#181818] p-3 sm:p-4 border border-neutral-700 shadow-2xl space-y-3">
                                    {/* Image Wrapper */}
                                    <div className="relative aspect-[3/4] sm:aspect-[4/5] w-full overflow-hidden bg-neutral-900 border border-neutral-800">
                                        <Image
                                            src="/images/bolaji.jpg"
                                            alt="Bolaji in his creative studio surrounded by charcoal artworks"
                                            fill
                                            className="object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                                            priority
                                            sizes="(max-width: 768px) 100vw, 500px"
                                        />
                                    </div>

                                    {/* Exhibition Placard / Caption */}
                                    <div className="pt-2 pb-1 px-2 border-t border-neutral-800 flex items-center justify-between">
                                        <div>
                                            <h4 className="font-serif text-sm text-neutral-200 font-medium">
                                                Bolaji in Studio
                                            </h4>
                                            <p className="text-[10px] font-sans uppercase tracking-[0.2em] text-neutral-400">
                                                Lagos, Nigeria • Studio Atelier
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[9px] font-mono uppercase tracking-widest text-[#D4AF37] px-2 py-0.5 border border-[#D4AF37]/40">
                                                Archival
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* 2. The Core Manifesto: BEAUTY IN THE STRUGGLE */}
            <section className="py-16 md:py-20 bg-[#161616] text-white border-b border-neutral-800">
                <Container className="max-w-4xl mx-auto">
                    <div className="relative pl-6 sm:pl-10 border-l-2 border-[#D4AF37] space-y-4">
                        <span className="text-[10px] font-sans uppercase tracking-[0.35em] text-[#D4AF37] font-semibold block">
                            Core Studio Philosophy
                        </span>
                        <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl text-neutral-100 font-light leading-snug italic">
                            &ldquo;My works are about the struggle, the process people go through to create a better life. The exploration of how they derive joy from unpleasant situations. The <span className="text-white font-normal underline decoration-[#D4AF37]/50 underline-offset-8">BEAUTY IN THE STRUGGLE</span>.&rdquo;
                        </blockquote>
                        <cite className="block text-xs font-sans uppercase tracking-[0.25em] text-neutral-400 not-italic pt-2">
                            — Bolaji, Artist Statement
                        </cite>
                    </div>
                </Container>
            </section>

            {/* 3. The 4 Studio Pillars Matrix (Inspired by his Studio Chalkboard) */}
            <section className="py-20 md:py-28 bg-[#FAF9F6]">
                <Container className="max-w-6xl mx-auto space-y-16">
                    <div className="text-center space-y-3 max-w-2xl mx-auto">
                        <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-neutral-400 font-semibold block">
                            Guiding Tenets
                        </span>
                        <h2 className="font-serif text-3xl sm:text-5xl text-neutral-900 font-normal">
                            The Four Pillars
                        </h2>
                        <p className="text-neutral-500 font-sans text-xs tracking-[0.2em] uppercase">
                            Art • People • Environment • Stories
                        </p>
                        <div className="w-12 h-[1px] bg-neutral-300 mx-auto mt-4" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* 01. ART */}
                        <div className="bg-white p-7 border border-neutral-200 shadow-2xs space-y-4 hover:border-neutral-900 transition-colors">
                            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                                    01 / Pillar
                                </span>
                                <span className="font-mono text-xs text-neutral-400">01</span>
                            </div>
                            <h3 className="font-serif text-2xl text-neutral-900 font-normal">
                                Art &amp; Medium
                            </h3>
                            <p className="text-xs text-neutral-600 leading-relaxed font-sans">
                                Harnessing the visceral, primal energy of charcoal. Carbon dust, deep compressions, and subtle eraser strokes are used to sculpt intense drama and delicate light.
                            </p>
                        </div>

                        {/* 02. PEOPLE */}
                        <div className="bg-white p-7 border border-neutral-200 shadow-2xs space-y-4 hover:border-neutral-900 transition-colors">
                            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                                    02 / Pillar
                                </span>
                                <span className="font-mono text-xs text-neutral-400">02</span>
                            </div>
                            <h3 className="font-serif text-2xl text-neutral-900 font-normal">
                                People
                            </h3>
                            <p className="text-xs text-neutral-600 leading-relaxed font-sans">
                                Centering the dignity of the human figure. Translating the curve of a posture, contemplative eye gazes, and expressions of emotional endurance into timeless artworks.
                            </p>
                        </div>

                        {/* 03. ENVIRONMENT */}
                        <div className="bg-white p-7 border border-neutral-200 shadow-2xs space-y-4 hover:border-neutral-900 transition-colors">
                            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                                    03 / Pillar
                                </span>
                                <span className="font-mono text-xs text-neutral-400">03</span>
                            </div>
                            <h3 className="font-serif text-2xl text-neutral-900 font-normal">
                                Environment
                            </h3>
                            <p className="text-xs text-neutral-600 leading-relaxed font-sans">
                                Rooted in Nigerian reality and communal living. The bustling ambient streets, raw textures, and domestic spaces that shape character and perseverance.
                            </p>
                        </div>

                        {/* 04. STORIES */}
                        <div className="bg-white p-7 border border-neutral-200 shadow-2xs space-y-4 hover:border-neutral-900 transition-colors">
                            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                                    04 / Pillar
                                </span>
                                <span className="font-mono text-xs text-neutral-400">04</span>
                            </div>
                            <h3 className="font-serif text-2xl text-neutral-900 font-normal">
                                Stories
                            </h3>
                            <p className="text-xs text-neutral-600 leading-relaxed font-sans">
                                Documenting how ordinary souls find laughter, warmth, and resilience amidst adversity — giving voice to untold stories of everyday triumph.
                            </p>
                        </div>
                    </div>
                </Container>
            </section>

            {/* 4. Architectural Synthesis: Degree in Building Meets Fine Art */}
            <section className="py-20 md:py-28 bg-[#F5F4F0] border-t border-b border-neutral-200">
                <Container className="max-w-5xl mx-auto space-y-16">
                    <div className="text-center space-y-3 max-w-2xl mx-auto">
                        <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-neutral-400 font-semibold block">
                            Artistic Trajectory
                        </span>
                        <h2 className="font-serif text-3xl sm:text-5xl text-neutral-900 font-normal">
                            Structure &amp; Expression
                        </h2>
                        <div className="w-12 h-[1px] bg-neutral-300 mx-auto mt-4" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
                        <div className="md:col-span-7 bg-white p-8 sm:p-12 border border-neutral-200 shadow-xs space-y-6">
                            <span className="text-xs font-sans uppercase tracking-[0.2em] text-[#D4AF37] font-semibold block">
                                The Story &amp; Origins
                            </span>

                            <div className="space-y-5 text-neutral-800 font-sans text-base sm:text-lg leading-relaxed font-light">
                                <p>
                                    I am a self-taught Nigerian artist with a degree in Building. My works center around people, using their expressions and postures to tell untold stories.
                                </p>
                                <p>
                                    I get inspired by my environment and feel the need to document it using my artistic expression. My main medium is charcoal, and with it, I have told countless stories.
                                </p>
                                <p>
                                    I have participated in several exhibitions, art fairs, and workshops, connecting with patrons and collectors worldwide who share a devotion to authentic human narratives.
                                </p>
                            </div>
                        </div>

                        {/* Structural Discipline & Key Milestones */}
                        <div className="md:col-span-5 space-y-4">
                            <div className="p-6 bg-white border border-neutral-200 shadow-2xs space-y-2">
                                <div className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                                    Structural Discipline
                                </div>
                                <h3 className="font-serif text-xl sm:text-2xl text-neutral-900 font-normal">
                                    Degree in Building
                                </h3>
                                <p className="text-xs font-sans text-neutral-600 leading-relaxed">
                                    A foundation in building construction instills a profound understanding of anatomical weight, skeletal structure, perspective, and architectural harmony in every charcoal piece.
                                </p>
                            </div>

                            <div className="p-6 bg-white border border-neutral-200 shadow-2xs space-y-2">
                                <div className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                                    Instinct &amp; Technique
                                </div>
                                <h3 className="font-serif text-xl sm:text-2xl text-neutral-900 font-normal">
                                    Self-Taught Devotion
                                </h3>
                                <p className="text-xs font-sans text-neutral-600 leading-relaxed">
                                    Formed outside conventional academia through thousands of dedicated studio hours, rigorous human observation, and relentless experimentation with charcoal mediums.
                                </p>
                            </div>

                            <div className="p-6 bg-white border border-neutral-200 shadow-2xs space-y-2">
                                <div className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                                    Exhibitions &amp; Community
                                </div>
                                <h3 className="font-serif text-xl sm:text-2xl text-neutral-900 font-normal">
                                    Curated Art Fairs
                                </h3>
                                <p className="text-xs font-sans text-neutral-600 leading-relaxed">
                                    Active participation in international and regional art exhibitions, masterclasses, and collector salons celebrating contemporary figurative realism.
                                </p>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* 5. Curatorial Standards & Collector Trust */}
            <section className="py-20 bg-white">
                <Container className="max-w-5xl mx-auto">
                    <div className="text-center mb-14 space-y-2">
                        <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-neutral-400 font-semibold block">
                            Studio Standards
                        </span>
                        <h2 className="font-serif text-3xl sm:text-4xl text-neutral-900 font-normal">
                            Museum-Grade Preservation
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-8 border border-neutral-200 space-y-3 bg-[#FAF9F6]">
                            <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-neutral-400 font-semibold block">
                                Archival Substrates
                            </span>
                            <h3 className="font-serif text-xl text-neutral-900 font-normal">
                                Heavyweight Papers &amp; Linen
                            </h3>
                            <p className="text-xs font-sans text-neutral-600 leading-relaxed">
                                Executed on acid-free 300gsm+ cotton rag and primed surfaces, protected with non-yellowing museum-grade fixatives for multi-generational longevity.
                            </p>
                        </div>

                        <div className="p-8 border border-neutral-200 space-y-3 bg-[#FAF9F6]">
                            <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-neutral-400 font-semibold block">
                                Authentication
                            </span>
                            <h3 className="font-serif text-xl text-neutral-900 font-normal">
                                Certificate of Authenticity
                            </h3>
                            <p className="text-xs font-sans text-neutral-600 leading-relaxed">
                                Every original artwork is hand-signed by Bolaji and accompanied by an official studio Certificate of Authenticity documenting provenance.
                            </p>
                        </div>

                        <div className="p-8 border border-neutral-200 space-y-3 bg-[#FAF9F6]">
                            <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-neutral-400 font-semibold block">
                                Private Commissions
                            </span>
                            <h3 className="font-serif text-xl text-neutral-900 font-normal">
                                Bespoke Artworks
                            </h3>
                            <p className="text-xs font-sans text-neutral-600 leading-relaxed">
                                Bolaji collaborates directly with collectors, interior architects, and galleries to create custom charcoal masterpieces commemorating specific human stories.
                            </p>
                        </div>
                    </div>
                </Container>
            </section>

            {/* 6. Call to Action: Connect & Explore Collection */}
            <section className="py-20 md:py-28 bg-[#111111] text-white text-center border-t border-neutral-800">
                <Container className="max-w-3xl mx-auto space-y-8">
                    <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#D4AF37] font-semibold block">
                        Acquisitions &amp; Inquiries
                    </span>

                    <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-tight">
                        Experience The Collection
                    </h2>

                    <p className="text-neutral-400 font-serif italic text-base sm:text-lg leading-relaxed max-w-xl mx-auto font-light">
                        Discover available original works and fine art prints, or schedule a consultation directly with the artist for private commissions and exhibition bookings.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5 justify-center items-center pt-4">
                        <Link
                            href="/#gallery"
                            className="w-full sm:w-auto px-9 py-4 border border-white text-white font-sans text-[11px] uppercase tracking-[0.25em] hover:bg-white hover:text-black transition-all duration-300 font-medium"
                        >
                            View Portfolio
                        </Link>
                        <a
                            href={inquiryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto px-9 py-4 bg-[#D4AF37] text-neutral-950 font-sans text-[11px] uppercase tracking-[0.25em] hover:bg-[#c49f2b] transition-all duration-300 font-semibold"
                        >
                            Private Artist Inquiry
                        </a>
                    </div>
                </Container>
            </section>
        </div>
    );
}
