"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getTicket, updateTicketStatus, customerApproveQuotation, customerRejectQuotation } from "@/lib/actions";
import { Button, Card, CardHeader, CardTitle, CardContent, Badge, Input, Label } from "@/components/ui-components";
import { Printer, Check, X, ArrowLeft, Tablet } from "lucide-react";
import Link from "next/link";
import { RepairStatus } from "@/types/repair";

export default function TicketDetailPage() {
    const params = useParams();
    const [ticket, setTicket] = useState<any | null>(null);
    const [loading, setLoading] = useState(true);
    const [paymentMethod, setPaymentMethod] = useState("CASH");
    const [paymentProofRef, setPaymentProofRef] = useState("");
    const [approving, setApproving] = useState(false);

    useEffect(() => {
        const fetchTicket = async () => {
            if (!params.id) return;
            try {
                const data = await getTicket(params.id as string);
                setTicket(data);
            } catch (error) {
                console.error("Error fetching ticket", error);
            } finally {
                setLoading(false);
            }
        };
        fetchTicket();
    }, [params.id]);

    const handleReject = async () => {
        if (!ticket) return;
        await customerRejectQuotation(ticket.id);
        const data = await getTicket(ticket.id);
        setTicket(data);
    };

    const handleApprove = async () => {
        if (!ticket) return;
        setApproving(true);
        const amount = (ticket.quotationPartsCost || 0) + (ticket.quotationLaborCost || 0);
        await customerApproveQuotation(ticket.id, amount, paymentMethod, paymentProofRef);
        const data = await getTicket(ticket.id);
        setTicket(data);
        setApproving(false);
    };

    if (loading) return <div>Loading...</div>;
    if (!ticket) return <div>Ticket not found</div>;

    const totalCost = ((ticket.quotationPartsCost || 0) + (ticket.quotationLaborCost || 0));

    return (
        <div className="space-y-6 max-w-4xl mx-auto pb-10">
            <div className="flex items-center gap-4">
                <Link href="/cs">
                    <Button variant="ghost" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <h1 className="text-2xl font-bold">Ticket Details: {ticket.ticketNumber}</h1>
                <Badge className="ml-2">{ticket.status}</Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Customer</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            <p><span className="font-semibold">Name:</span> {ticket.customer.name}</p>
                            <p><span className="font-semibold">Phone:</span> {ticket.customer.phone}</p>
                            <p><span className="font-semibold">Email:</span> {ticket.customer.email || "-"}</p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Product</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            <p><span className="font-semibold">Model:</span> {ticket.product.model}</p>
                            <p><span className="font-semibold">Serial:</span> {ticket.product.serialNumber}</p>
                            <p><span className="font-semibold">Issue:</span> {ticket.product.issueDescription}</p>
                            <p><span className="font-semibold">Warranty:</span> {ticket.product.warrantyStatus}</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Quotation Section */}
            {(ticket.status === RepairStatus.ST8_PENDING_APPROVAL || ticket.quotationPartsCost != null) && (
                <Card className="border-blue-200 bg-blue-50">
                    <CardHeader>
                        <CardTitle className="text-blue-800">Repair Quotation</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-3 gap-4 mb-4">
                            <div className="bg-white p-3 rounded border">
                                <span className="block text-xs text-slate-500">Parts Cost</span>
                                <span className="text-lg font-bold">{ticket.quotationPartsCost?.toFixed(2) || "0.00"}</span>
                            </div>
                            <div className="bg-white p-3 rounded border">
                                <span className="block text-xs text-slate-500">Labor Cost</span>
                                <span className="text-lg font-bold">{ticket.quotationLaborCost?.toFixed(2) || "0.00"}</span>
                            </div>
                            <div className="bg-white p-3 rounded border border-blue-200">
                                <span className="block text-xs text-slate-500">Total</span>
                                <span className="text-lg font-bold text-blue-600">
                                    {totalCost.toFixed(2)}
                                </span>
                            </div>
                        </div>

                        {ticket.status === RepairStatus.ST8_PENDING_APPROVAL && (
                            <div className="space-y-4 border-t pt-4 border-blue-200 mt-4">
                                <div>
                                    <h4 className="font-semibold mb-2">Customer Payment</h4>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <Label>Payment Method</Label>
                                            <select 
                                                className="w-full border p-2 rounded" 
                                                value={paymentMethod} 
                                                onChange={(e) => setPaymentMethod(e.target.value)}
                                            >
                                                <option value="CASH">Cash</option>
                                                <option value="CREDIT_CARD">Credit Card</option>
                                                <option value="PROMPT_PAY">Prompt Pay QR</option>
                                            </select>
                                        </div>
                                        <div>
                                            <Label>Payment Proof Ref</Label>
                                            <Input 
                                                value={paymentProofRef} 
                                                onChange={(e) => setPaymentProofRef(e.target.value)} 
                                                placeholder="Receipt No / Transfer Ref"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-4 justify-end">
                                    <Button variant="destructive" onClick={handleReject}>
                                        <X className="mr-2 h-4 w-4" /> Reject Quotation
                                    </Button>
                                    <Button className="bg-green-600 hover:bg-green-700" onClick={handleApprove} disabled={approving}>
                                        <Check className="mr-2 h-4 w-4" /> Approve & Pay
                                    </Button>
                                </div>
                            </div>
                        )}

                        {ticket.customerDecision === "APPROVED" && (
                            <div className="text-green-700 font-medium flex items-center gap-2 mt-4 pt-4 border-t border-blue-200">
                                <Check className="h-4 w-4" /> Quotation Approved by Customer (Paid {ticket.paymentAmount} via {ticket.paymentMethod})
                            </div>
                        )}
                        {ticket.customerDecision === "REJECTED" && (
                            <div className="text-red-700 font-medium flex items-center gap-2 mt-4 pt-4 border-t border-blue-200">
                                <X className="h-4 w-4" /> Quotation Rejected by Customer
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}

            {/* Logistics Info */}
            <Card>
                <CardHeader>
                    <CardTitle>Logistics Tracking</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2 text-sm">
                        {ticket.csHandoverPerson && <p><strong>CS Handover:</strong> {ticket.csHandoverPerson}</p>}
                        {ticket.grReceiverPerson && <p><strong>GR Receiver:</strong> {ticket.grReceiverPerson}</p>}
                        {ticket.dcReceiver && <p><strong>DC Receiver:</strong> {ticket.dcReceiver} {ticket.dcReceiveDate ? `(${new Date(ticket.dcReceiveDate).toLocaleDateString()})` : ''}</p>}
                        {ticket.vendorReceiver && <p><strong>Vendor Receiver:</strong> {ticket.vendorReceiver} {ticket.vendorReceiveDate ? `(${new Date(ticket.vendorReceiveDate).toLocaleDateString()})` : ''}</p>}
                    </div>
                </CardContent>
            </Card>

            <div className="flex justify-end gap-4">
                {ticket.status === RepairStatus.ST12_READY_FOR_PICKUP && (
                    <Link href={`/tablet/pickup/${ticket.id}`} target="_blank">
                        <Button className="bg-blue-600 hover:bg-blue-700">
                            <Tablet className="mr-2 h-4 w-4" /> Handover to Customer (Tablet)
                        </Button>
                    </Link>
                )}
                <Link href={`/cs/print/${ticket.id}`} target="_blank">
                    <Button variant="outline">
                        <Printer className="mr-2 h-4 w-4" /> Print Receipt
                    </Button>
                </Link>
            </div>
        </div>
    );
}
