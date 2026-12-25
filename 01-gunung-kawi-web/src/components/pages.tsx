import { dictionary } from "@/i18n";
import { type Locale, type PageKey } from "@/i18n/routing";
import { historyRows } from "@/content/history";
import { locationConfig } from "@/content/locations";
import {
  visitorGuidelines,
  type VisitorIcon,
} from "@/content/visitor-guidelines";
import {
  Camera,
  Check,
  Compass,
  Footprints,
  HandHeart,
  Landmark,
  MapPin,
  Moon,
  Shirt,
  type LucideIcon,
} from "lucide-react";
import { MediaPanel, SiteBackdrop } from "./media-panel";
import { MapPanel } from "./map-panel";
import { PhotoGallery } from "./photo-gallery";
import { Eyebrow } from "./shared";
import { Reveal } from "./reveal";
import { VirtualTourLaunchButton } from "./virtual-tour-launch-button";

export function HomePage({ locale }: { locale: Locale }) {
  const d = dictionary(locale);
  return (
    <>
      <SiteBackdrop />
      <section className="home-hero">
        <div className="container hero-layout">
          <Reveal className="hero-copy">
            <Eyebrow>{d.home.eyebrow}</Eyebrow>
            <h1>
              {d.home.title} <span>{d.home.titleAccent}</span>
            </h1>
            <p className="hero-description">{d.home.description}</p>
          </Reveal>
          <Reveal className="hero-art" delay={0.12}>
            <PhotoGallery locale={locale} priority />
          </Reveal>
        </div>
      </section>
    </>
  );
}

function PageHero({
  locale,
  page,
  className = "",
}: {
  locale: Locale;
  page: Exclude<PageKey, "home">;
  className?: string;
}) {
  const d = dictionary(locale);
  const content = d.pages[page];
  return (
    <section className={`page-hero ${className}`.trim()}>
      <div className="container">
        <Reveal>
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <h1>
            {content.title} <span>{content.accent}</span>
          </h1>
          <p>{content.description}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function HistoryPage({ locale }: { locale: Locale }) {
  return (
    <>
      <SiteBackdrop name="history" bright />
      <PageHero locale={locale} page="history" />
      <section className="container page-content history-content">
        {historyRows.map((row, index) => (
          <div
            className={`history-row ${index % 2 ? "row-reverse" : ""}`}
            key={row.image}
          >
            <Reveal className="glass-panel history-copy">
              {row.sections[locale].map((item) => (
                <section key={item.title}>
                  <h2>{item.title}</h2>
                  <p>{item.text}</p>
                </section>
              ))}
            </Reveal>
            <Reveal className="history-visual" delay={0.1}>
              <MediaPanel
                name={row.image}
                locale={locale}
                priority={index === 0}
              />
            </Reveal>
          </div>
        ))}
      </section>
    </>
  );
}

export function LocationPage({ locale }: { locale: Locale }) {
  const d = dictionary(locale);
  const { latitude, longitude } = locationConfig.coordinates;
  return (
    <>
      <SiteBackdrop name="location" bright className="is-location" />
      <PageHero locale={locale} page="location" />
      <section className="container page-content place">
        <Reveal className="glass-panel place-card">
          <div className="place-info">
            <h2>{d.locationPage.geoTitle}</h2>
            <p className="place-lead">{d.home.locationText}</p>
            <ul className="place-facts">
              <li>
                <MapPin size={22} aria-hidden="true" />
                <div>
                  <h3>{d.locationPage.addressLabel}</h3>
                  <p>{d.locationPage.mapDescription}</p>
                </div>
              </li>
              <li>
                <Compass size={22} aria-hidden="true" />
                <div>
                  <h3>{d.locationPage.coordinatesLabel}</h3>
                  <p>
                    <a
                      href={locationConfig.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {latitude.toFixed(4)}, {longitude.toFixed(4)}
                    </a>
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <MediaPanel
            name="locationPhoto"
            locale={locale}
            className="place-photo"
            priority
          />
        </Reveal>
        <Reveal className="glass-panel place-map" delay={0.08}>
          <MapPanel locale={locale} />
        </Reveal>
      </section>
    </>
  );
}

const visitorIcons: Record<VisitorIcon, LucideIcon> = {
  shirt: Shirt,
  moon: Moon,
  hands: HandHeart,
  landmark: Landmark,
  footprints: Footprints,
  camera: Camera,
};

export function InformationPage({ locale }: { locale: Locale }) {
  const d = dictionary(locale);
  return (
    <>
      <SiteBackdrop name="historyTemples" bright className="is-info" />
      <PageHero locale={locale} page="information" className="visitor-hero" />
      <section className="container page-content visitor-content">
        {visitorGuidelines.map((item, index) => {
          const content = item.content[locale];
          const Icon = visitorIcons[item.icon];
          return (
            <article className="visitor-row" key={item.icon}>
              <Reveal className="visitor-visual">
                <MediaPanel
                  name={item.image}
                  locale={locale}
                  priority={index === 0}
                  className={item.image === "templePath" ? "is-tall" : ""}
                />
              </Reveal>
              <Reveal className="glass-panel visitor-card" delay={0.08}>
                <div className="visitor-card-head">
                  <span className="visitor-icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.6} />
                  </span>
                  <p className="visitor-label">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {content.label}
                  </p>
                </div>
                <h2>{content.title}</h2>
                <div className="visitor-text">
                  {content.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <div className="visitor-tips">
                  <h3>{d.common.tipsTitle}</h3>
                  <ul>
                    {content.tips.map((tip) => (
                      <li key={tip}>
                        <Check size={14} strokeWidth={2.6} aria-hidden="true" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </article>
          );
        })}
      </section>
    </>
  );
}

export function TourPage({ locale }: { locale: Locale }) {
  const d = dictionary(locale);
  return (
    <>
      <SiteBackdrop name="tourBackdrop" bright className="is-tour" />
      <PageHero locale={locale} page="tour" />
      <section className="container page-content tour-layout">
        <Reveal className="tour-row">
          <MediaPanel
            name="introduction"
            locale={locale}
            className="tour-photo"
            priority
          />
          <div className="glass-panel tour-intro">
            <p>{d.tourPage.intro}</p>
          </div>
        </Reveal>
        <Reveal className="tour-row tour-row-single" delay={0.08}>
          <div className="glass-panel tour-panel tour-preview">
            <MediaPanel
              name="historyTemples"
              locale={locale}
              className="tour-preview-photo"
            />
            <div className="tour-launch">
              <VirtualTourLaunchButton locale={locale} />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
