"use client";

import { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { getTicket, updateTicketStatus } from "@/lib/actions";
import { Button, Card, CardHeader, CardTitle, CardContent, Badge } from "@/components/ui-components";
import { CheckCircle2, ShieldCheck, FileCheck } from "lucide-react";
import { SignatureCanvas } from "@/components/SignatureCanvas";

export default function TabletPickupPage() {
    const params = useParams();
    const router = useRouter();
    const [ticket, setTicket] = useState<any | null>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [signatureData, setSignatureData] = useState<string | null>(null);
    const canvasRef = useRef<{ handleSave: () => void } | null>(null);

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

    const handleSubmit = async () => {
        if (!ticket) return;
        setSubmitting(true);
        try {
            await updateTicketStatus(
                ticket.id, 
                "CLOSED", 
                "Job Closed. Customer picked up via Tablet Handover.",
                { handoverMethod: "TABLET", signatureCaptured: true }
            );
            setIsSuccess(true);
            setTimeout(() => {
                // Close the tab or redirect after a few seconds
                window.close();
            }, 5000);
        } catch (error) {
            console.error("Failed to close ticket", error);
            alert("Failed to submit. Please contact staff.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="flex h-screen items-center justify-center text-xl text-slate-500">Loading details...</div>;
    if (!ticket) return <div className="flex h-screen items-center justify-center text-xl text-red-500">Ticket not found</div>;

    if (isSuccess) {
        return (
            <div className="flex flex-col h-screen items-center justify-center bg-green-50 p-8 text-center space-y-6">
                <CheckCircle2 className="w-32 h-32 text-green-500" />
                <h1 className="text-4xl font-bold text-green-800">Thank You!</h1>
                <p className="text-xl text-green-700 max-w-lg">
                    Your product handover is complete. You may now safely close this page or return the tablet to our staff.
                </p>
                <Button className="mt-8" size="lg" onClick={() => window.close()}>Close Window</Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 p-4 md:p-8 flex flex-col font-sans">
            <header className="mb-8 text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-slate-800 tracking-tight flex items-center justify-center gap-3">
                    <ShieldCheck className="w-10 h-10 text-blue-600" />
                    Product Handover
                </h1>
                <p className="text-slate-500 mt-2 text-lg">Please review your repair details and sign to confirm receipt.</p>
            </header>

            <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col gap-6">
                <Card className="shadow-lg border-0 bg-white overflow-hidden">
                    <div className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            <FileCheck className="w-5 h-5" /> Repair Ticket: {ticket.ticketNumber}
                        </h2>
                        <Badge className="bg-white/20 hover:bg-white/30 text-white border-0">
                            {ticket.status}
                        </Badge>
                    </div>
                    <CardContent className="p-6 md:p-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <h3 className="text-lg font-bold text-slate-700 border-b pb-2">Customer Details</h3>
                                <div className="space-y-2 text-slate-600">
                                    <p><span className="font-semibold text-slate-800">Name:</span> {ticket.customer.name}</p>
                                    <p><span className="font-semibold text-slate-800">Phone:</span> {ticket.customer.phone}</p>
                                    <p><span className="font-semibold text-slate-800">Email:</span> {ticket.customer.email || "-"}</p>
                                </div>
                            </div>
                            
                            <div className="space-y-4">
                                <h3 className="text-lg font-bold text-slate-700 border-b pb-2">Product Summary</h3>
                                <div className="space-y-2 text-slate-600">
                                    <p><span className="font-semibold text-slate-800">Model:</span> {ticket.product.model}</p>
                                    <p><span className="font-semibold text-slate-800">Serial:</span> {ticket.product.serialNumber}</p>
                                    <p><span className="font-semibold text-slate-800">Issue:</span> {ticket.product.issueDescription}</p>
                                </div>
                            </div>
                        </div>

                        {((ticket.quotationPartsCost || 0) > 0 || (ticket.quotationLaborCost || 0) > 0) && (
                            <div className="mt-8 bg-slate-50 rounded-lg p-6 border border-slate-100">
                                <h3 className="text-lg font-bold text-slate-700 mb-4">Repair Costs</h3>
                                <div className="flex justify-between items-center text-lg">
                                    <span className="text-slate-600">Total Approved Cost:</span>
                                    <span className="font-bold text-blue-700 text-2xl">
                                        ฿{((ticket.quotationPartsCost || 0) + (ticket.quotationLaborCost || 0)).toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card className="shadow-lg border-0 bg-white">
                    <CardContent className="p-6 md:p-8 space-y-6">
                        <h3 className="text-xl font-bold text-slate-800 text-center">Customer Signature</h3>
                        <p className="text-center text-slate-500 mb-4">
                            Please sign inside the box below to acknowledge that you have received your product in good condition.
                        </p>
                        
                        <div className="max-w-2xl mx-auto">
                            <SignatureCanvas 
                                height={250} 
                                onSave={(dataUrl) => setSignatureData(dataUrl)}
                                onClear={() => setSignatureData(null)}
                            />
                        </div>

                        <div className="pt-8 flex justify-center">
                            <Button 
                                size="lg" 
                                className="w-full md:w-auto px-12 py-6 text-xl font-bold bg-blue-600 hover:bg-blue-700 shadow-md"
                                onClick={handleSubmit}
                                disabled={submitting}
                            >
                                {submitting ? "Processing..." : "Confirm Receipt & Close Job"}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
