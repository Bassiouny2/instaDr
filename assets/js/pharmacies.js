/**
 * Pharmacies Page Logic
 */

document.addEventListener('DOMContentLoaded', async () => {
    const grid = document.getElementById('pharmaciesGrid');
    const searchInput = document.getElementById('pharmacySearch');
    
    // Fetch data
    let pharmacies = [];
    try {
        pharmacies = await getPharmacies();
    } catch (error) {
        console.error("Failed to load pharmacies", error);
        grid.innerHTML = '<div class="col-12 text-center text-danger">Failed to load data.</div>';
        return;
    }

    // Render function
    function renderPharmacies(data) {
        grid.innerHTML = '';
        
        if (data.length === 0) {
            grid.innerHTML = `
                <div class="col-12 text-center py-5">
                    <i class="fas fa-search fa-3x text-muted mb-3"></i>
                    <p class="text-muted">No pharmacies found matching your search.</p>
                </div>
            `;
            return;
        }

        const isRtl = document.documentElement.getAttribute('dir') === 'rtl';

        data.forEach((pharmacy, index) => {
            const name = isRtl ? pharmacy.nameAr : pharmacy.name;
            const city = isRtl ? pharmacy.cityAr : pharmacy.city;
            
            const card = document.createElement('div');
            card.className = 'col-md-6 col-lg-4';
            card.setAttribute('data-aos', 'fade-up');
            card.setAttribute('data-aos-delay', index * 100);
            
            card.innerHTML = `
                <div class="glass-card h-100 overflow-hidden" data-tilt>
                    <div class="position-relative">
                        <img src="${pharmacy.image}" class="img-fluid w-100" style="height: 200px; object-fit: cover;" alt="${name}">
                        <div class="position-absolute top-0 end-0 m-3">
                            <span class="badge ${pharmacy.isOpen ? 'bg-success' : 'bg-danger'} rounded-pill">
                                ${pharmacy.isOpen ? (isRtl ? 'مفتوح' : 'Open') : (isRtl ? 'مغلق' : 'Closed')}
                            </span>
                        </div>
                    </div>
                    <div class="p-4">
                        <div class="d-flex justify-content-between align-items-start mb-2">
                            <h4 class="mb-0">${name}</h4>
                            <div class="text-warning small">
                                <i class="fas fa-star"></i> ${pharmacy.rating}
                            </div>
                        </div>
                        <p class="text-muted mb-3">
                            <i class="fas fa-map-marker-alt me-1 text-primary"></i> ${city} - ${pharmacy.address}
                        </p>
                        <hr class="border-secondary opacity-25">
                        <div class="d-flex gap-2">
                            <button class="btn btn-sm btn-primary-glass flex-grow-1">
                                <i class="fas fa-phone-alt me-1"></i> ${isRtl ? 'اتصل' : 'Call'}
                            </button>
                            <button class="btn btn-sm btn-outline-primary rounded-pill flex-grow-1">
                                <i class="fas fa-location-arrow me-1"></i> ${isRtl ? 'الخريطة' : 'Map'}
                            </button>
                        </div>
                    </div>
                </div>
            `;
            
            grid.appendChild(card);
            
            // Re-init tilt for new elements
            VanillaTilt.init(card.querySelector('.glass-card'), {
                max: 5,
                speed: 400,
                glare: true,
                "max-glare": 0.1
            });
        });
    }

    // Initial Render
    renderPharmacies(pharmacies);

    // Search Logic
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = pharmacies.filter(p => 
            p.name.toLowerCase().includes(term) || 
            p.nameAr.includes(term) ||
            p.city.toLowerCase().includes(term) ||
            p.cityAr.includes(term) ||
            p.address.toLowerCase().includes(term)
        );
        renderPharmacies(filtered);
    });

    // Listen for language change to re-render
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            // Wait a tick for the dir attribute to change
            setTimeout(() => renderPharmacies(pharmacies), 50); 
        });
    }
});
