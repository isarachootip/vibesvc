'use client';

import Link from "next/link";
import { Wrench } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "./ui-components";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

function useSession() {
    const [user, setUser] = useState<any>(null);
    useEffect(() => {
        fetch('/api/me')
            .then(r => r.ok ? r.json() : null)
            .then(d => setUser(d?.user || null))
            .catch(() => {});
    }, []);
    return user;
}

export function Navbar() {
    const { lang, toggleLang, t } = useLanguage();
    const user = useSession();
    const role = user?.role;
    const router = useRouter();

    const handleLogout = async () => {
        await fetch('/api/logout', { method: 'POST' });
        router.push('/login');
        router.refresh();
    };

    return (
        <nav className="sticky top-0 z-50 glass">
            <div className="flex h-16 items-center px-4 container mx-auto justify-between">
                <div className="flex items-center gap-8">
                    <Link href="/" className="flex items-center gap-2 font-bold text-xl group">
                        <div className="bg-blue-600 p-1.5 rounded text-white group-hover:bg-blue-700 transition-colors">
                            <Wrench size={18} />
                        </div>
                        <span className="text-slate-900 tracking-tight">ServiceCenter</span>
                    </Link>
                    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
                        {(!role || role === 'ADMIN') && (
                            <Link href="/dashboard" className="hover:text-blue-600 transition-colors">{t.nav.dashboard}</Link>
                        )}
                        {(!role || role === 'CS' || role === 'ADMIN') && (
                            <Link href="/cs" className="hover:text-blue-600 transition-colors">{t.nav.csPortal}</Link>
                        )}
                        {(!role || role === 'GR' || role === 'ADMIN') && (
                            <Link href="/gr" className="hover:text-blue-600 transition-colors">{t.nav.grLogistics}</Link>
                        )}
                        {(!role || role === 'DC' || role === 'ADMIN') && (
                            <Link href="/dc" className="hover:text-blue-600 transition-colors text-teal-600 font-semibold">{t.nav.dcPortal}</Link>
                        )}
                        {(!role || role === 'VENDOR' || role === 'ADMIN') && (
                            <Link href="/vendor" className="hover:text-blue-600 transition-colors">{t.nav.vendor}</Link>
                        )}
                        {(!role || role === 'ADMIN') && (
                            <>
                                <Link href="/admin/users" className="hover:text-blue-600 transition-colors">{t.nav.users}</Link>
                                <Link href="/admin/branches" className="hover:text-blue-600 transition-colors">{t.nav.branches}</Link>
                                <Link href="/admin/vendors" className="hover:text-blue-600 transition-colors">{t.nav.vendors}</Link>
                            </>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {/* Language Toggle */}
                    <button
                        onClick={toggleLang}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-blue-300 transition-all shadow-sm"
                        title={lang === 'th' ? 'Switch to English' : 'เปลี่ยนเป็นภาษาไทย'}
                    >
                        <span className="text-base">{lang === 'th' ? '🇹🇭' : '🇬🇧'}</span>
                        <span className="font-semibold tracking-wide">{lang.toUpperCase()}</span>
                    </button>

                    {user ? (
                        <>
                            <div className="flex flex-col items-end">
                                <span className="text-sm font-medium text-slate-900">{user.name}</span>
                                <span className="text-xs text-slate-500">{role} | {user.branchCode || 'Global'}</span>
                            </div>
                            <Button variant="outline" size="sm" onClick={handleLogout}>
                                {t.nav.logout}
                            </Button>
                        </>
                    ) : (
                        <Link href="/login">
                            <Button size="sm">{t.nav.login}</Button>
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
