window.addEventListener("load", () => {
    if (!window.mapboxgl) {
        console.error("Mapbox not loaded");
        return;
    }

    // wait until variables are ready
    setTimeout(() => {

        if (!window.mapToken || !window.coordinates) {
            console.error("Missing map data");
            return;
        }

        mapboxgl.accessToken = window.mapToken;

        const map = new mapboxgl.Map({
            container: "map",
            style: "mapbox://styles/mapbox/streets-v12",
            center: window.coordinates,
            zoom: 9,
        });

        map.addControl(new mapboxgl.NavigationControl());

        new mapboxgl.Marker({ color: "red" })
            .setLngLat(window.coordinates)
            .setPopup(
                new mapboxgl.Popup({ offset: 25 }).setHTML(
                    `<h5>${window.listingTitle}</h5><p>${window.listingLocation}</p>`
                )
            )
            .addTo(map);

    }, 100); // small delay ensures variables are ready
});