
// Portfolio website JavaScript

console.log("Welcome to Chad's Portfolio!");

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Initialize Leaflet Map
const mapElement = document.getElementById("map");

if (mapElement) {

    const map = L.map("map");

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // Map locations
    const locations = [
        {
            name: "Northern Bukidnon State College (NBSC)",
            coords: [8.35962, 124.86808],
            description: "My college where I pursue a Bachelor of Science in Information Technology."
        },
        {
            name: "Manolo Fortich Municipal Police Station",
            coords: [8.36954, 124.86806],
            description: "Our local police station that helps maintain peace, order, and security in the community where I live."
        },
        {
            name: "Manolo Fortich Fire Station",
            coords: [8.36935, 124.86795],
            description: "The firefighters here provide emergency assistance and protect our community from fire-related incidents."
        },
        {
            name: "Our Lady of the Immaculate Conception Church",
            coords: [8.3680, 124.8645],
            description: "A place where I can attend Mass, pray, reflect, and strengthen my faith."
        },
        {
            name: "Manolo Fortich Gymnasium",
            coords: [8.36842, 124.86674],
            description: "A familiar sports venue where I can watch basketball games, participate in sports, and enjoy community activities."
        },
        {
            name: "Manolo Fortich Municipal Hall",
            coords: [8.37173, 124.85643],
            description: "The center of our local government, where public services and important municipal activities are managed."
        },
        {
            name: "Jollibee Manolo Fortich",
            coords: [8.36626, 124.86625],
            description: "One of my familiar food stops whenever I want to enjoy a meal or spend time with friends and family."
        },
        {
            name: "Manolo Fortich Public Market",
            coords: [8.36571, 124.86500],
            description: "A busy marketplace where I can find fresh produce, groceries, and other everyday necessities."
        },
        {
            name: "Manolo Fortich Centennial Plaza",
            coords: [8.36626, 124.86625],
            description: "A community gathering place where residents can relax, meet friends, and enjoy local celebrations."
        },
        {
            name: "Camp JMC (Camp 1), Agusan Canyon",
            coords: [8.33844, 124.82504],
            description: "The place where I live."
        }
    ];

    // Display map markers
    const markers = [];

    locations.forEach(location => {
        const marker = L.marker(location.coords).addTo(map);

        marker.bindPopup(`
            <div style="min-width: 180px;">
                <h3 style="color: #3B4A2B; margin-bottom: 8px;">
                    ${location.name}
                </h3>
                <p style="color: #333; line-height: 1.5; font-size: 13px;">
                    ${location.description}
                </p>
            </div>
        `);

        markers.push(marker);
    });

    // Show all markers
    const markerGroup = L.featureGroup(markers);

    map.fitBounds(markerGroup.getBounds(), {
        padding: [35, 35]
    });
}    

