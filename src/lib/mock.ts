export interface Property {
    id: string;
    title: string;
    ownerName: string;
    price: number;
    city: string;
    images: string[];
    amenities: string[];
    coordinates: { lat: number; lng: number };
    rating: number;
    type: "Apartment" | "House" | "Villa" | "Studio";
    bedrooms: number;
    bathrooms: number;
    area: number; // sqft
}

const INDIAN_CITIES = [
    { name: "Mumbai", lat: 19.0760, lng: 72.8777 },
    { name: "Delhi", lat: 28.7041, lng: 77.1025 },
    { name: "Bangalore", lat: 12.9716, lng: 77.5946 },
    { name: "Hyderabad", lat: 17.3850, lng: 78.4867 },
    { name: "Chennai", lat: 13.0827, lng: 80.2707 },
    { name: "Pune", lat: 18.5204, lng: 73.8567 },
    { name: "Kolkata", lat: 22.5726, lng: 88.3639 },
    { name: "Ahmedabad", lat: 23.0225, lng: 72.5714 },
    { name: "Jaipur", lat: 26.9124, lng: 75.7873 },
    { name: "Surat", lat: 21.1702, lng: 72.8311 },
];

const OWNERS = [
    "Rahul Sharma", "Priya Patel", "Amit Kumar", "Sneha Gupta", "Vikram Singh",
    "Neha Desai", "Rohan Reddy", "Anjali Verma", "Karan Malhotra", "Pooja Iyer"
];

const TITLES = [
    "Luxury Apartment", "Spacious Villa", "Modern Flat", "Cozy Independent House",
    "Premium Studio", "Sea-facing Penthouse", "Gated Community Villa",
    "Budget Friendly Flat", "Duplex with Garden", "Luxury Condo"
];

const AMENITIES_LIST = [
    "Pool", "Gym", "Parking", "Balcony", "Security", "Smart Home",
    "Garden", "Garage", "Air Conditioning", "WiFi", "Power Backup", "Club House"
];

const IMAGE_IDS = [
    "1600596542815-ffad4c1539a9",
    "1560448204-e02f11c3d0e2",
    "1512917774080-9991f1c4c750",
    "1448630360428-65456885c650",
    "1600047509807-ba8f99d623b0",
    "1583608205776-bfd35f0d9f83",
    "1510627498534-7111b671236a",
    "1600607686527-6fb886090705",
    "1600585154340-be6161a56a0c",
    "1600566753190-17326c040bdc",
    "1600573472590-76034f59e6ed",
    "1600047509420-a08b688d08aa",
    "1600566753112-984bb37691ed",
    "1600566753376-12c8a0a1a4b6"
];

export const sampleProperties: Property[] = Array.from({ length: 1000 }).map((_, i) => {
    // Semi-randomize but deterministic based on index
    const cityCityIndex = (i * 7) % INDIAN_CITIES.length;
    const city = INDIAN_CITIES[cityCityIndex];
    const imageId = IMAGE_IDS[i % IMAGE_IDS.length];
    const propertyType = ["Apartment", "House", "Villa", "Studio"][i % 4] as Property["type"];

    // Add some random scatter to coordinates
    const latScatter = (Math.sin(i) * 0.1); // -0.1 to 0.1
    const lngScatter = (Math.cos(i) * 0.1); // -0.1 to 0.1

    // Random amenities
    const numAmenities = 3 + (i % 4);
    const amenities = [];
    for (let j = 0; j < numAmenities; j++) {
        amenities.push(AMENITIES_LIST[(i + j * 3) % AMENITIES_LIST.length]);
    }

    // Format Indian price properly
    const price = 15000 + ((i * 3700) % 185000);

    return {
        id: `prop-${i + 1}`,
        title: `${TITLES[(i * 3) % TITLES.length]} in ${city.name}`,
        ownerName: OWNERS[(i * 11) % OWNERS.length],
        price: price,
        city: city.name,
        images: [`https://images.unsplash.com/photo-${imageId}?q=80&w=800&auto=format&fit=crop`],
        amenities: [...new Set(amenities)],
        coordinates: {
            lat: city.lat + latScatter,
            lng: city.lng + lngScatter
        },
        rating: Number((4.0 + (i % 10) * 0.1).toFixed(1)),
        type: propertyType,
        bedrooms: 1 + (i % 4),
        bathrooms: 1 + (i % 3),
        area: 600 + ((i * 130) % 3000)
    };
});
