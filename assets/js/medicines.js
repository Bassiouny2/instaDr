/**
 * Medicines Page Logic
 */

document.addEventListener('DOMContentLoaded', async () => {
    const grid = document.getElementById('medicinesGrid');
    const searchInput = document.getElementById('medicineSearch');
    const categoryFilter = document.getElementById('categoryFilter');
    
    // Fetch data
    let medicines = [];
    try {
        medicines = await getMedicines();
    } catch (error) {
        console.error("Failed to load medicines", error);
        grid.innerHTML = '<div class="col-12 text-center text-danger">Failed to load data.</div>';
        return;
    }

    // Render function
    function renderMedicines(data) {
        grid.innerHTML = '';
        
        if (data.length === 0) {
            grid.innerHTML = `
                <div class="col-12 text-center py-5">
                    <i class="fas fa-capsules fa-3x text-muted mb-3"></i>
                    <p class="text-muted">No medicines found matching your search.</p>
                </div>
            `;
            return;
        }

        const isRtl = document.documentElement.getAttribute('dir') === 'rtl';

        data.forEach((med, index) => {
            const name = isRtl ? med.nameAr : med.name;
            const category = isRtl ? med.categoryAr : med.category;
            
            const card = document.createElement('div');
            card.className = 'col-md-6 col-lg-3';
            card.setAttribute('data-aos', 'fade-up');
            card.setAttribute('data-aos-delay', index * 50);
            
            card.innerHTML = `
                <div class="glass-card h-100 overflow-hidden d-flex flex-column" data-tilt>
                    <div class="position-relative bg-white p-4 text-center">
                        <img src="${med.image}" class="img-fluid" style="height: 150px; object-fit: contain;" alt="${name}">
                    </div>
                    <div class="p-4 flex-grow-1 d-flex flex-column">
                        <div class="mb-2">
                            <span class="badge bg-secondary bg-opacity-10 text-secondary rounded-pill mb-2">${category}</span>
                            <h5 class="mb-1 text-truncate" title="${name}">${name}</h5>
                        </div>
                        <p class="small text-muted mb-3 flex-grow-1" style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                            ${med.description}
                        </p>
                        <div class="d-flex justify-content-between align-items-center mt-auto">
                            <h5 class="text-primary mb-0">${med.price.toFixed(2)} <small class="fs-6 text-muted">EGP</small></h5>
                            <button class="btn btn-sm btn-primary-glass rounded-circle p-2" title="Add to Request">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
            
            grid.appendChild(card);
            
            // Re-init tilt
            VanillaTilt.init(card.querySelector('.glass-card'), {
                max: 5,
                speed: 400,
                glare: true,
                "max-glare": 0.1
            });
        });
    }

    // Initial Render
    renderMedicines(medicines);

    // Filtering Logic
    function filterMedicines() {
        const term = searchInput.value.toLowerCase();
        const category = categoryFilter.value;
        
        const filtered = medicines.filter(m => {
            const matchesSearch = m.name.toLowerCase().includes(term) || m.nameAr.includes(term);
            const matchesCategory = category === 'all' || m.category === category; // Note: Category filtering is simple here, might need mapping for Arabic categories if filter values are English
            return matchesSearch && matchesCategory;
        });
        
        renderMedicines(filtered);
    }

    searchInput.addEventListener('input', filterMedicines);
    categoryFilter.addEventListener('change', filterMedicines);

    // Listen for language change to re-render
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            setTimeout(() => renderMedicines(medicines), 50); 
        });
    }
});
