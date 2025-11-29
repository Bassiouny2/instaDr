/**
 * Mock Data for InstaDr
 * Simulates Database content
 */

const mockPharmacies = [
    {
        id: 1,
        name: "Al-Amal Pharmacy",
        nameAr: "صيدلية الأمل",
        city: "Cairo",
        cityAr: "القاهرة",
        address: "123 Main St, Downtown",
        image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=400&q=80",
        rating: 4.8,
        isOpen: true
    },
    {
        id: 2,
        name: "Seif Pharmacy",
        nameAr: "صيدلية سيف",
        city: "Giza",
        cityAr: "الجيزة",
        address: "45 Pyramids Rd",
        image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=400&q=80",
        rating: 4.5,
        isOpen: true
    },
    {
        id: 3,
        name: "El-Ezaby Pharmacy",
        nameAr: "صيدلية العزبي",
        city: "Alexandria",
        cityAr: "الإسكندرية",
        address: "88 Corniche Rd",
        image: "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=400&q=80",
        rating: 4.9,
        isOpen: false
    },
    {
        id: 4,
        name: "Care Plus",
        nameAr: "كير بلس",
        city: "Cairo",
        cityAr: "القاهرة",
        address: "New Cairo, 5th Settlement",
        image: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=400&q=80",
        rating: 4.7,
        isOpen: true
    }
];

const mockMedicines = [
    {
        id: 1,
        name: "Panadol Extra",
        nameAr: "بانادول إكسترا",
        category: "Pain Relief",
        categoryAr: "مسكنات الألم",
        price: 25.00,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=200&q=80",
        description: "Effective pain relief for headaches and muscle pain."
    },
    {
        id: 2,
        name: "Augmentin 1g",
        nameAr: "أوجمنتيت 1 جم",
        category: "Antibiotics",
        categoryAr: "مضادات حيوية",
        price: 89.50,
        image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=200&q=80",
        description: "Broad spectrum antibiotic."
    },
    {
        id: 3,
        name: "Cataflam 50mg",
        nameAr: "كاتافلام 50 مجم",
        category: "Pain Relief",
        categoryAr: "مسكنات الألم",
        price: 33.00,
        image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=200&q=80",
        description: "Anti-inflammatory and analgesic."
    },
    {
        id: 4,
        name: "Vitamin C 1000mg",
        nameAr: "فيتامين سي 1000 مجم",
        category: "Vitamins",
        categoryAr: "فيتامينات",
        price: 45.00,
        image: "https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=200&q=80",
        description: "Immunity booster effervescent tablets."
    },
    {
        id: 5,
        name: "Omega 3 Plus",
        nameAr: "أوميجا 3 بلس",
        category: "Supplements",
        categoryAr: "مكملات غذائية",
        price: 120.00,
        image: "https://images.unsplash.com/photo-1577401239170-897942555fb3?auto=format&fit=crop&w=200&q=80",
        description: "Fish oil supplement for heart health."
    }
];

// Simulation functions
function getPharmacies() {
    return new Promise((resolve) => {
        setTimeout(() => resolve(mockPharmacies), 500); // Simulate network delay
    });
}

function getMedicines() {
    return new Promise((resolve) => {
        setTimeout(() => resolve(mockMedicines), 500);
    });
}
