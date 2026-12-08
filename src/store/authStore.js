import { create } from 'zustand';
import { supabase } from '@/services/supabase';
import { usePlayerStore } from '@/store/playerStore';

function mapUser(user) {
  return user ? { id: user.id, name: user.user_metadata?.name || user.email?.split('@')[0] || 'Listener', email: user.email || '' } : null;
}

export const useAuthStore = create((set) => ({
  user: null,
  loading: true,
  setUser: (user) => set({ user: mapUser(user), loading: false }),
  signIn: async ({ email, password }) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim().toLowerCase(), password });
    if (error) throw error;
    set({ user: mapUser(data.user), loading: false });
    return data;
  },
  signUp: async ({ name, email, password }) => {
    const { data, error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(), password,
      options: { data: { name: name.trim() } },
    });
    if (error) throw error;
    if (data.user && data.session) set({ user: mapUser(data.user), loading: false });
    return data;
  },
  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    usePlayerStore.getState().stop();
    set({ user: null, loading: false });
  },
}));
