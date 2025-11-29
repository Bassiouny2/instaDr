# InstaDr - Frontend Structure

## Directory Layout
```
/
├── index.html          # Homepage
├── pharmacies.html     # Pharmacy Search
├── medicines.html      # Medicine Catalog
├── services.html       # Service Listing
├── assets/
│   ├── css/
│   │   └── style.css   # Core Styles (Glassmorphism, Animations)
│   ├── js/
│   │   ├── main.js     # Global Logic (AOS, Tilt, Localization)
│   │   ├── mockData.js # Simulated Database
│   │   ├── pharmacies.js # Pharmacy Page Logic
│   │   └── medicines.js  # Medicine Page Logic
│   └── img/            # Images (currently using placeholders)
└── documentation/      # You are here
```

## Key Features
- **Glassmorphism**: All cards use a backdrop-filter blur.
- **Animations**: AOS for scroll animations, custom CSS for floating.
- **Localization**: JS-based toggle that swaps Bootstrap CSS and `dir` attribute.
