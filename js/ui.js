// Rander Data = mengubah data menjadi representasi visual
function renderReports(list = reports) {
  const container = document.getElementById("reportList");
  container.innerHTML = "";

  list.forEach((report) => {
    const card = document.createElement("div");
    card.className = "report-card";
    card.innerHTML = `
      <div class="report-header">
        <h3 class="report-title">${report.title}</h3>
        <div>
          <span class="report-category">${CATEGORY_TEXT[report.category]}</span>
          <span class="report-status">${STATUS_TEXT[report.status]}</span>
        </div>
      </div>

      <p class="report-desc">${report.description}</p>
      
      <div class="report-meta">
        <div class="report-location">
          <i class="ri-map-pin-2-line"></i>
          <span>${report.location}</span>
        </div>
        <span>${new Date(report.createdAt).toLocaleDateString()}</span>
      </div>

      <div class="report-actions">
        <button class="btn-action btn-edit" onclick='openDetailModal(${JSON.stringify(
          report
        )})'>Detail</button>
        <button class="btn-action btn-delete" onclick="deleteReport('${
          report.id
        }')">Hapus</button>
      </div>
    `;

    container.appendChild(card);
  });
}

// Fitur Search
const searchInput = document.getElementById("search"); // ni buat nangkep inputan search dari HTML

// Tambahkan event listener untuk fitur pencarian
searchInput.addEventListener("keyup", function () {  //setiap kali kita ngetik sesuatu di kolom search (terus lepas tombolnya).... {}
  const keyword = this.value.toLowerCase(); // biar pencarian nggak peduli huruf besar atau kecil

  const storedReports = JSON.parse(localStorage.getItem("reports")) || [];  // ambil data laporan dari localStorage

  // Filter laporan berdasarkan title, deskripsi, lokasi, atau kategori
  const filteredReports = storedReports.filter((report) => {
    return (
      report.title.toLowerCase().includes(keyword) ||
      report.description.toLowerCase().includes(keyword) ||
      (CATEGORY_TEXT[report.category] &&
        CATEGORY_TEXT[report.category].toLowerCase().includes(keyword))
    );
  });

  renderReports(filteredReports); // buat nampilin ulang card laporan tapi cuma yang cocok doang
});


document.addEventListener("DOMContentLoaded", () => {
    renderReports();
    updateStatus();
})

5
function openDetailModal(report) {
  // Isi data ke elemen detail, 
  document.getElementById("detail-title").textContent = report.title;
  document.getElementById("detail-category").textContent = CATEGORY_TEXT[report.category];
  document.getElementById("detail-description").textContent = report.description;
  document.getElementById("detail-location").textContent = report.location;
  document.getElementById("detail-kecamatan").textContent = report.kecamatan;
  document.getElementById("detail-kelurahan").textContent = report.kelurahan;
  document.getElementById("detail-name").textContent = report.name;
  document.getElementById("detail-email").textContent = report.email;
  document.getElementById("detail-phone").textContent = report.phone;
  document.getElementById("detail-status").textContent = STATUS_TEXT[report.status];
  document.getElementById("detail-date").textContent =
    report.createdAt ? new Date(report.createdAt).toLocaleString() : "-";

  // Tampilkan modal
  document.getElementById("modalDetail").style.display = "flex";
}


function updateStatus() {
  document.getElementById("status-total").textContent = reports.length;
  document.getElementById("status-pending").textContent = reports.filter(report => report.status === 'panding').length; //menghitung jumlah laporan dengan status 'pending'
  document.getElementById("status-progress").textContent = reports.filter(report => report.status === 'progress').length; //menghitung jumlah laporan dengan status 'progress'
  document.getElementById("status-resolved").textContent = reports.filter(report => report.status === 'resolved').length; //menghitung jumlah laporan dengan status 'resolved'
}

const modal = document.getElementById("modalTambah");
const form= document.getElementById("addForm")

function openModal() {
    modal.style.display = "flex"
}

function closeModal() {
    modal.style.display = "none"
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    addReport();
    closeModal();
})