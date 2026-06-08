import { getVendor, updateVendor, deleteVendor } from "@/lib/actions";
import { Button, Card, CardHeader, CardTitle, CardContent, Input } from "@/components/ui-components";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function EditVendorPage({ params }: { params: { id: string } }) {
    const vendor = await getVendor(params.id);

    if (!vendor) {
        return <div>Vendor not found</div>;
    }

    async function updateAction(formData: FormData) {
        "use server";
        const result = await updateVendor(params.id, formData);
        if (result.success) {
            redirect("/admin/vendors");
        }
    }

    async function deleteAction() {
        "use server";
        const result = await deleteVendor(params.id);
        if (result.success) {
            redirect("/admin/vendors");
        }
    }

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/admin/vendors">
                        <Button variant="outline" size="sm">← Back</Button>
                    </Link>
                    <h1 className="text-3xl font-bold tracking-tight">Edit Vendor</h1>
                </div>
                <form action={deleteAction}>
                    <Button variant="destructive" size="sm">Delete Vendor</Button>
                </form>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Vendor Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <form action={updateAction} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Vendor Name</label>
                                <Input name="name" defaultValue={vendor.name} required />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Vendor Code</label>
                                <Input name="code" defaultValue={vendor.code} required />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Contact Person</label>
                                <Input name="contactName" defaultValue={vendor.contactName || ''} />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Phone</label>
                                <Input name="phone" defaultValue={vendor.phone || ''} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Address</label>
                            <Input name="address" defaultValue={vendor.address || ''} />
                        </div>
                        
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Status</label>
                            <select name="status" defaultValue={vendor.status} className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                                <option value="ACTIVE">ACTIVE</option>
                                <option value="INACTIVE">INACTIVE</option>
                            </select>
                        </div>

                        <Button type="submit" className="w-full">Update Vendor</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
