"use client";

import { Button, Input, Card, CardHeader, CardTitle, CardContent, Label } from "@/components/ui-components";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { createTicket, getBranches, getProductTypes, getBrands } from "@/lib/actions";
import { DAMAGE_OPTIONS } from "@/lib/constants";

export default function NewTicketPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [serviceType, setServiceType] = useState<"IN_NETWORK" | "OUT_OF_NETWORK">("IN_NETWORK");
    const [branches, setBranches] = useState<any[]>([]);

    // State for dynamic fields
    const [productTypes, setProductTypes] = useState<any[]>([]);
    const [brands, setBrands] = useState<any[]>([]);
    const [selectedProductTypeId, setSelectedProductTypeId] = useState<string>("");
    const [damageOptions, setDamageOptions] = useState<string[]>(DAMAGE_OPTIONS["default"]);

    useEffect(() => {
        const fetchBranches = async () => {
            try {
                const data = await getBranches();
                setBranches(data.filter((b: any) => b.status === "OPEN"));
            } catch (e) {
                console.error("Failed to load branches", e);
            }
        };
        fetchBranches();
    }, []);

    useEffect(() => {
        const fetchProductTypes = async () => {
            try {
                const pts = await getProductTypes();
                setProductTypes(pts);
            } catch (e) {
                console.error("Failed to load product types", e);
            }
        };
        fetchProductTypes();
    }, []);

    useEffect(() => {
        const fetchBrandsForType = async () => {
            if (selectedProductTypeId) {
                try {
                    const b = await getBrands(selectedProductTypeId);
                    setBrands(b);
                } catch (e) {
                    console.error("Failed to load brands", e);
                }
            } else {
                setBrands([]);
            }
        };
        fetchBrandsForType();

        if (selectedProductTypeId) {
            const pt = productTypes.find(p => p.id === selectedProductTypeId);
            const nameEn = pt?.nameEn || "";
            if (nameEn && DAMAGE_OPTIONS[nameEn]) {
                setDamageOptions(DAMAGE_OPTIONS[nameEn]);
            } else {
                setDamageOptions(DAMAGE_OPTIONS["default"]);
            }
        } else {
            setDamageOptions(DAMAGE_OPTIONS["default"]);
        }
    }, [selectedProductTypeId, productTypes]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData(e.currentTarget);
        formData.append("type", serviceType); // Add the type to formData

        try {
            const result = await createTicket(formData);
            if (result.success && result.ticketId) {
                router.push(`/cs/print/${result.ticketId}`);
            } else {
                alert("Failed to create ticket.");
            }
        } catch (error) {
            console.error("Failed to create ticket", error);
            alert("Failed to create ticket. Check database connection.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex items-center gap-4">
                <Link href="/cs">
                    <Button variant="ghost" size="icon">
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <h1 className="text-2xl font-bold">New Repair Ticket</h1>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Customer Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Full Name</Label>
                                    <Input name="customerName" placeholder="John Doe" required />
                                </div>
                                <div className="space-y-2">
                                    <Label>Phone Number</Label>
                                    <Input name="customerPhone" placeholder="081-234-5678" required />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Email (Optional)</Label>
                                <Input name="customerEmail" placeholder="john@example.com" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Repair Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>Branch / Location</Label>
                                <select
                                    name="branchId"
                                    className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-slate-950"
                                    required
                                >
                                    <option value="">Select Branch</option>
                                    {branches.map((branch) => (
                                        <option key={branch.id} value={branch.id}>
                                            {branch.name} ({branch.code})
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Product Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {/* Service Type Selection */}
                            <div className="space-y-2">
                                <Label>Service Type</Label>
                                <div className="flex gap-4">
                                    <label className="flex items-center gap-2 border p-3 rounded cursor-pointer hover:bg-slate-50">
                                        <input
                                            type="radio"
                                            name="serviceType"
                                            checked={serviceType === "IN_NETWORK"}
                                            onChange={() => setServiceType("IN_NETWORK")}
                                            className="h-4 w-4"
                                        />
                                        <span className="font-medium">In-Network (Thai Watsadu)</span>
                                    </label>
                                    <label className="flex items-center gap-2 border p-3 rounded cursor-pointer hover:bg-slate-50">
                                        <input
                                            type="radio"
                                            name="serviceType"
                                            checked={serviceType === "OUT_OF_NETWORK"}
                                            onChange={() => setServiceType("OUT_OF_NETWORK")}
                                            className="h-4 w-4"
                                        />
                                        <span className="font-medium">Out-of-Network</span>
                                    </label>
                                </div>
                            </div>

                            {/* Common Product Category - Drives Damage Options */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Product Category</Label>
                                    <select
                                        name="productTypeId"
                                        className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-slate-950"
                                        value={selectedProductTypeId}
                                        onChange={(e) => setSelectedProductTypeId(e.target.value)}
                                        required
                                    >
                                        <option value="">Select Category</option>
                                        {productTypes.map((type) => (
                                            <option key={type.id} value={type.id}>{type.nameTh} ({type.nameEn})</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Brand</Label>
                                    <select name="brandId" className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-slate-950">
                                        <option value="">Select Brand</option>
                                        {brands.map((b) => (
                                            <option key={b.id} value={b.id}>{b.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Conditional Fields based on Source */}
                            {serviceType === "IN_NETWORK" && (
                                <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded border">
                                    <div className="space-y-2">
                                        <Label>SKU (Thai Watsadu)</Label>
                                        <Input name="sku" placeholder="e.g. 60001234" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Barcode</Label>
                                        <Input name="barcode" placeholder="e.g. 885..." />
                                    </div>
                                </div>
                            )}

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Model / Product Name</Label>
                                    <Input name="model" placeholder="e.g. SuperDrill X500" required />
                                </div>
                                <div className="space-y-2">
                                    <Label>Serial Number</Label>
                                    <Input name="serialNumber" placeholder="SN-..." required />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Damage Type</Label>
                                    <select name="damageType" className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-slate-950">
                                        <option value="">Select Damage Type</option>
                                        {damageOptions.map((opt) => (
                                            <option key={opt} value={opt}>{opt}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Accessories Included</Label>
                                    <Input name="accessories" placeholder="e.g. Battery, Charger, Bag" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Issue Description (Details)</Label>
                                <textarea name="issueDescription" className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="Describe the problem..." required />
                            </div>

                            <div className="space-y-2">
                                <Label>Product Images (Optional)</Label>
                                <Input type="file" name="images" multiple accept="image/*" className="cursor-pointer" />
                                <p className="text-xs text-slate-500">Max 5MB per image.</p>
                            </div>

                            <div className="space-y-2">
                                <Label>Warranty Status</Label>
                                <select name="warrantyStatus" className="flex h-10 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                                    <option value="IN_WARRANTY">In Warranty</option>
                                    <option value="OUT_OF_WARRANTY">Out of Warranty</option>
                                </select>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-4">
                        <Link href="/cs">
                            <Button type="button" variant="outline">Cancel</Button>
                        </Link>
                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? "Creating..." : "Create Ticket & Print Slip"}
                        </Button>
                    </div>
                </div>
            </form>
        </div>
    );
}
