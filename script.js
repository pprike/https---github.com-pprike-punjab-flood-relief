
const map = L.map('map').setView([31.1471, 75.3412], 7);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

fetch('https://cdn.jsdelivr.net/gh/udit-001/india-maps-data@bcbcba3/geojson/states/punjab.geojson')
    .then(response => response.json())
    .then(data => {
        L.geoJSON(data, {
            style: function(feature) {
                // You can customize the style of the districts here
                // For example, to highlight affected districts
                const affectedDistricts = ['Firozpur', 'Fazilka', 'Hoshiarpur', 'Gurdaspur', 'Amritsar', 'Tarn Taran'];
                if (affectedDistricts.includes(feature.properties.district)) {
                    return {
                        fillColor: 'red',
                        weight: 2,
                        opacity: 1,
                        color: 'white',
                        dashArray: '3',
                        fillOpacity: 0.7
                    };
                } else {
                    return {
                        fillColor: 'green',
                        weight: 2,
                        opacity: 1,
                        color: 'white',
                        dashArray: '3',
                        fillOpacity: 0.7
                    };
                }
            }
        }).addTo(map);
    });
