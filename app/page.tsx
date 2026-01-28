import { Container } from "@/components/ui/Container";
import { Gallery } from "@/components/Gallery";
import { getArtworks, getSiteSettings } from "@/lib/db";

export default async function Home() {
  const [artworks, settings] = await Promise.all([
    getArtworks(),
    getSiteSettings()
  ]);

  return (
    <div className="min-h-screen quiet-fade">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${settings.heroImage})` }}
          />
          <div className="absolute inset-0 bg-black/40" /> {/* Overlay for text contrast */}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="font-serif text-5xl md:text-7xl mb-6 tracking-tight">
            {settings.heroHeadline}
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            &quot;{settings.heroSubtext}&quot;
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#gallery"
              className="px-8 py-3 bg-white text-black font-medium text-sm hover:bg-white/90 transition-colors uppercase tracking-widest"
            >
              Explore Collection
            </a>
          </div>
        </div>
      </section>

      <Container id="gallery" className="py-20">
        <div className="mb-12 text-center">
          <span className="text-sm font-sans text-charcoal/50 uppercase tracking-widest">
            Selected Works
          </span>
        </div>

        {/* Masonry Grid with Filters */}
        <Gallery initialArtworks={artworks} />
      </Container>
    </div>
  );
}
