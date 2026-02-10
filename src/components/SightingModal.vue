<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity">
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col relative animate-fade-in-up">
        <!-- Header -->
        <div class="flex justify-between items-center p-5 border-b border-gray-100 bg-white">
            <h2 class="text-xl font-extrabold text-gray-800 flex items-center gap-2">
                 <RiEyeLine class="w-6 h-6 text-orange-500" />
                 Reportar Avistamiento
            </h2>
            <button @click="$emit('close')" class="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition">
              <RiCloseLine class="w-6 h-6" />
            </button>
        </div>

        <!-- Body -->
        <div class="p-6 space-y-5">
           <div class="bg-orange-50 p-3 rounded-lg border border-orange-100 text-orange-800 text-sm">
               <p>Indica la ubicación aproximada y describe lo que viste. Un moderador revisará el reporte.</p>
           </div>

           <!-- Map -->
           <div class="space-y-2">
               <label class="block text-sm font-bold text-gray-700">Ubicación (Haz clic en el mapa)</label>
               <div class="h-48 w-full rounded-xl overflow-hidden border border-gray-300 relative">
                   <client-only>
                      <LocationMap v-model:lat="report.lat" v-model:lng="report.lng" :zoom="14" class="w-full h-full" />
                   </client-only>
               </div>
               <p class="text-xs text-gray-400 flex items-center gap-1">
                   <RiMapPinLine class="w-3 h-3" /> {{ report.lat ? `${report.lat.toFixed(4)}, ${report.lng.toFixed(4)}` : 'Selecciona un punto' }}
               </p>
           </div>

           <!-- Description -->
           <div class="space-y-2">
               <label class="block text-sm font-bold text-gray-700">Descripción / Cantidad</label>
               <textarea v-model="report.description" rows="3" placeholder="Ej. Vi unos 3 gatos cerca del banco..."
                         class="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none resize-none"></textarea>
           </div>
           
           <!-- Contact (Optional) -->
            <div class="space-y-2">
               <label class="block text-sm font-bold text-gray-700">Tu Email (Opcional)</label>
               <input v-model="report.email" type="email" placeholder="Para contactarte si necesitamos más info"
                         class="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
           </div>
        </div>

        <!-- Footer -->
        <div class="p-5 border-t border-gray-100 bg-gray-50">
            <button @click="submitReport" :disabled="loading || !report.lat"
                    class="w-full py-3 bg-orange-500 text-white rounded-xl font-bold shadow-lg shadow-orange-200 hover:bg-orange-600 transition transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                 <span v-if="loading" class="animate-spin">⏳</span>
                 {{ loading ? 'Enviando...' : 'Enviar Reporte' }}
            </button>
        </div>
      </div>
  </div>
</template>

<script setup>
import { reactive, ref, defineAsyncComponent } from 'vue';
import { supabase } from '../lib/supabase';
import { RiEyeLine, RiCloseLine, RiMapPinLine } from '@remixicon/vue';

const LocationMap = defineAsyncComponent(() => import('./LocationMap.vue'));
const emit = defineEmits(['close']);

const loading = ref(false);
const report = reactive({
    lat: -34.6037,
    lng: -58.3816,
    description: '',
    email: ''
});

async function submitReport() {
    loading.value = true;
    try {
        // We'll insert into Colonias but mark as PENDING verify.
        // Assuming we can use a specific naming convention or if a status column existed.
        // Since I can't schema migrate easily, I'll use "[AVISTAMIENTO]" prefix.
        
        const { error } = await supabase
            .from('colonias')
            .insert({
                NombreColonia: `[AVISTAMIENTO] ${report.description.substring(0, 20)}...`,
                DireccionAproximada: 'Reporte Web',
                Ubicacion_Latitud: report.lat,
                Ubicacion_Longitud: report.lng,
                CantidadGatosEstimada: 0, // Unknown
                FechaUltimaRevision: new Date().toISOString(),
                // Store description in extra field if possible, or append to name?
                // I'll try to find a place. Maybe there is no Description field.
                // I'll check Formulario.vue again. It had no description for Colony, only Address.
                // I'll put description in Address for now as it's text.
                DireccionAproximada: `[REPORTE] ${report.description} - Contacto: ${report.email || 'N/A'}`
            });

        if (error) throw error;

        alert('¡Gracias! Tu reporte ha sido enviado para revisión.');
        emit('close');

    } catch (err) {
        alert('Error al enviar: ' + err.message);
    } finally {
        loading.value = false;
    }
}
</script>

<style scoped>
.animate-fade-in-up {
    animation: fadeInUp 0.3s ease-out;
}
@keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}
</style>
