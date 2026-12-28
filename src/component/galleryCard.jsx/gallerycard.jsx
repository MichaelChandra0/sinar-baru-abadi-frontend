import React from 'react';

const GalleryCard = ({ item }) => {
  return (
    <article className="gallery-card">
      <div className="gallery-card-img-wrapper">
        <img
          src={`https://3mhwz4sv-8000.asse.devtunnels.ms${item.image_url}`}
          alt={item.title}
          loading="lazy"
        />
      </div>

      <span className="gallery-card-category">{item.category}</span>
      <h3 className="gallery-card-title">{item.title}</h3>
      <p className="gallery-card-desc">{item.description}</p>

      <div className="gallery-card-footer">
        <span>{item.projectType}</span>
        <span className="dot-separator">·</span>
        <span>{item.subCategory}</span>
      </div>
    </article>
  );
};

export default GalleryCard;