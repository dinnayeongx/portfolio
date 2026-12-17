import { Camera, ImagePlus } from "lucide-react";
import { GalleryData } from "@/src/data/gallery";

export function Gallery() {
  return (
    <section id="gallery" className="relative scroll-mt-28 py-16 sm:py-28">
      <div className="container-layout">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:mb-14 sm:flex-row sm:items-end">
          <div>
            <p className="text-caption mb-4 text-secondary">LIFE BEYOND THE SCREEN</p>
            <h2 className="heading-section">The <span className="text-primary">Gallery</span></h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-text-muted sm:text-base">
              A few snapshots from the people, places, and experiences behind the work.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text-muted"><Camera size={16} className="text-secondary" /> Moments & memories</div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {GalleryData.map((item, index) => (
            <figure key={item.id} className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/2.5 ${index === 0 || index === 5 ? "aspect-4/5" : "aspect-square"}`}>
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image} alt={item.alt || item.caption || "Portfolio gallery photo"} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_25%_20%,rgba(255,122,217,.13),transparent_45%),radial-gradient(circle_at_80%_85%,rgba(125,231,255,.12),transparent_45%)] p-4 text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-secondary"><ImagePlus size={20} /></div>
                  <span className="text-[10px] font-bold uppercase tracking-[.16em] text-white/50">Add photo {String(index + 1).padStart(2, "0")}</span>
                </div>
              )}
              {(item.caption || item.category) && (
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/35 to-transparent p-3 pt-10 sm:p-4 sm:pt-12">
                  {item.caption && <p className="text-sm font-semibold text-white">{item.caption}</p>}
                  {item.category && <p className="mt-1 text-[10px] uppercase tracking-wider text-white/65">{item.category}</p>}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
