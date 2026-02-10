<template>
  <div class="flex h-screen bg-gray-50 font-sans text-gray-800">
    <!-- Sidebar -->
    <aside class="w-80 bg-white border-r border-gray-200 flex flex-col z-20 shadow-sm relative">
      <!-- Header -->
      <div class="px-6 py-6">
        <div class="flex items-center gap-3">
           <div class="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-green-200">
              <RiBearSmileLine class="w-6 h-6" />
           </div>
           <div>
             <h1 class="text-xl font-extrabold text-gray-900 tracking-tight leading-none">ColonyTrack</h1>
             <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Management System</span>
           </div>
        </div>
      </div>

      <!-- Primary Action -->
      <div class="px-6 pb-2">
        <button @click="showModal = true" 
                class="w-full py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl shadow-lg shadow-green-200 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 font-bold text-sm">
           <RiMapPinAddLine class="w-5 h-5" /> Register New Colony
        </button>
      </div>

      <!-- Search -->
      <div class="px-6 py-2">
        <div class="relative">
          <RiSearchLine class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input type="text" placeholder="Search colonies..." 
                 v-model="searchQuery"
                 class="w-full pl-9 pr-4 py-2.5 bg-gray-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-green-500 transition placeholder-gray-400 font-medium" />
        </div>
      </div>

      <!-- List Header -->
      <div class="px-6 pt-4 pb-2 flex justify-between items-end">
         <h3 class="text-xs font-bold text-gray-400 uppercase tracking-wider">Recent Colonies</h3>
         <button class="text-xs font-bold text-green-600 hover:text-green-700">View All</button>
      </div>

      <!-- Colony List -->
      <div class="flex-1 overflow-y-auto px-6 space-y-3 pb-4">
        <div v-if="store.loading" class="space-y-3">
             <div v-for="i in 3" :key="i" class="h-16 bg-gray-100 rounded-xl animate-pulse"></div>
        </div>
        <div v-else-if="filteredColonies.length === 0" class="text-center py-8 text-gray-400 text-sm">
           No found.
        </div>
        
        <ul v-else class="space-y-3">
          <li v-for="col in filteredColonies" :key="col.id" 
              class="flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-xl hover:border-green-200 hover:shadow-md transition cursor-pointer group"
              @click="focusColony(col)">
            <!-- Placeholder Image: Using seeded random gradient or cat avatar logic -->
            <img :src="`https://ui-avatars.com/api/?name=${col.nombre}&background=random&color=fff&size=48&font-size=0.4`" 
                 class="w-12 h-12 rounded-lg object-cover shadow-sm" alt="Colony" />
            
            <div class="flex-1 min-w-0">
              <h4 class="text-sm font-bold text-gray-800 truncate group-hover:text-green-600 transition">{{ col.nombre }}</h4>
              <div class="flex items-center gap-2 mt-0.5">
                  <span class="w-2 h-2 rounded-full bg-green-500"></span>
                  <p class="text-xs text-gray-500 font-medium">{{ col.cantidad_gatos_estimada || 0 }} Cats • Stable</p>
              </div>
            </div>
          </li>
        </ul>
      </div>

      <!-- User Profile (Bottom) -->
      <div class="border-t border-gray-200 p-4 bg-white">
         <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-gray-200 overflow-hidden border-2 border-white shadow-sm">
                <!-- Fallback user avatar -->
                <img :src="`https://ui-avatars.com/api/?name=${authStore.user?.email || 'User'}&background=0D8ABC&color=fff`" 
                     class="w-full h-full object-cover" />
            </div>
            <div class="flex-1 min-w-0">
                <p class="text-sm font-bold text-gray-900 truncate">{{ authStore.user?.email?.split('@')[0] || 'Admin' }}</p>
                <p class="text-xs text-gray-400 truncate">Administrator</p>
            </div>
            <button @click="handleLogout" class="text-gray-400 hover:text-red-500 p-2 rounded-lg hover:bg-red-50 transition" title="Logout">
               <RiLogoutBoxRLine class="w-5 h-5" />
            </button>
         </div>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 flex flex-col relative h-full overflow-hidden">
        
      <!-- Top Bar (Stats) -->
      <div class="bg-white border-b border-gray-200 h-20 px-8 flex items-center justify-between z-10 shadow-sm relative">
         <div class="flex items-center gap-8">
             <!-- Stat 1 -->
             <div class="flex items-center gap-3">
                 <div class="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                    <RiMap2Line class="w-5 h-5" />
                 </div>
                 <div>
                    <div class="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Total Colonies</div>
                    <div class="flex items-baseline gap-2">
                        <span class="text-2xl font-extrabold text-gray-900 leading-none">{{ store.totalColonies }}</span>
                        <!-- Mock Trend -->
                        <span class="text-xs font-bold text-green-500">+2</span>
                    </div>
                 </div>
             </div>
             <!-- Divider -->
             <div class="h-8 w-px bg-gray-100"></div>
             <!-- Stat 2 -->
             <div class="flex items-center gap-3">
                 <div class="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                    <RiUserHeartLine class="w-5 h-5" />
                 </div>
                 <div>
                    <div class="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Total Cats</div>
                     <div class="flex items-baseline gap-2">
                        <span class="text-2xl font-extrabold text-gray-900 leading-none">{{ store.totalCats }}</span>
                         <span class="text-xs font-bold text-green-500">+14</span>
                    </div>
                 </div>
             </div>
             <!-- Divider -->
             <div class="h-8 w-px bg-gray-100"></div>
             <!-- Stat 3 -->
             <div class="flex items-center gap-3">
                 <div class="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
                    <RiSyringeLine class="w-5 h-5" />
                 </div>
                 <div>
                    <div class="text-[10px] uppercase font-bold text-gray-400 tracking-wider">% Sterilized</div>
                     <div class="flex items-baseline gap-2">
                        <span class="text-2xl font-extrabold text-gray-900 leading-none">{{ store.sterilizedPct }}%</span>
                        <span class="text-xs text-gray-400 font-medium">Target 90%</span>
                    </div>
                 </div>
             </div>
         </div>

         <div class="flex items-center gap-3">
             <button class="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition flex items-center gap-2 shadow-sm">
                 <RiFilter3Line class="w-4 h-4" /> Filters
             </button>
             <button class="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-bold hover:bg-gray-800 transition flex items-center gap-2 shadow-lg shadow-gray-200">
                 <RiDownloadLine class="w-4 h-4" /> Export Report
             </button>
         </div>
      </div>

      <!-- Map Container -->
      <div class="flex-1 w-full h-full z-0 relative bg-blue-50">
          <LocationMap 
            :lat="mapCenter.lat"
            :lng="mapCenter.lng"
            :zoom="mapZoom"
            :markers="mapMarkers" 
            :viewMode="true" 
            class="h-full w-full"
            @marker-click="onMarkerClick"
          />

          <!-- Map Legend (Bottom Left) -->
          <div class="absolute bottom-8 left-8 bg-white p-4 rounded-xl shadow-xl border border-gray-100 w-48 z-[400]">
               <h4 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Map Legend</h4>
               <div class="space-y-2">
                   <div class="flex items-center gap-2">
                       <span class="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                       <span class="text-xs font-bold text-gray-600">Fully Managed</span>
                   </div>
                   <div class="flex items-center gap-2">
                       <span class="w-2.5 h-2.5 rounded-full bg-orange-500"></span>
                       <span class="text-xs font-bold text-gray-600">Needs Attention</span>
                   </div>
                   <div class="flex items-center gap-2">
                       <span class="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                       <span class="text-xs font-bold text-gray-600">In Survey</span>
                   </div>
               </div>
          </div>
          
          <!-- System Status Bar -->
           <div class="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur text-[10px] text-gray-400 py-1 px-4 flex justify-between border-t border-gray-200 z-10">
              <div class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  System status: <span class="text-green-600 font-bold">Live Data</span>
              </div>
              <div class="flex gap-4">
                  <span>Documentation</span>
                  <span>v2.4.0-stable</span>
              </div>
           </div>
      </div>
    </main>

    <!-- Right Sidebar (Colony Details) -->
    <transition name="slide-right">
      <aside v-if="selectedColony" class="w-96 bg-white border-l border-gray-200 z-30 shadow-xl flex flex-col absolute right-0 top-0 bottom-0 h-full">
         
         <!-- Header: Title + Actions -->
         <div class="h-20 border-b border-gray-100 flex items-center justify-between px-6 bg-white">
             <div>
                 <h2 class="text-xl font-extrabold text-gray-900 leading-tight">{{ selectedColony.nombre }}</h2>
                 <p class="text-xs text-gray-400 font-medium">ID: {{ selectedColony.id }}</p>
             </div>
             <div class="flex items-center gap-1">
                 <button class="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="Edit Details">
                     <RiEditLine class="w-5 h-5" />
                 </button>
                 <button @click="selectedColony = null" class="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition">
                     <RiCloseLine class="w-5 h-5" />
                 </button>
             </div>
         </div>
         
         <!-- Fixed Content (Stats, Info) -->
         <div class="p-6 pb-0 space-y-6 flex-shrink-0">
             
             <!-- Quick Stats -->
             <div class="grid grid-cols-2 gap-4">
                 <div class="p-4 bg-green-50 rounded-xl border border-green-100 text-center">
                     <div class="text-2xl font-extrabold text-green-600">{{ selectedColony.cantidad_gatos_estimada || 0 }}</div>
                     <div class="text-xs font-bold text-green-800 uppercase tracking-wide">Cats</div>
                 </div>
                 <div class="p-4 bg-blue-50 rounded-xl border border-blue-100 text-center">
                     <div class="text-2xl font-extrabold text-blue-600">Stable</div>
                     <div class="text-xs font-bold text-blue-800 uppercase tracking-wide">Status</div>
                 </div>
             </div>

             <!-- Info List -->
             <div class="space-y-4">
                 <div class="flex flex-col gap-1">
                     <span class="text-xs font-bold text-gray-400 uppercase tracking-wider">Address</span>
                     <div class="flex items-center justify-between gap-2 text-sm font-medium text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-100">
                         <div class="flex items-center gap-2 truncate">
                             <RiMapPin2Line class="w-4 h-4 text-gray-400 shrink-0" />
                             <span class="truncate">{{ selectedColony.direccion || 'No address registered' }}</span>
                         </div>
                         <a :href="`https://www.google.com/maps/search/?api=1&query=${selectedColony.latitud},${selectedColony.longitud}`" 
                            target="_blank"
                            class="p-1.5 bg-white border border-gray-200 rounded-md text-gray-500 hover:text-blue-600 hover:border-blue-200 transition shadow-sm"
                            title="Open in Google Maps">
                            <RiExternalLinkLine class="w-4 h-4" />
                         </a>
                     </div>
                 </div>
                 <!-- Actions -->
             <div class="pt-4 border-t border-gray-100 flex gap-3">
                 <button class="flex-1 py-2.5 bg-gray-900 text-white rounded-xl font-bold text-sm shadow-lg shadow-gray-200 hover:bg-gray-800 transition">
                     Edit Details
                 </button>
                 <button class="flex-1 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl font-bold text-sm hover:bg-gray-50 transition">
                     View Reports
                 </button>
             </div>
         </div>
         
         <!-- Separator/Title for Scrollable Area -->
         <div class="pt-2 border-b border-gray-100 pb-2">
            <h4 class="text-xs font-bold text-gray-400 uppercase tracking-wider">Colony Members</h4>
         </div>
         </div>

         <!-- Scrollable Members List -->
         <div class="flex-1 overflow-y-auto px-6 py-4 space-y-3">
            <div v-if="store.currentColonyCats.length === 0" class="text-center py-6 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                <p class="text-sm text-gray-400">No cats registered yet.</p>
            </div>

            <div v-else v-for="cat in store.currentColonyCats" :key="cat.id" 
                 class="flex items-center gap-3 p-3 bg-white hover:bg-gray-50 rounded-xl border border-gray-100 transition shadow-sm">
                <div class="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 overflow-hidden shrink-0">
                     <img :src="`https://ui-avatars.com/api/?name=${cat.name}&background=random&color=fff&size=40&font-size=0.4`" class="w-full h-full object-cover">
                </div>
                <div class="flex-1 min-w-0">
                    <div class="flex justify-between items-start">
                        <span class="font-bold text-gray-800 text-sm truncate">{{ cat.name }}</span>
                        <span v-if="cat.sterilized" class="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-bold">Sterilized</span>
                    </div>
                    <p class="text-xs text-gray-500 mt-0.5">{{ cat.color }} • {{ cat.age }}y • {{ cat.weight }}kg</p>
                </div>
            </div>
         </div>

      </aside>
    </transition>

    <!-- Sighting Details Sidebar -->
    <transition name="slide-right">
      <aside v-if="selectedSighting" class="w-96 bg-white border-l border-gray-200 z-30 shadow-xl flex flex-col absolute right-0 top-0 bottom-0 h-full">
         <div class="h-20 border-b border-gray-100 flex items-center justify-between px-6 bg-orange-50">
             <div>
                 <h3 class="font-bold text-orange-900 flex items-center gap-2">
                    <span class="w-2 h-2 rounded-full bg-orange-500"></span> Sighting Report
                 </h3>
                 <p class="text-xs text-orange-700/60 font-medium">Review & Convert</p>
             </div>
             <button @click="selectedSighting = null" class="p-2 hover:bg-orange-100 rounded-lg text-orange-600 transition">
                 <RiCloseLine class="w-5 h-5" />
             </button>
         </div>

         <div class="flex-1 overflow-y-auto p-6 space-y-6">
             <!-- Header Info -->
             <div>
                 <h2 class="text-xl font-extrabold text-gray-900 leading-tight mb-2">{{ selectedSighting.title }}</h2>
                 <div class="flex items-center gap-2 text-sm text-gray-500">
                     <RiCalendarLine class="w-4 h-4" /> {{ selectedSighting.date }}
                 </div>
             </div>

             <!-- Info Card -->
             <div class="p-4 bg-gray-50 rounded-xl border border-gray-100 space-y-3">
                 <div>
                     <span class="text-xs font-bold text-gray-400 uppercase tracking-wider">Reported By</span>
                     <p class="text-sm font-medium text-gray-800">{{ selectedSighting.reportedBy }}</p>
                 </div>
                 <div>
                     <span class="text-xs font-bold text-gray-400 uppercase tracking-wider">Description</span>
                     <p class="text-sm text-gray-600 leading-relaxed">{{ selectedSighting.description }}</p>
                 </div>
             </div>

             <div class="p-4 bg-blue-50 rounded-xl border border-blue-100 flex gap-3 items-start">
                 <RiInformationLine class="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                 <p class="text-xs text-blue-700 leading-relaxed">
                     Converting this sighting will create a new colony at this location and automatically resolve other sightings within a <strong>1km radius</strong>.
                 </p>
             </div>
             
             <!-- Actions -->
             <div class="pt-4 mt-auto">
                 <button @click="startConversion(selectedSighting)" 
                         class="w-full py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl shadow-lg shadow-green-200 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 font-bold text-sm">
                    <RiCommunityLine class="w-5 h-5" /> Create Colony & Resolve
                 </button>
                 <button @click="selectedSighting = null" class="w-full mt-3 py-3 text-red-500 font-bold text-sm hover:bg-red-50 rounded-xl transition">
                     Reject Report
                 </button>
             </div>
         </div>
      </aside>
    </transition>

     <!-- Modal for New Colony (Wizard) -->
     <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity">
       <div class="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col relative animate-fade-in-up">
         <div class="flex justify-between items-center p-5 border-b border-gray-100 bg-white">
             <h2 class="text-xl font-extrabold text-gray-800 flex items-center gap-2">
                  <RiMapPinAddLine class="w-6 h-6 text-green-500" />
                  {{ sightingToConvert ? 'Convert Sighting to Colony' : 'Register New Colony' }}
             </h2>
             <button @click="closeModal" class="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition">
               <RiCloseLine class="w-6 h-6" />
             </button>
         </div>
         <div class="flex-1 overflow-y-auto p-0 bg-gray-50">
              <ColonyWizard :initial-data="sightingToConvert ? sightingToConvertData : {}" @saved="onColonySaved" />
         </div>
       </div>
     </div>
   </div>
 </template>

 <script setup>
 import { ref, reactive, onMounted, computed, defineAsyncComponent } from 'vue';
 import { pinia } from '../lib/pinia';
 import { useColonyStore } from '../stores/colonyStore';
 import { useAuthStore } from '../stores/authStore';
 import { supabase } from '../lib/supabase';
 import ColonyWizard from './ColonyWizard.vue';
 import { 
   RiBearSmileLine,
   RiMapPinAddLine,
   RiSearchLine,
   RiMap2Line, 
   RiCommunityLine, 
   RiUserHeartLine, 
   RiSyringeLine, 
   RiCloseLine,
   RiLogoutBoxRLine,
   RiFilter3Line,
   RiDownloadLine,
   RiMapPin2Line,
   RiEditLine,
   RiExternalLinkLine,
   RiCalendarLine,
   RiInformationLine
 } from '@remixicon/vue';
 
 // Async import map
 const LocationMap = defineAsyncComponent(() => import('./LocationMap.vue'));
 
 const showModal = ref(false);
 const selectedColony = ref(null);
 const selectedSighting = ref(null);
 const sightingToConvert = ref(null); // The raw sighting object
 
 const mapCenter = reactive({ lat: -34.6037, lng: -58.3816 });
 const mapZoom = ref(12);
 const searchQuery = ref('');
 
 // Hack for Astro Vue Islands: We must ensure Pinia is active.
 import { createPinia, setActivePinia } from 'pinia';
 import piniaPluginPersistedstate from 'pinia-plugin-persistedstate';
 
 const piniaInstance = createPinia();
 piniaInstance.use(piniaPluginPersistedstate);
 setActivePinia(piniaInstance);
 
 const store = useColonyStore();
 const authStore = useAuthStore();
 
 // Auth Guard & User Info
 onMounted(async () => {
   await authStore.initialize();
   const devAuth = localStorage.getItem('felinos_dev_auth');
   
   if (!authStore.user && devAuth !== 'true') {
       window.location.href = '/'; 
   } else {
       store.fetchColonias();
       store.fetchSightings();
   }
 });
 
 async function handleLogout() {
   localStorage.removeItem('felinos_dev_auth'); 
   await authStore.signOut();
 }
 
 const filteredColonies = computed(() => {
     if (!searchQuery.value) return store.colonies; // Display all colonies if no search query
     return store.colonies.filter(col => 
         col.nombre.toLowerCase().includes(searchQuery.value.toLowerCase())
     );
 });
 
 const mapMarkers = computed(() => {
   const colonyMarkers = store.colonies
     .filter(c => c.latitud && c.longitud)
     .map(c => ({
       lat: c.latitud,
       lng: c.longitud,
       title: c.nombre,
       id: c.id,
       type: 'colony' // Explicit type
     }));
     
   const sightingMarkers = store.sightings.map(s => ({
       lat: s.lat,
       lng: s.lng,
       title: s.title,
       id: s.id,
       type: 'sighting'
   }));
   
   return [...colonyMarkers, ...sightingMarkers];
 });
 
 const sightingToConvertData = computed(() => {
     if (!sightingToConvert.value) return {};
      return {
          latitud: sightingToConvert.value.lat,
          longitud: sightingToConvert.value.lng,
          nombre: 'Colony at ' + sightingToConvert.value.title,
          direccion: '' // Let reverse geocoding handle it or user input
      };
 });
 
 function focusColony(col) {
   selectedSighting.value = null; // Close sighting sidebar
   selectedColony.value = col;
   
   // Fetch cats for this colony
   store.fetchCatsByColony(col.id);

   if (col.latitud && col.longitud) {
     mapCenter.lat = col.latitud;
     mapCenter.lng = col.longitud;
     // Increased zoom level as requested
     mapZoom.value = 18;
   }
 }
 
 function focusSighting(sighting) {
     selectedColony.value = null; // Close colony sidebar
     selectedSighting.value = sighting;
     
     mapCenter.lat = sighting.lat;
     mapCenter.lng = sighting.lng;
     mapZoom.value = 18;
 }
 
 function onMarkerClick(markerData) {
   if (markerData.type === 'sighting') {
       const sighting = store.sightings.find(s => s.id === markerData.id);
       if (sighting) focusSighting(sighting);
   } else {
       const col = store.colonies.find(c => c.id === markerData.id);
       if (col) focusColony(col);
   }
 }
 
 function startConversion(sighting) {
     sightingToConvert.value = sighting;
     showModal.value = true;
 }
 
 function closeModal() {
     showModal.value = false;
     sightingToConvert.value = null;
 }
 
 function onColonySaved() {
     showModal.value = false;
     sightingToConvert.value = null;
     selectedSighting.value = null; // Close sidebar
     store.fetchColonias(); // Refresh data
     // Note: Sightings cleanup happens in store based on new colony location
 }
 
 </script>
 
 <style scoped>
 .animate-fade-in-up {
     animation: fadeInUp 0.3s ease-out;
 }
 @keyframes fadeInUp {
     from {
         opacity: 0;
         transform: translateY(20px);
     }
     to {
         opacity: 1;
         transform: translateY(0);
     }
 }
 
 /* Slide Right Transition */
 .slide-right-enter-active,
 .slide-right-leave-active {
   transition: transform 0.3s ease;
 }
 
 .slide-right-enter-from,
 .slide-right-leave-to {
   transform: translateX(100%);
 }
 </style>
