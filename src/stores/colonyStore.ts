import { defineStore } from 'pinia';
import { supabase } from '../lib/supabase';

// Define Interfaces
interface Colony {
    id: number;
    nombre: string;
    cantidad_gatos_estimada: number;
    latitud: number;
    longitud: number;
    sterilized_pct: number;
    direccion: string;
}

interface Sighting {
    id: string;
    lat: number;
    lng: number;
    title: string;
    reportedBy: string;
    date: string;
    description: string;
}

interface Cat {
    id: number;
    name: string;
    age: number;
    color: string;
    sterilized: boolean;
    weight: string;
}

export const useColonyStore = defineStore('colonies', {
    state: () => ({
        colonies: [] as Colony[],
        sightings: [] as Sighting[], // Store reported sightings
        currentColonyCats: [] as Cat[], // Store cats for the selected colony
        loading: false,
        error: null as string | null,
    }),
    getters: {
        totalColonies: (state) => state.colonies.length,
        totalCats: (state) => state.colonies.reduce((acc: any, col: any) => acc + (col.cantidad_gatos_estimada || 0), 0),
        sterilizedPct: (state) => {
            if (state.colonies.length === 0) return 0;
            const total = state.colonies.length;
            const avg = state.colonies.reduce((acc: any, col: any) => acc + (col.sterilized_pct || 0), 0) / total;
            return Math.round(avg);
        },
        recentColonies: (state) => {
            return [...state.colonies].sort((a: any, b: any) => (b.id || 0) - (a.id || 0)).slice(0, 5);
        },
    },
    actions: {
        async fetchColonias() {
            this.loading = true;
            this.error = null;
            try {
                const { data, error } = await supabase
                    .from('colonias')
                    .select('*')
                    .order('id', { ascending: false });

                if (error) throw error;

                this.colonies = data || [];
            } catch (err: any) {
                console.error('Error fetching colonies:', err);
                this.error = err.message;
            } finally {
                this.loading = false;
            }
        },
        async fetchSightings() {
            // TODO: Implement real sightings fetch from DB when table is ready
            this.sightings = [];
        },
        async fetchCatsByColony(colonyId: number) {
            this.loading = true;
            this.currentColonyCats = [];
            try {
                const { data, error } = await supabase
                    .from('gatos')
                    .select('*')
                    .eq('colonia_id', colonyId);

                if (error) throw error;

                this.currentColonyCats = (data || []).map((cat: any) => ({
                    id: cat.id,
                    name: cat.nombre,
                    age: typeof cat.edad_estimada === 'number' ? cat.edad_estimada : 0,
                    color: cat.color_pelaje || 'Unknown',
                    sterilized: cat.esterilizado,
                    weight: 'N/A'
                }));
            } catch (err) {
                console.error("Error fetching cats:", err);
            } finally {
                this.loading = false;
            }
        },
        async addColony(colonyData: any) {
            console.log("Colony added via Wizard. Refreshing list...", colonyData);
            await this.fetchColonias();
        }
    },
    persist: true,
});
