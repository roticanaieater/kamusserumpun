async function loadNusantaraMap() {
    const container = document.getElementById('map-container');
    if (!container) return;

    try {
        const response = await fetch('./assets/map/nusantara.svg');
        if (!response.ok) {
            throw new Error(`Gagal memuat SVG peta (HTTP ${response.status})`);
        }

        const svgMarkup = await response.text();
        container.innerHTML = svgMarkup;

        const svgElement = container.querySelector('svg');
        if (svgElement) {
            svgElement.classList.add('nusantara-svg');
            initMapEvents(svgElement);
        }
    } catch (err) {
        console.error('Kesalahan saat memuat peta Nusantara:', err);
    }
}

function initMapEvents(svgElement) {
    // Pindahkan seluruh logika event click poligon, hover tooltip,
    // pewarnaan kelompok bahasa, atau zoom/pan dari script.js ke sini
}

// Contoh struktur akhir di map.js
document.addEventListener('DOMContentLoaded', async () => {
    const mapContainer = document.getElementById('map-container');
    if (!mapContainer) return;

    try {
        const res = await fetch('assets/map/nusantara.svg');
        mapContainer.innerHTML = await res.text();

        // Jalankan SETELAH elemen SVG masuk ke DOM:
        applyLanguageGroupColors(); // 1. Pewarnaan kelompok bahasa
        initMapInteractive();       // 2. Pan/drag, hover tooltip, & click poligon
    } catch (err) {
        console.error('Gagal memuat peta SVG:', err);
    }
});