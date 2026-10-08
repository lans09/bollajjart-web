import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { getSiteSettings } from "@/lib/db";

export const metadata: Metadata = {
    title: "About Bolaji | Bollajj Artistry",
    description: "Self-taught Nigerian artist with a degree in Building. Chronicling human expression, resilience, and untold stories through charcoal and mixed mediums.",
    openGraph: {
        title: "About Bolaji | Bollajj Artistry",
        description: "Self-taught Nigerian artist with a degree in Building. Chronicling human resilience through charcoal.",
        images: ["/images/bolaji.jpg"],
    },
};

export const dynamic = 'force-dynamic';

export default async function AboutPage() {
    const settings = await getSiteSettings();
    const whatsappNumber = (settings.whatsappNumber || "447000000000").replace(/\D/g, "");
    const inquiryUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello Bolaji, I would like to inquire about your art practice, exhibitions, or a bespoke commission.")}`;

    return (
        <div className="min-h-screen bg-[#FAF9F5] text-[#1A1A1A] selection:bg-[#D4AF37] selection:text-black">
            {/* 1. Grand Editorial Hero Section */}
            <section className="relative py-20 lg:py-28 bg-[#0E0E0E] text-white border-b border-neutral-900 overflow-hidden">
                {/* Subtle Ambient Grain & Dark Radiance */}
                <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                    <div
                        className="w-full h-full bg-cover bg-center filter grayscale contrast-125 scale-105"
                        style={{ backgroundImage: `url(${settings.heroImage || '/images/hero_bg_2.jpg'})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-[#0E0E0E]/90 to-[#0E0E0E]/60" />
                </div>

                <Container className="relative z-10 max-w-6xl mx-auto">
                    {/* Editorial Kicker & Breadcrumb */}
                    <div className="flex items-center justify-between pb-8 mb-8 border-b border-neutral-800/80 text-[11px] font-sans uppercase tracking-[0.25em] text-neutral-400">
                        <div className="flex items-center gap-3">
                            <Link href="/" className="hover:text-white transition-colors">
                                Portfolio
                            </Link>
                            <span className="text-neutral-600">•</span>
                            <span className="text-[#D4AF37] font-medium tracking-[0.25em]">
                                Studio Monograph
                            </span>
                        </div>
                        <span className="hidden sm:inline font-mono text-[10px] text-neutral-500">
                            ATELIER VOL. I
                        </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                        {/* Left Column: Visual Portrait Presentation */}
                        <div className="lg:col-span-5 order-2 lg:order-1">
                            <div className="relative mx-auto max-w-md lg:max-w-none group">
                                {/* Fine Gold Hairline Shadow Accent */}
                                <div className="absolute -inset-1.5 border border-[#D4AF37]/30 transition-all duration-700 group-hover:border-[#D4AF37]/60 pointer-events-none" />

                                <div className="relative bg-[#161616] p-3 sm:p-4 border border-neutral-800 shadow-2xl space-y-3">
                                    {/* Portrait Frame */}
                                    <div className="relative aspect-[3/4] sm:aspect-[4/5] w-full overflow-hidden bg-neutral-950">
                                        <Image
                                            src="/images/bolaji.jpg"
                                            alt="Bolaji in his creative studio surrounded by charcoal artworks"
                                            fill
                                            className="object-cover object-top transition-transform duration-1000 group-hover:scale-[1.03]"
                                            priority
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 480px"
                                        />
                                    </div>

                                    {/* Plaque Placard */}
                                    <div className="pt-2 px-1 flex items-center justify-between border-t border-neutral-800/80 text-[10px] font-sans">
                                        <div>
                                            <p className="text-white font-medium tracking-wide">
                                                Bolaji in Studio
                                            </p>
                                            <p className="text-neutral-500 tracking-[0.18em] uppercase text-[9px] mt-0.5">
                                                Lagos, Nigeria
                                            </p>
                                        </div>
                                        <span className="font-mono text-[#D4AF37] text-[10px] tracking-widest uppercase">
                                            Archival
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Typographic Narrative */}
                        <div className="lg:col-span-7 order-1 lg:order-2 space-y-8">
                            <div className="space-y-4">
                                <span className="text-[10px] font-sans uppercase tracking-[0.35em] text-[#D4AF37] font-semibold block">
                                    Visual Artist &amp; Chronicler
                                </span>

                                <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-white leading-[1.02]">
                                    Bolaji
                                </h1>

                                <p className="text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-neutral-400 font-light">
                                    Self-Taught Nigerian Artist <span className="text-[#D4AF37] mx-2">•</span> Degree in Building
                                </p>
                            </div>

                            {/* Studio Creed Strip (from his actual studio board) */}
                            <div className="py-3 px-5 bg-neutral-900/60 border border-neutral-800 flex flex-wrap items-center justify-between gap-2 text-xs font-sans tracking-[0.25em] uppercase text-neutral-300">
                                <span className="text-white font-medium">ART</span>
                                <span className="text-neutral-600">/</span>
                                <span className="text-white font-medium">PEOPLE</span>
                                <span className="text-neutral-600">/</span>
                                <span className="text-white font-medium">ENVIRONMENT</span>
                                <span className="text-neutral-600">/</span>
                                <span className="text-[#D4AF37] font-semibold">STORIES</span>
                            </div>

                            <p className="text-lg sm:text-xl text-neutral-300 font-serif italic leading-relaxed font-light">
                                &ldquo;My works center around people, using their expressions and postures to tell untold stories. Exploring how ordinary souls derive joy from unpleasant situations — the beauty in the struggle.&rdquo;
                            </p>

                            {/* Curator Metadata Grid */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4 border-t border-neutral-800 text-xs font-sans">
                                <div className="space-y-1">
                                    <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 block">
                                        Primary Medium
                                    </span>
                                    <span className="text-white font-medium">
                                        Charcoal &amp; Carbon
                                    </span>
                                </div>
                                <div className="space-y-1">
                                    <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 block">
                                        Academic Root
                                    </span>
                                    <span className="text-white font-medium">
                                        Degree in Building
                                    </span>
                                </div>
                                <div className="col-span-2 sm:col-span-1 space-y-1">
                                    <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 block">
                                        Core Practice
                                    </span>
                                    <span className="text-white font-medium">
                                        Figurative Realism
                                    </span>
                                </div>
                            </div>

                            {/* Refined CTA Actions */}
                            <div className="flex flex-col sm:flex-row gap-4 pt-2">
                                <a
                                    href={inquiryUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-9 py-4 bg-[#D4AF37] text-neutral-950 font-sans text-[11px] uppercase tracking-[0.25em] hover:bg-[#c29e2f] transition-all text-center font-semibold"
                                >
                                    Private Studio Inquiry
                                </a>
                                <Link
                                    href="/#gallery"
                                    className="px-9 py-4 border border-neutral-700 text-neutral-200 hover:border-white hover:text-white font-sans text-[11px] uppercase tracking-[0.25em] transition-all text-center font-medium"
                                >
                                    Explore Portfolio
                                </Link>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* 2. Monumental Manifesto Moment */}
            <section className="py-24 md:py-32 bg-[#121212] text-white border-b border-neutral-900 relative">
                <Container className="max-w-4xl mx-auto text-center space-y-8">
                    <span className="text-[10px] font-sans uppercase tracking-[0.35em] text-[#D4AF37] font-semibold block">
                        Core Artistic Statement
                    </span>

                    <blockquote className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-neutral-100 font-light leading-[1.2] italic max-w-3xl mx-auto">
                        &ldquo;My works are about the struggle, the process people go through to create a better life. The exploration of how they derive joy from unpleasant situations. The <span className="text-white font-normal underline decoration-[#D4AF37]/60 underline-offset-8">beauty in the struggle</span>.&rdquo;
                    </blockquote>

                    <div className="pt-4 space-y-2">
                        <cite className="block text-xs font-sans uppercase tracking-[0.25em] text-neutral-400 not-italic">
                            — Bolaji
                        </cite>
                        <p className="text-[10px] font-sans uppercase tracking-[0.2em] text-neutral-600">
                            Studio Manifesto &bull; Lagos, Nigeria
                        </p>
                    </div>
                </Container>
            </section>

            {/* 3. The Four Studio Pillars: Art • People • Environment • Stories */}
            <section className="py-24 md:py-32 bg-[#FAF9F5]">
                <Container className="max-w-6xl mx-auto space-y-20">
                    <div className="text-center space-y-3 max-w-2xl mx-auto">
                        <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-neutral-400 font-semibold block">
                            Conceptual Quadriptych
                        </span>
                        <h2 className="font-serif text-3xl sm:text-5xl text-neutral-900 font-normal">
                            The Four Pillars
                        </h2>
                        <div className="w-12 h-[1px] bg-neutral-300 mx-auto mt-4" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* I. ART */}
                        <div className="p-8 bg-white border border-neutral-200/90 shadow-xs space-y-4 hover:border-neutral-900 transition-all">
                            <div className="flex items-baseline justify-between border-b border-neutral-100 pb-3">
                                <span className="text-xs font-serif text-[#D4AF37] font-semibold italic">
                                    Pillar I
                                </span>
                                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                                    01 / 04
                                </span>
                            </div>
                            <h3 className="font-serif text-2xl text-neutral-900 font-normal">
                                Art &amp; Carbon
                            </h3>
                            <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">
                                Harnessing the primal, raw materiality of charcoal. Compressed carbon dust, velvety darks, and subtle eraser highlights sculpt intense dramatic volume and depth.
                            </p>
                        </div>

                        {/* II. PEOPLE */}
                        <div className="p-8 bg-white border border-neutral-200/90 shadow-xs space-y-4 hover:border-neutral-900 transition-all">
                            <div className="flex items-baseline justify-between border-b border-neutral-100 pb-3">
                                <span className="text-xs font-serif text-[#D4AF37] font-semibold italic">
                                    Pillar II
                                </span>
                                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                                    02 / 04
                                </span>
                            </div>
                            <h3 className="font-serif text-2xl text-neutral-900 font-normal">
                                People
                            </h3>
                            <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">
                                Centering the dignity of the human figure. Translating subtle neck tilts, focused gazes, and the tension of hands into poignant documents of inner endurance.
                            </p>
                        </div>

                        {/* III. ENVIRONMENT */}
                        <div className="p-8 bg-white border border-neutral-200/90 shadow-xs space-y-4 hover:border-neutral-900 transition-all">
                            <div className="flex items-baseline justify-between border-b border-neutral-100 pb-3">
                                <span className="text-xs font-serif text-[#D4AF37] font-semibold italic">
                                    Pillar III
                                </span>
                                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                                    03 / 04
                                </span>
                            </div>
                            <h3 className="font-serif text-2xl text-neutral-900 font-normal">
                                Environment
                            </h3>
                            <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">
                                Rooted in everyday Nigerian life. The energetic streets, weathered textures, and domestic spaces that shape human resilience and shared perseverance.
                            </p>
                        </div>

                        {/* IV. STORIES */}
                        <div className="p-8 bg-white border border-neutral-200/90 shadow-xs space-y-4 hover:border-neutral-900 transition-all">
                            <div className="flex items-baseline justify-between border-b border-neutral-100 pb-3">
                                <span className="text-xs font-serif text-[#D4AF37] font-semibold italic">
                                    Pillar IV
                                </span>
                                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                                    04 / 04
                                </span>
                            </div>
                            <h3 className="font-serif text-2xl text-neutral-900 font-normal">
                                Stories
                            </h3>
                            <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">
                                Revealing how ordinary individuals derive laughter, pride, and genuine joy from trial — celebrating the unmistakable triumph embedded within the struggle.
                            </p>
                        </div>
                    </div>
                </Container>
            </section>

            {/* 4. Architectural Synthesis: Degree in Building Meets Fine Art */}
            <section className="py-24 md:py-32 bg-[#F3EFEA] border-t border-b border-neutral-200">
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
                        {/* Narrative Column */}
                        <div className="md:col-span-7 bg-white p-8 sm:p-12 border border-neutral-200 shadow-xs space-y-6">
                            <span className="text-xs font-sans uppercase tracking-[0.2em] text-[#D4AF37] font-semibold block">
                                The Story &amp; Practice
                            </span>

                            <div className="space-y-5 text-neutral-800 font-sans text-base sm:text-lg leading-relaxed font-light">
                                <p>
                                    I am a self-taught Nigerian artist with a degree in Building. My works center around people, using their expressions and postures to tell untold stories.
                                </p>
                                <p>
                                    I get inspired by my environment and feel the need to document it using my artistic expression. My main medium is charcoal, and with it, I have told countless stories.
                                </p>
                                <p>
                                    I have participated in several exhibitions, art fairs, and workshops, connecting with patrons and collectors worldwide who share a devotion to authentic figurative narratives.
                                </p>
                            </div>
                        </div>

                        {/* Dual Competency Highlights */}
                        <div className="md:col-span-5 space-y-4">
                            <div className="p-6 bg-white border border-neutral-200 shadow-2xs space-y-2">
                                <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#D4AF37] font-semibold block">
                                    Discipline
                                </span>
                                <h3 className="font-serif text-xl sm:text-2xl text-neutral-900 font-normal">
                                    Degree in Building
                                </h3>
                                <p className="text-xs font-sans text-neutral-600 leading-relaxed font-light">
                                    A foundation in building construction provides a rigorous understanding of anatomical weight, structural equilibrium, spatial geometry, and proportion.
                                </p>
                            </div>

                            <div className="p-6 bg-white border border-neutral-200 shadow-2xs space-y-2">
                                <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#D4AF37] font-semibold block">
                                    Pedagogy
                                </span>
                                <h3 className="font-serif text-xl sm:text-2xl text-neutral-900 font-normal">
                                    Self-Taught Devotion
                                </h3>
                                <p className="text-xs font-sans text-neutral-600 leading-relaxed font-light">
                                    Forged through thousands of studio hours, keen human observation, and organic experimentation with raw charcoal, unhindered by rigid academic doctrine.
                                </p>
                            </div>

                            <div className="p-6 bg-white border border-neutral-200 shadow-2xs space-y-2">
                                <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#D4AF37] font-semibold block">
                                    Provenance
                                </span>
                                <h3 className="font-serif text-xl sm:text-2xl text-neutral-900 font-normal">
                                    Exhibitions &amp; Fairs
                                </h3>
                                <p className="text-xs font-sans text-neutral-600 leading-relaxed font-light">
                                    Active participation in curated contemporary African art showcases, collector salons, and master workshops.
                                </p>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* 5. Museum Archival Standards */}
            <section className="py-24 bg-white">
                <Container className="max-w-5xl mx-auto">
                    <div className="text-center mb-16 space-y-2">
                        <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-neutral-400 font-semibold block">
                            Collector Confidence
                        </span>
                        <h2 className="font-serif text-3xl sm:text-4xl text-neutral-900 font-normal">
                            Museum-Grade Preservation
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-8 border border-neutral-200 bg-[#FAF9F5] space-y-3">
                            <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-neutral-400 font-semibold block">
                                Substrates
                            </span>
                            <h3 className="font-serif text-xl text-neutral-900 font-normal">
                                Archival 300gsm+ Paper
                            </h3>
                            <p className="text-xs font-sans text-neutral-600 leading-relaxed font-light">
                                Executed on acid-free heavyweight cotton rag, sealed with non-yellowing museum-grade fixatives for multi-generational stability.
                            </p>
                        </div>

                        <div className="p-8 border border-neutral-200 bg-[#FAF9F5] space-y-3">
                            <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-neutral-400 font-semibold block">
                                Provenance
                            </span>
                            <h3 className="font-serif text-xl text-neutral-900 font-normal">
                                Certificate of Authenticity
                            </h3>
                            <p className="text-xs font-sans text-neutral-600 leading-relaxed font-light">
                                Every original artwork is hand-signed by Bolaji and accompanied by an official studio Certificate of Authenticity.
                            </p>
                        </div>

                        <div className="p-8 border border-neutral-200 bg-[#FAF9F5] space-y-3">
                            <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-neutral-400 font-semibold block">
                                Bespoke
                            </span>
                            <h3 className="font-serif text-xl text-neutral-900 font-normal">
                                Private Commissions
                            </h3>
                            <p className="text-xs font-sans text-neutral-600 leading-relaxed font-light">
                                Bolaji collaborates directly with collectors, interior architects, and galleries to design custom figurative masterpieces.
                            </p>
                        </div>
                    </div>
                </Container>
            </section>

            {/* 6. Acquisitions & Inquiries CTA */}
            <section className="py-24 md:py-32 bg-[#0E0E0E] text-white text-center border-t border-neutral-900">
                <Container className="max-w-3xl mx-auto space-y-8">
                    <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#D4AF37] font-semibold block">
                        Acquisitions &amp; Inquiries
                    </span>

                    <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-tight">
                        Experience The Collection
                    </h2>

                    <p className="text-neutral-400 font-serif italic text-base sm:text-lg leading-relaxed max-w-xl mx-auto font-light">
                        Discover available original works and fine art prints, or schedule a consultation with the artist for private commissions and exhibition bookings.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5 justify-center items-center pt-4">
                        <Link
                            href="/#gallery"
                            className="w-full sm:w-auto px-10 py-4 border border-white text-white font-sans text-[11px] uppercase tracking-[0.25em] hover:bg-white hover:text-black transition-all duration-300 font-medium"
                        >
                            View Portfolio
                        </Link>
                        <a
                            href={inquiryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto px-10 py-4 bg-[#D4AF37] text-neutral-950 font-sans text-[11px] uppercase tracking-[0.25em] hover:bg-[#c29e2f] transition-all duration-300 font-semibold"
                        >
                            Private Artist Inquiry
                        </a>
                    </div>
                </Container>
            </section>
        </div>
    );
}
