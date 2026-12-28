// Interactive map on the contact page, centered on the DAX address.
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("contact-map");
  if (!container || typeof L === "undefined") {
    return;
  }

  const location = [55.708299, 9.534607];

  const map = L.map(container, {
    center: location,
    zoom: 16,
    // Don't hijack page scrolling; zoom with the buttons or by pinching.
    scrollWheelZoom: false,
    // On phones and tablets one finger scrolls the page instead of panning the map.
    dragging: !L.Browser.mobile,
    // Show tiles instantly instead of fading them in.
    fadeAnimation: false,
  });

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);

  const marker = L.marker(location, {
    icon: L.divIcon({
      className: "contact-map-marker",
      iconSize: [36, 36],
    }),
    title: "DAX ApS",
  }).addTo(map);

  const popup = document.getElementById("contact-map-popup");
  if (popup) {
    marker.bindPopup(popup.innerHTML.trim());
  }
});
