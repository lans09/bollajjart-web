import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Gallery } from "@/components/Gallery";
import { getArtworks, getSiteSettings } from "@/lib/db";
import { getWhatsAppLink } from "@/lib/whatsapp";

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [artworks, settings] = await Promise.all([
    getArtworks(),
    getSiteSettings()
  ]);

  const cleanWhatsAppNumber = (settings.whatsappNumber || "447000000000").replace(/\D/g, "");
  const explicitFeatured = artworks.find(a => a.isFeatured);
  const availableArtworks = artworks.filter(a => a.status === 'Available');
  const featuredArtwork = explicitFeatured || (availableArtworks.length > 0 ? availableArtworks[0] : artworks[0]);
  const whatsAppLink = featuredArtwork ? getWhatsAppLink(featuredArtwork, cleanWhatsAppNumber) : `https://wa.me/${cleanWhatsAppNumber}`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A]">
      {/* 1. Immersive Editorial Hero Section */}
      <section className="relative min-h-[90vh] w-full flex items-center justify-center bg-[#111111] overflow-hidden">
        {/* Full-bleed background image with rich dark vignette overlay */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 transition-opacity duration-1000"
            style={{ backgroundImage: `url(${settings.heroImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/60 to-transparent" />
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#111111]/40 to-[#111111]" />
        </div>

        {/* Hero Content - Ultra Luxury Minimalist Editorial */}
        <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto py-24 space-y-8">
          <p className="text-[11px] font-sans uppercase tracking-[0.3em] text-neutral-400 font-medium">
            Bollajj Artistry Studio
          </p>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-8xl font-normal tracking-tight leading-[1.05] text-white">
            {settings.heroHeadline}
          </h1>

          <p className="text-base sm:text-lg text-neutral-300 max-w-2xl mx-auto font-serif italic leading-relaxed font-light">
            &quot;{settings.heroSubtext}&quot;
          </p>

          {/* Minimalist Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center pt-6">
            <a
              href="#gallery"
              className="px-9 py-4 border border-white text-white font-sans text-[11px] uppercase tracking-[0.25em] hover:bg-white hover:text-black transition-all duration-300 font-medium"
            >
              Explore Works
            </a>
            <a
              href={`https://wa.me/${cleanWhatsAppNumber}?text=${encodeURIComponent("Hello Bollajj Artistry, I am interested in inquiring about your artwork collection.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-9 py-4 border border-neutral-700 text-neutral-300 hover:border-neutral-400 hover:text-white font-sans text-[11px] uppercase tracking-[0.25em] transition-all duration-300 font-medium"
            >
              Private Inquiry
            </a>
          </div>
        </div>
      </section>

      {/* 2. Featured Masterpiece Section (Museum Exhibition Framing) */}
      {featuredArtwork && (
        <section className="py-24 bg-[#F5F4F0] border-b border-neutral-200">
          <Container>
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12 space-y-2">
                <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-neutral-400 font-medium block">
                  Exhibition Focus
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-neutral-900 font-normal">
                  Featured Acquisition
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                {/* Artwork Presentation */}
                <div className="lg:col-span-7">
                  <div className="p-4 sm:p-6 bg-white shadow-sm border border-neutral-200">
                    <div className="relative aspect-[4/5] bg-neutral-100 overflow-hidden">
                      {featuredArtwork.image ? (
                        <Image
                          src={featuredArtwork.image}
                          alt={featuredArtwork.title}
                          fill
                          className="object-contain p-2"
                          priority
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-neutral-400 text-xs font-sans tracking-widest uppercase">
                          Artwork Preview
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Details Editorial Panel */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="space-y-2">
                    <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-neutral-500 block font-medium">
                      {featuredArtwork.type} • {featuredArtwork.medium}
                    </span>
                    <h3 className="font-serif text-3xl md:text-4xl text-neutral-900 font-normal leading-tight">
                      {featuredArtwork.title}
                    </h3>
                    <p className="font-serif text-2xl text-neutral-800">
                      {featuredArtwork.price > 0 ? `${featuredArtwork.currency}${featuredArtwork.price.toLocaleString()}` : "Inquire for Price"}
                    </p>
                  </div>

                  {featuredArtwork.description && (
                    <p className="text-neutral-600 font-serif italic text-base leading-relaxed border-l border-neutral-300 pl-4 py-1">
                      &quot;{featuredArtwork.description}&quot;
                    </p>
                  )}

                  <div className="space-y-3 py-6 border-t border-b border-neutral-200 text-xs font-sans">
                    <div className="flex justify-between">
                      <span className="uppercase tracking-[0.15em] text-neutral-400 font-medium">Medium</span>
                      <span className="text-neutral-900 font-medium">{featuredArtwork.medium}</span>
                    </div>
                    {featuredArtwork.dimensions && (
                      <div className="flex justify-between">
                        <span className="uppercase tracking-[0.15em] text-neutral-400 font-medium">Dimensions</span>
                        <span className="text-neutral-900 font-medium">{featuredArtwork.dimensions}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="uppercase tracking-[0.15em] text-neutral-400 font-medium">Availability</span>
                      <span className="text-neutral-900 font-medium">{featuredArtwork.status}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-2">
                    <a
                      href={whatsAppLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-8 py-3.5 bg-neutral-900 text-white font-sans text-[11px] uppercase tracking-[0.25em] hover:bg-black transition-all text-center font-medium"
                    >
                      Inquire via WhatsApp
                    </a>
                    <Link
                      href={`/artwork/${featuredArtwork.id}`}
                      className="px-8 py-3.5 border border-neutral-300 text-neutral-800 font-sans text-[11px] uppercase tracking-[0.25em] hover:border-neutral-900 transition-all text-center font-medium"
                    >
                      View Full Details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* 3. Main Collection Gallery */}
      <Container id="gallery" className="py-24">
        <div className="mb-16 text-center space-y-3">
          <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-neutral-400 font-medium block">
            Studio Portfolio
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-neutral-900 font-normal">
            Selected Artworks
          </h2>
          <div className="w-12 h-[1px] bg-neutral-300 mx-auto mt-4" />
        </div>

        {/* Filterable Editorial Gallery */}
        <Gallery
          initialArtworks={artworks}
          categories={settings.categories}
          categoryStories={(settings as any).categoryStories}
          whatsappNumber={settings.whatsappNumber}
        />
      </Container>

      {/* 4. Custom Commission Section */}
      <section className="py-24 bg-[#141414] text-white border-t border-neutral-800">
        <Container className="max-w-4xl text-center space-y-8">
          <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-neutral-400 font-medium block">
            Bespoke Services
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-tight">
            Commission an Original Creation
          </h2>
          <p className="text-neutral-400 font-serif italic text-base md:text-lg leading-relaxed max-w-2xl mx-auto font-light">
            We collaborate with private collectors, architects, and interior curators to design custom original artworks tailored to your interior space.
          </p>
          <div className="pt-4">
            <a
              href={`https://wa.me/${cleanWhatsAppNumber}?text=${encodeURIComponent("Hello, I am interested in commissioning a custom artwork.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 border border-white text-white font-sans text-[11px] uppercase tracking-[0.25em] hover:bg-white hover:text-black transition-all duration-300 font-medium"
            >
              Request Commission Consultation
            </a>
          </div>
        </Container>
      </section>

      {/* 5. Editorial Collector Services */}
      <section className="py-20 bg-[#F5F4F0] border-t border-neutral-200 text-neutral-900">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-3 px-4">
              <h3 className="font-serif text-xl font-normal text-neutral-900">Authenticity Certificate</h3>
              <p className="text-xs font-sans text-neutral-500 leading-relaxed max-w-xs mx-auto">
                Each original artwork is hand-signed and accompanied by an official studio Certificate of Authenticity.
              </p>
            </div>
            <div className="space-y-3 px-4">
              <h3 className="font-serif text-xl font-normal text-neutral-900">Museum-Grade Materials</h3>
              <p className="text-xs font-sans text-neutral-500 leading-relaxed max-w-xs mx-auto">
                Crafted using archival pigments, heavy cotton canvas, and premium substrates designed for long-term preservation.
              </p>
            </div>
            <div className="space-y-3 px-4">
              <h3 className="font-serif text-xl font-normal text-neutral-900">Global Insured Transit</h3>
              <p className="text-xs font-sans text-neutral-500 leading-relaxed max-w-xs mx-auto">
                Secured in reinforced wooden crates and delivered via fully insured international express couriers.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
