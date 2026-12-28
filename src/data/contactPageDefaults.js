export const DEFAULT_CONTACT_PAGE_CONTENT = {
  workshop: {
    eyebrow: "01 / KUNJUNGI WORKSHOP",
    title: "Temukan kami di sini.",
    map_embed_url:
      "https://maps.google.com/maps?q=Jl.%20Sukatani%20I,%208%20Ilir,%20Kec.%20Ilir%20Timur%20II,%20Kota%20Palembang,%20Sumatera%20Selatan%2030961&t=&z=16&ie=UTF8&iwloc=&output=embed",
    address_label: "Alamat Toko",
    address:
      "Jl. Sukatani I, 8 Ilir, Kec. Ilir Timur II, Kota Palembang, Sumatera Selatan 30961",
    map_note:
      "Lihat lokasi workshop kami melalui Google Maps untuk menemukan rute perjalanan.",
    maps_link_label: "Buka di Google Maps ↗",
    maps_url:
      "https://maps.google.com/?q=Jl.+Sukatani+I,+8+Ilir,+Kec.+Ilir+Timur+II,+Kota+Palembang,+Sumatera+Selatan+30961",
    hours_eyebrow: "JAM OPERASIONAL",
    hours_title: "Waktu berkunjung.",
    schedule: [
      { day: "Senin–Jumat", time: "08.00–17.00 WIB" },
      { day: "Sabtu", time: "08.00–17.00 WIB" },
      { day: "Minggu", time: "Tutup" },
    ],
    visit_title: "Kunjungan ke Toko",
    visit_description:
      "Kami siap membantu memenuhi kebutuhan aluminium dan kaca Anda. Silakan hubungi kami terlebih dahulu sebelum berkunjung ke toko.",
  },
  official: {
    eyebrow: "02 / KONTAK RESMI",
    title: "Percakapan pertama, langkah menuju ruang Anda.",
    description:
      "Diskusikan kebutuhan aluminium dan kaca Anda bersama tim Sinar Baru Abadi. Kami siap membantu memberikan informasi dan solusi sesuai kebutuhan Anda.",
    links: [
      {
        label: "WhatsApp",
        value: "+62 813-7371-7888",
        href: "https://wa.me/6281373717888",
      },
      {
        label: "Telepon",
        value: "+62 813-7371-7888",
        href: "tel:+6281373717888",
      },
      {
        label: "Instagram",
        value: "@sinarbaruabadiplg",
        href: "https://instagram.com/sinarbaruabadiplg",
      },
    ],
  },
  preparation: {
    eyebrow: "03 / SEBELUM MENGHUBUNGI KAMI",
    title: "Siapkan cerita ruang Anda.",
    description:
      "Sedikit informasi membantu kami memahami kebutuhan Anda agar konsultasi lebih terarah.",
    steps: [
      {
        title: "Kebutuhan & model",
        description: "Kusen, etalase, cermin, atau kitchen set.",
      },
      {
        title: "Ukuran & foto area",
        description: "Siapkan perkiraan ukuran dan foto lokasi pemasangan.",
      },
      {
        title: "Lokasi pemasangan",
        description: "Sampaikan area proyek serta rencana pengerjaan.",
      },
    ],
  },
};

export const cloneContactPageContent = () =>
  JSON.parse(JSON.stringify(DEFAULT_CONTACT_PAGE_CONTENT));
