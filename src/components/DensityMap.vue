<template>
  <div class="w-full h-full relative bg-gray-900 rounded-xl overflow-hidden shadow-2xl border border-gray-800">
    <div id="density-chart" class="w-full h-full"></div>
    
    <!-- Loading overlay -->
    <div v-if="loading" class="absolute inset-0 flex items-center justify-center bg-gray-900/80 z-10">
        <div class="flex flex-col items-center gap-3">
            <span class="w-8 h-8 rounded-full border-2 border-green-500 border-t-transparent animate-spin"></span>
            <span class="text-green-500 font-mono text-xs animate-pulse">CARGANDO DATOS GEOGRÁFICOS...</span>
        </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue';
import Plotly from 'plotly.js-dist-min';

const props = defineProps({
  colonies: {
    type: Array,
    required: true,
    // Expecting array of objects with { Ubicacion_Latitud, Ubicacion_Longitud, CantidadGatosEstimada, NombreColonia }
  }
});

const loading = ref(true);

onMounted(() => {
    // Delay slightly to ensure container size
    setTimeout(() => {
        renderChart();
    }, 500);
});

watch(() => props.colonies, () => {
    renderChart();
}, { deep: true });

function renderChart() {
    if (!props.colonies || props.colonies.length === 0) {
        loading.value = false;
        return;
    }

    const lats = [];
    const lons = [];
    const sizes = []; // Use cat count for weight/size
    const texts = [];

    props.colonies.forEach(c => {
        if (c.Ubicacion_Latitud && c.Ubicacion_Longitud) {
            lats.push(c.Ubicacion_Latitud);
            lons.push(c.Ubicacion_Longitud);
            // Ensure a minimum size so even small colonies are visible
            sizes.push(Math.max((c.CantidadGatosEstimada || 1) * 3, 10)); 
            texts.push(`${c.NombreColonia}: ${c.CantidadGatosEstimada || '?'} gatos`);
        }
    });

    // Dark Map Style (Uber-like)
    const data = [{
        type: 'densitymapbox',
        lat: lats,
        lon: lons,
        z: sizes, // Heatmap intensity based on cats
        radius: 20,
        hoverinfo: 'text',
        text: texts,
        colorscale: 'Viridis', // Green/Blue/Purple scale fits the "Dark" theme well
        showscale: false
    }, {
        // Scatter layer for sharp points on top
        type: 'scattermapbox',
        lat: lats,
        lon: lons,
        mode: 'markers',
        marker: {
            size: 8,
            color: '#10B981', // Tailwind green-500
            opacity: 0.8
        },
        text: texts,
        hoverinfo: 'text'
    }];

    const layout = {
        dragmode: 'zoom',
        mapbox: {
            style: 'carto-darkmatter', // Free dark tiles
            center: { lat: -34.6037, lon: -58.3816 }, // BA Center
            zoom: 11
        },
        margin: { r: 0, t: 0, b: 0, l: 0 },
        showlegend: false,
        paper_bgcolor: '#111827', // gray-900
        plot_bgcolor: '#111827'
    };
    
    // Check for API Key if using Mapbox style, but 'carto-darkmatter' doesn't need one typically in Plotly
    // plot_bgcolor and paper_bgcolor match the container
    
    Plotly.newPlot('density-chart', data, layout, { responsive: true, displayModeBar: false }).then(() => {
        loading.value = false;
    });
}
</script>

<style scoped>
/* Ensure Plotly tooltips look decent or are hidden if they conflict */
:deep(.plotly-notifier) {
    display: none;
}
</style>
