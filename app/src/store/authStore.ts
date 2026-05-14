import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthState {
    role: string | null;
    loginAs: (role: string) => void;
    logout: () => void;
    toggleRole: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            role: null,
            loginAs: (role) => set({ role }),
            logout: () => set({ role: null }),
            toggleRole: () => set((state) => ({
                role: state.role === 'parent' ? 'teacher' : 'parent'
            })),
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
