```html
<template>
  <div class="font-sans antialiased text-gray-900 bg-white selection:bg-green-100">
    
    <!-- Navigation -->
    <nav class="fixed w-full z-50 transition-all duration-300 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div class="flex items-center gap-2">
           <span class="text-3xl">🐾</span>
           <span class="text-xl font-bold tracking-tight">ColonyTrack</span>
        </div>
        <div class="flex items-center gap-4">
           <button @click="showSighting = true" class="hidden md:flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-orange-500 transition">
              <RiEyeLine class="w-4 h-4" /> Reportar Avistamiento
           </button>
           <button @click="showLogin = true" class="px-5 py-2.5 rounded-full bg-gray-900 text-white font-medium text-sm hover:bg-black transition shadow-lg shadow-gray-200">
             Acceso Organizaciones
           </button>
        </div>
      </div>
    </nav>
    
    <!-- Hero Section -->
    <section class="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
       <div class="absolute inset-0 -z-10">
          <div class="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-green-50 rounded-full blur-3xl opacity-50"></div>
          <div class="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-blue-50 rounded-full blur-3xl opacity-50"></div>
       </div>

       <div class="max-w-7xl mx-auto px-6 text-center">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-bold uppercase tracking-wider mb-6 border border-green-100">
             <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
             Sistema de Gestión v2.0
          </div>
          <h1 class="text-5xl lg:text-7xl font-extrabold tracking-tight text-gray-900 mb-6 leading-tight">
             Cuidamos a quienes <br class="hidden lg:block" />
             <span class="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600">caminan solos.</span>
          </h1>
          <p class="text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
             La plataforma integral para ONGs y rescatistas. Gestiona colonias de gatos, monitorea salud poblacional y coordina estirilizaciones con datos reales.
          </p>
          <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
             <button @click="showLogin = true" class="w-full sm:w-auto px-8 py-4 bg-green-500 text-white rounded-xl font-bold text-lg shadow-xl shadow-green-200 hover:bg-green-600 hover:-translate-y-1 transition transform">
                Comenzar Ahora
             </button>
             <button @click="showSighting = true" class="w-full sm:w-auto px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-xl font-bold text-lg hover:bg-gray-50 transition flex items-center justify-center gap-2">
                <RiEyeLine class="w-5 h-5 text-orange-500" /> Reportar Colonia
             </button>
          </div>
       </div>
    </section>

    <!-- Stats Section -->
    <section id="stats" class="bg-gray-50 py-16 border-y border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div class="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
             <div class="text-4xl font-bold text-blue-600 mb-2">{{ stats.colonies }}+</div>
             <div class="text-gray-500 font-medium uppercase tracking-wide text-sm">Colonias Gestionadas</div>
          </div>
          <div class="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
             <div class="text-4xl font-bold text-purple-600 mb-2">{{ stats.cats }}+</div>
             <div class="text-gray-500 font-medium uppercase tracking-wide text-sm">Gatos Registrados</div>
          </div>
          <div class="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
             <div class="text-4xl font-bold text-green-600 mb-2">{{ stats.sterilized }}%</div>
             <div class="text-gray-500 font-medium uppercase tracking-wide text-sm">Tasa de Esterilización</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="bg-white py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold text-gray-800">Herramientas para Rescatistas</h2>
          <p class="text-gray-500 mt-2 max-w-2xl mx-auto">Todo lo que necesitas para llevar el control de tus colonias en un solo lugar.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
           <!-- Feature 1 -->
           <div class="group">
              <div class="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300 shadow-sm">
                 <RiMap2Line class="w-8 h-8" />
              </div>
              <h3 class="text-xl font-bold text-gray-800 mb-3">Mapeo Interactivo</h3>
              <p class="text-gray-600">Visualiza la ubicación exacta de cada colonia. Identifica zonas críticas y planifica rutas de alimentación de manera eficiente.</p>
           </div>
           <!-- Feature 2 -->
           <div class="group">
              <div class="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300 shadow-sm">
                 <RiSyringeLine class="w-8 h-8" />
              </div>
              <h3 class="text-xl font-bold text-gray-800 mb-3">Seguimiento de Salud</h3>
              <p class="text-gray-600">Registra esterilizaciones, vacunaciones y condiciones médicas individuales de cada gato para un control sanitario efectivo.</p>
           </div>
           <!-- Feature 3 -->
           <div class="group">
              <div class="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300 shadow-sm">
                 <RiBarChartBoxLine class="w-8 h-8" />
              </div>
              <h3 class="text-xl font-bold text-gray-800 mb-3">Reportes y Datos</h3>
              <p class="text-gray-600">Genera estadísticas automáticas para presentar a autoridades o donantes. Visualiza el impacto de tu trabajo en tiempo real.</p>
           </div>
        </div>
      </div>
    </section>
     <!-- Data Visualization Section -->
     <section class="bg-gray-900 py-24 relative overflow-hidden">
        <!-- Background Glow -->
        <div class="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-green-500/10 rounded-full blur-[120px]"></div>
        </div>

        <div class="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row gap-12 items-center">
            <div class="md:w-1/2 space-y-6">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-900/30 text-green-400 text-xs font-bold uppercase tracking-wider border border-green-800">
                    <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Data en Tiempo Real
                </div>
                <h2 class="text-3xl md:text-5xl font-extrabold text-white leading-tight">
                    Visualiza el impacto <br />
                    <span class="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">donde más importa.</span>
                </h2>
                <p class="text-gray-400 text-lg leading-relaxed">
                    Nuestro mapa de densidad poblacional ayuda a identificar zonas críticas, optimizar recursos y dirigir campañas de esterilización con precisión quirúrgica.
                </p>
                
                <div class="grid grid-cols-2 gap-6 pt-4">
                    <div>
                        <div class="text-3xl font-bold text-white mb-1">{{ stats.colonies }}+</div>
                        <div class="text-gray-500 text-sm uppercase tracking-wide font-medium">Puntos Calientes</div>
                    </div>
                    <div>
                        <div class="text-3xl font-bold text-white mb-1">24/7</div>
                        <div class="text-gray-500 text-sm uppercase tracking-wide font-medium">Monitoreo Activo</div>
                    </div>
                </div>
            </div>

            <div class="md:w-1/2 w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden border border-gray-800 shadow-2xl relative group">
                <DensityMap v-if="mounted" :colonies="allColonies" />
                
                <!-- Overlay Gradient -->
                <div class="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60 pointer-events-none"></div>
            </div>
        </div>
     </section>

     <!-- Footer -->
    <footer class="bg-gray-100 py-12 border-t border-gray-200 mt-auto">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
         <div class="flex items-center justify-center gap-2 mb-4 text-gray-400">
             <RiPauseCircleLine class="w-6 h-6" />
             <span class="text-lg font-bold">Felinos</span>
         </div>
         <p class="text-gray-500 text-sm">© {{ new Date().getFullYear() }} Plataforma de Gestión de Colonias. Todos los derechos reservados.</p>
      </div>
    </footer>

    <!-- Login Modal -->
    <transition name="fade">
      <div v-if="showLogin" class="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative animate-scale-up">
           <button @click="showLogin = false" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
             <RiCloseLine class="w-6 h-6" />
           </button>
           
           <div class="text-center mb-8">
             <h2 class="text-2xl font-bold text-gray-800">Bienvenido</h2>
             <p class="text-gray-500 text-sm mt-1">Ingresa a tu cuenta para gestionar colonias</p>
           </div>

           <form @submit.prevent="handleLogin" class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input v-model="email" type="email" required class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="tu@email.com" />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
                <input v-model="password" type="password" class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="••••••••" />
              </div>

              <div class="flex items-center justify-between text-sm">
                  <label class="flex items-center gap-2 text-gray-600 cursor-pointer select-none">
                      <input type="checkbox" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                      Recordarme
                  </label>
                  <a href="#" class="text-blue-600 hover:text-blue-700 font-medium">¿Olvidaste tu contraseña?</a>
              </div>
              
              <button type="submit" :disabled="authStore.loading" class="w-full py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition shadow-lg disabled:opacity-50">
                {{ authStore.loading ? 'Verificando...' : 'Iniciar Sesión' }}
              </button>
           </form>
           
           <div class="mt-6 border-t pt-6 text-center">
             <p class="text-xs text-gray-400">¿No tienes cuenta? Contacta al administrador.</p>
           </div>
        </div>
      </div>
    </transition>

    <SightingModal v-if="showSighting" @close="showSighting = false" />
  </div>
</template>

<script setup>
import { ref, onMounted, defineAsyncComponent } from 'vue';
import { setActivePinia } from 'pinia'; // Pinia Fix
import { pinia } from '../lib/pinia';   // Shared Pinia Instance
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';
import SightingModal from './SightingModal.vue';
import { 
  RiPauseCircleLine, 
  RiLoginCircleLine, 
  RiMapPinLine, 
  RiMap2Line, 
  RiSyringeLine, 
  RiBarChartBoxLine,
  RiCloseLine,
  RiEyeLine
} from '@remixicon/vue';

// Initialize Pinia for this Island
setActivePinia(pinia);

const DensityMap = defineAsyncComponent(() => import('./DensityMap.vue'));

const showLogin = ref(false);
const showSighting = ref(false);
const email = ref('');
const authStore = useAuthStore();
// Mock stats for landing page content
const stats = ref({ colonies: 12, cats: 85, sterilized: 45 });
const allColonies = ref([]);
const mounted = ref(false);

async function fetchStats() {
    // Attempt to fetch real stats for landing page "wow" factor
    // Use 'colonias' (lowercase)
    const { data: cols, count: colCount } = await supabase.from('colonias').select('*', { count: 'exact' });
    
    if (cols) {
        allColonies.value = cols;
        stats.value.colonies = cols.length;
        // Calculate total cats
        stats.value.cats = cols.reduce((acc, c) => acc + (c.cantidad_gatos_estimada || 0), 0);
    }
}

const password = ref('');

async function handleLogin() {
  // Test Mode Bypass
  if (email.value === 'test@test.com' && !password.value) {
      localStorage.setItem('felinos_dev_auth', 'true');
      window.location.href = '/dashboard';
      return;
  }

  const { error } = await authStore.signIn(email.value, password.value);
  
  if (error) {
    alert('Error de inicio de sesión: ' + (error.message || 'Credenciales inválidas'));
  } else {
    if (!password.value) {
         alert('¡Enlace de acceso enviado! Revisa tu email.');
    } else {
         // Password login successful, redirect handled by auth state change or manually
         window.location.href = '/dashboard';
    }
    showLogin.value = false;
  }
}

onMounted(() => {
    mounted.value = true;
    fetchStats();
    authStore.initialize();
});
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.animate-scale-up {
    animation: scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes scaleUp {
    from {
        opacity: 0;
        transform: scale(0.95);
    }
    to {
        opacity: 1;
        transform: scale(1);
    }
}
</style>
