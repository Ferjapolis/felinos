<template>
  <div class="flex flex-col h-full bg-gray-50">
    <!-- Stepper Header -->
    <div class="bg-white border-b border-gray-200 px-8 py-4">
      <div class="flex items-center justify-between max-w-3xl mx-auto">
        <!-- Step 1 -->
        <div class="flex items-center gap-3" :class="{'opacity-50': currentStep < 1}">
          <div class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300"
               :class="currentStep >= 1 ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'">
            1
          </div>
          <span class="font-medium text-sm" :class="currentStep >= 1 ? 'text-gray-900' : 'text-gray-400'">Datos Colonia</span>
        </div>
        <div class="flex-1 h-0.5 mx-4 bg-gray-200">
           <div class="h-full bg-green-500 transition-all duration-500" :style="{width: currentStep > 1 ? '100%' : '0%'}"></div>
        </div>
        
        <!-- Step 2 -->
        <div class="flex items-center gap-3" :class="{'opacity-50': currentStep < 2}">
          <div class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300"
               :class="currentStep >= 2 ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'">
            2
          </div>
          <span class="font-medium text-sm" :class="currentStep >= 2 ? 'text-gray-900' : 'text-gray-400'">Integrantes</span>
        </div>
        <div class="flex-1 h-0.5 mx-4 bg-gray-200">
           <div class="h-full bg-green-500 transition-all duration-500" :style="{width: currentStep > 2 ? '100%' : '0%'}"></div>
        </div>

        <!-- Step 3 -->
        <div class="flex items-center gap-3" :class="{'opacity-50': currentStep < 3}">
          <div class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300"
               :class="currentStep >= 3 ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'">
            3
          </div>
          <span class="font-medium text-sm" :class="currentStep >= 3 ? 'text-gray-900' : 'text-gray-400'">Detalles</span>
        </div>
      </div>
    </div>

    <!-- Scrollable Content -->
    <div class="flex-1 overflow-y-auto p-6 md:p-8">
      <div class="max-w-3xl mx-auto space-y-6">
        
        <!-- STEP 1: Colony Details -->
        <section v-if="currentStep === 1" class="space-y-6 animate-fade-in">
           <!-- Map First (Prominent) -->
           <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-96 flex flex-col">
               <h2 class="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                  <span class="text-xl">📍</span> Ubicación Geográfica
               </h2>
               <div class="flex-1 rounded-xl overflow-hidden relative border border-gray-200">
                <LocationMap v-if="mounted" v-model:lat="colonia.Ubicacion_Latitud" v-model:lng="colonia.Ubicacion_Longitud" class="w-full h-full" />
               </div>
               <p class="text-xs text-center text-gray-400 mt-2">Arrastra el marcador para ajustar la ubicación.</p>
           </div>

           <!-- Info -->
           <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
              <h2 class="text-lg font-bold text-gray-800 flex items-center gap-2">
                  <span class="text-2xl">🏡</span> Información General
              </h2>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                 <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Nombre de la Colonia</label>
                    <input v-model="colonia.NombreColonia" placeholder="Ej. Parque Las Heras"
                           class="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition outline-none" />
                 </div>
                 <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Dirección / Referencia</label>
                    <div class="relative">
                        <input v-model="colonia.DireccionAproximada" placeholder="Se completará automáticamente..."
                               class="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition outline-none pr-10" />
                        <span v-if="addressLoading" class="absolute right-3 top-3 text-lg animate-spin">⏳</span>
                    </div>
                 </div>
              </div>

               <div class="grid grid-cols-2 gap-5">
                 <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Fecha Revisión</label>
                    <input type="date" v-model="colonia.FechaUltimaRevision"
                           class="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" />
                 </div>
                 <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Gatos Estimados</label>
                    <input type="number" v-model.number="colonia.CantidadGatosEstimada" min="0"
                           class="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" />
                 </div>
              </div>
           </div>
        </section>

        <!-- STEP 2: Members (Identity) -->
        <section v-else-if="currentStep === 2" class="space-y-6 animate-fade-in">
           <div class="bg-blue-50 p-4 rounded-xl border border-blue-100 text-blue-800 text-sm flex items-center gap-3">
               <span class="text-xl">👥</span>
               <p>Registra a los miembros de la colonia. No te preocupes por los detalles médicos aún, solo identifícalos.</p>
           </div>

           <div class="space-y-3">
               <div v-for="(gato, idx) in felinos" :key="idx" 
                    class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 group hover:border-green-300 transition-colors">
                    
                    <div class="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-xl shadow-inner text-gray-400">
                        🐱
                    </div>

                    <div class="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3">
                        <input v-model="gato.Nombre" placeholder="Nombre (o Apodo)" 
                               class="w-full p-2 bg-transparent border-b border-gray-200 focus:border-green-500 outline-none font-bold text-gray-800 placeholder-gray-400" />
                        
                        <div class="flex gap-2">
                            <select v-model="gato.Sexo" class="flex-1 p-2 bg-gray-50 rounded-lg text-sm border-none outline-none">
                                <option value="">Sexo</option>
                                <option>Macho</option>
                                <option>Hembra</option>
                            </select>
                            <select v-model="gato.EdadEstimada" class="flex-1 p-2 bg-gray-50 rounded-lg text-sm border-none outline-none">
                                <option value="">Edad</option>
                                <option>Cachorro</option>
                                <option>Adulto</option>
                                <option>Senior</option>
                            </select>
                        </div>
                    </div>

                    <button @click="removeFelino(idx)" class="text-gray-300 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition">
                        <RiDeleteBinLine class="w-5 h-5" />
                    </button>
               </div>
           </div>

           <button @click="addFelino" 
                   class="w-full py-4 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 font-bold hover:border-green-400 hover:text-green-600 hover:bg-green-50 transition flex items-center justify-center gap-2">
               <RiAddLine class="w-5 h-5" /> Agregar Integrante
           </button>
        </section>

        <!-- STEP 3: Details (Health) -->
        <section v-else class="space-y-6 animate-fade-in">
           <div class="bg-purple-50 p-4 rounded-xl border border-purple-100 text-purple-800 text-sm flex items-center gap-3">
               <span class="text-xl">🩺</span>
               <p>Ahora, completa la información de salud para los <strong>{{ felinos.length }}</strong> gatos registrados.</p>
           </div>

           <div v-if="felinos.length === 0" class="text-center py-10 text-gray-400 italic">
               No registraste ningún gato en el paso anterior.
           </div>

           <div v-for="(gato, idx) in felinos" :key="idx" class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
               <div class="bg-gray-50 px-4 py-2 border-b border-gray-100 flex justify-between items-center">
                   <h3 class="font-bold text-gray-700 flex items-center gap-2">
                       <span class="text-lg">🐱</span> {{ gato.Nombre || 'Gato #' + (idx+1) }}
                   </h3>
                   <span class="text-xs text-gray-400 font-mono bg-white px-2 py-1 rounded border">#{{ idx+1 }}</span>
               </div>
               
               <div class="p-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                   <!-- Health Checks -->
                   <div class="space-y-3">
                       <label class="text-xs font-bold text-gray-400 uppercase">Estado de Salud</label>
                       <div class="flex flex-wrap gap-2">
                           <label class="flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition select-none"
                                  :class="gato.Esterilizado ? 'bg-green-100 border-green-300 text-green-700' : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'">
                               <input type="checkbox" v-model="gato.Esterilizado" class="hidden" />
                               <RiSyringeLine class="w-4 h-4" /> Esterilizado
                           </label>
                           <label class="flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition select-none"
                                  :class="gato.Vacunado ? 'bg-blue-100 border-blue-300 text-blue-700' : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'">
                               <input type="checkbox" v-model="gato.Vacunado" class="hidden" />
                               <RiShieldCrossLine class="w-4 h-4" /> Vacunado
                           </label>
                       </div>
                       
                       <div class="pt-2">
                           <label class="block text-xs font-bold text-gray-400 uppercase mb-1">Condición</label>
                           <select v-model="gato.CondicionFisica" class="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none">
                               <option value="">Seleccionar...</option>
                               <option>Saludable</option>
                               <option>Requiere Atención</option>
                               <option>Crítico</option>
                           </select>
                       </div>
                   </div>

                   <!-- Notes -->
                   <div>
                       <label class="text-xs font-bold text-gray-400 uppercase mb-1 block">Notas / Color / Señas</label>
                       <textarea v-model="gato.Comentarios" rows="3" placeholder="Ej. Mancha blanca en la pata..." 
                                 class="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-green-500 outline-none resize-none"></textarea>
                   </div>
               </div>
           </div>
        </section>

      </div>
    </div>

    <!-- Footer Actions -->
    <div class="bg-white border-t border-gray-200 p-4 md:px-8">
      <div class="max-w-3xl mx-auto flex justify-between items-center gap-3">
          <button v-if="currentStep > 1" @click="prevStep" 
                  class="px-6 py-2.5 rounded-xl font-bold text-gray-500 hover:bg-gray-100 transition">
              Atrás
          </button>
          <div v-else></div> <!-- Spacer -->

          <div class="flex items-center gap-3">
              <!-- Save & Exit (Optional Steps) -->
              <button v-if="currentStep < 3" @click="onSubmit" :disabled="!isStepValid || loading"
                      class="px-5 py-2.5 text-green-600 font-bold hover:bg-green-50 rounded-xl transition border border-transparent hover:border-green-100">
                  {{ loading ? 'Guardando...' : 'Guardar y Salir' }}
              </button>

              <button v-if="currentStep < 3" @click="nextStep" :disabled="!isStepValid"
                      class="px-8 py-3 bg-gray-900 text-white rounded-xl font-bold shadow-lg shadow-gray-200 hover:bg-black transition transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">
                  Siguiente <RiArrowRightLine class="w-4 h-4" />
              </button>
              
              <button v-else @click="onSubmit" :disabled="loading"
                      class="px-8 py-3 bg-green-500 text-white rounded-xl font-bold shadow-lg shadow-green-200 hover:bg-green-600 transition transform hover:-translate-y-0.5 disabled:opacity-50 flex items-center gap-2">
                  <span v-if="loading" class="animate-spin">⏳</span>
                  {{ loading ? 'Guardando...' : 'Finalizar Registro' }}
              </button>
          </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed, defineAsyncComponent } from 'vue';
import { supabase } from '../lib/supabase';
import { 
  RiDeleteBinLine, 
  RiAddLine, 
  RiSaveLine, 
  RiArrowRightLine,
  RiSyringeLine,
  RiShieldCrossLine
} from '@remixicon/vue';

const LocationMap = defineAsyncComponent(() => import('./LocationMap.vue'));

const props = defineProps({
  initialData: { type: Object, default: () => ({}) }
});

const emit = defineEmits(['saved']);

// Steps
const currentStep = ref(1);
const loading = ref(false);
const mounted = ref(false);

// State
const addressLoading = ref(false);
let debounceTimer = null;

const colonia = reactive({
  NombreColonia: '',
  FechaUltimaRevision: new Date().toISOString().split('T')[0],
  DireccionAproximada: '',
  Ubicacion_Latitud: -34.6037,
  Ubicacion_Longitud: -58.3816,
  CantidadGatosEstimada: 0,
  Provincia: 'Buenos Aires',
});

import { watch, onMounted } from 'vue';

onMounted(() => {
    mounted.value = true;
    if (props.initialData) {
        Object.assign(colonia, props.initialData);
    }
});

watch(() => [colonia.Ubicacion_Latitud, colonia.Ubicacion_Longitud], ([newLat, newLng]) => {
    if (!newLat || !newLng) return;
    
    // Clear previous timer
    if (debounceTimer) clearTimeout(debounceTimer);

        debounceTimer = setTimeout(async () => {
        addressLoading.value = true;
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${newLat}&lon=${newLng}&zoom=18&addressdetails=1`, {
                headers: {
                    'User-Agent': 'ColonyTrack/1.0 (fernando@example.com)' // Responsible usage
                }
            });
            const data = await response.json();
            if (data && data.address) {
                // Construct a cleaner address
                const road = data.address.road || data.address.pedestrian || ''; // Street
                const number = data.address.house_number || '';
                const suburb = data.address.suburb || data.address.neighbourhood || '';
                const city = data.address.city || data.address.town || data.address.village || '';
                
                let approx = '';
                if (road) approx += road;
                if (number) approx += ` ${number}`;
                if (suburb) approx += `, ${suburb}`;
                if (city) approx += ` (${city})`;
                
                colonia.DireccionAproximada = approx || data.display_name;
            } else if (data && data.display_name) {
                colonia.DireccionAproximada = data.display_name;
            }
        } catch (e) {
            console.error("Geocoding failed", e);
        } finally {
            addressLoading.value = false;
        }
    }, 1200); // 1.2s debounce to be gentle
});

const felinos = reactive([]);

// Helpers
function addFelino() {
  felinos.push({
    Nombre: '',
    Sexo: '',
    EdadEstimada: '',
    CondicionFisica: '',
    Esterilizado: false,
    Vacunado: false,
    Comentarios: ''
  });
}

function removeFelino(i) {
  felinos.splice(i, 1);
}

// Navigation
const isStepValid = computed(() => {
    if (currentStep.value === 1) {
        return colonia.NombreColonia && colonia.DireccionAproximada;
    }
    return true; // Step 2 & 3 optional?
});

function nextStep() {
    if (isStepValid.value) currentStep.value++;
}

function prevStep() {
    if (currentStep.value > 1) currentStep.value--;
}

// Submit
async function onSubmit() {
  loading.value = true;
  try {
    // 1. Save Colony
    const { data: colData, error: colErr } = await supabase
      .from('colonias')
      .insert({
         nombre: colonia.NombreColonia,
         direccion: colonia.DireccionAproximada,
         latitud: colonia.Ubicacion_Latitud,
         longitud: colonia.Ubicacion_Longitud,
         cantidad_gatos_estimada: colonia.CantidadGatosEstimada
      })
      .select()
      .single();

    if (colErr) throw colErr;

    const newColonyId = colData.id;

    // 2. Save Cats
    if (felinos.length > 0) {
        // Map fields to DB schema.
        const payload = felinos.map(g => ({
            colonia_id: newColonyId,
            nombre: g.Nombre || 'Gato sin nombre',
            sexo: g.Sexo,
            edad_estimada: g.EdadEstimada,
            condicion_fisica: g.CondicionFisica,
            esterilizado: g.Esterilizado,
            vacunado: g.Vacunado,
            comentarios: g.Comentarios
        }));

        const { error: felErr } = await supabase.from('gatos').insert(payload);
        if (felErr) throw felErr;
    }

    emit('saved');
    
    // Reset
    currentStep.value = 1;
    felinos.splice(0, felinos.length);
    Object.assign(colonia, { NombreColonia: '', DireccionAproximada: '', CantidadGatosEstimada: 0, Ubicacion_Latitud: -34.6037, Ubicacion_Longitud: -58.3816 });

  } catch (err) {
    console.error(err);
    alert('Error: ' + err.message);
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.animate-fade-in {
    animation: fadeIn 0.4s ease-out;
}
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}
</style>
