async function loadNusantaraMap() {
    const wrapper = document.getElementById('svg-wrapper');
    const loading = document.getElementById('map-loading');

    try {
        const response = await fetch('./assets/map/nusantara.svg');

        if (!response.ok) {
            throw new Error(`Gagal memuat SVG: ${response.status}`);
        }

        const svgContent = await response.text();

        wrapper.innerHTML = svgContent;

        // Jalankan interaksi setelah SVG masuk ke DOM.
        initMapInteractive();

    } catch (error) {
        console.error('Gagal memuat peta Nusantara:', error);

        if (loading) {
            loading.textContent = 'Peta gagal dimuat. Silakan muat ulang halaman.';
        }
    }
}

document.addEventListener('DOMContentLoaded', loadNusantaraMap);