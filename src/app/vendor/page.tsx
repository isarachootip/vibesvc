"use client";

import { useState, useEffect } from "react";
import { getTickets, updateTicketStatus, submitQuotation } from "@/lib/actions";
import { Button, Card, CardHeader, CardTitle, CardContent, Badge, Input, Label } from "@/components/ui-components";
import { DollarSign, Wrench, CheckCircle, PackageCheck } from "lucide-react";
import { RepairStatus } from "@/types/repair";

export default function VendorPage() {
    const [tickets, setTickets] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [quotationData, setQuotationData] = useState<{ [key: string]: { parts: number, labor: number } }>({});

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        const data = await getTickets();
        setTickets(data);
        setLoading(false);
    };

    const handleQuoteChange = (ticketId: string, field: 'parts' | 'labor', value: string) => {
        setQuotationData(prev => ({
            ...prev,
            [ticketId]: {
                ...prev[ticketId],
                [field]: parseFloat(value) || 0
            }
        }));
    };

    const handleSubmitQuotation = async (ticketId: string) => {
        const data = quotationData[ticketId];
        if (!data || (data.parts === 0 && data.labor === 0)) return;

        // Since submitQuotation previously set "QUOTATION_PENDING", we update it to ST8_PENDING_APPROVAL
        await updateTicketStatus(ticketId, RepairStatus.ST8_PENDING_APPROVAL, "Vendor submitted quotation", {
            quotationPartsCost: data.parts,
            quotationLaborCost: data.labor
        });
        fetchData();
    };

    const handleReceiveItem = async (ticketId: string, currentStatus: string) => {
        const newStatus = currentStatus === RepairStatus.ST3_BRANCH_WAIT_VENDOR 
            ? RepairStatus.ST6_BRANCH_WAIT_QUOTATION 
            : RepairStatus.ST7_DC_WAIT_QUOTATION;
        
        await updateTicketStatus(ticketId, newStatus, "Vendor received item");
        fetchData();
    };

    const handleCompleteRepair = async (ticketId: string) => {
        await updateTicketStatus(ticketId, RepairStatus.ST11_WAIT_REPAIRED_RETURN, "Vendor completed repair and sent back");
        fetchData();
    };

    const handleReturnUnrepaired = async (ticketId: string) => {
        await updateTicketStatus(ticketId, RepairStatus.ST11_WAIT_REPAIRED_RETURN, "Vendor returned unrepaired item");
        fetchData();
    };

    const vendorTickets = tickets.filter((t: any) =>
        [
            RepairStatus.ST3_BRANCH_WAIT_VENDOR,
            RepairStatus.ST5_DC_WAIT_VENDOR,
            RepairStatus.ST6_BRANCH_WAIT_QUOTATION,
            RepairStatus.ST7_DC_WAIT_QUOTATION,
            RepairStatus.ST8_PENDING_APPROVAL,
            RepairStatus.ST9_VENDOR_NOTIFIED,
            RepairStatus.ST10_RETURN_UNREPAIRED
        ].includes(t.status)
    );

    if (loading) return <div>Loading...</div>;

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Vendor Portal</h1>

            <div className="grid gap-6">
                {vendorTickets.length === 0 && (
                    <div className="text-center py-10 text-slate-500">
                        No repair jobs currently assigned.
                    </div>
                )}

                {vendorTickets.map((ticket: any) => (
                    <Card key={ticket.id} className="border-l-4 border-l-purple-500">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-lg font-medium">
                                {ticket.ticketNumber}
                                <span className="ml-2 text-sm text-slate-500 font-normal">
                                    ({ticket.product.model})
                                </span>
                            </CardTitle>
                            <Badge>{ticket.status}</Badge>
                        </CardHeader>
                        <CardContent>
                            <div className="grid md:grid-cols-2 gap-4 mt-4">
                                <div className="space-y-2">
                                    <h4 className="font-semibold text-sm text-slate-900">Issue Description</h4>
                                    <p className="text-sm text-slate-600 bg-slate-50 p-2 rounded">
                                        {ticket.product.issueDescription}
                                    </p>
                                </div>

                                <div className="flex flex-col justify-end gap-2">
                                    {(ticket.status === RepairStatus.ST3_BRANCH_WAIT_VENDOR || ticket.status === RepairStatus.ST5_DC_WAIT_VENDOR) && (
                                        <Button className="w-full" onClick={() => handleReceiveItem(ticket.id, ticket.status)}>
                                            <PackageCheck className="mr-2 h-4 w-4" /> Receive Item
                                        </Button>
                                    )}

                                    {(ticket.status === RepairStatus.ST6_BRANCH_WAIT_QUOTATION || ticket.status === RepairStatus.ST7_DC_WAIT_QUOTATION) && (
                                        <div className="space-y-2 border p-4 rounded bg-slate-50">
                                            <h4 className="font-semibold text-sm">Submit Quotation</h4>
                                            <div className="grid grid-cols-2 gap-2">
                                                <div>
                                                    <Label className="text-xs">Parts</Label>
                                                    <Input
                                                        type="number"
                                                        placeholder="0.00"
                                                        onChange={(e) => handleQuoteChange(ticket.id, 'parts', e.target.value)}
                                                    />
                                                </div>
                                                <div>
                                                    <Label className="text-xs">Labor</Label>
                                                    <Input
                                                        type="number"
                                                        placeholder="0.00"
                                                        onChange={(e) => handleQuoteChange(ticket.id, 'labor', e.target.value)}
                                                    />
                                                </div>
                                            </div>
                                            <Button size="sm" className="w-full" onClick={() => handleSubmitQuotation(ticket.id)}>
                                                <DollarSign className="mr-2 h-4 w-4" /> Send Quote
                                            </Button>
                                        </div>
                                    )}

                                    {ticket.status === RepairStatus.ST8_PENDING_APPROVAL && (
                                        <div className="text-center p-4 bg-yellow-50 rounded">
                                            <p className="text-sm text-yellow-700">Waiting for Customer Approval</p>
                                        </div>
                                    )}

                                    {ticket.status === RepairStatus.ST9_VENDOR_NOTIFIED && (
                                        <div className="space-y-2">
                                            <div className="text-center p-2 bg-green-50 rounded mb-2 text-green-700 font-semibold">
                                                Approved! Proceed with repair.
                                            </div>
                                            <Button className="w-full bg-green-600 hover:bg-green-700" onClick={() => handleCompleteRepair(ticket.id)}>
                                                <CheckCircle className="mr-2 h-4 w-4" /> Complete & Return
                                            </Button>
                                        </div>
                                    )}

                                    {ticket.status === RepairStatus.ST10_RETURN_UNREPAIRED && (
                                        <div className="space-y-2">
                                            <div className="text-center p-2 bg-red-50 rounded mb-2 text-red-700 font-semibold">
                                                Rejected by customer. Return unrepaired.
                                            </div>
                                            <Button variant="outline" className="w-full" onClick={() => handleReturnUnrepaired(ticket.id)}>
                                                <PackageCheck className="mr-2 h-4 w-4" /> Return Item
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
