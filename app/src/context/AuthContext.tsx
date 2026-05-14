import React, { createContext, useContext } from 'react';
import { useAuthStore } from '../store/authStore';

interface AuthContextType {
    role: string | null;
    toggleRole: () => void;
    loginAs: (role: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
    role: null,
    toggleRole: () => { },
    loginAs: () => { },
    logout: () => { }
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const { role, toggleRole, loginAs, logout } = useAuthStore();

    return (
        <AuthContext.Provider value={{ role, toggleRole, loginAs, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
