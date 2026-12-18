


// Initialize map
const map = L.map('map').setView(
    [40.11068638487349, -88.22399963585760],
    16
);
map.invalidateSize();

// Add OpenStreetMap tiles
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Load photo data
fetch('../metadata/postermap.json')
    .then(response => response.json())
    .then(photos => {

        const markers = [];

        // photos.forEach(photo => {

        //     // Create marker
        //     const marker = L.marker([
        //         photo.latitude,
        //         photo.longitude
        //     ]).addTo(map);

        //     // Build popup content
        //     const popupContent = `
        //         <div class="photo-popup">
        //             <img src="../assets/${photo.filepath}" alt="${photo.caption || 'Photo'}">

        //             <h3>${photo.location_description}</h3>

        //             <p><strong>Date:</strong> ${photo.date}</p>

        //             ${photo.caption
        //                 ? `<p>${photo.caption}</p>`
        //                 : ''
        //             }
        //         </div>
        //     `;

        //     marker.bindPopup(popupContent);

        //     markers.push(marker);
        // });
        
        const photosByLocation = new Map();

photos.forEach(photo => {
    const key = `${photo.latitude},${photo.longitude}`;
    if (!photosByLocation.has(key)) {
        photosByLocation.set(key, []);
    }
    photosByLocation.get(key).push(photo);
});

photosByLocation.forEach(locationPhotos => {
    const photo = locationPhotos[0];

    const gallery = locationPhotos.map(item => `
        <figure>
            <img src="../assets/${item.filepath}" alt="${item.caption || 'Photo'}">
            ${item.caption ? `<figcaption>${item.caption}</figcaption>` : ''}
        </figure>
    `).join('');

    L.marker([photo.latitude, photo.longitude])
        .bindPopup(`
            <div class="photo-popup">
                <h3>${photo.location_description}</h3>
                ${gallery}
            </div>
        `)
        .addTo(map);
});

        // Automatically zoom to show all markers
        if (markers.length > 0) {
            const group = L.featureGroup(markers);
            map.fitBounds(group.getBounds(), {
                padding: [50, 50]
            });
        }
    })
    .catch(error => {
        console.error('Error loading photo data:', error);
    });
