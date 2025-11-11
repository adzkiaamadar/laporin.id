// meyimpan seluruh data report ke local storage
function saveReports() {
    localStorage.setItem("reports",JSON.stringify(reports));
}

function addReport() {
    // var untuk menyimmpan data report
    const report = {
        id: Date.now().toString(),

        title: document.getElementById("judul").value,
        category: document.getElementById("kategori").value,
        description: document.getElementById("deskripsi").value,
        location: document.getElementById("lokasi").value,
        kecamatan: document.getElementById("kecamatan").value,
        kelurahan:document.getElementById("kelurahan").value,
        name: document.getElementById("nama").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("telepon").value,

        status: "panding",
        createdAt: new Date().toISOString(), //string yng buat nyimpen jam, tanggal, dll
        coordinates: null,

    }

    // meminta izin lokasi ke device
    // keyword untuk mengecek apakan device support atau tidak
    if (navigator.geolocation) {
        // apabila device support utk fitur GPS
        navigator.geolocation.getCurrentPosition(
            // jika berhasil dapat lokasi
            (pos) => {
                report.coordinates = { //nested object- dalam object ada object
                    lat: pos.coords.latitude,
                    lng: pos.coords.longitude,
                };
                report.location = `${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`
                // menyimpan ke array ke local storage

                reports.unshift(report);
                saveReports();
                closeModal();
                renderReports();
                updateStatus();
                initMap();
                alert("Laporan berhasil ditambahkan");
            },
            (err) => {
                // console.warn("Gagal ambil lokasi", err.message);
                console.warn(`ERROR(${err.code}): ${err.message}`);
            }
        )
    } else {
        // apabila device tdk support utk fitur GPS
        alert("Browser kamu tidak mendukung geolocator")
    }
}

// Menghapus data report berdasarkan id
function deleteReport(id) {
    const yakin = confirm("Yakin mau menghapus laporan ini");
    if (yakin) { // kalau kita klick confirm
        reports = reports.filter(report => report.id !== id); // menyaring semua data report yang id nya tidak sesuai dengan id yang ada di btn delete report
        saveReports(); // menyimpan kembali setelah disaring
        renderReports(); // ngapdate tampilan
    }
}

function closeDetailModal() {
  document.getElementById("modalDetail").style.display = "none";
}
