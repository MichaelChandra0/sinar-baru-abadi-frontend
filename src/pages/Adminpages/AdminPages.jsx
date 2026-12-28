import React, { useState, useEffect } from 'react';
import './KelolaKonten.css';

// Sesuaikan Base URL API Backend Anda di sini
// const API_BASE_URL = 'http://localhost:8000/api';

const KelolaKonten = () => {
  // Tab aktif default: 'Galeri' (Tanpa 'Semua halaman' dan 'Beranda')
  const [activeTab, setActiveTab] = useState('Galeri');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [datacatalog, setDataCatalog] = useState([])
  const [datagaleri, setDataGallery] = useState([])

  // ================= STATE DATA SESUAI SCHEMA API =================
  // 1. Data Galeri (Array)


  useEffect(() => {
    fetch("https://backend-sinar-baru-abadi.onrender.com/api/products/")
      .then((response) => {
          if (!response.ok) {
            throw new Error("Gagal mengambil data");
          }
          return response.json();
        })
  
         .then((data) => {
          setDataCatalog(data);
        })
        .catch((error) => {
          console.error("Error:", error);
        }) 
  }, [])
  

    useEffect(() => {
    fetch("https://backend-sinar-baru-abadi.onrender.com/api/testimonials")
      .then((response) => {
          if (!response.ok) {
            throw new Error("Gagal mengambil data");
          }
          return response.json();
        })
  
         .then((data) => {
          setDataGallery(data);
        })
        .catch((error) => {
          console.error("Error:", error);
        }) 
  }, [])
  useEffect(()=>{
    console.log(datacatalog)
  },[datacatalog])



  const [galeriList, setGaleriList] = useState([
    {
      id: 1,
      client_name: 'Bapak Hendra',
      project_category: 'Kusen Aluminium',
      location: 'Palembang',
      review_text: 'Hasilnya rapi, pintu terasa ringan saat digeser. Ruang keluarga jadi jauh lebih terang.',
      image_url: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=400&q=80',
      created_at: '2026-12-12T14:28:54.849Z',
    },
    {
      id: 2,
      client_name: 'Ibu Sari',
      project_category: 'Kitchen Set',
      location: 'Ilir Timur II, Palembang',
      review_text: 'Dapur tertata, aktivitas lebih nyaman dan bebas rayap.',
      image_url: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=400&q=80',
      created_at: '2026-12-12T14:28:54.849Z',
    },
  ]);

  // 2. Data Katalog (Array)
  const [katalogList, setKatalogList] = useState([
    {
      id: 1,
      name: 'Jendela geser aluminium',
      category: 'Kusen Aluminium',
      estimated_price: 'Rp 1.250.000 / unit',
      description: 'Bukaan praktis untuk cahaya dan udara yang lebih leluasa.',
      image_url: 'https://images.unsplash.com/photo-1503708928676-1cb796a0891e?auto=format&fit=crop&w=400&q=80',
      created_at: '2026-12-12T14:25:27.640Z',
    },
    {
      id: 2,
      name: 'Pintu aluminium kaca',
      category: 'Kusen Aluminium',
      estimated_price: 'Rp 2.400.000 / unit',
      description: 'Tampilan ringan dan modern untuk akses antar-ruang.',
      image_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80',
      created_at: '2026-12-12T14:25:27.640Z',
    },
  ]);

  // 3. Data Tentang Kami (Single Object - Hanya Edit)
  const [tentangData, setTentangData] = useState({
    title: 'Mengenal kebutuhan Anda, merawat setiap detail.',
    content:
      'Sinar Baru Abadi adalah penyedia layanan aluminium dan kaca untuk hunian maupun tempat usaha. Kami melayani pembuatan dan pemasangan kusen, pintu, jendela, etalase, cermin, hingga kitchen set aluminium.',
    image_url:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80',
  });

  // 4. Data Hubungi Kami (Single Object - Hanya Edit)
  const [hubungiData, setHubungiData] = useState({
    address: 'Jl. Sukatani I, 8 Ilir, Kec. Ilir Timur II, Kota Palembang, Sumatera Selatan 30961',
    phone: '+62 813-7371-7888',
    email: 'sinarbaruabadiplg@gmail.com',
    whatsapp: '+62 813-7371-7888',
    maps_url: 'https://maps.google.com/?q=Jl.+Sukatani+I,+8+Ilir,+Palembang',
    opening_hours: 'Senin–Sabtu: 08.00–17.00 WIB | Minggu: Tutup',
  });

  // ================= STATE PANEL KANAN (FORM ADD / EDIT) =================
  const [formMode, setFormMode] = useState('edit'); // 'add' | 'edit'
  const [formData, setFormData] = useState({});
  const [previewItem, setPreviewItem] = useState(null); // Modal "Lihat"

  // Sinkronisasi form panel kanan saat pindah tab
  useEffect(() => {
    setSearchQuery('');
    if (activeTab === 'Galeri') {
      if (galeriList.length > 0) {
        setFormMode('edit');
        setFormData({ ...galeriList[0] });
      } else {
        handleOpenAddForm('Galeri');
      }
    } else if (activeTab === 'Katalog') {
      if (katalogList.length > 0) {
        setFormMode('edit');
        setFormData({ ...katalogList[0] });
      } else {
        handleOpenAddForm('Katalog');
      }
    } else if (activeTab === 'Tentang kami') {
      setFormMode('edit');
      setFormData({ ...tentangData });
    } else if (activeTab === 'Hubungi Kami') {
      setFormMode('edit');
      setFormData({ ...hubungiData });
    }
  }, [activeTab]);

  // Contoh fungsi Fetch Data dari API Backend saat komponen dimuat
  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true);
        // Buka komentar di bawah ini jika endpoint BE sudah siap:
        /*
        const [resGaleri, resKatalog, resTentang, resHubungi] = await Promise.all([
          fetch(`${API_BASE_URL}/galeri`).then((r) => r.json()),
          fetch(`${API_BASE_URL}/katalog`).then((r) => r.json()),
          fetch(`${API_BASE_URL}/tentang-kami`).then((r) => r.json()),
          fetch(`${API_BASE_URL}/hubungi-kami`).then((r) => r.json()),
        ]);
        setGaleriList(resGaleri);
        setKatalogList(resKatalog);
        setTentangData(resTentang);
        setHubungiData(resHubungi);
        */
      } catch (err) {
        console.error('Gagal memuat data dari API:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllData();
  }, []);

  // ================= HANDLER FORM & CRUD =================
  const handleOpenAddForm = (targetTab = activeTab) => {
    setFormMode('add');
    if (targetTab === 'Galeri') {
      setFormData({
        client_name: '',
        project_category: 'Kusen Aluminium',
        location: '',
        review_text: '',
        image_url: '',
      });
    } else if (targetTab === 'Katalog') {
      setFormData({
        name: '',
        category: 'Kusen Aluminium',
        estimated_price: '',
        description: '',
        image_url: '',
      });
    }
  };

  const handleSelectEdit = (item) => {
    setFormMode('edit');
    setFormData({ ...item });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Simpan Perubahan / Tambah Baru
  const handleSubmitForm = async (e) => {
    e.preventDefault();

    try {
      // 1. GALERI (POST / PUT)

      if (activeTab === 'Galeri') {
              let response;
        if (formMode === 'add') {
            const formData1 = new FormData();           
            formData1.append("client_name", formData.client_name);
            formData1.append("project_category", formData.project_category);
            formData1.append("location", formData.location);
            formData1.append("review_text", formData.review_text);
            formData1.append("image", selectedFile); 

        response = await fetch("https://backend-sinar-baru-abadi.onrender.com/api/testimonials",{
             method: "POST",
            headers: {
            "Authorization": `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbiIsImV4cCI6MTc5NzE4MjE2NX0.bP3gRzo4FSFQ6lN4mWsgayNn6ioobP2pUUEFebxM7KM`
            },
            body: formData1
        }
        );

            if (!response.ok) {
            const error = await response.text();
            throw new Error(error);
            }

            const result = await response.json();

            console.log(result);

         
        } else {
      

            const formData1 = new FormData();           
            formData1.append("client_name", formData.client_name);
            formData1.append("project_category", formData.project_category);
            formData1.append("location", formData.location);
            formData1.append("review_text", formData.review_text);
            formData1.append("image", selectedFile); 
            
      response = await fetch( `https://backend-sinar-baru-abadi.onrender.com/api/testimonials/${formData.id}`, {
        method: 'PUT',
        headers: {
            "Authorization": `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbiIsImV4cCI6MTc5NzE4MjE2NX0.bP3gRzo4FSFQ6lN4mWsgayNn6ioobP2pUUEFebxM7KM`
        },
        body: formData1,
      });
        }
          
          
         
      }



      
      // 2. KATALOG (POST / PUT)
     else if (activeTab === 'Katalog') {
  try {
    let response;

    if (formMode === 'add') {

const formData1 = new FormData();

formData1.append("name", formData.name);
formData1.append("category", formData.category);
formData1.append("estimated_price", formData.estimated_price);
formData1.append("image", selectedFile); 
formData1.append("description", formData.description);

response = await fetch(
  "https://backend-sinar-baru-abadi.onrender.com/api/products/",
  {
    method: "POST",
    headers: {
      "Authorization": `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbiIsImV4cCI6MTc5NzE4MDYwOH0.SCq1UyjyNZO8ejFjla2n30ZoAyethSijNfFjkoy2UeM`
    },
    body: formData1
  }
);

    if (!response.ok) {
    const error = await response.text();
    throw new Error(error);
    }

    const result = await response.json();

    console.log(result);

    } else {

        
const formData2 = new FormData();

formData2.append("name", "dapur");
formData2.append("category", "Pintu");
formData2.append("estimated_price", "Rp 2.500.000");
formData2.append("image", selectedFile); 
formData2.append("description", "Pintu kayu jati");
      response = await fetch( `https://backend-sinar-baru-abadi.onrender.com/api/products/${formData.id}`, {
        method: 'PUT',
        headers: {
            "Authorization": `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbiIsImV4cCI6MTc5NzE4MDYwOH0.SCq1UyjyNZO8ejFjla2n30ZoAyethSijNfFjkoy2UeM`
        },
        body: formData2,
      });
    }

    if (!response.ok) {
      throw new Error('Gagal menyimpan katalog');
    }

    alert(
      formMode === 'add'
        ? 'Katalog berhasil ditambahkan!'
        : 'Perubahan Katalog berhasil disimpan!'
    );

 
    const refresh = await fetch(`https://backend-sinar-baru-abadi.onrender.com/api/products/`);
    const data = await refresh.json();

    setDataCatalog(data);

  } catch (error) {
    console.error('Error:', error);
    alert(error.message);
  }
}

      // 3. TENTANG KAMI (Hanya PUT)
      else if (activeTab === 'Tentang kami') {
        // API CALL: PUT `${API_BASE_URL}/tentang-kami`
        setTentangData({ ...formData });
        alert('Informasi Tentang Kami berhasil diperbarui!');
      }

      // 4. HUBUNGI KAMI (Hanya PUT)
      else if (activeTab === 'Hubungi Kami') {
        // API CALL: PUT `${API_BASE_URL}/hubungi-kami`
        setHubungiData({ ...formData });
        alert('Informasi Hubungi Kami berhasil diperbarui!');
      }
    } catch (error) {
      console.error('Error menyimpan data:', error);
      alert('Terjadi kesalahan saat menyimpan data.');
    }
  };

  // Hapus Konten (Khusus Galeri & Katalog)
  const handleDelete = async (id) => {
        if (!window.confirm('Yakin ingin menghapus konten ini?')) return;

        if (activeTab === 'Galeri') {
                try {
                const response = await fetch(
                `https://backend-sinar-baru-abadi.onrender.com/api/testimonials/${id}`,
                {
                    method: "DELETE",
                    headers: {
                    "Authorization": `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbiIsImV4cCI6MTc5NzE4MjE2NX0.bP3gRzo4FSFQ6lN4mWsgayNn6ioobP2pUUEFebxM7KM`
                    }
                }
                );

                if (!response.ok) {
                const error = await response.text();
                throw new Error(error || "Gagal menghapus galeri");
                }

                // Ambil response jika tersedia
                const hasil = await response.text();

                // Update tampilan React
                const updated = datagaleri.filter(
                (item) => item.id !== id
                );

                setGaleriList(updated);

                alert("Galeri berhasil dihapus!");

                console.log("Response Backend:", hasil);

    } catch (error) {
        console.error("Error:", error);
        alert(error.message);
    }
    } else if (activeTab === 'Katalog') {
       try {
                const response = await fetch(
                `https://backend-sinar-baru-abadi.onrender.com/api/products/${id}`,
                {
                    method: "DELETE",
                    headers: {
                    "Authorization": `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbiIsImV4cCI6MTc5NzE4MjE2NX0.bP3gRzo4FSFQ6lN4mWsgayNn6ioobP2pUUEFebxM7KM`
                    }
                }
                );

                if (!response.ok) {
                const error = await response.text();
                throw new Error(error || "Gagal menghapus galeri");
                }

                // Ambil response jika tersedia
                const hasil = await response.text();

                // Update tampilan React
                const updated = datagaleri.filter(
                (item) => item.id !== id
                );

                setGaleriList(updated);

                alert("Galeri berhasil dihapus!");

                console.log("Response Backend:", hasil);

    } catch (error) {
        console.error("Error:", error);
        alert(error.message);
    }
    }
  };

  // Filter Pencarian untuk Tabel Kiri
  const filteredGaleri = galeriList.filter(
    (item) =>
      item.client_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.review_text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.project_category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredKatalog = katalogList.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Cek apakah tab aktif mendukung Tambah & Hapus
  const isCrudTab = activeTab === 'Galeri' || activeTab === 'Katalog';

  return (
    <div className="admin-wrapper">
      {/* ================= TOP ADMIN BAR ================= */}
      <header className="admin-topbar">
        <span className="topbar-left">PENGELOLAAN KONTEN SITUS</span>
        <div className="topbar-right">
          <span className="admin-role">Super Admin</span>
          <span className="admin-access">Akses penuh</span>
        </div>
      </header>

      {/* ================= PAGE HEADER ================= */}
      <section className="admin-header">
        <div className="admin-breadcrumb">
          <span>SITUS</span>
          <span>/</span>
          <span className="active-crumb">{activeTab.toUpperCase()}</span>
        </div>

        <div className="admin-title-row">
          <div>
            <h1 className="admin-page-title">Kelola konten situs</h1>
            <p className="admin-page-subtitle">
              Kelola isi halaman, proyek galeri, dan produk katalog dari satu tempat.
            </p>
          </div>

          {/* Tombol + Tambah konten HANYA tampil di tab Galeri dan Katalog */}
          {isCrudTab && (
            <button
              type="button"
              className="btn-admin-dark"
              onClick={() => handleOpenAddForm(activeTab)}
            >
              + Tambah konten
            </button>
          )}
        </div>

        {/* ================= NAVIGATION TABS (TANPA SEMUA HALAMAN & BERANDA) ================= */}
        <nav className="admin-tabs-bar">
          {['Galeri', 'Katalog', 'Tentang kami', 'Hubungi Kami'].map((tab) => (
            <button
              key={tab}
              type="button"
              className={`admin-tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </nav>
      </section>

      {/* ================= MAIN 2-COLUMN WORKSPACE ================= */}
      <section className="admin-workspace">
        {/* KOLOM KIRI: DAFTAR KONTEN */}
        <div className="admin-card-panel">
          <div className="panel-header-flex">
            <div>
              <h2 className="panel-title">Konten situs</h2>
              <p className="panel-subtitle">
                {isCrudTab
                  ? `Daftar konten pada halaman ${activeTab}`
                  : `Data utama halaman ${activeTab} (hanya edit)`}
              </p>
            </div>

            {isCrudTab && (
              <div className="admin-search-input">
                <span className="search-icon">⌕</span>
                <input
                  type="text"
                  placeholder="Cari judul atau isi konten..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            )}
          </div>

          {/* TABEL KONTEN */}
          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>KONTEN</th>
                  <th>HALAMAN</th>
                  <th>JENIS</th>
                  <th>AKSI</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr>
                    <td colSpan="4" className="table-empty">
                      Memuat data...
                    </td>
                  </tr>
                )}

                {/* 1. TABEL GALERI */}
                {!loading &&
                  activeTab === 'Galeri' &&
                  datagaleri.map((item) => (
                    <tr
                      key={item.id}
                      className={
                        formMode === 'edit' && formData.id === item.id ? 'selected-row' : ''
                      }
                    >
                      <td>
                        <div className="content-cell">
                          <img
                            src={`https://backend-sinar-baru-abadi.onrender.com${item.image_url}`}
                            alt={item.client_name}
                            className="content-thumb"
                          />
                          <div>
                            <div className="content-main-text">
                              {item.client_name} — {item.location}
                            </div>
                            <div className="content-sub-text">
                              {item.review_text.slice(0, 48)}...
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="td-muted">Galeri</td>
                      <td className="td-muted">{item.project_category}</td>
                      <td>
                        <div className="action-links">
                          <button
                            type="button"
                            className="act-btn"
                            onClick={() => setPreviewItem({ type: 'Galeri', data: item })}
                          >
                            Lihat
                          </button>
                          <button
                            type="button"
                            className="act-btn"
                            onClick={() => handleSelectEdit(item)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="act-btn act-delete"
                            onClick={() => handleDelete(item.id)}
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                {/* 2. TABEL KATALOG */}
                {!loading &&
                  activeTab === 'Katalog' &&
                  datacatalog.map((item) => (
                    <tr
                      key={item.id}
                      className={
                        formMode === 'edit' && formData.id === item.id ? 'selected-row' : ''
                      }
                    >
                      <td>
                        <div className="content-cell">
                          <img
                            src={`https://backend-sinar-baru-abadi.onrender.com${item.image_url}`}
                            alt={item.name}
                            className="content-thumb"
                          />
                          <div>
                            <div className="content-main-text">{item.name}</div>
                            <div className="content-sub-text">{item.estimated_price}</div>
                          </div>
                        </div>
                      </td>
                      <td className="td-muted">Katalog</td>
                      <td className="td-muted">{item.category}</td>
                      <td>
                        <div className="action-links">
                          <button
                            type="button"
                            className="act-btn"
                            onClick={() => setPreviewItem({ type: 'Katalog', data: item })}
                          >
                            Lihat
                          </button>
                          <button
                            type="button"
                            className="act-btn"
                            onClick={() => handleSelectEdit(item)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="act-btn act-delete"
                            onClick={() => handleDelete(item.id)}
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                {/* 3. BARIS TENTANG KAMI (HANYA EDIT & LIHAT) */}
                {!loading && activeTab === 'Tentang kami' && (
                  <tr className="selected-row">
                    <td>
                      <div className="content-cell">
                        <img
                          src={tentangData.image_url || 'https://via.placeholder.com/48'}
                          alt={tentangData.title}
                          className="content-thumb"
                        />
                        <div>
                          <div className="content-main-text">{tentangData.title}</div>
                          <div className="content-sub-text">
                            {tentangData.content.slice(0, 50)}...
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="td-muted">Tentang kami</td>
                    <td className="td-muted">Profil toko</td>
                    <td>
                      <div className="action-links">
                        <button
                          type="button"
                          className="act-btn"
                          onClick={() =>
                            setPreviewItem({ type: 'Tentang kami', data: tentangData })
                          }
                        >
                          Lihat
                        </button>
                        <button
                          type="button"
                          className="act-btn"
                          onClick={() => handleSelectEdit(tentangData)}
                        >
                          Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                )}

                {/* 4. BARIS HUBUNGI KAMI (HANYA EDIT & LIHAT) */}
                {!loading && activeTab === 'Hubungi Kami' && (
                  <tr className="selected-row">
                    <td>
                      <div className="content-cell">
                        <div className="content-icon-box">⌖</div>
                        <div>
                          <div className="content-main-text">Temukan kami di sini.</div>
                          <div className="content-sub-text">
                            {hubungiData.address.slice(0, 48)}...
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="td-muted">Hubungi Kami</td>
                    <td className="td-muted">Informasi</td>
                    <td>
                      <div className="action-links">
                        <button
                          type="button"
                          className="act-btn"
                          onClick={() =>
                            setPreviewItem({ type: 'Hubungi Kami', data: hubungiData })
                          }
                        >
                          Lihat
                        </button>
                        <button
                          type="button"
                          className="act-btn"
                          onClick={() => handleSelectEdit(hubungiData)}
                        >
                          Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="panel-footer-info">
            <span>
              {activeTab === 'Galeri' && `Menampilkan ${filteredGaleri.length} konten galeri`}
              {activeTab === 'Katalog' && `Menampilkan ${filteredKatalog.length} produk katalog`}
              {activeTab === 'Tentang kami' && 'Menampilkan 1 profil halaman Tentang kami'}
              {activeTab === 'Hubungi Kami' && 'Menampilkan 1 informasi kontak & workshop'}
            </span>
            <span className="page-number">1</span>
          </div>
        </div>

        {/* KOLOM KANAN: FORM TAMBAH / EDIT KONTEN */}
        <div className="admin-card-panel">
          <div className="edit-panel-header">
            <h2 className="panel-title">
              {formMode === 'add' ? `Tambah konten ${activeTab}` : 'Edit konten'}
            </h2>
            <p className="panel-subtitle">
              {formMode === 'add'
                ? `Isi form di bawah untuk menambahkan data ${activeTab} baru`
                : `Konten terpilih: halaman ${activeTab}`}
            </p>
          </div>

          <form onSubmit={handleSubmitForm} className="admin-form">
            {/* FORM UNTUK GALERI */}
            {activeTab === 'Galeri' && (
              <>
                <div className="form-group">
                  <label>Nama Klien (client_name)</label>
                  <input
                    type="text"
                    name="client_name"
                    value={formData.client_name || ''}
                    onChange={handleInputChange}
                    placeholder="Contoh: Bapak Hendra"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Kategori Proyek (project_category)</label>
                  <select
                    name="project_category"
                    value={formData.project_category || 'Kusen Aluminium'}
                    onChange={handleInputChange}
                  >
                    <option value="Kusen Aluminium">Kusen Aluminium</option>
                    <option value="Etalase & Cermin">Etalase & Cermin</option>
                    <option value="Kitchen Set">Kitchen Set</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Lokasi Proyek (location)</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location || ''}
                    onChange={handleInputChange}
                    placeholder="Contoh: Palembang"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Ulasan / Cerita Pengerjaan (review_text)</label>
                  <textarea
                    name="review_text"
                    rows="4"
                    value={formData.review_text || ''}
                    onChange={handleInputChange}
                    placeholder="Tulis testimoni atau deskripsi hasil pengerjaan..."
                    required
                  />
                </div>

                
             <div className="form-group">
                <label>Upload Gambar Produk</label>
                <input
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={(e) => setSelectedFile(e.target.files[0])}
                    required={formMode === 'add'}
                />
                  
                 
                </div>
              </>
            )}

            {/* FORM UNTUK KATALOG */}
            {activeTab === 'Katalog' && (
              <>
                <div className="form-group">
                  <label>Nama Produk (name)</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name || ''}
                    onChange={handleInputChange}
                    placeholder="Contoh: Jendela geser aluminium"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Kategori (category)</label>
                  <select
                    name="category"
                    value={formData.category || 'Kusen Aluminium'}
                    onChange={handleInputChange}
                  >
                    <option value="Kusen Aluminium">Kusen Aluminium</option>
                    <option value="Etalase & Cermin">Etalase & Cermin</option>
                    <option value="Kitchen Set">Kitchen Set</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Estimasi Harga (estimated_price)</label>
                  <input
                    type="text"
                    name="estimated_price"
                    value={formData.estimated_price || ''}
                    onChange={handleInputChange}
                    placeholder="Contoh: Rp 1.250.000 / unit"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Deskripsi Produk (description)</label>
                  <textarea
                    name="description"
                    rows="4"
                    value={formData.description || ''}
                    onChange={handleInputChange}
                    placeholder="Deskripsi singkat spesifikasi produk..."
                    required
                  />
                </div>

             <div className="form-group">
                <label>Upload Gambar Produk</label>
                <input
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={(e) => setSelectedFile(e.target.files[0])}
                    required={formMode === 'add'}
                />
            </div>
              </>
            )}

            {/* FORM UNTUK TENTANG KAMI (HANYA EDIT) */}
            {activeTab === 'Tentang kami' && (
              <>
                <div className="form-group">
                  <label>Judul Profil (title)</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title || ''}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Isi Konten Profil (content)</label>
                  <textarea
                    name="content"
                    rows="5"
                    value={formData.content || ''}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>URL Gambar Profil (image_url)</label>
                  <input
                    type="text"
                    name="image_url"
                    value={formData.image_url || ''}
                    onChange={handleInputChange}
                    required
                  />
                  {formData.image_url && (
                    <div className="form-image-preview">
                      <img src={formData.image_url} alt="Preview Tentang Kami" />
                      <div>
                        <span>Gambar halaman Tentang kami</span>
                        <small>Ubah URL di atas untuk mengganti gambar</small>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* FORM UNTUK HUBUNGI KAMI (HANYA EDIT) */}
            {activeTab === 'Hubungi Kami' && (
              <>
                <div className="form-group">
                  <label>Alamat Workshop (address)</label>
                  <textarea
                    name="address"
                    rows="2"
                    value={formData.address || ''}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Nomor Telepon (phone)</label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone || ''}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Nomor WhatsApp (whatsapp)</label>
                  <input
                    type="text"
                    name="whatsapp"
                    value={formData.whatsapp || ''}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email Resmi (email)</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email || ''}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Jam Operasional (opening_hours)</label>
                  <input
                    type="text"
                    name="opening_hours"
                    value={formData.opening_hours || ''}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Link / Embed Google Maps (maps_url)</label>
                  <input
                    type="text"
                    name="maps_url"
                    value={formData.maps_url || ''}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </>
            )}

            {/* TOMBOL AKSI FORM */}
            <div className="form-actions">
              <button
                type="button"
                className="btn-admin-outline"
                onClick={() => {
                  if (activeTab === 'Tentang kami') setFormData({ ...tentangData });
                  else if (activeTab === 'Hubungi Kami') setFormData({ ...hubungiData });
                  else if (activeTab === 'Galeri' && galeriList[0]) handleSelectEdit(galeriList[0]);
                  else if (activeTab === 'Katalog' && katalogList[0]) handleSelectEdit(katalogList[0]);
                }}
              >
                Batal
              </button>

              <button type="submit" className="btn-admin-dark btn-submit-wide">
                {formMode === 'add' ? 'Simpan konten baru' : 'Simpan perubahan'}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* ================= BOTTOM ADMIN FOOTER ================= */}
      <footer className="admin-footer">
        <span>Sinar Baru Abadi / Panel super admin</span>
      </footer>

      {/* ================= MODAL PRATINJAU ("LIHAT") ================= */}
      {previewItem && (
        <div className="modal-backdrop" onClick={() => setPreviewItem(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Detail Konten ({previewItem.type})</h3>
              <button type="button" onClick={() => setPreviewItem(null)}>
                ✕
              </button>
            </div>
            <pre className="modal-json">
              {JSON.stringify(previewItem.data, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default KelolaKonten;