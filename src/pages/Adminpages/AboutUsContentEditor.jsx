const updateObjectSection = (content, onChange, section, field, value) => {
  onChange({
    ...content,
    [section]: { ...content[section], [field]: value },
  });
};

const updateArrayItem = (content, onChange, section, field, index, key, value) => {
  const items = content[section][field].map((item, itemIndex) =>
    itemIndex === index ? { ...item, [key]: value } : item
  );
  updateObjectSection(content, onChange, section, field, items);
};

const updateTextItem = (content, onChange, section, field, index, value) => {
  const items = content[section][field].map((item, itemIndex) =>
    itemIndex === index ? value : item
  );
  updateObjectSection(content, onChange, section, field, items);
};

const addArrayItem = (content, onChange, section, field, value) => {
  updateObjectSection(content, onChange, section, field, [
    ...content[section][field],
    value,
  ]);
};

const removeArrayItem = (content, onChange, section, field, index) => {
  updateObjectSection(
    content,
    onChange,
    section,
    field,
    content[section][field].filter((_, itemIndex) => itemIndex !== index)
  );
};

const TextField = ({ label, value, onChange, multiline = false, type = "text" }) => (
  <label className="form-group about-content-field">
    <span>{label}</span>
    {multiline ? (
      <textarea
        rows={3}
        value={value || ""}
        onChange={(event) => onChange(event.target.value)}
      />
    ) : (
      <input
        type={type}
        value={value || ""}
        onChange={(event) => onChange(event.target.value)}
      />
    )}
  </label>
);

const TextListEditor = ({ title, items, onChange, addLabel }) => (
  <div className="about-repeat-list">
    <div className="about-repeat-heading">
      <span>{title}</span>
      <button type="button" onClick={addLabel}>
        + Tambah
      </button>
    </div>
    {items.map((item, index) => (
      <div className="about-repeat-text-row" key={`${title}-${index}`}>
        <textarea
          aria-label={`${title} ${index + 1}`}
          rows={2}
          value={item}
          onChange={(event) => onChange(index, event.target.value)}
        />
        <button
          type="button"
          className="about-remove-button"
          aria-label={`Hapus ${title.toLowerCase()} ${index + 1}`}
          onClick={() => onChange(index, null)}
        >
          Hapus
        </button>
      </div>
    ))}
  </div>
);

const ObjectListEditor = ({ title, items, nameLabel, content, onChange, section, field }) => (
  <div className="about-repeat-list">
    <div className="about-repeat-heading">
      <span>{title}</span>
      <button
        type="button"
        onClick={() =>
          addArrayItem(
            content,
            onChange,
            section,
            field,
            section === "services"
              ? { label: "", description: "" }
              : { title: "", description: "" }
          )
        }
      >
        + Tambah
      </button>
    </div>
    {items.map((item, index) => (
      <details className="about-object-item" key={`${section}-${field}-${index}`}>
        <summary>
          {title} {index + 1}
          {(section === "services" ? item.label : item.title) &&
            ` · ${section === "services" ? item.label : item.title}`}
        </summary>
        <div className="about-object-fields">
          <div className="about-object-item-heading">
            <strong>{title} {index + 1}</strong>
            <button
              type="button"
              className="about-remove-button"
              onClick={() =>
                removeArrayItem(content, onChange, section, field, index)
              }
            >
              Hapus
            </button>
          </div>
          <TextField
            label={nameLabel}
            value={section === "services" ? item.label : item.title}
            onChange={(value) =>
              updateArrayItem(
                content,
                onChange,
                section,
                field,
                index,
                section === "services" ? "label" : "title",
                value
              )
            }
          />
          <TextField
            label="Deskripsi"
            value={item.description}
            multiline
            onChange={(value) =>
              updateArrayItem(
                content,
                onChange,
                section,
                field,
                index,
                "description",
                value
              )
            }
          />
        </div>
      </details>
    ))}
  </div>
);

const AboutUsContentEditor = ({ content, onChange }) => {
  const setField = (section, field, value) =>
    updateObjectSection(content, onChange, section, field, value);

  const setTextListItem = (section, field, index, value) => {
    if (value === null) {
      removeArrayItem(content, onChange, section, field, index);
      return;
    }
    updateTextItem(content, onChange, section, field, index, value);
  };

  return (
    <div className="about-content-editor">
      <details className="about-editor-section" open>
        <summary className="about-editor-section-heading">
          <span>Hero halaman</span>
          <small>Judul dan deskripsi utama</small>
        </summary>
        <TextField
          label="Label kecil"
          value={content.hero.eyebrow}
          onChange={(value) => setField("hero", "eyebrow", value)}
        />
        <TextField
          label="Judul utama"
          value={content.hero.title}
          onChange={(value) => setField("hero", "title", value)}
        />
        <TextField
          label="Deskripsi singkat"
          value={content.hero.description}
          multiline
          onChange={(value) => setField("hero", "description", value)}
        />
      </details>

      <details className="about-editor-section">
        <summary className="about-editor-section-heading">
          <span>Profil toko</span>
          <small>Paragraf, gambar, dan catatan profil</small>
        </summary>
        <TextField
          label="Label bagian"
          value={content.profile.eyebrow}
          onChange={(value) => setField("profile", "eyebrow", value)}
        />
        <TextField
          label="Judul profil"
          value={content.profile.title}
          onChange={(value) => setField("profile", "title", value)}
        />
        <TextListEditor
          title="Paragraf profil"
          items={content.profile.paragraphs}
          addLabel={() => addArrayItem(content, onChange, "profile", "paragraphs", "")}
          onChange={(index, value) =>
            setTextListItem("profile", "paragraphs", index, value)
          }
        />
        <TextField
          label="URL gambar profil"
          type="url"
          value={content.profile.image_url}
          onChange={(value) => setField("profile", "image_url", value)}
        />
        <TextField
          label="Keterangan gambar"
          value={content.profile.image_caption}
          onChange={(value) => setField("profile", "image_caption", value)}
        />
        <TextField
          label="Catatan profil"
          value={content.profile.footnote}
          onChange={(value) => setField("profile", "footnote", value)}
        />
      </details>

      <details className="about-editor-section">
        <summary className="about-editor-section-heading">
          <span>Nilai yang kami pegang</span>
          <small>Prinsip dan nilai perusahaan</small>
        </summary>
        <TextField
          label="Label bagian"
          value={content.values.eyebrow}
          onChange={(value) => setField("values", "eyebrow", value)}
        />
        <ObjectListEditor
          title="Nilai"
          nameLabel="Judul nilai"
          items={content.values.items}
          content={content}
          onChange={onChange}
          section="values"
          field="items"
        />
      </details>

      <details className="about-editor-section">
        <summary className="about-editor-section-heading">
          <span>Komitmen mutu</span>
          <small>Standar kualitas dan komitmen</small>
        </summary>
        <TextField
          label="Label bagian"
          value={content.quality.eyebrow}
          onChange={(value) => setField("quality", "eyebrow", value)}
        />
        <TextField
          label="Judul komitmen"
          value={content.quality.title}
          onChange={(value) => setField("quality", "title", value)}
        />
        <TextField
          label="Deskripsi komitmen"
          value={content.quality.description}
          multiline
          onChange={(value) => setField("quality", "description", value)}
        />
        <TextListEditor
          title="Catatan mutu"
          items={content.quality.footnotes}
          addLabel={() => addArrayItem(content, onChange, "quality", "footnotes", "")}
          onChange={(index, value) =>
            setTextListItem("quality", "footnotes", index, value)
          }
        />
        <ObjectListEditor
          title="Komitmen"
          nameLabel="Judul komitmen"
          items={content.quality.items}
          content={content}
          onChange={onChange}
          section="quality"
          field="items"
        />
      </details>

      <details className="about-editor-section">
        <summary className="about-editor-section-heading">
          <span>Informasi layanan</span>
          <small>Pengantar dan daftar layanan</small>
        </summary>
        <TextField
          label="Label bagian"
          value={content.services.eyebrow}
          onChange={(value) => setField("services", "eyebrow", value)}
        />
        <TextField
          label="Judul bagian"
          value={content.services.title}
          onChange={(value) => setField("services", "title", value)}
        />
        <TextListEditor
          title="Teks pengantar"
          items={content.services.subtext}
          addLabel={() => addArrayItem(content, onChange, "services", "subtext", "")}
          onChange={(index, value) =>
            setTextListItem("services", "subtext", index, value)
          }
        />
        <ObjectListEditor
          title="Layanan"
          nameLabel="Nama layanan"
          items={content.services.items}
          content={content}
          onChange={onChange}
          section="services"
          field="items"
        />
      </details>
    </div>
  );
};

export default AboutUsContentEditor;
