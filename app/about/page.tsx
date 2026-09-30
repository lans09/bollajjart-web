import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { getSiteSettings } from "@/lib/db";

export const metadata: Metadata = {
    title: "About Bolaji | Bollajj Artistry",
    description: "Self-taught Nigerian artist with a degree in Building. Exploring the beauty in the struggle, human expressions, and untold stories through charcoal and mixed mediums.",
    openGraph: {
        title: "About Bolaji | Bollajj Artistry",
        description: "Self-taught Nigerian artist with a degree in Building. Exploring the beauty in the struggle through charcoal.",
    },
};

export const dynamic = 'force-dynamic';

export default async function AboutPage() {
    const settings = await getSiteSettings();
    const whatsappNumber = (settings.whatsappNumber || "447000000000").replace(/\D/g, "");
    const inquiryUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello Bolaji, I would like to inquire about your art practice, exhibitions, or a bespoke commission.")}`;

    return (
        <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A]">
            {/* 1. Editorial Header / Masthead */}
            <section className="relative py-20 md:py-28 bg-[#111111] text-white border-b border-neutral-800 overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                    <div
                        className="w-full h-full bg-cover bg-center filter grayscale"
                        style={{ backgroundImage: `url(${settings.heroImage || '/images/hero_bg_2.jpg'})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#111111]/80 via-[#111111]/95 to-[#111111]" />
                </div>

                <Container className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
                    <div className="flex items-center justify-center gap-3">
                        <Link
                            href="/"
                            className="text-[11px] font-sans uppercase tracking-[0.25em] text-neutral-400 hover:text-white transition-colors"
                        >
                            Portfolio
                        </Link>
                        <span className="text-neutral-600 text-xs">•</span>
                        <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-neutral-400 font-medium">
                            Artist Profile
                        </span>
                    </div>

                    <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight text-white leading-[1.08]">
                        About Bolaji
                    </h1>

                    <p className="text-xs sm:text-sm font-sans uppercase tracking-[0.3em] text-[#D4AF37] font-medium">
                        Self-Taught Nigerian Artist • Degree in Building
                    </p>

                    <div className="w-16 h-[1px] bg-neutral-700 mx-auto mt-6" />
                </Container>
            </section>

            {/* 2. Core Artist Philosophy Banner: BEAUTY IN THE STRUGGLE */}
            <section className="py-16 md:py-20 bg-[#161616] text-white border-b border-neutral-800">
                <Container className="max-w-4xl mx-auto">
                    <div className="relative pl-6 sm:pl-10 border-l-2 border-[#D4AF37] space-y-4">
                        <span className="text-[10px] font-sans uppercase tracking-[0.35em] text-[#D4AF37] font-semibold block">
                            Core Manifesto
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

            {/* 3. The Artist Statement & The Untold Stories (Side by side editorial layout) */}
            <section className="py-20 md:py-28">
                <Container className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                        {/* Left Column: Heading and Context */}
                        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
                            <div className="space-y-2">
                                <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-neutral-400 font-semibold block">
                                    Philosophical Focus
                                </span>
                                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-neutral-900 font-normal leading-tight">
                                    Artist Statement
                                </h2>
                            </div>

                            <p className="text-neutral-600 font-serif text-lg leading-relaxed italic">
                                &ldquo;My art centers around humans, using their expressions and postures to tell untold stories.&rdquo;
                            </p>

                            <div className="p-6 bg-white border border-neutral-200 shadow-xs space-y-4">
                                <h4 className="font-serif text-lg text-neutral-900 font-medium">Primary Focus & Medium</h4>
                                <ul className="space-y-2.5 text-xs font-sans text-neutral-600">
                                    <li className="flex items-center gap-2.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                                        <span><strong className="text-neutral-900 font-medium">Main Medium:</strong> Charcoal</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                                        <span><strong className="text-neutral-900 font-medium">Complementary:</strong> Mixed media & experimental surfaces</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                                        <span><strong className="text-neutral-900 font-medium">Core Subject:</strong> Human postures, faces, & emotional resilience</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                                        <span><strong className="text-neutral-900 font-medium">Origin & Base:</strong> Nigeria</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Right Column: In-depth Artist Statement & Prose */}
                        <div className="lg:col-span-7 space-y-8 text-neutral-800 leading-relaxed font-sans text-base sm:text-lg font-light">
                            <div className="bg-white p-8 sm:p-10 border border-neutral-200 shadow-xs space-y-6">
                                <p className="leading-relaxed">
                                    My works are about the struggle, the process people go through to create a better life. The exploration of how they derive joy from unpleasant situations. The <strong className="font-semibold text-neutral-950">BEAUTY IN THE STRUGGLE</strong>.
                                </p>
                                <p className="leading-relaxed">
                                    My art centers around humans, using their expressions and postures to tell untold stories. My works are mostly created with charcoal but not limited to just that, as I sometimes use other mediums to compliment. This is dependent on my ideas and visions and how I feel is best to document them.
                                </p>
                            </div>

                            {/* Conceptual Highlights Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                                <div className="p-6 bg-[#F5F4F0] border border-neutral-200 space-y-3">
                                    <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-neutral-500 font-semibold block">
                                        01 / Expression
                                    </span>
                                    <h3 className="font-serif text-xl text-neutral-900 font-normal">
                                        Human Posture & Storytelling
                                    </h3>
                                    <p className="text-xs text-neutral-600 leading-relaxed font-sans">
                                        Capturing unspoken narratives through the curve of a shoulder, the tension of hands, and poignant facial nuance.
                                    </p>
                                </div>

                                <div className="p-6 bg-[#F5F4F0] border border-neutral-200 space-y-3">
                                    <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-neutral-500 font-semibold block">
                                        02 / Materiality
                                    </span>
                                    <h3 className="font-serif text-xl text-neutral-900 font-normal">
                                        The Charcoal Medium
                                    </h3>
                                    <p className="text-xs text-neutral-600 leading-relaxed font-sans">
                                        Harnessing the raw, organic earthiness of carbon to produce visceral shadows, dramatic depths, and delicate highlights.
                                    </p>
                                </div>

                                <div className="p-6 bg-[#F5F4F0] border border-neutral-200 space-y-3">
                                    <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-neutral-500 font-semibold block">
                                        03 / Duality
                                    </span>
                                    <h3 className="font-serif text-xl text-neutral-900 font-normal">
                                        Joy within Adversity
                                    </h3>
                                    <p className="text-xs text-neutral-600 leading-relaxed font-sans">
                                        Investigating how everyday people discover warmth, dignity, and celebratory spirits in the middle of pressing trials.
                                    </p>
                                </div>

                                <div className="p-6 bg-[#F5F4F0] border border-neutral-200 space-y-3">
                                    <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-neutral-500 font-semibold block">
                                        04 / Vision
                                    </span>
                                    <h3 className="font-serif text-xl text-neutral-900 font-normal">
                                        Dynamic Mediums
                                    </h3>
                                    <p className="text-xs text-neutral-600 leading-relaxed font-sans">
                                        Welcoming complementary mediums as each individual idea dictates to best document the subject&apos;s essence.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* 4. Biography & The Journey Section */}
            <section className="py-20 md:py-28 bg-[#F5F4F0] border-t border-b border-neutral-200">
                <Container className="max-w-5xl mx-auto space-y-16">
                    <div className="text-center space-y-3 max-w-2xl mx-auto">
                        <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-neutral-400 font-semibold block">
                            Background & Trajectory
                        </span>
                        <h2 className="font-serif text-3xl sm:text-5xl text-neutral-900 font-normal">
                            About The Artist
                        </h2>
                        <div className="w-12 h-[1px] bg-neutral-300 mx-auto mt-4" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
                        <div className="md:col-span-7 bg-white p-8 sm:p-12 border border-neutral-200 shadow-sm space-y-6">
                            <span className="text-xs font-sans uppercase tracking-[0.2em] text-[#D4AF37] font-semibold block">
                                The Story
                            </span>

                            <div className="space-y-5 text-neutral-800 font-sans text-base sm:text-lg leading-relaxed font-light">
                                <p>
                                    I am a self taught nigerian artist with a degree in Building. My works center around people using their expressions and postures to tell untold stories.
                                </p>
                                <p>
                                    I get inspired by my environment and feel the need to document it using my artistic expression. My main medium is charcoal and with it I have told countless stories.
                                </p>
                                <p>
                                    I have participated in several exhibitions, art fairs and workshops, connecting with patrons and collectors who share a passion for authentic human narratives.
                                </p>
                            </div>
                        </div>

                        {/* Structural Discipline & Key Milestones */}
                        <div className="md:col-span-5 space-y-4">
                            <div className="p-6 bg-white border border-neutral-200 shadow-xs space-y-2">
                                <div className="text-[10px] font-sans uppercase tracking-[0.2em] text-neutral-400 font-semibold">
                                    Discipline & Perspective
                                </div>
                                <h3 className="font-serif text-2xl text-neutral-900 font-normal">
                                    Degree in Building
                                </h3>
                                <p className="text-xs font-sans text-neutral-600 leading-relaxed">
                                    A background in structural building and geometry provides a profound subconscious mastery of anatomical proportion, spatial balance, and structural integrity in every charcoal piece.
                                </p>
                            </div>

                            <div className="p-6 bg-white border border-neutral-200 shadow-xs space-y-2">
                                <div className="text-[10px] font-sans uppercase tracking-[0.2em] text-neutral-400 font-semibold">
                                    Pedagogy
                                </div>
                                <h3 className="font-serif text-2xl text-neutral-900 font-normal">
                                    Self-Taught Instinct
                                </h3>
                                <p className="text-xs font-sans text-neutral-600 leading-relaxed">
                                    Developing technique through raw devotion, intense observation of people, and thousands of hours translating environmental emotion into charcoal marks.
                                </p>
                            </div>

                            <div className="p-6 bg-white border border-neutral-200 shadow-xs space-y-2">
                                <div className="text-[10px] font-sans uppercase tracking-[0.2em] text-neutral-400 font-semibold">
                                    Public Engagement
                                </div>
                                <h3 className="font-serif text-2xl text-neutral-900 font-normal">
                                    Exhibitions & Art Fairs
                                </h3>
                                <p className="text-xs font-sans text-neutral-600 leading-relaxed">
                                    Active participation in curated art exhibitions, competitive art fairs, and practical workshops exploring contemporary figurative African art.
                                </p>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* 5. Curatorial Standards & Collector Trust */}
            <section className="py-20 bg-white">
                <Container className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-8 border border-neutral-200 space-y-3 bg-[#FAF9F6]">
                            <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-neutral-400 font-semibold block">
                                Archival Standards
                            </span>
                            <h3 className="font-serif text-xl text-neutral-900 font-normal">
                                Preserved Artistry
                            </h3>
                            <p className="text-xs font-sans text-neutral-600 leading-relaxed">
                                Original charcoal pieces are executed on archival heavyweight fine art papers and canvases, fixed with protective museum-grade fixatives to ensure longevity.
                            </p>
                        </div>

                        <div className="p-8 border border-neutral-200 space-y-3 bg-[#FAF9F6]">
                            <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-neutral-400 font-semibold block">
                                Provenance
                            </span>
                            <h3 className="font-serif text-xl text-neutral-900 font-normal">
                                Certificate of Authenticity
                            </h3>
                            <p className="text-xs font-sans text-neutral-600 leading-relaxed">
                                Every original piece and limited edition print is signed by Bolaji and accompanied by an official studio Certificate of Authenticity for collectors.
                            </p>
                        </div>

                        <div className="p-8 border border-neutral-200 space-y-3 bg-[#FAF9F6]">
                            <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-neutral-400 font-semibold block">
                                Bespoke Works
                            </span>
                            <h3 className="font-serif text-xl text-neutral-900 font-normal">
                                Custom Commissions
                            </h3>
                            <p className="text-xs font-sans text-neutral-600 leading-relaxed">
                                Bolaji collaborates directly with collectors and architectural curators to create custom figurative commissions documenting specific personal narratives.
                            </p>
                        </div>
                    </div>
                </Container>
            </section>

            {/* 6. Call to Action: Connect & Explore Collection */}
            <section className="py-20 md:py-28 bg-[#111111] text-white text-center border-t border-neutral-800">
                <Container className="max-w-3xl mx-auto space-y-8">
                    <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#D4AF37] font-semibold block">
                        Acquisitions & Inquiries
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
