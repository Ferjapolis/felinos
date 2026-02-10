import { defineStore } from 'pinia';
import { supabase } from '../lib/supabase';
import { ref } from 'vue';

export const useAuthStore = defineStore('auth', () => {
    const user = ref(null);
    const session = ref(null);
    const loading = ref(false);

    async function initialize() {
        loading.value = true;
        const { data } = await supabase.auth.getSession();
        session.value = data.session;
        user.value = data.session?.user || null;

        supabase.auth.onAuthStateChange((_event: any, _session: any) => {
            session.value = _session;
            user.value = _session?.user || null;
        });
        loading.value = false;
    }

    async function signIn(email: string, password?: string) {
        loading.value = true;
        try {
            if (password) {
                // Email + Password Auth
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password
                });
                if (error) throw error;
            } else {
                // Magic Link Fallback (if user leaves password empty? or separate flow)
                const { error } = await supabase.auth.signInWithOtp({
                    email,
                    options: {
                        emailRedirectTo: window.location.origin + '/dashboard'
                    }
                });
                if (error) throw error;
            }
            return { error: null };
        } catch (error: any) {
            return { error };
        } finally {
            loading.value = false;
        }
    }

    async function signOut() {
        loading.value = true;
        await supabase.auth.signOut();
        user.value = null;
        session.value = null;
        loading.value = false;
        window.location.href = '/';
    }

    return {
        user,
        session,
        loading,
        initialize,
        signIn,
        signOut
    };
}, {
    persist: true
});
