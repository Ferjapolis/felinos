<template>
  <div class="relative w-full h-full flex flex-col">
    <div :id="mapId" class="flex-1 w-full rounded-lg shadow-md border border-gray-300 z-0 min-h-[300px]"></div>
    <!-- Selection Mode Info - Absolute to not mess with flex layout or Overlay -->
    <div v-if="!viewMode && lat && lng" class="absolute bottom-2 left-0 right-0 pointer-events-none text-xs text-gray-700 font-bold text-center bg-white/80 p-1 mx-auto w-fit rounded shadow">
       Selected: {{ lat.toFixed(6) }}, {{ lng.toFixed(6) }}
    </div>
    <div v-if="!viewMode && (!lat || !lng)" class="absolute bottom-2 left-0 right-0 pointer-events-none text-xs text-gray-700 font-bold text-center bg-white/80 p-1 mx-auto w-fit rounded shadow">
      Click on the map to select a location.
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, watch, toRaw } from 'vue';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

const props = defineProps({
  lat: { type: Number, default: null }, // v-model
  lng: { type: Number, default: null }, // v-model
  zoom: { type: Number, default: 13 },
  markers: { type: Array, default: () => [] }, // Array of {lat, lng, title, id}
  viewMode: { type: Boolean, default: false } // If true, selection is disabled
});

const emit = defineEmits(['update:lat', 'update:lng', 'marker-click']);

let map = null;
let selectionMarker = null;
let markerLayerGroup = null;
const mapId = `map-${Math.random().toString(36).substr(2, 9)}`; // Unique ID

// Default center (Buenos Aires, Argentina)
const defaultCenter = [-34.6037, -58.3816];

onMounted(() => {
  // Initialize map
  // If viewMode and markers exist, try to fit bounds, else center on prop/default
  const center = (props.lat && props.lng) ? [props.lat, props.lng] : defaultCenter;
  map = L.map(mapId).setView(center, props.zoom);

  // Add OpenStreetMap tiles
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  markerLayerGroup = L.layerGroup().addTo(map);

  // Fix marker icons
  delete L.Icon.Default.prototype._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  });

  if (props.viewMode) {
    renderMarkers();
  } else {
    // Selection Mode
    if (props.lat && props.lng) {
      updateSelectionMarker(props.lat, props.lng);
    }
    map.on('click', (e) => {
      updateSelectionMarker(e.latlng.lat, e.latlng.lng);
    });
  }
});

function updateSelectionMarker(lat, lng) {
  if (selectionMarker) {
    selectionMarker.setLatLng([lat, lng]);
  } else {
    selectionMarker = L.marker([lat, lng], { draggable: true }).addTo(map);
    // Update on drag end
    selectionMarker.on('dragend', (e) => {
       const pos = e.target.getLatLng();
       emit('update:lat', pos.lat);
       emit('update:lng', pos.lng);
    });
  }
  emit('update:lat', lat);
  emit('update:lng', lng);
}

function renderMarkers() {
  if (!map || !markerLayerGroup) return;
  markerLayerGroup.clearLayers();
  
  if (props.markers && props.markers.length > 0) {
     const bounds = L.latLngBounds();
     
     // Custom icons
     const sightingIcon = L.divIcon({
       className: 'bg-transparent border-none', // Override default Leaflet styles
       html: `<div class="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-md border-2 border-orange-500 text-orange-500 hover:scale-110 transition-transform cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-6 h-6">
                    <path d="M12 3c5.5 0 10 3.58 10 8s-4.5 8-10 8c-1.24 0-2.43-.18-3.53-.5C5.55 21 2 21 2 21c2.33-2.33 2.7-3.9 2.7-3.9C3.58 15.43 2 13.9 2 11c0-4.42 4.5-8 10-8zm0 2c-4.42 0-8 2.69-8 6 0 1.95 1.25 3.65 3.2 4.69l.3.16.27.4c.05.07.38.64.08 1.48.98-.55 1.83-1.39 2.4-2.19l.26-.37.44.06c.35.05.7.07 1.05.07 4.42 0 8-2.69 8-6s-3.58-6-8-6zM12 8a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm0 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
                </svg>
              </div>`,
       iconSize: [40, 40],
       iconAnchor: [20, 20],
       popupAnchor: [0, -20]
     });

     props.markers.forEach(m => {
        if (m.lat && m.lng) {
           const options = {};
           if (m.type === 'sighting') {
             options.icon = sightingIcon;
           }

           const marker = L.marker([m.lat, m.lng], options)
             .bindPopup(`<b>${m.title || 'Location'}</b>`);
           
           marker.on('click', () => emit('marker-click', m));
           markerLayerGroup.addLayer(marker);
           bounds.extend([m.lat, m.lng]);
        }
     });

     if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [50, 50] });
     }
  }
}

// Watchers
watch(() => props.markers, () => {
  if (props.viewMode) renderMarkers();
}, { deep: true });

watch(() => [props.lat, props.lng], ([newLat, newLng]) => {
  if (!props.viewMode && newLat && newLng && map) {
    if (selectionMarker) {
       const cur = selectionMarker.getLatLng();
       if (Math.abs(cur.lat - newLat) > 0.0001 || Math.abs(cur.lng - newLng) > 0.0001) {
          selectionMarker.setLatLng([newLat, newLng]);
          map.panTo([newLat, newLng]);
       }
    } else {
       updateSelectionMarker(newLat, newLng);
       map.panTo([newLat, newLng]);
    }
  }
});
</script>

<style scoped>
/* Ensure z-index is lower than potentially floating UI elements */
#map {
  z-index: 1;
}
</style>
