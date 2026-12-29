import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { clearAdminToken, requireAdminToken } from "../../auth/adminAuth";
import { cloneAboutUsContent } from "../../data/aboutUsDefaults";
import { cloneContactPageContent } from "../../data/contactPageDefaults";
import AboutUsContentEditor from "./AboutUsContentEditor";
import ContactContentEditor from "./ContactContentEditor";
import "./kelolakonten.css";

const API_BASE_URL = "https://backend-sinar-baru-abadi.onrender.com/api";
const API_ORIGIN = "https://backend-sinar-baru-abadi.onrender.com";

const CONTENT_SECTIONS = {
  testimonials: {
    label: "Galeri & testimoni",
    shortLabel: "Galeri",
    endpoint: "testimonials/",
    fields: [
      { name: "client_name", label: "Nama klien", required: true },
      {
        name: "project_category",
        label: "Kategori proyek",
        type: "select",
        required: true,
        options: ["Kusen Aluminium", "Etalase & Cermin", "Kitchen Set"],
        defaultValue: "Kusen Aluminium",
      },
      { name: "location", label: "Lokasi", placeholder: "Contoh: Palembang" },
      {
        name: "review_text",
        label: "Ulasan pelanggan",
        type: "textarea",
        required: true,
        rows: 4,
      },
      {
        name: "image",
        label: "Foto proyek",
        type: "file",
        requiredOnCreate: true,
      },
    ],
  },
  products: {
    label: "Katalog produk",
    shortLabel: "Katalog",
    endpoint: "products/",
    fields: [
      { name: "name", label: "Nama produk", required: true },
      {
        name: "category",
        label: "Kategori",
        type: "select",
        required: true,
        options: ["Kusen Aluminium", "Etalase & Cermin", "Kitchen Set"],
        defaultValue: "Kusen Aluminium",
      },
      {
        name: "estimated_price",
        label: "Estimasi harga",
        required: true,
        placeholder: "Contoh: Rp 1.250.000 / unit",
      },
      {
        name: "description",
        label: "Deskripsi produk",
        type: "textarea",
        rows: 4,
      },
      {
        name: "image",
        label: "Foto produk",
        type: "file",
        requiredOnCreate: true,
      },
    ],
  },
  about: {
    label: "Tentang kami",
    shortLabel: "Tentang kami",
    endpoint: "about-us/content",
    singleDocument: true,
    documentKey: "about-us",
    documentFields: ["hero", "profile", "values", "quality", "services"],
    fields: [],
  },
  contact: {
    label: "Informasi kontak",
    shortLabel: "Kontak",
    endpoint: "contact-us/content",
    singleDocument: true,
    documentKey: "contact-us",
    documentFields: ["workshop", "official", "preparation"],
    fields: [],
  },
};

const SECTION_KEYS = Object.keys(CONTENT_SECTIONS);
const EMPTY_CONTENT = Object.fromEntries(SECTION_KEYS.map((key) => [key, []]));

const makeEmptyForm = (sectionKey) => {
  if (sectionKey === "about") return cloneAboutUsContent();
  if (sectionKey === "contact") return cloneContactPageContent();

  return Object.fromEntries(
    CONTENT_SECTIONS[sectionKey].fields
      .filter((field) => field.type !== "file")
      .map((field) => [field.name, field.defaultValue || ""]),
  );
};

const getApiError = async (response) => {
  const responseText = await response.text();
  if (!responseText) return `Permintaan gagal (${response.status}).`;

  try {
    const payload = JSON.parse(responseText);
    if (typeof payload.detail === "string") return payload.detail;
    if (Array.isArray(payload.detail)) {
      return payload.detail.map((item) => item.msg).join(", ");
    }
  } catch {
    return responseText;
  }

  return responseText;
};

const getItemTitle = (item, sectionKey) => {
  if (sectionKey === "testimonials")
    return item.client_name || "Testimoni tanpa nama";
  if (sectionKey === "products") return item.name || "Produk tanpa nama";
  if (sectionKey === "about") {
    return item.hero?.title || item.profile?.title || "Profil Tentang Kami";
  }
  if (sectionKey === "contact") {
    return item.workshop?.address || "Informasi Kontak";
  }
  return item.address || "Informasi kontak";
};

const getItemDescription = (item, sectionKey) => {
  if (sectionKey === "testimonials") {
    return [item.project_category, item.location, item.review_text]
      .filter(Boolean)
      .join(" · ");
  }
  if (sectionKey === "products") {
    return [item.category, item.estimated_price, item.description]
      .filter(Boolean)
      .join(" · ");
  }
  if (sectionKey === "about") {
    return (
      item.profile?.paragraphs?.join(" ") || "Konten halaman Tentang Kami."
    );
  }
  if (sectionKey === "contact") {
    return [
      item.official?.links
        ?.map((link) => `${link.label}: ${link.value}`)
        .join(" "),
      item.workshop?.schedule
        ?.map((schedule) => `${schedule.day} ${schedule.time}`)
        .join(" "),
    ]
      .filter(Boolean)
      .join(" · ");
  }
  return [item.phone, item.email, item.opening_hours]
    .filter(Boolean)
    .join(" · ");
};

const getImageUrl = (imageUrl) => {
  if (!imageUrl) return "";
  return imageUrl.startsWith("http") ? imageUrl : `${API_ORIGIN}${imageUrl}`;
};

const getSearchableText = (value) => {
  if (value === null || value === undefined) return "";
  if (typeof value === "object") {
    return Object.values(value).map(getSearchableText).join(" ");
  }
  return String(value);
};

const AdminPages = () => {
  const navigate = useNavigate();
  const formRef = useRef(null);
  const [activeSection, setActiveSection] = useState("testimonials");
  const [content, setContent] = useState(EMPTY_CONTENT);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reloadCount, setReloadCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [formMode, setFormMode] = useState("create");
  const [formData, setFormData] = useState(() => makeEmptyForm("testimonials"));
  const [selectedFile, setSelectedFile] = useState(null);
  const [filePreview, setFilePreview] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadContent = async () => {
      setIsLoading(true);
      setLoadError("");

      try {
        const entries = await Promise.all(
          SECTION_KEYS.map(async (sectionKey) => {
            const section = CONTENT_SECTIONS[sectionKey];
            const response = await fetch(
              `${API_BASE_URL}/${section.endpoint}`,
              { signal: controller.signal },
            );
            if (!response.ok) {
              throw new Error(
                `Gagal memuat ${section.label.toLowerCase()} (${response.status}).`,
              );
            }

            const payload = await response.json();
            if (section.singleDocument) {
              const document = payload.content ?? payload;
              if (
                !document ||
                typeof document !== "object" ||
                Array.isArray(document)
              ) {
                throw new Error(
                  `Format data ${section.label.toLowerCase()} tidak sesuai.`,
                );
              }
              return [
                sectionKey,
                [{ id: section.documentKey || sectionKey, ...document }],
              ];
            }
            if (!Array.isArray(payload)) {
              throw new Error(
                `Format data ${section.label.toLowerCase()} tidak sesuai.`,
              );
            }
            return [sectionKey, payload];
          }),
        );

        setContent(Object.fromEntries(entries));
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Gagal memuat data admin:", error);
          setLoadError(error.message || "Data admin gagal dimuat.");
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    loadContent();
    return () => controller.abort();
  }, [reloadCount]);

  useEffect(
    () => () => {
      if (filePreview.startsWith("blob:")) URL.revokeObjectURL(filePreview);
    },
    [filePreview],
  );

  const currentSection = CONTENT_SECTIONS[activeSection];
  const currentItems = content[activeSection];
  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return currentItems;
    return currentItems.filter((item) =>
      getSearchableText(item).toLowerCase().includes(query),
    );
  }, [currentItems, searchQuery]);
  const hasUnsavedChanges = useMemo(() => {
    if (selectedFile) return true;
    if (formMode === "edit") {
      const originalItem = currentItems.find((item) => item.id === formData.id);
      if (!originalItem && isLoading) return false;
      if (!originalItem) return true;
      const editableOriginal = { ...originalItem };
      const editableFormData = { ...formData };
      delete editableOriginal.id;
      delete editableFormData.id;
      return (
        JSON.stringify(editableFormData) !== JSON.stringify(editableOriginal)
      );
    }

    return Object.entries(makeEmptyForm(activeSection)).some(
      ([fieldName, initialValue]) =>
        (formData[fieldName] || "") !== initialValue,
    );
  }, [
    activeSection,
    currentItems,
    formData,
    formMode,
    isLoading,
    selectedFile,
  ]);

  const confirmDiscardChanges = () =>
    !hasUnsavedChanges ||
    window.confirm("Perubahan belum disimpan. Buang perubahan ini?");

  const handleSectionChange = (sectionKey) => {
    if (sectionKey === activeSection || !confirmDiscardChanges()) return;
    setActiveSection(sectionKey);
    setSearchQuery("");
    const section = CONTENT_SECTIONS[sectionKey];
    const sectionDocument = content[sectionKey][0];
    setFormMode(section.singleDocument ? "edit" : "create");
    setFormData(
      section.singleDocument
        ? sectionDocument || makeEmptyForm(sectionKey)
        : makeEmptyForm(sectionKey),
    );
    setSelectedFile(null);
    setFilePreview("");
    setFeedback(null);
  };

  const startCreate = (skipConfirmation = false) => {
    if (!skipConfirmation && !confirmDiscardChanges()) return;
    if (currentSection.singleDocument) {
      const currentDocument = currentItems[0] || makeEmptyForm(activeSection);
      setFormMode("edit");
      setFormData({ ...currentDocument });
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    setFormMode("create");
    setFormData(makeEmptyForm(activeSection));
    setSelectedFile(null);
    setFilePreview("");
    setFeedback(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const startEdit = (item) => {
    if (!confirmDiscardChanges()) return;
    setFormMode("edit");
    setFormData({ ...item });
    setSelectedFile(null);
    setFilePreview("");
    setFeedback(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleLogout = () => {
    clearAdminToken();
    navigate("/admin/login", { replace: true });
  };

  const getCurrentAdminToken = () => {
    try {
      return requireAdminToken();
    } catch (error) {
      navigate("/admin/login", { replace: true });
      throw error;
    }
  };

  const handleUnauthorizedResponse = (response) => {
    if (response.status !== 401) return;
    clearAdminToken();
    navigate("/admin/login", { replace: true });
    throw new Error("Sesi admin berakhir. Silakan masuk kembali.");
  };

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0] || null;
    setSelectedFile(file);
    setFilePreview(file ? URL.createObjectURL(file) : "");
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    setFeedback(null);

    try {
      const token = getCurrentAdminToken();
      const isMultipart =
        !currentSection.singleDocument &&
        currentSection.fields.some((field) => field.type === "file");
      const body = isMultipart
        ? new FormData()
        : currentSection.singleDocument
          ? Object.fromEntries(
              currentSection.documentFields.map((key) => [key, formData[key]]),
            )
          : {};

      currentSection.fields.forEach((field) => {
        if (field.type === "file") {
          if (selectedFile) body.append(field.name, selectedFile);
        } else if (isMultipart) {
          body.append(field.name, formData[field.name] ?? "");
        } else {
          body[field.name] = formData[field.name] ?? "";
        }
      });

      const method = currentSection.singleDocument
        ? "PUT"
        : formMode === "create"
          ? "POST"
          : "PUT";
      const itemPath =
        currentSection.singleDocument || formMode === "create"
          ? ""
          : `${formData.id}`;
      const response = await fetch(
        `${API_BASE_URL}/${currentSection.endpoint}${itemPath}`,
        {
          method,
          headers: {
            Authorization: `Bearer ${token}`,
            ...(!isMultipart && { "Content-Type": "application/json" }),
          },
          body: isMultipart ? body : JSON.stringify(body),
        },
      );

      handleUnauthorizedResponse(response);
      if (!response.ok) {
        throw new Error(await getApiError(response));
      }

      const successMessage =
        !currentSection.singleDocument && formMode === "create"
          ? `${currentSection.label} berhasil ditambahkan.`
          : `${currentSection.label} berhasil diperbarui.`;
      setFeedback({ type: "success", message: successMessage });
      if (!currentSection.singleDocument) {
        setFormMode("create");
        setFormData(makeEmptyForm(activeSection));
      }
      setSelectedFile(null);
      setFilePreview("");
      setReloadCount((count) => count + 1);
    } catch (error) {
      console.error("Gagal menyimpan konten admin:", error);
      setFeedback({
        type: "error",
        message: error.message || "Konten gagal disimpan. Coba lagi.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (item) => {
    const itemTitle = getItemTitle(item, activeSection);
    if (
      !window.confirm(
        `Hapus "${itemTitle}"? Tindakan ini tidak dapat dibatalkan.`,
      )
    ) {
      return;
    }

    setDeletingId(item.id);
    setFeedback(null);
    try {
      const token = getCurrentAdminToken();
      const response = await fetch(
        `${API_BASE_URL}/${currentSection.endpoint}${item.id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      handleUnauthorizedResponse(response);
      if (!response.ok) {
        throw new Error(await getApiError(response));
      }

      setContent((previous) => ({
        ...previous,
        [activeSection]: previous[activeSection].filter(
          (record) => record.id !== item.id,
        ),
      }));
      if (formMode === "edit" && formData.id === item.id) {
        setFormMode("create");
        setFormData(makeEmptyForm(activeSection));
        setSelectedFile(null);
        setFilePreview("");
      }
      setFeedback({
        type: "success",
        message: `${currentSection.label} berhasil dihapus.`,
      });
    } catch (error) {
      console.error("Gagal menghapus konten admin:", error);
      setFeedback({
        type: "error",
        message: error.message || "Konten gagal dihapus. Coba lagi.",
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handleCancel = () => {
    if (!confirmDiscardChanges()) return;
    if (formMode === "edit") {
      const selectedItem = currentItems.find((item) => item.id === formData.id);
      if (selectedItem) {
        setFormData({ ...selectedItem });
        setSelectedFile(null);
        setFilePreview("");
        setFeedback(null);
        return;
      }
    }
    startCreate(true);
  };

  const imagePreview =
    filePreview ||
    getImageUrl(
      activeSection === "about"
        ? formData.profile?.image_url
        : formData.image_url,
    ) ||
    "";

  return (
    <div className="admin-wrapper">
      <header className="admin-topbar">
        <div>
          <span className="topbar-eyebrow">RUANG KERJA</span>
          <span className="topbar-title">Sinar Baru Abadi</span>
        </div>
        <div className="topbar-actions">
          <span className="admin-role">Super Admin</span>
          <button
            type="button"
            className="admin-logout-button"
            onClick={handleLogout}
          >
            Keluar
          </button>
        </div>
      </header>

      <main className="admin-main">
        <section className="admin-intro">
          <div>
            <div className="admin-breadcrumb">
              <span>ADMIN</span>
              <span aria-hidden="true">/</span>
              <span className="active-crumb">{currentSection.shortLabel}</span>
            </div>
            <h1 className="admin-page-title">Kelola konten situs</h1>
            <p className="admin-page-subtitle">
              Atur galeri, produk, profil, dan informasi kontak dari satu
              tempat.
            </p>
          </div>
          <button
            type="button"
            className="btn-admin-dark"
            onClick={() =>
              currentSection.singleDocument
                ? startEdit(currentItems[0] || makeEmptyForm(activeSection))
                : startCreate()
            }
          >
            {currentSection.singleDocument ? (
              "Edit halaman"
            ) : (
              <>
                <span aria-hidden="true">+</span> Tambah konten
              </>
            )}
          </button>
        </section>

        <nav className="admin-tabs-bar" aria-label="Pilih halaman konten">
          {SECTION_KEYS.map((sectionKey) => (
            <button
              key={sectionKey}
              type="button"
              className={`admin-tab-btn ${activeSection === sectionKey ? "active" : ""}`}
              aria-current={activeSection === sectionKey ? "page" : undefined}
              onClick={() => handleSectionChange(sectionKey)}
            >
              <span>{CONTENT_SECTIONS[sectionKey].shortLabel}</span>
              <span className="admin-tab-count">
                {content[sectionKey].length}
              </span>
            </button>
          ))}
        </nav>

        {feedback && (
          <div
            className={`admin-feedback ${feedback.type}`}
            role={feedback.type === "error" ? "alert" : "status"}
          >
            <span>{feedback.message}</span>
            <button
              type="button"
              aria-label="Tutup pesan"
              onClick={() => setFeedback(null)}
            >
              ×
            </button>
          </div>
        )}

        <section className="admin-workspace">
          <div className="admin-panel content-panel">
            <div className="panel-header-flex">
              <div>
                <h2 className="panel-title">{currentSection.label}</h2>
                <p className="panel-subtitle">
                  {currentItems.length} item tersimpan
                </p>
              </div>
              <label className="admin-search-input">
                <span aria-hidden="true">⌕</span>
                <input
                  type="search"
                  placeholder="Cari konten..."
                  aria-label={`Cari ${currentSection.label.toLowerCase()}`}
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
              </label>
            </div>

            {loadError && (
              <div className="admin-load-error" role="alert">
                <p>{loadError}</p>
                <button
                  type="button"
                  className="btn-admin-outline"
                  onClick={() => setReloadCount((count) => count + 1)}
                  disabled={isLoading}
                >
                  {isLoading ? "Memuat..." : "Coba muat ulang"}
                </button>
              </div>
            )}

            <div className="content-list" aria-live="polite">
              {isLoading ? (
                <div className="list-state" role="status">
                  Memuat konten...
                </div>
              ) : filteredItems.length === 0 ? (
                <div className="list-state">
                  <span className="empty-state-icon" aria-hidden="true">
                    ＋
                  </span>
                  <strong>
                    {searchQuery
                      ? "Konten tidak ditemukan"
                      : "Belum ada konten"}
                  </strong>
                  <span>
                    {searchQuery
                      ? "Coba kata kunci lain atau hapus pencarian."
                      : "Mulai dengan menambahkan konten pertama."}
                  </span>
                  {!searchQuery && !currentSection.singleDocument && (
                    <button
                      type="button"
                      className="empty-add-button"
                      onClick={startCreate}
                    >
                      Tambah konten
                    </button>
                  )}
                </div>
              ) : (
                filteredItems.map((item) => {
                  const imageUrl = getImageUrl(item.image_url);
                  const isSelected =
                    formMode === "edit" && formData.id === item.id;
                  return (
                    <article
                      className={`content-row ${isSelected ? "selected-row" : ""}`}
                      key={item.id}
                    >
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt=""
                          className="content-thumb"
                          loading="lazy"
                        />
                      ) : (
                        <span
                          className="content-thumb content-initial"
                          aria-hidden="true"
                        >
                          {getItemTitle(item, activeSection).slice(0, 1)}
                        </span>
                      )}
                      <div className="content-copy">
                        <h3 className="content-main-text">
                          {getItemTitle(item, activeSection)}
                        </h3>
                        <p className="content-sub-text">
                          {getItemDescription(item, activeSection)}
                        </p>
                      </div>
                      <div className="content-actions">
                        <button
                          type="button"
                          className="act-btn"
                          aria-label={`Edit ${getItemTitle(item, activeSection)}`}
                          onClick={() => startEdit(item)}
                        >
                          Edit
                        </button>
                        {!currentSection.singleDocument && (
                          <button
                            type="button"
                            className="act-btn act-delete"
                            aria-label={`Hapus ${getItemTitle(item, activeSection)}`}
                            disabled={deletingId === item.id}
                            onClick={() => handleDelete(item)}
                          >
                            {deletingId === item.id ? "Menghapus..." : "Hapus"}
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })
              )}
            </div>

            <div className="panel-footer-info">
              <span>
                Menampilkan {filteredItems.length} dari {currentItems.length}{" "}
                item
              </span>
              <button
                type="button"
                className="refresh-button"
                onClick={() => setReloadCount((count) => count + 1)}
                disabled={isLoading}
              >
                {isLoading ? "Memuat..." : "Segarkan"}
              </button>
            </div>
          </div>

          <section className="admin-panel editor-panel" ref={formRef}>
            <div className="edit-panel-header">
              <span className="editor-eyebrow">
                {formMode === "create" ? "KONTEN BARU" : "SEDANG MENGEDIT"}
              </span>
              {hasUnsavedChanges && (
                <span className="unsaved-indicator">
                  Perubahan belum disimpan
                </span>
              )}
              <h2 className="panel-title">
                {formMode === "create" ? "Tambah konten" : "Edit konten"}
              </h2>
              <p className="panel-subtitle">
                {formMode === "create"
                  ? `Isi detail untuk menambahkan ${currentSection.label.toLowerCase()}.`
                  : `Perbarui informasi ${getItemTitle(formData, activeSection)}.`}
              </p>
            </div>

            <form
              className={`admin-form ${["about", "contact"].includes(activeSection) ? "" : "standard-content-form"}`}
              onSubmit={handleSave}
            >
              {activeSection === "about" ? (
                <AboutUsContentEditor
                  content={formData}
                  onChange={setFormData}
                />
              ) : activeSection === "contact" ? (
                <ContactContentEditor
                  content={formData}
                  onChange={setFormData}
                />
              ) : (
                currentSection.fields.map((field) => {
                  if (field.type === "file") {
                    return (
                      <div className="form-group" key={field.name}>
                        <label htmlFor={`field-${field.name}`}>
                          {field.label}
                        </label>
                        <input
                          id={`field-${field.name}`}
                          name={field.name}
                          type="file"
                          accept="image/*"
                          required={
                            formMode === "create" && field.requiredOnCreate
                          }
                          onChange={handleFileChange}
                        />
                        {formMode === "edit" && (
                          <small className="field-hint">
                            Pilih file baru hanya jika ingin mengganti foto.
                          </small>
                        )}
                      </div>
                    );
                  }

                  const commonProps = {
                    id: `field-${field.name}`,
                    name: field.name,
                    value: formData[field.name] || "",
                    onChange: handleFieldChange,
                    required: Boolean(field.required),
                    placeholder: field.placeholder || "",
                  };
                  const selectOptions =
                    field.type === "select" &&
                    formData[field.name] &&
                    !field.options.includes(formData[field.name])
                      ? [formData[field.name], ...field.options]
                      : field.options;

                  return (
                    <div className="form-group" key={field.name}>
                      <label htmlFor={commonProps.id}>
                        {field.label}
                        {!field.required && (
                          <span className="optional-label"> · Opsional</span>
                        )}
                      </label>
                      {field.type === "select" ? (
                        <select {...commonProps}>
                          {selectOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      ) : field.type === "textarea" ? (
                        <textarea rows={field.rows || 4} {...commonProps} />
                      ) : (
                        <input
                          type={field.type || "text"}
                          autoComplete="off"
                          {...commonProps}
                        />
                      )}
                    </div>
                  );
                })
              )}

              {imagePreview && (
                <div className="form-image-preview">
                  <img src={imagePreview} alt="Pratinjau gambar konten" />
                  <span>
                    {selectedFile ? selectedFile.name : "Foto yang tersimpan"}
                  </span>
                </div>
              )}

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-admin-outline"
                  onClick={handleCancel}
                  disabled={isSaving}
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="btn-admin-dark btn-submit-wide"
                  disabled={isSaving || isLoading}
                >
                  {isSaving
                    ? "Menyimpan..."
                    : formMode === "create"
                      ? "Simpan konten"
                      : "Simpan perubahan"}
                </button>
              </div>
            </form>
          </section>
        </section>
      </main>

      <footer className="admin-footer">
        <span>Sinar Baru Abadi · Panel super admin</span>
        <span>Perubahan tersimpan melalui API situs.</span>
      </footer>
    </div>
  );
};

export default AdminPages;
