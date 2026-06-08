import { createVendor } from "@/lib/actions";
import { Button, Card, CardHeader, CardTitle, CardContent, Input } from "@/components/ui-components";
import Link from "next/link";
import { redirect } from "next/navigation";

export default function NewVendorPage() {
    async function action(formData: FormData) {
        "use server";
        const result = await createVendor(formData);
        if (result.success) {
            redirect("/admin/vendors");
        }
    }

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex items-center gap-4">
                <Link href="/admin/vendors">
                    <Button variant="outline" size="sm">← Back</Button>
                </Link>
                <h1 className="text-3xl font-bold tracking-tight">Create Vendor</h1>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Vendor Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <form action={action} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Vendor Name</label>
                                <Input name="name" required placeholder="e.g. Fast Repair Shop" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Vendor Code</label>
                                <Input name="code" required placeholder="e.g. VEN-001" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Contact Person</label>
                                <Input name="contactName" placeholder="e.g. Somchai" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Phone</label>
                                <Input name="phone" placeholder="08X-XXX-XXXX" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Address</label>
                            <Input name="address" placeholder="Full Address" />
                        </div>

                        <Button type="submit" className="w-full">Create Vendor</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
