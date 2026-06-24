'use client';

import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui-components";
import { User, Truck, Wrench, BarChart3, Building2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-12 relative z-10 py-10">
      <div className="text-center space-y-4">
        <div className="inline-block mb-2 rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-600 border border-slate-200">
          {t.home.badge}
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight lg:text-7xl text-slate-900 drop-shadow-sm pb-2">
          {t.home.title}
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">
          {t.home.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        <Link href="/cs" className="group block h-full">
          <Card className="h-full hover:-translate-y-1 transition-all duration-300 hover:border-blue-300 hover:shadow-[0_8px_30px_rgba(59,130,246,0.12)]">
            <CardHeader>
              <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-blue-100 ring-1 ring-blue-100">
                <User className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle>{t.home.cs.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600 leading-relaxed">
              {t.home.cs.desc}
            </CardContent>
          </Card>
        </Link>

        <Link href="/gr" className="group block h-full">
          <Card className="h-full hover:-translate-y-1 transition-all duration-300 hover:border-amber-300 hover:shadow-[0_8px_30px_rgba(245,158,11,0.12)]">
            <CardHeader>
              <div className="bg-amber-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-amber-100 ring-1 ring-amber-100">
                <Truck className="h-8 w-8 text-amber-600" />
              </div>
              <CardTitle>{t.home.gr.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600 leading-relaxed">
              {t.home.gr.desc}
            </CardContent>
          </Card>
        </Link>

        <Link href="/dc" className="group block h-full">
          <Card className="h-full hover:-translate-y-1 transition-all duration-300 hover:border-teal-300 hover:shadow-[0_8px_30px_rgba(20,184,166,0.12)]">
            <CardHeader>
              <div className="bg-teal-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-teal-100 ring-1 ring-teal-100">
                <Building2 className="h-8 w-8 text-teal-600" />
              </div>
              <CardTitle>{t.home.dc.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600 leading-relaxed">
              {t.home.dc.desc}
            </CardContent>
          </Card>
        </Link>

        <Link href="/vendor" className="group block h-full">
          <Card className="h-full hover:-translate-y-1 transition-all duration-300 hover:border-purple-300 hover:shadow-[0_8px_30px_rgba(168,85,247,0.12)]">
            <CardHeader>
              <div className="bg-purple-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-purple-100 ring-1 ring-purple-100">
                <Wrench className="h-8 w-8 text-purple-600" />
              </div>
              <CardTitle>{t.home.vendor.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600 leading-relaxed">
              {t.home.vendor.desc}
            </CardContent>
          </Card>
        </Link>

        <Link href="/dashboard" className="group block h-full lg:col-span-2">
          <Card className="h-full hover:-translate-y-1 transition-all duration-300 hover:border-emerald-300 hover:shadow-[0_8px_30px_rgba(16,185,129,0.12)]">
            <CardHeader>
              <div className="bg-emerald-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-emerald-100 ring-1 ring-emerald-100">
                <BarChart3 className="h-8 w-8 text-emerald-600" />
              </div>
              <CardTitle>{t.home.admin.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600 leading-relaxed">
              {t.home.admin.desc}
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
