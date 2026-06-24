import Link from "next/link";
import { Button, Card, CardHeader, CardTitle, CardContent } from "@/components/ui-components";
import { User, Truck, Wrench, BarChart3, Building2 } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-12 relative z-10 py-10">
      <div className="text-center space-y-4">
        <div className="inline-block mb-2 rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-600 border border-slate-200">
          Welcome to the Future of Repairs
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight lg:text-7xl text-slate-900 drop-shadow-sm pb-2">
          Service Center Hub
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">
          Select your role to access the comprehensive repair management system.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        <Link href="/cs" className="group block h-full">
          <Card className="h-full hover:-translate-y-1 transition-all duration-300 hover:border-blue-300 hover:shadow-[0_8px_30px_rgba(59,130,246,0.12)]">
            <CardHeader>
              <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-blue-100 ring-1 ring-blue-100">
                <User className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle>Customer Service (CS)</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600 leading-relaxed">
              รับแจ้งซ่อม สร้างใบงาน และส่งมอบสินค้าคืนลูกค้า
            </CardContent>
          </Card>
        </Link>

        <Link href="/gr" className="group block h-full">
          <Card className="h-full hover:-translate-y-1 transition-all duration-300 hover:border-amber-300 hover:shadow-[0_8px_30px_rgba(245,158,11,0.12)]">
            <CardHeader>
              <div className="bg-amber-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-amber-100 ring-1 ring-amber-100">
                <Truck className="h-8 w-8 text-amber-600" />
              </div>
              <CardTitle>Logistics (GR)</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600 leading-relaxed">
              รับสินค้าเข้า จัดส่งไปยัง DC หรือ Vendor โดยตรง
            </CardContent>
          </Card>
        </Link>

        <Link href="/dc" className="group block h-full">
          <Card className="h-full hover:-translate-y-1 transition-all duration-300 hover:border-teal-300 hover:shadow-[0_8px_30px_rgba(20,184,166,0.12)]">
            <CardHeader>
              <div className="bg-teal-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-teal-100 ring-1 ring-teal-100">
                <Building2 className="h-8 w-8 text-teal-600" />
              </div>
              <CardTitle>Distribution Center (DC)</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600 leading-relaxed">
              จัดการ Inbound, SLA และจ่ายงานให้ Vendor
            </CardContent>
          </Card>
        </Link>

        <Link href="/vendor" className="group block h-full">
          <Card className="h-full hover:-translate-y-1 transition-all duration-300 hover:border-purple-300 hover:shadow-[0_8px_30px_rgba(168,85,247,0.12)]">
            <CardHeader>
              <div className="bg-purple-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-purple-100 ring-1 ring-purple-100">
                <Wrench className="h-8 w-8 text-purple-600" />
              </div>
              <CardTitle>Vendor</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600 leading-relaxed">
              ดูงานซ่อมที่ได้รับ ส่งใบเสนอราคา และอัปเดตสถานะซ่อม
            </CardContent>
          </Card>
        </Link>

        <Link href="/dashboard" className="group block h-full lg:col-span-2">
          <Card className="h-full hover:-translate-y-1 transition-all duration-300 hover:border-emerald-300 hover:shadow-[0_8px_30px_rgba(16,185,129,0.12)]">
            <CardHeader>
              <div className="bg-emerald-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-emerald-100 ring-1 ring-emerald-100">
                <BarChart3 className="h-8 w-8 text-emerald-600" />
              </div>
              <CardTitle>Admin Dashboard</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600 leading-relaxed">
              ภาพรวม KPI, SLA Analytics, และการตั้งค่าระบบทั้งหมด
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
