<template>
  <form @submit.prevent="onSubmit" class="max-w-4xl mx-auto space-y-8 p-4">
    
    <!-- Header -->
    <div class="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
      <h1 class="text-2xl font-bold text-gray-800">Registro de Colonia</h1>
      <p class="text-gray-600 mt-1">Complete la información de la colonia y sus habitantes.</p>
    </div>

    <!-- Datos de la colonia -->
    <section class="bg-white p-6 rounded-lg shadow-md space-y-6">
      <h2 class="text-xl font-semibold text-gray-800 border-b pb-2">📍 Datos de la Colonia</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Nombre de la Colonia</label>
            <input v-model="colonia.NombreColonia" required placeholder="Ej. Colonia Plaza Flores"
                   class="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Dirección / Referencia</label>
            <input v-model="colonia.DireccionAproximada" required placeholder="Calle 123, cerca de..."
                   class="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" />
          </div>
          
           <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Fecha Revisión</label>
              <input type="date" v-model="colonia.FechaUltimaRevision" required
                     class="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Cant. Estimada</label>
              <input type="number" v-model.number="colonia.CantidadGatosEstimada" min="0" required
                     class="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" />
            </div>
          </div>
        </div>

        <!-- Mapa -->
        <div class="space-y-2 h-[450px]">
           <label class="block text-sm font-medium text-gray-700">Ubicación (Seleccionar en mapa)</label>
           <client-only>
             <LocationMap 
                v-model:lat="colonia.Ubicacion_Latitud" 
                v-model:lng="colonia.Ubicacion_Longitud" 
                class="w-full h-full"
             />
           </client-only>
           <div class="flex space-x-4 text-sm text-gray-500 absolute -bottom-6">
              <span>Lat: {{ colonia.Ubicacion_Latitud?.toFixed(5) || '---' }}</span>
              <span>Lng: {{ colonia.Ubicacion_Longitud?.toFixed(5) || '---' }}</span>
           </div>
        </div>
      </div>
    </section>

    <!-- Lista de felinos -->
     <section class="bg-white p-6 rounded-lg shadow-md space-y-6">
       <div class="flex justify-between items-center border-b pb-2">
          <h2 class="text-xl font-semibold text-gray-800">🐱 Listado de Felinos</h2>
          <span class="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
            {{ felinos.length }} registrados
          </span>
       </div>
 
       <div class="space-y-6">
         <transition-group name="list" tag="div" class="space-y-6">
           <div v-for="(gato, idx) in felinos" :key="idx" class="bg-gray-50 p-4 rounded-lg border border-gray-200 relative group transition hover:shadow-md">
             
             <div class="absolute top-4 right-4">
               <button @click="removeFelino(idx)" type="button"
                       class="text-gray-400 hover:text-red-500 transition p-1 rounded-full hover:bg-red-50"
                       title="Eliminar felino">
                  <RiDeleteBinLine class="w-5 h-5" />
               </button>
             </div>
 
             <div class="mb-4">
                <h3 class="text-md font-medium text-blue-600">Felino #{{ idx + 1 }}</h3>
             </div>
 
             <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
               <div>
                 <label class="block text-xs font-medium text-gray-500 uppercase mb-1">Sexo</label>
                 <select v-model="gato.Sexo" required class="w-full p-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-blue-500">
                   <option value="">Seleccione</option>
                   <option>Macho</option>
                   <option>Hembra</option>
                   <option>Desconocido</option>
                 </select>
               </div>
               <div>
                 <label class="block text-xs font-medium text-gray-500 uppercase mb-1">Edad Estimada</label>
                 <select v-model="gato.EdadEstimada" required class="w-full p-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-blue-500">
                   <option value="">Seleccione</option>
                   <option>Cachorro</option>
                   <option>Joven</option>
                   <option>Adulto</option>
                   <option>Senior</option>
                 </select>
               </div>
               <div>
                 <label class="block text-xs font-medium text-gray-500 uppercase mb-1">Condición Física</label>
                  <select v-model="gato.CondicionFisica" required class="w-full p-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-blue-500">
                   <option value="">Seleccione</option>
                   <option>Bueno</option>
                   <option>Regular</option>
                   <option>Malo</option>
                 </select>
               </div>
             </div>
 
             <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
               <label class="flex items-center space-x-2 text-sm text-gray-700 bg-white p-2 rounded border cursor-pointer hover:bg-blue-50">
                 <input type="checkbox" v-model="gato.Esterilizado" class="form-checkbox text-blue-600 rounded" />
                 <span>Esterilizado</span>
               </label>
               <label class="flex items-center space-x-2 text-sm text-gray-700 bg-white p-2 rounded border cursor-pointer hover:bg-blue-50">
                 <input type="checkbox" v-model="gato.Vacunado" class="form-checkbox text-blue-600 rounded" />
                 <span>Vacunado</span>
               </label>
             </div>
 
             <div>
               <label class="block text-xs font-medium text-gray-500 uppercase mb-1">Observaciones / Notas</label>
               <textarea v-model="gato.Comentarios" rows="2" placeholder="Detalles de salud, comportamiento, colores..."
                         class="w-full p-2 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-blue-500"></textarea>
             </div>
           </div>
         </transition-group>
       </div>
 
       <button @click="addFelino" type="button"
               class="w-full py-3 border-2 border-dashed border-gray-300 text-gray-500 rounded-lg hover:border-blue-500 hover:text-blue-500 transition font-medium flex justify-center items-center gap-2">
         <RiAddLine class="w-5 h-5" />
         Agregar Nuevo Felino
       </button>
     </section>
 
     <div class="pt-4">
       <button type="submit" :disabled="loading"
               class="w-full py-4 bg-gradient-to-r from-green-600 to-green-700 text-white text-lg font-bold rounded-lg shadow-lg hover:from-green-700 hover:to-green-800 transform hover:-translate-y-0.5 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center">
         <RiSaveLine v-if="!loading" class="w-5 h-5 mr-2" />
         <span v-if="loading" class="animate-spin mr-2">⏳</span>
         {{ loading ? 'Guardando...' : 'Guardar Datos' }}
       </button>
     </div>
  </form>
</template>

<script setup>
import { reactive, ref, defineAsyncComponent } from 'vue'
import { supabase } from '../lib/supabase' // Import centralized client

// Dynamic import for client-side only component (handled by standard import in Vue usually, but safe for SSR context using Astro client:load)
import LocationMap from './LocationMap.vue';

const emit = defineEmits(['saved']);

const loading = ref(false);

// Estado reactivo alineado a DB Docs
const colonia = reactive({
  NombreColonia: '',
  FechaUltimaRevision: new Date().toISOString().split('T')[0], // Default today
  DireccionAproximada: '',
  Ubicacion_Latitud: -34.6037, // Default BA
  Ubicacion_Longitud: -58.3816,
  CantidadGatosEstimada: 0,
  Provincia: 'Buenos Aires', // Default mandated by docs?
})

const felinos = reactive([])

function addFelino() {
  felinos.push({
    Sexo: '',
    EdadEstimada: '',
    CondicionFisica: '',
    Esterilizado: false,
    Vacunado: false,
    Comentarios: ''
  })
}

function removeFelino(i) {
  felinos.splice(i, 1)
}

// function onSubmit handled below
import { 
  RiDeleteBinLine, 
  RiAddLine, 
  RiSaveLine, 
  RiMapPinLine 
} from '@remixicon/vue';

// ... rest of imports

async function onSubmit() {
  loading.value = true;
  try {
    // 1) Inserto colonia
    const { data: colData, error: colErr } = await supabase
      .from('Colonias')
      .insert({
         NombreColonia: colonia.NombreColonia,
         DireccionAproximada: colonia.DireccionAproximada,
         Ubicacion_Latitud: colonia.Ubicacion_Latitud,
         Ubicacion_Longitud: colonia.Ubicacion_Longitud,
         CantidadGatosEstimada: colonia.CantidadGatosEstimada,
         FechaUltimaRevision: colonia.FechaUltimaRevision || new Date().toISOString(),
         Provincia: colonia.Provincia || 'Buenos Aires'
      })
      .select() // Select all or ID
      .single()

    if (colErr) throw colErr

    // Use returned ID - handle various case possibilities if needed, but docs say 'ColoniaID'
    const newColonyId = colData.ColoniaID || colData.id;

    // 2) Inserto felinos
    if (felinos.length > 0) {
        const payload = felinos.map((gato) => ({
            ColoniaID: newColonyId, 
            colonia_id: newColonyId, // Fallback if schema differs
            Sexo: gato.Sexo,
            EdadEstimada: gato.EdadEstimada,
            CondicionFisica: gato.CondicionFisica,
            Esterilizado: gato.Esterilizado,
            Vacunado: gato.Vacunado,
            Comentarios: gato.Comentarios
        }))
        
        const { error: felErr } = await supabase
        .from('Gatos') 
        .insert(payload)
        
        if (felErr) throw felErr
    }

    emit('saved');
    
    // Reset form
    Object.assign(colonia, {
      NombreColonia: '',
      DireccionAproximada: '',
      CantidadGatosEstimada: 0,
    });
    felinos.splice(0, felinos.length);
    
  } catch (err) {
    console.error(err)
    alert('❌ Error al guardar: ' + err.message)
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>

