import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { videos } from "../data/videos";
import { galleryReveal } from "../animations/gallery/reveal";
import ShowreelModal from "./Hero/ShowreelModal";

const getThumbnailUrl = (youtubeId) => `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;

export default function Gallery() {
  const sectionRef = useRef(null);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useGSAP(() => {
    const cleanup = galleryReveal(sectionRef.current);
    return () => cleanup?.();
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="bg-[#09090b] px-4 py-24 text-white sm:px-6 lg:px-10 lg:py-36"
      aria-labelledby="gallery-title"
    >
      <div className="mx-auto max-w-7xl">
        <div className="gallery-heading mb-12 max-w-2xl lg:mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-500">Video Gallery</p>
          <h2 id="gallery-title" className="mt-5 text-4xl font-bold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Selected <span className="text-red-500">Motion</span>
          </h2>
          <p className="mt-5 text-base leading-7 text-zinc-400 sm:text-lg">
            Watch the work in motion.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, index) => {
            const metadata = [video.client, video.year].filter(Boolean).join(" · ");
            const isShort = video.format === "short";

            return (
              <button
                key={video.youtubeId}
                type="button"
                className="gallery-item group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 text-left shadow-[0_24px_70px_rgba(0,0,0,0.3)] transition-[border-color,transform,box-shadow] duration-500 hover:-translate-y-1 hover:border-red-500/50 hover:shadow-[0_32px_90px_rgba(0,0,0,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500 motion-reduce:transform-none motion-reduce:transition-none"
                onClick={() => setSelectedVideo(video)}
                aria-label={`Open ${isShort ? "YouTube Short" : "YouTube video"} ${index + 1}`}
              >
                <div className="relative aspect-video overflow-hidden bg-black">
                  <img
                    src={getThumbnailUrl(video.youtubeId)}
                    alt={`YouTube thumbnail for ${isShort ? "Short" : "video"} ${index + 1}`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" aria-hidden="true" />
                  <span className="absolute bottom-4 left-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/55 text-lg text-white backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:bg-red-600 motion-reduce:transition-none" aria-hidden="true">
                    ▶
                  </span>
                  {isShort && (
                    <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md" aria-hidden="true">
                      Short
                    </span>
                  )}
                </div>

                {metadata && (
                  <span className="block px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-zinc-400">
                    {metadata}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <ShowreelModal
        isOpen={Boolean(selectedVideo)}
        onClose={() => setSelectedVideo(null)}
        youtubeId={selectedVideo?.youtubeId}
      />
    </section>
  );
}
