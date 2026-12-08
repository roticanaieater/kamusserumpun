// map.js
async function loadNusantaraMap() {
    const mapContainer = document.getElementById('map-container');
    if (!mapContainer) return;

    try {
        const response = await fetch('./assets/map/nusantara.svg');
        if (!response.ok) {
            throw new Error(`Gagal memuat SVG peta (HTTP ${response.status})`);
        }

        const svgMarkup = await response.text();
        mapContainer.innerHTML = svgMarkup;

        const svgElement = mapContainer.querySelector('svg');
        if (svgElement) {
            svgElement.classList.add('nusantara-svg', 'w-full', 'h-auto');
        }

        // Jalankan inisialisasi interaksi wilayah SETELAH SVG masuk ke DOM
        initMapRegions();
        syncSelectedRegions();
    } catch (err) {
        console.error('Kesalahan saat memuat peta Nusantara:', err);
        mapContainer.innerHTML = `
            <div class="p-8 text-center text-sm text-rose-500">
                Gagal memuat peta. Pastikan halaman dijalankan melalui web server lokal (Laragon / Live Server), bukan file:// langsung.
            </div>`;
    }
}

function initMapRegions() {
    const tooltip = document.getElementById('map-tooltip');
    const tooltipIcon = document.getElementById('tooltip-icon');
    const tooltipText = document.getElementById('tooltip-text');

    document.querySelectorAll('.language-region').forEach(region => {
        region.addEventListener('mouseenter', () => {
            const langKey = region.getAttribute('data-lang');
            const lang = typeof languageMap !== 'undefined' ? languageMap[langKey] : null;
            if (lang && tooltip && tooltipIcon && tooltipText) {
                tooltipIcon.innerHTML = lang.icon || (typeof icons !== 'undefined' ? icons.placeholder : '');
                tooltipText.innerText = lang.name;
                tooltip.classList.remove('hidden', 'opacity-0');
            }
        });

        region.addEventListener('mousemove', (e) => {
            if (tooltip) {
                tooltip.style.left = e.clientX + 'px';
                tooltip.style.top = e.clientY + 'px';
            }
        });

        region.addEventListener('mouseleave', () => {
            if (tooltip) tooltip.classList.add('hidden', 'opacity-0');
        });
    });
}

// Menjaga sinkronisasi jika user memilih bahasa dari dropdown sebelum SVG selesai dimuat
function syncSelectedRegions() {
    if (typeof selectedLangs === 'undefined') return;
    selectedLangs.forEach(langCode => {
        const el = document.getElementById(`island-${langCode}`);
        if (el) el.classList.add('selected');
    });
}

document.addEventListener('DOMContentLoaded', loadNusantaraMap);