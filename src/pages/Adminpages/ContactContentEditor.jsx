const updateSection = (content, onChange, section, field, value) => {
  onChange({
    ...content,
    [section]: { ...content[section], [field]: value },
  });
};

const updateListItem = (
  content,
  onChange,
  section,
  field,
  index,
  key,
  value,
) => {
  const items = content[section][field].map((item, itemIndex) =>
    itemIndex === index ? { ...item, [key]: value } : item,
  );
  updateSection(content, onChange, section, field, items);
};

const ListEditor = ({
  title,
  items,
  fields,
  onAdd,
  onUpdate,
  onRemove,
  section,
}) => (
  <div className="about-repeat-list">
    <div className="about-repeat-heading">
      <span>{title}</span>
      <button type="button" onClick={onAdd}>
        + Tambah
      </button>
    </div>
    {items.map((item, index) => (
      <details className="about-object-item" key={`${section}-${index}`}>
        <summary>
          {title} {index + 1}
          {(item.day || item.label || item.title) &&
            ` · ${item.day || item.label || item.title}`}
        </summary>
        <div className="about-object-fields">
          <div className="about-object-item-heading">
            <strong>
              {title} {index + 1}
            </strong>
            <button
              type="button"
              className="about-remove-button"
              onClick={() => onRemove(index)}
            >
              Hapus
            </button>
          </div>
          {fields.map((field) => (
            <label
              className="form-group about-content-field"
              key={field.key}
            >
              <span>{field.label}</span>
              {field.multiline ? (
                <textarea
                  rows={3}
                  value={item[field.key] || ""}
                  onChange={(event) =>
                    onUpdate(index, field.key, event.target.value)
                  }
                />
              ) : (
                <input
                  type={field.type || "text"}
                  value={item[field.key] || ""}
                  placeholder={field.placeholder || ""}
                  onChange={(event) =>
                    onUpdate(index, field.key, event.target.value)
                  }
                />
              )}
            </label>
          ))}
        </div>
      </details>
    ))}
  </div>
);

const TextField = ({
  label,
  value,
  onChange,
  multiline = false,
  type = "text",
  placeholder = "",
}) => (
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
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    )}
  </label>
);

const ContactContentEditor = ({ content, onChange }) => {
  const setField = (section, field, value) =>
    updateSection(content, onChange, section, field, value);

  const listProps = (section, field, title, fields, createItem) => ({
    title,
    section: `${section}-${field}`,
    items: content[section][field],
    fields,
    onAdd: () =>
      updateSection(content, onChange, section, field, [
        ...content[section][field],
        createItem(),
      ]),
    onUpdate: (index, key, value) =>
      updateListItem(content, onChange, section, field, index, key, value),
    onRemove: (index) =>
      updateSection(
        content,
        onChange,
        section,
        field,
        content[section][field].filter((_, itemIndex) => itemIndex !== index),
      ),
  });

  return (
    <div className="about-content-editor">
      <details className="about-editor-section">
        <summary className="about-editor-section-heading">
          <span>Lokasi workshop</span>
          <small>Alamat dan tautan peta</small>
        </summary>
        <TextField
          label="Label bagian"
          value={content.workshop.eyebrow}
          onChange={(value) => setField("workshop", "eyebrow", value)}
        />
        <TextField
          label="Judul bagian"
          value={content.workshop.title}
          onChange={(value) => setField("workshop", "title", value)}
        />
        <TextField
          label="URL embed Google Maps"
          value={content.workshop.map_embed_url}
          placeholder="https://maps.google.com/maps?...&output=embed"
          onChange={(value) => setField("workshop", "map_embed_url", value)}
        />
        <TextField
          label="Label alamat"
          value={content.workshop.address_label}
          onChange={(value) => setField("workshop", "address_label", value)}
        />
        <TextField
          label="Alamat workshop"
          value={content.workshop.address}
          multiline
          onChange={(value) => setField("workshop", "address", value)}
        />
        <TextField
          label="Catatan peta"
          value={content.workshop.map_note}
          multiline
          onChange={(value) => setField("workshop", "map_note", value)}
        />
        <TextField
          label="Teks tautan Google Maps"
          value={content.workshop.maps_link_label}
          onChange={(value) =>
            setField("workshop", "maps_link_label", value)
          }
        />
        <TextField
          label="Tautan Google Maps"
          value={content.workshop.maps_url}
          placeholder="https://maps.google.com/..."
          onChange={(value) => setField("workshop", "maps_url", value)}
        />
      </details>

      <details className="about-editor-section">
        <summary className="about-editor-section-heading">
          <span>Jam dan kunjungan</span>
          <small>Jadwal operasional dan informasi kunjungan</small>
        </summary>
        <TextField
          label="Label jam operasional"
          value={content.workshop.hours_eyebrow}
          onChange={(value) => setField("workshop", "hours_eyebrow", value)}
        />
        <TextField
          label="Judul jam operasional"
          value={content.workshop.hours_title}
          onChange={(value) => setField("workshop", "hours_title", value)}
        />
        <ListEditor
          {...listProps(
            "workshop",
            "schedule",
            "Jadwal",
            [
              { key: "day", label: "Hari" },
              { key: "time", label: "Jam" },
            ],
            () => ({ day: "", time: "" }),
          )}
        />
        <TextField
          label="Judul informasi kunjungan"
          value={content.workshop.visit_title}
          onChange={(value) => setField("workshop", "visit_title", value)}
        />
        <TextField
          label="Informasi kunjungan"
          value={content.workshop.visit_description}
          multiline
          onChange={(value) =>
            setField("workshop", "visit_description", value)
          }
        />
      </details>

      <details className="about-editor-section">
        <summary className="about-editor-section-heading">
          <span>Kontak resmi</span>
          <small>Kanal dan tautan kontak perusahaan</small>
        </summary>
        <TextField
          label="Label bagian"
          value={content.official.eyebrow}
          onChange={(value) => setField("official", "eyebrow", value)}
        />
        <TextField
          label="Judul bagian"
          value={content.official.title}
          onChange={(value) => setField("official", "title", value)}
        />
        <TextField
          label="Deskripsi"
          value={content.official.description}
          multiline
          onChange={(value) => setField("official", "description", value)}
        />
        <ListEditor
          {...listProps(
            "official",
            "links",
            "Kanal kontak",
            [
              { key: "label", label: "Nama kanal" },
              { key: "value", label: "Informasi yang ditampilkan" },
              {
                key: "href",
                label: "Tautan (https://, tel:, atau mailto:)",
              },
            ],
            () => ({ label: "", value: "", href: "" }),
          )}
        />
      </details>

      <details className="about-editor-section">
        <summary className="about-editor-section-heading">
          <span>Persiapan konsultasi</span>
          <small>Langkah sebelum konsultasi</small>
        </summary>
        <TextField
          label="Label bagian"
          value={content.preparation.eyebrow}
          onChange={(value) => setField("preparation", "eyebrow", value)}
        />
        <TextField
          label="Judul bagian"
          value={content.preparation.title}
          onChange={(value) => setField("preparation", "title", value)}
        />
        <TextField
          label="Deskripsi"
          value={content.preparation.description}
          multiline
          onChange={(value) =>
            setField("preparation", "description", value)
          }
        />
        <ListEditor
          {...listProps(
            "preparation",
            "steps",
            "Langkah persiapan",
            [
              { key: "title", label: "Judul langkah" },
              { key: "description", label: "Deskripsi", multiline: true },
            ],
            () => ({ title: "", description: "" }),
          )}
        />
      </details>
    </div>
  );
};

export default ContactContentEditor;
