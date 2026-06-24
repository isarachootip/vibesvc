'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { translations, Lang, Translations } from '@/i18n/translations';

interface LanguageContextType {
    lang: Lang;
    setLang: (lang: Lang) => void;
    toggleLang: () => void;
    t: Translations;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

const COOKIE_KEY = 'svc_lang';

function getLangFromCookie(): Lang {
    if (typeof document === 'undefined') return 'th';
    const match = document.cookie.match(new RegExp(`(^| )${COOKIE_KEY}=([^;]+)`));
    const val = match?.[2];
    return val === 'en' ? 'en' : 'th';
}

function setLangCookie(lang: Lang) {
    document.cookie = `${COOKIE_KEY}=${lang}; path=/; max-age=${60 * 60 * 24 * 365}`;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [lang, setLangState] = useState<Lang>('th');

    useEffect(() => {
        setLangState(getLangFromCookie());
    }, []);

    const setLang = useCallback((newLang: Lang) => {
        setLangState(newLang);
        setLangCookie(newLang);
    }, []);

    const toggleLang = useCallback(() => {
        setLang(lang === 'th' ? 'en' : 'th');
    }, [lang, setLang]);

    const t = translations[lang];

    return (
        <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
    return ctx;
}
