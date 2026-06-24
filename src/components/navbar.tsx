import Link from "next/link";
import { Wrench } from "lucide-react";

import { getSession, logout } from "@/lib/auth";
import { Button } from "./ui-components";

export async function Navbar() {
    const session = await getSession();
    const user = session?.user;
    const role = user?.role;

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
                        {/* Dashboard - ADMIN only */}
                        {(!role || role === 'ADMIN') && (
                            <Link href="/dashboard" className="hover:text-blue-600 transition-colors">Dashboard</Link>
                        )}
                        {/* CS Portal - CS and ADMIN */}
                        {(!role || role === 'CS' || role === 'ADMIN') && (
                            <Link href="/cs" className="hover:text-blue-600 transition-colors">CS Portal</Link>
                        )}
                        {/* GR Logistics - GR and ADMIN */}
                        {(!role || role === 'GR' || role === 'ADMIN') && (
                            <Link href="/gr" className="hover:text-blue-600 transition-colors">GR Logistics</Link>
                        )}
                        {/* DC Portal - DC and ADMIN */}
                        {(!role || role === 'DC' || role === 'ADMIN') && (
                            <Link href="/dc" className="hover:text-blue-600 transition-colors text-teal-600 font-semibold">DC Portal</Link>
                        )}
                        {/* Vendor - VENDOR and ADMIN */}
                        {(!role || role === 'VENDOR' || role === 'ADMIN') && (
                            <Link href="/vendor" className="hover:text-blue-600 transition-colors">Vendor</Link>
                        )}
                        {/* Admin menus */}
                        {(!role || role === 'ADMIN') && (
                            <>
                                <Link href="/admin/users" className="hover:text-blue-600 transition-colors">Users</Link>
                                <Link href="/admin/branches" className="hover:text-blue-600 transition-colors">Branches</Link>
                                <Link href="/admin/vendors" className="hover:text-blue-600 transition-colors">Vendors</Link>
                            </>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    {user ? (
                        <>
                            <div className="flex flex-col items-end">
                                <span className="text-sm font-medium text-slate-900">{user.name}</span>
                                <span className="text-xs text-slate-500">
                                    {role} | {user.branchCode || 'Global'}
                                </span>
                            </div>
                            <form action={async () => {
                                "use server";
                                await logout();
                            }}>
                                <Button variant="outline" size="sm">Logout</Button>
                            </form>
                        </>
                    ) : (
                        <Link href="/login">
                            <Button size="sm">Login</Button>
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
