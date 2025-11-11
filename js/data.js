// Kategori
const CATEGORY_TEXT = {
  jalan: "Jalan & Infrastruktur",
  kebersihan: "Kebersihan",
  lampu: "Lampu Jalan",
  drainase: "Drainase",
  fasilitas: "Fasilitas Umum",
  lainnya: "Lainnya",
};

const STATUS_TEXT = {
  panding: "Menunggu",
  progress: "Diproses",
  resolved: "Selesai",
};

// Var untuk menyinpan semua data laporan
let reports = JSON.parse(localStorage.getItem("reports")) || [];
