import { Container } from "@/components/ui/Container";
import { Gallery } from "@/components/Gallery";
import { getArtworks } from "@/lib/db";

export default async function Home() {
  const artworks = await getArtworks();
  return (
    <div className="min-h-screen py-12 md:py-20 quiet-fade">
      <Container>
        <div className="mb-12 md:mb-20 text-center max-w-2xl mx-auto">
          <p className="font-serif text-lg md:text-xl text-charcoal/80 italic leading-relaxed">
            &quot;Art is not what you see, but what you make others see.&quot;
            <span className="block text-sm mt-4 font-sans not-italic text-charcoal/50 uppercase tracking-widest">
              Selected Works
            </span>
          </p>
        </div>

        {/* Masonry Grid with Filters */}
        <Gallery initialArtworks={artworks} />
      </Container>
    </div>
  );
}
