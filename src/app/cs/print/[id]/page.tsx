"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui-components";
import { Printer } from "lucide-react";
import { getTicket } from "@/lib/actions";
import { RepairTicket } from "@/types/repair";

export default function PrintSlipPage() {
    const params = useParams();
    const [ticket, setTicket] = useState<any | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTicket = async () => {
            if (!params.id) return;
            try {
                const data = await getTicket(params.id as string);
                if (data) {
                    setTicket(data);
                }
            } catch (error) {
                console.error("Error fetching ticket", error);
            } finally {
                setLoading(false);
            }
        };
        fetchTicket();
    }, [params.id]);

    if (loading) return <div className="p-10 text-center">Loading ticket details...</div>;
    if (!ticket) return <div className="p-10 text-center text-red-500">Ticket not found or invalid ID.</div>;

    const formatDate = (date: Date | string) => {
        if (!date) return "-";
        return new Date(date).toLocaleDateString('th-TH', {
            year: 'numeric', month: 'long', day: 'numeric',
            hour: '2-digit', minute: '2-digit'
        });
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center py-10">
            <div className="mb-6 print:hidden">
                <Button onClick={() => window.print()}>
                    <Printer className="mr-2 h-4 w-4" /> Print Receipt
                </Button>
            </div>

            <div className="bg-white p-8 w-[210mm] min-h-[148mm] shadow-lg print:shadow-none print:w-full print:p-0">
                <div className="text-center border-b pb-4 mb-4">
                    <h1 className="text-2xl font-bold">Service Center</h1>
                    <p className="text-sm text-slate-500">Repair Acceptance Receipt</p>
                </div>

                <div className="flex justify-between items-start mb-6">
                    <div>
                        <p className="text-sm text-slate-500">Ticket Number</p>
                        <p className="text-xl font-mono font-bold">{ticket.ticketNumber}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-slate-500">Date</p>
                        <p className="font-medium">{formatDate(ticket.createdAt)}</p>
                    </div>
                </div>

                <div className="mb-6">
                    <h2 className="text-sm font-bold border-b mb-2 pb-1 uppercase text-slate-400">Customer Details</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <span className="text-sm text-slate-500 block">Name</span>
                            <span>{ticket.customer?.name || "-"}</span>
                        </div>
                        <div>
                            <span className="text-sm text-slate-500 block">Phone</span>
                            <span>{ticket.customer?.phone || "-"}</span>
                        </div>
                    </div>
                </div>

                <div className="mb-6">
                    <h2 className="text-sm font-bold border-b mb-2 pb-1 uppercase text-slate-400">Product Details</h2>
                    <div className="grid grid-cols-2 gap-4 mb-2">
                        <div>
                            <span className="text-sm text-slate-500 block">Model</span>
                            <span>{ticket.product?.model || "-"}</span>
                        </div>
                        <div>
                            <span className="text-sm text-slate-500 block">Serial Number</span>
                            <span>{ticket.product?.serialNumber || "-"}</span>
                        </div>

                        {ticket.product?.type === "IN_NETWORK" && (
                            <>
                                <div>
                                    <span className="text-sm text-slate-500 block">SKU</span>
                                    <span>{ticket.product?.sku || "-"}</span>
                                </div>
                                <div>
                                    <span className="text-sm text-slate-500 block">Barcode</span>
                                    <span>{ticket.product?.barcode || "-"}</span>
                                </div>
                            </>
                        )}

                        {ticket.product?.type === "OUT_OF_NETWORK" && (
                            <>
                                <div>
                                    <span className="text-sm text-slate-500 block">Brand</span>
                                    <span>{ticket.product?.brand || "-"}</span>
                                </div>
                                <div>
                                    <span className="text-sm text-slate-500 block">Product Type</span>
                                    <span>{ticket.product?.productType || "-"}</span>
                                </div>
                            </>
                        )}
                    </div>
                    <div>
                        <span className="text-sm text-slate-500 block">Issue Description</span>
                        <p className="bg-slate-50 p-2 rounded border text-sm mt-1">
                            {ticket.product?.issueDescription || "-"}
                        </p>
                    </div>
                </div>

                <div className="mt-12 flex justify-between text-center max-w-xl mx-auto print:max-w-none">
                    <div>
                        <div className="border-b border-slate-300 w-40 mb-2 h-8"></div>
                        <p className="text-xs text-slate-500">Customer Signature</p>
                    </div>
                    <div>
                        <div className="border-b border-slate-300 w-40 mb-2 h-8"></div>
                        <p className="text-xs text-slate-500">Staff Signature</p>
                    </div>
                </div>

                <div className="mt-8 text-center text-xs text-slate-400 print:absolute print:bottom-4 print:left-0 print:w-full">
                    <p>Thank you for using our service. Please keep this receipt for reference.</p>
                </div>
            </div>

            <style jsx global>{`
        @media print {
          body {
            background: white;
          }
          .container, nav, footer {
            display: none;
          }
        }
      `}</style>
        </div>
    );
}
