import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { cloneAboutUsContent } from "../../data/aboutUsDefaults";
import "./TentangKami.css";
import Footer from "../../components/footer/footer";

const CONTENT_URL =
  "https://backend-sinar-baru-abadi.onrender.com/api/about-us/content";

const ArrowUpRight = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

const TentangKami = () => {
  const [content, setContent] = useState(cloneAboutUsContent);

  useEffect(() => {
    const controller = new AbortController();

    const loadContent = async () => {
      try {
        const response = await fetch(CONTENT_URL, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Gagal memuat konten (${response.status}).`);
        }

        const payload = await response.json();
        const pageContent = payload.content ?? payload;
        if (!pageContent?.hero || !pageContent?.profile) {
          throw new Error("Format konten Tentang Kami tidak sesuai.");
        }

        setContent(pageContent);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Gagal memuat halaman Tentang Kami:", error);
        }
      }
    };

    loadContent();
    return () => controller.abort();
  }, []);

  return (
    <main className="tentang-container">
      <section className="tentang-header-section">
        <nav className="breadcrumb">
          <Link to="/">Beranda</Link>
          <span>/</span>
          <span className="current">Tentang kami</span>
        </nav>

        <div className="tentang-header-grid">
          <div>
            <span className="eyebrow-text">{content.hero.eyebrow}</span>
            <h1 className="tentang-main-title">{content.hero.title}</h1>
          </div>

          <div className="tentang-header-right">
            <p className="tentang-header-desc">{content.hero.description}</p>
          </div>
        </div>
      </section>

      <section className="profil-section">
        <div className="profil-img-column">
          <div className="profil-img-box">
            {content.profile.image_url && (
              <img
                src={content.profile.image_url}
                alt={content.profile.title}
              />
            )}
          </div>
          <span className="profil-img-caption">
            {content.profile.image_caption}
          </span>
        </div>

        <div className="profil-content-column">
          <div>
            <span className="section-tag">{content.profile.eyebrow}</span>
            <h2 className="profil-title">{content.profile.title}</h2>
            {content.profile.paragraphs.map((paragraph, index) => (
              <p className="profil-desc" key={`profile-paragraph-${index}`}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="profil-footnote">{content.profile.footnote}</div>
        </div>
      </section>

      <section className="values-section">
        <span className="section-tag">{content.values.eyebrow}</span>
        <div className="values-grid">
          {content.values.items.map((item, index) => (
            <div className="value-item" key={`value-${index}`}>
              <span className="value-num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="value-title">{item.title}</h3>
              <p className="value-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="quality-section">
        <div className="quality-left">
          <div>
            <span className="section-tag dark-tag">
              {content.quality.eyebrow}
            </span>
            <h2 className="quality-title">{content.quality.title}</h2>
            <p className="quality-desc">{content.quality.description}</p>
          </div>

          <div className="quality-footnote">
            {content.quality.footnotes.map((footnote, index) => (
              <p key={`quality-footnote-${index}`}>{footnote}</p>
            ))}
          </div>
        </div>

        <div className="quality-right">
          {content.quality.items.map((item, index) => (
            <div className="quality-item" key={`quality-item-${index}`}>
              <span className="quality-num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="quality-item-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="info-layanan-section">
        <div className="info-left">
          <span className="section-tag">{content.services.eyebrow}</span>
          <h2 className="info-title">{content.services.title}</h2>
          <div className="info-subtext">
            {content.services.subtext.map((text, index) => (
              <p key={`service-subtext-${index}`}>{text}</p>
            ))}
          </div>
        </div>

        <div className="info-right">
          {content.services.items.map((item, index) => (
            <div className="info-row" key={`service-${index}`}>
              <span className="info-label">{item.label}</span>
              <p className="info-value">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="konsultasi" className="cta-banner">
        <div className="cta-left">
          <span className="cta-tag">KONSULTASI GRATIS VIA WHATSAPP</span>
          <h2 className="cta-title">
            Mari wujudkan ruang <br /> yang Anda bayangkan.
          </h2>
        </div>

        <div className="cta-right">
          <p className="cta-sub">
            Diskusikan kebutuhan dan pilihan material Anda bersama tim Sinar
            Baru Abadi.
          </p>
          <a
            href="https://wa.me/6281373717888"
            target="_blank"
            rel="noreferrer"
            className="btn-dark btn-cta-wide"
          >
            <span>Konsultasi Sekarang</span>
            <ArrowUpRight />
          </a>
        </div>
      </section>
    </main>
  );
};

export default TentangKami;
