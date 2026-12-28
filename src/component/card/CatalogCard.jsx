import React from 'react';

const ArrowUpRight = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="7" y1="17" x2="17" y2="7"></line>
    <polyline points="7 7 17 7 17 17"></polyline>
  </svg>
);

const CatalogCard = ({ product }) => {
  // Link WhatsApp otomatis terisi nama produk saat tombol diklik
  const waMessage = encodeURIComponent(
    `Halo Sinar Baru Abadi, saya ingin konsultasi mengenai produk: ${product.description}`
  );

  return (
    <article className="catalog-card">
      <div className="catalog-card-img-wrapper">
        <img
          src={`https://3mhwz4sv-8000.asse.devtunnels.ms${product.image_url}`}
          alt={product.description}
          loading="lazy"
        />
      </div>

      <span className="catalog-card-category">{product.name}</span>
      <h3 className="catalog-card-title">{product.estimated_price}</h3>
      <p className="catalog-card-desc">{product.description}</p>

      <div className="catalog-card-specs">
        <span>{product.specPrimary}</span>
        <span className="dot-separator">·</span>
        <span>{product.created_at}</span>
      </div>

      <a
        href={`https://wa.me/6289624889157?text=${waMessage}`}
        target="_blank"
        rel="noreferrer"
        className="catalog-card-action"
      >
        <span>Konsultasikan produk</span>
        <ArrowUpRight />
      </a>
    </article>
  );
};

export default CatalogCard;