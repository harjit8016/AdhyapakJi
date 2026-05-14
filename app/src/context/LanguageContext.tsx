import React, { createContext, useContext } from 'react';
import { useLanguageStore } from '../store/languageStore';

interface LanguageContextType {
    lang: string;
    setLang: (lang: string) => void;
    t: (key: string) => string;
}

export const LanguageContext = createContext<LanguageContextType>({
    lang: 'en',
    setLang: () => { },
    t: (key: string) => key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const { lang, setLang, t } = useLanguageStore();

    return (
        <LanguageContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLang() {
    return useContext(LanguageContext);
}
