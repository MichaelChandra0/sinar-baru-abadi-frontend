import { useEffect, useState } from "react";
import {
  cloneContactPageContent,
  DEFAULT_CONTACT_PAGE_CONTENT,
} from "../../data/contactPageDefaults";
import "./kontak.css";

const API_URL =
  "https://backend-sinar-baru-abadi.onrender.com/api/contact-us/content";

const getSafeWebUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:"
      ? url.href
      : "";
  } catch {
    return "";
  }
};

const getSafeMapsEmbedUrl = (value) => {
  const safeUrl = getSafeWebUrl(value);
  if (!safeUrl) return "";

  const { hostname, pathname } = new URL(safeUrl);
  return ["maps.google.com", "www.google.com"].includes(hostname) &&
    pathname.startsWith("/maps")
    ? safeUrl
    : "";
};

const getSafeContactHref = (value) => {
  try {
    const url = new URL(value);
    return ["https:", "http:", "tel:", "mailto:"].includes(url.protocol)
      ? url.href
      : "";
  } catch {
    return "";
  }
};

const Kontak = () => {
  const [content, setContent] = useState(cloneContactPageContent);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const loadContactContent = async () => {
      try {
        const response = await fetch(API_URL, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Gagal memuat konten kontak (${response.status}).`);
        }

        const payload = await response.json();
        if (
          !payload.content ||
          typeof payload.content !== "object" ||
          Array.isArray(payload.content)
        ) {
          throw new Error("Format konten kontak dari server tidak sesuai.");
        }

        setContent(payload.content);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Gagal memuat halaman kontak:", error);
          setLoadError(true);
        }
      }
    };

    loadContactContent();
    return () => controller.abort();
  }, []);

  const workshop = content.workshop;
  const official = content.official;
  const preparation = content.preparation;
  const mapEmbedUrl =
    getSafeMapsEmbedUrl(workshop.map_embed_url) ||
    DEFAULT_CONTACT_PAGE_CONTENT.workshop.map_embed_url;
  const mapsUrl = getSafeWebUrl(workshop.maps_url);

  return (
    <main className="kontak-container">
      {loadError && (
        <p className="contact-load-notice" role="status">
          Informasi terbaru belum dapat dimuat. Konten bawaan sementara
          ditampilkan.
        </p>
      )}

      <section className="workshop-section">
        <span className="section-tag">{workshop.eyebrow}</span>
        <h1 className="workshop-main-title">{workshop.title}</h1>

        <div className="workshop-grid">
          <div className="workshop-left">
            <div className="map-wrapper">
              <iframe
                title={`Peta lokasi ${workshop.address_label}`}
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="alamat-row">
              <span className="alamat-label">{workshop.address_label}</span>
              <p className="alamat-value">{workshop.address}</p>
            </div>

            <div className="alamat-footer">
              <p className="alamat-note">{workshop.map_note}</p>
              {mapsUrl && (
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="maps-direct-link"
                >
                  {workshop.maps_link_label}
                </a>
              )}
            </div>
          </div>

          <div className="workshop-right">
            <span className="section-tag">{workshop.hours_eyebrow}</span>
            <h2 className="jam-title">{workshop.hours_title}</h2>

            <div className="jam-table">
              {workshop.schedule.map((item, index) => (
                <div className="jam-row" key={`${item.day}-${index}`}>
                  <span className="jam-day">{item.day}</span>
                  <span className="jam-time">{item.time}</span>
                </div>
              ))}
            </div>

            <div className="kunjungan-info">
              <h3>{workshop.visit_title}</h3>
              <p>{workshop.visit_description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="kontak-resmi-section">
        <div className="kontak-resmi-left">
          <div>
            <span className="section-tag dark-tag">{official.eyebrow}</span>
            <h2 className="kontak-resmi-title">{official.title}</h2>
            <p className="kontak-resmi-desc">{official.description}</p>
          </div>

          <div className="kontak-resmi-line"></div>
        </div>

        <div className="kontak-resmi-right">
          {official.links.map((item, index) => {
            const href = getSafeContactHref(item.href);
            const isExternal = href.startsWith("http");
            const rowContent = (
              <>
                <span className="kontak-label">{item.label}</span>
                <span className="kontak-value">{item.value}</span>
              </>
            );

            return href ? (
              <a
                href={href}
                key={`${item.label}-${index}`}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer" : undefined}
                className="kontak-item-row"
              >
                {rowContent}
              </a>
            ) : (
              <div className="kontak-item-row" key={`${item.label}-${index}`}>
                {rowContent}
              </div>
            );
          })}
        </div>
      </section>

      <section className="persiapan-section">
        <div className="persiapan-left">
          <span className="section-tag">{preparation.eyebrow}</span>
          <h2 className="persiapan-title">{preparation.title}</h2>
          <p className="persiapan-desc">{preparation.description}</p>
        </div>

        <div className="persiapan-right">
          {preparation.steps.map((item, index) => (
            <div className="persiapan-row" key={`${item.title}-${index}`}>
              <span className="persiapan-num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="persiapan-step-title">{item.title}</h3>
              <p className="persiapan-step-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Kontak;
