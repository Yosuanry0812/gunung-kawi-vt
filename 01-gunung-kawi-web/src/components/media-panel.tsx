import { getImageProps } from "next/image";
import { ZoomablePhoto } from "./zoomable-photo";
import { ImageIcon } from "lucide-react";
import { media, portraitBackdrops, type MediaKey } from "@/content/media";
import { photographByPath } from "@/content/photography";
import { dictionary } from "@/i18n";
import type { Locale } from "@/i18n/routing";
export function MediaPanel({
  name,
  locale,
  className = "",
  priority = false,
}: {
  name: MediaKey;
  locale: Locale;
  className?: string;
  priority?: boolean;
}) {
  const item: {
    src: string | null;
    path: string;
    id: string;
    alt?: Record<Locale, string>;
  } = media[name];
  const d = dictionary(locale);
  const photograph = photographByPath.get(item.src ?? "");
  return (
    <figure className={`media-panel ${className}`}>
      {item.src ? (
        <ZoomablePhoto
          src={item.src}
          alt={
            photograph?.alt[locale] ?? item.alt?.[locale] ?? d.common.photoAlt
          }
          sizes="(max-width: 800px) calc(100vw - 40px), (max-width: 1100px) 55vw, 620px"
          priority={priority}
          label={d.common.zoomPhoto}
          closeLabel={d.common.closePhoto}
        />
      ) : (
        <div className="media-placeholder">
          <div className="media-empty">
            <ImageIcon size={24} strokeWidth={1} aria-hidden="true" />
            <p>{d.common.missing}</p>
            <span>{d.common.missingDetail}</span>
          </div>
        </div>
      )}
    </figure>
  );
}

export function SiteBackdrop({
  name = "hero",
  bright = false,
  className = "",
}: {
  name?: MediaKey;
  bright?: boolean;
  className?: string;
}) {
  const item: { src: string | null } = media[name];
  const portrait = portraitBackdrops[name];
  const common = { alt: "", fill: true, quality: 75 } as const;
  const wide =
    item.src &&
    getImageProps({
      ...common,
      src: item.src.replace(".webp", "-backdrop.webp"),
      // Layar tegak memotong sisi foto, jadi lebar yang diminta mengikuti tinggi layar.
      sizes: "(orientation: portrait) 150vh, 100vw",
    }).props;
  const tall =
    portrait &&
    getImageProps({ ...common, src: portrait.src, sizes: portrait.sizes })
      .props;
  return (
    <div
      className={`site-backdrop ${bright ? "is-bright" : ""} ${className}`}
      aria-hidden="true"
    >
      {wide && (
        <picture>
          {portrait && tall && (
            <source
              media={portrait.media}
              srcSet={tall.srcSet}
              sizes={tall.sizes}
            />
          )}
          <img {...wide} alt="" loading="eager" fetchPriority="high" />
        </picture>
      )}
      <div className="backdrop-shade" />
    </div>
  );
}
