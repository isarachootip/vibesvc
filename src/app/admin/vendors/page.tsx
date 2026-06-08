import { getVendors } from "@/lib/actions";
import Link from "next/link";
import { Button, Card, CardHeader, CardTitle, CardContent } from "@/components/ui-components";

export const dynamic = 'force-dynamic';

export default async function VendorsPage() {
    const vendors = await getVendors();

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold tracking-tight">Vendors Management</h1>
                <Link href="/admin/vendors/new">
                    <Button>Add Vendor</Button>
                </Link>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Vendors</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="relative w-full overflow-auto">
                        <table className="w-full caption-bottom text-sm text-slate-600">
                            <thead className="[&_tr]:border-b border-slate-200">
                                <tr className="border-b transition-colors hover:bg-slate-50/50 data-[state=selected]:bg-slate-50">
                                    <th className="h-12 px-4 text-left align-middle font-medium text-slate-500">Code</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-slate-500">Name</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-slate-500">Contact</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-slate-500">Phone</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-slate-500">Status</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-slate-500">Users/Tickets</th>
                                    <th className="h-12 px-4 text-right align-middle font-medium text-slate-500">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="[&_tr:last-child]:border-0">
                                {vendors.map((vendor) => (
                                    <tr key={vendor.id} className="border-b border-slate-200 transition-colors hover:bg-slate-50">
                                        <td className="p-4 align-middle font-medium text-slate-900">{vendor.code}</td>
                                        <td className="p-4 align-middle">{vendor.name}</td>
                                        <td className="p-4 align-middle">{vendor.contactName || '-'}</td>
                                        <td className="p-4 align-middle">{vendor.phone || '-'}</td>
                                        <td className="p-4 align-middle">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${vendor.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'}`}>
                                                {vendor.status}
                                            </span>
                                        </td>
                                        <td className="p-4 align-middle">{vendor._count?.users || 0} / {vendor._count?.tickets || 0}</td>
                                        <td className="p-4 align-middle text-right">
                                            <Link href={`/admin/vendors/${vendor.id}`}>
                                                <Button variant="outline" size="sm">Edit</Button>
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                                {vendors.length === 0 && (
                                    <tr>
                                        <td colSpan={7} className="p-4 text-center text-slate-500">No vendors found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
