import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { I18n } from 'i18n-js';

import en from '../locales/en.json';
import hi from '../locales/hi.json';
import pa from '../locales/pa.json';

const translations = { en, hi, pa };
const i18n = new I18n(translations);
i18n.defaultLocale = 'en';
i18n.enableFallback = true;

interface LanguageState {
    lang: string;
    setLang: (lang: string) => void;
    t: (key: string) => string;
}

export const useLanguageStore = create<LanguageState>()(
    persist(
        (set, get) => ({
            lang: 'en',
            setLang: (lang) => {
                i18n.locale = lang;
                set({ lang });
            },
            t: (key: string) => {
                // Force reactivity by using get().lang even if we use i18n
                const currentLang = get().lang;
                return i18n.t(key, { locale: currentLang });
            },
        }),
        {
            name: 'language-storage',
            storage: createJSONStorage(() => AsyncStorage),
            onRehydrateStorage: () => (state) => {
                if (state) {
                    i18n.locale = state.lang;
                }
            },
        }
    )
);

export { i18n };
