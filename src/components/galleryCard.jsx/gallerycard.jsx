import React from "react";

const API_ORIGIN = "https://backend-sinar-baru-abadi.onrender.com";

const GalleryCard = ({ item }) => {
  const imagePath = item.image_url || item.imageUrl;
  const imageUrl = imagePath
    ? imagePath.startsWith("http")
      ? imagePath
      : `${API_ORIGIN}${imagePath}`
    : "";
  const cardTitle = item.title || item.client_name || "Pelanggan Sinar Baru Abadi";
  const cardDescription =
    item.description || item.review_text || "Terima kasih atas kepercayaan Anda.";
  const cardCategory = item.category || item.project_category || "Testimoni";
  const cardLocation =
    item.location ||
    [item.projectType, item.subCategory].filter(Boolean).join(" · ") ||
    "Pelanggan kami";

  return (
    <article className="gallery-card">
      <div className="gallery-card-img-wrapper">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={`Foto ${cardTitle}`}
            loading="lazy"
            onError={(event) => {
              event.currentTarget
                .closest(".gallery-card-img-wrapper")
                .classList.add("image-fallback");
              event.currentTarget.remove();
            }}
          />
        ) : (
          <span className="image-fallback-label">Foto testimoni</span>
        )}
      </div>

      <span className="gallery-card-category">{cardCategory}</span>
      <h3 className="gallery-card-title">{cardTitle}</h3>
      <p className="gallery-card-desc">{cardDescription}</p>

      <div className="gallery-card-footer">
        <span>{cardLocation}</span>
      </div>
    </article>
  );
};

export default GalleryCard;