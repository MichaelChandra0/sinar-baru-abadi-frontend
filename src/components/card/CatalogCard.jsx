import React from "react";

const API_ORIGIN = "https://backend-sinar-baru-abadi.onrender.com";

const ArrowUpRight = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="7" y1="17" x2="17" y2="7"></line>
    <polyline points="7 7 17 7 17 17"></polyline>
  </svg>
);

const CatalogCard = ({ product }) => {
  const imageUrl = product.image_url
    ? product.image_url.startsWith("http")
      ? product.image_url
      : `${API_ORIGIN}${product.image_url}`
    : "";

  const productName = product.name || "Produk custom";
  const productDescription =
    product.description || "Tersedia dalam ukuran dan spesifikasi custom.";

  const waMessage = encodeURIComponent(
    `Halo Sinar Baru Abadi, saya ingin konsultasi mengenai produk: ${productName}`,
  );

  return (
    <article className="catalog-card">
      <div className="catalog-card-img-wrapper">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={productName}
            loading="lazy"
            onError={(event) => {
              event.currentTarget
                .closest(".catalog-card-img-wrapper")
                .classList.add("image-fallback");
              event.currentTarget.remove();
            }}
          />
        ) : (
          <span className="image-fallback-label">Foto produk</span>
        )}
      </div>

      <span className="catalog-card-category">
        {product.category || "Produk custom"}
      </span>
      <h3 className="catalog-card-title">{productName}</h3>
      <p className="catalog-card-desc">{productDescription}</p>

      <div className="catalog-card-specs">
        <span>{product.category || "Spesifikasi custom"}</span>
        <span className="dot-separator">·</span>
        <strong>{product.estimated_price || "Harga konsultasi"}</strong>
      </div>

      <a
        href={`https://wa.me/6281373717888?text=${waMessage}`}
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
