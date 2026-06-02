const BRAND_COLORS = {
  Tesla: "#ff4757",
  BMW: "#4da6ff",
  Porsche: "#f5c842",
  MyCharge: "#2d8cff",
  EvBox: "#22c97a",
  VOLTAU: "#c4b5fd",
  Deltrix: "#fb923c",
  TOL: "#22d3ee",
  Qasqir: "#f472b6",
  Other: "#6889a8",
};

const BRAND_CLASS = {
  Tesla: "brand-tesla",
  BMW: "brand-bmw",
  Porsche: "brand-porsche",
  MyCharge: "brand-mycharge",
  EvBox: "brand-evbox",
  VOLTAU: "brand-voltau",
  Deltrix: "brand-deltrix",
  TOL: "brand-tol",
  Qasqir: "brand-qasqir",
  Other: "brand-other",
};

let activeFilter = "all",
  fastOnly = false,
  sortMode = "default",
  activeStation = null,
  markers = {},
  map,
  userLat = null,
  userLng = null;
let userMarker = null;

function haversine(a, b, c, d) {
  const R = 6371,
    dL = ((b - a) * Math.PI) / 180,
    dG = ((d - c) * Math.PI) / 180;
  const x =
    Math.sin(dL / 2) ** 2 +
    Math.cos((a * Math.PI) / 180) *
      Math.cos((b * Math.PI) / 180) *
      Math.sin(dG / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

function getDist(s) {
  return userLat !== null ? haversine(userLat, s.lat, userLng, s.lng) : null;
}

function updateMapMarkers() {
  const visible = new Set(getFiltered().map((s) => s.id));
  STATIONS.forEach((s) => {
    const m = markers[s.id];
    if (!m) return;
    visible.has(s.id)
      ? !map.hasLayer(m) && map.addLayer(m)
      : map.hasLayer(m) && map.removeLayer(m);
  });
}

function createIcon(brand) {
  const c = BRAND_COLORS[brand] || "#6889a8";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="30" height="36" viewBox="0 0 30 36">
  <path d="M15 0C6.7 0 0 6.7 0 15c0 11.2 15 21 15 21s15-9.8 15-21C30 6.7 23.3 0 15 0z" fill="${c}"/>
  <circle cx="15" cy="15" r="9" fill="#06080f"/>
  <polygon points="17,8 13,15 16,15 13,22 17,15 14,15" fill="${c}"/>
</svg>`;
  return L.divIcon({
    className: "",
    html: svg,
    iconSize: [30, 36],
    iconAnchor: [15, 36],
    popupAnchor: [0, -36],
  });
}

function findNearest() {
  if (userLat === null) {
    locateUser();
    return;
  }
  const sorted = [...STATIONS].sort((a, b) => getDist(a) - getDist(b));
  if (sorted.length) {
    openStation(sorted[0].id);
    document.getElementById("sort-select").value = "distance";
    sortMode = "distance";
    renderList();
  }
}

function locateUser() {
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      userLat = pos.coords.latitude;
      userLng = pos.coords.longitude;
      if (userMarker) map.removeLayer(userMarker);

      const uIcon = L.divIcon({
        className: "",
        html: `<div style="width:14px;height:14px;background:#2d8cff;border-radius:50%;border:2px solid #fff;box-shadow:0 0 10px #2d8cff;"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });

      userMarker = L.marker([userLat, userLng], { icon: uIcon })
        .addTo(map)
        .bindPopup('<div style="color:#ddeeff;">📍 Your location</div>');

      map.flyTo([userLat, userLng], 13, { duration: 1.5 });
      renderList();
      document.getElementById("locate-btn").textContent = "◎ Located ✓";
      document.getElementById("locate-btn").style.color = "var(--green)";
    },
    () => {},
  );
}

function initMap() {
  map = L.map("map", {
    center: [43.222, 76.935],
    zoom: 12,
    zoomControl: true,
  });
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap",
    maxZoom: 19,
  }).addTo(map);

  STATIONS.forEach((s) => {
    const m = L.marker([s.lat, s.lng], {
      icon: createIcon(s.brand),
    }).addTo(map);
    m.on("click", () => openStation(s.id));
    m.bindTooltip(`<b>${s.name}</b><br>${s.power}`, { direction: "top" });
    markers[s.id] = m;
  });

  document.getElementById("s-fast").textContent = STATIONS.filter(
    (s) => s.fast,
  ).length;
  const brands = new Set(STATIONS.map((s) => s.brand));
  document.getElementById("s-brands").textContent = brands.size;

  updateMapMarkers();
}

let almatyStarted = false;
