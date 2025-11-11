/** Map itu terdiri dari 2 layer
 *  layer 1 = peta/map
 *  layer 2 = marker
 */

let map;
let marker = []; //pakai array karena ada banyak titik koordinat, market gabisa tampil tanpa map

// melakukan inisialisasi map (menampilkan map)
function initMap() {
    map = L.map('map').setView([-6.2, 106.8], 12);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    renderMapMarkers();
}

// menambahkan marker
function renderMapMarkers() {
    if (!map) return; // apabila map tidak ada maka return

    reports.forEach((r) => { // untuk masukin data satu persatu dari report
        const marker = L.marker([r.coordinates.lat, r.coordinates.lng])
            .addTo(map)
            .bindPopup(`<b>${r.title}</b>`)
            .openPopup();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initMap();
    renderReports();
})