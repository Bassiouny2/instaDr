/**
 * InstaDr Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 50
    });

    // Initialize Tilt.js for glass cards
    VanillaTilt.init(document.querySelectorAll(".glass-card"), {
        max: 10,
        speed: 400,
        glare: true,
        "max-glare": 0.2,
        scale: 1.02
    });

    // Localization Logic
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        // Check saved preference
        const currentLang = localStorage.getItem('instadr_lang') || 'en';
        setLanguage(currentLang);

        langToggle.addEventListener('click', (e) => {
            e.preventDefault();
            const newLang = document.documentElement.getAttribute('dir') === 'rtl' ? 'en' : 'ar';
            setLanguage(newLang);
        });
    }
});

function setLanguage(lang) {
    const html = document.documentElement;
    const bootstrapLink = document.getElementById('bootstrap-css');
    const langText = document.getElementById('langText');
    
    if (lang === 'ar') {
        html.setAttribute('dir', 'rtl');
        html.setAttribute('lang', 'ar');
        if (bootstrapLink) {
            bootstrapLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.rtl.min.css';
        }
        if (langText) langText.textContent = 'English';
        localStorage.setItem('instadr_lang', 'ar');
        
        // Update body font for Arabic
        document.body.style.fontFamily = "'Cairo', sans-serif";

        // Toggle Static Text
        document.querySelectorAll('.lang-en').forEach(el => el.classList.add('d-none'));
        document.querySelectorAll('.lang-ar').forEach(el => el.classList.remove('d-none'));

        // Update Placeholders
        const medSearch = document.getElementById('medicineSearch');
        if (medSearch) medSearch.placeholder = 'ابحث عن الأدوية...';
        
        const pharmSearch = document.getElementById('pharmacySearch');
        if (pharmSearch) pharmSearch.placeholder = 'ابحث بالاسم، المدينة، أو العنوان...';

    } else {
        html.setAttribute('dir', 'ltr');
        html.setAttribute('lang', 'en');
        if (bootstrapLink) {
            bootstrapLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css';
        }
        if (langText) langText.textContent = 'العربية';
        localStorage.setItem('instadr_lang', 'en');
        
        // Update body font for English
        document.body.style.fontFamily = "'Outfit', sans-serif";

        // Toggle Static Text
        document.querySelectorAll('.lang-ar').forEach(el => el.classList.add('d-none'));
        document.querySelectorAll('.lang-en').forEach(el => el.classList.remove('d-none'));

        // Update Placeholders
        const medSearch = document.getElementById('medicineSearch');
        if (medSearch) medSearch.placeholder = 'Search for medicines...';
        
        const pharmSearch = document.getElementById('pharmacySearch');
        if (pharmSearch) pharmSearch.placeholder = 'Search by name, city, or address...';
    }
}
