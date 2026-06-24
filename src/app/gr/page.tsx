"use client";

import { useState, useEffect } from "react";
import { Truck, PackageCheck, MapPin, X, CheckCircle, Tablet } from "lucide-react";
import { Button, Card, CardHeader, CardTitle, CardContent, Badge, Input, Label } from "@/components/ui-components";
import Link from "next/link";
import { getTickets, updateTicketStatus } from "@/lib/actions";
import { RepairStatus } from "@/types/repair";
import { useLanguage } from "@/contexts/LanguageContext";


export default function GRPage() {
    const { t } = useLanguage();
    const [tickets, setTickets] = useState<any[]>([]); 
    const [loading, setLoading] = useState(true);
    const [selectedTicket, setSelectedTicket] = useState<any>(null);
    const [modalMode, setModalMode] = useState<"RECEIVE" | "SEND_DC" | "SEND_VENDOR" | "CLOSE" | null>(null);
    const [formData, setFormData] = useState({ receiver: "", locationCode: "", date: new Date().toISOString().split('T')[0] });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        const data = await getTickets();
        setTickets(data);
        setLoading(false);
    };

    const handleAction = (ticket: any, mode: "RECEIVE" | "SEND_DC" | "SEND_VENDOR" | "CLOSE") => {
        setSelectedTicket(ticket);
        setModalMode(mode);
        setFormData({ receiver: "", locationCode: ticket.locationCode || "", date: new Date().toISOString().split('T')[0] });
    };

    const handleSubmit = async () => {
        if (!selectedTicket || !modalMode) return;

        let status = "";
        let additionalData: any = {};
        let notes = "";

        if (modalMode === "RECEIVE") {
            status = RepairStatus.ST2_GR_RECEIVED;
            notes = `Received by ${formData.receiver || "GR"}. Location: ${formData.locationCode}`;
            additionalData.grReceiverPerson = formData.receiver || "GR";
            additionalData.locationCode = formData.locationCode;
        } else if (modalMode === "SEND_DC") {
            status = RepairStatus.ST3_DC_RECEIVED; 
            additionalData = { channel: "via_DC", dcReceiver: formData.receiver, dcReceiveDate: new Date(formData.date) };
            notes = `Sent to DC. Receiver: ${formData.receiver}`;
        } else if (modalMode === "SEND_VENDOR") {
            status = RepairStatus.ST4_WAIT_VENDOR;
            additionalData = { channel: "DIRECT_VENDOR", vendorReceiver: formData.receiver, vendorReceiveDate: new Date(formData.date) };
            notes = `Sent to Vendor. Receiver: ${formData.receiver}`;
        } else if (modalMode === "CLOSE") {
            status = RepairStatus.ST7_CLOSED;
            notes = "Job Closed. Customer picked up.";
        }

        await updateTicketStatus(selectedTicket.id, status, notes, additionalData);
        setModalMode(null);
        fetchData();
    };

    const grTickets = tickets.filter((t: any) =>
        [RepairStatus.ST1_CS_INTAKE, RepairStatus.ST2_GR_RECEIVED, RepairStatus.ST6_REPAIR_COMPLETE].includes(t.status)
    );

    if (loading) return <div>{t.common.loading}</div>;

    return (
        <div className="space-y-6 relative">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">{t.gr.title}</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-blue-50 border-blue-100">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-blue-600">{t.gr.pendingReceipt}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{tickets.filter((t: any) => t.status === RepairStatus.ST1_CS_INTAKE).length}</div>
                    </CardContent>
                </Card>
                <Card className="bg-amber-50 border-amber-100">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-amber-600">{t.gr.pendingDispatch}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{tickets.filter((t: any) => t.status === RepairStatus.ST2_GR_RECEIVED).length}</div>
                    </CardContent>
                </Card>
                <Card className="bg-green-50 border-green-100">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-green-600">{t.gr.readyPickup}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{tickets.filter((t: any) => t.status === RepairStatus.ST6_REPAIR_COMPLETE).length}</div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4">
                {grTickets.map((ticket: any) => (
                    <Card key={ticket.id}>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <Badge variant="outline">{ticket.ticketNumber}</Badge>
                                    <Badge variant={
                                        ticket.status === RepairStatus.ST1_CS_INTAKE ? "secondary" :
                                        ticket.status === RepairStatus.ST2_GR_RECEIVED ? "info" : "success"
                                    }>
                                        {ticket.status}
                                    </Badge>
                                </div>
                                <div className="text-sm text-slate-500">
                                    {new Date(ticket.updatedAt).toLocaleDateString()}
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="font-medium text-lg">{ticket.product.model}</div>
                                    <div className="text-sm text-slate-500">{ticket.customer.name}</div>
                                </div>

                                <div className="flex gap-2">
                                    {ticket.status === RepairStatus.ST1_CS_INTAKE && (
                                        <Button size="sm" onClick={() => handleAction(ticket, "RECEIVE")}>
                                            <PackageCheck className="mr-2 h-4 w-4" /> {t.gr.receiveItem}
                                        </Button>
                                    )}
                                    {ticket.status === RepairStatus.ST2_GR_RECEIVED && (
                                        <>
                                            <Button size="sm" variant="outline" onClick={() => handleAction(ticket, "SEND_DC")}>
                                                <MapPin className="mr-2 h-4 w-4" /> {t.gr.sendToDC}
                                            </Button>
                                            <Button size="sm" onClick={() => handleAction(ticket, "SEND_VENDOR")}>
                                                <Truck className="mr-2 h-4 w-4" /> {t.gr.directVendor}
                                            </Button>
                                        </>
                                    )}
                                    {ticket.status === RepairStatus.ST6_REPAIR_COMPLETE && (
                                        <>
                                            <Link href={`/tablet/pickup/${ticket.id}`} target="_blank">
                                                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                                                    <Tablet className="mr-2 h-4 w-4" /> {t.gr.tabletHandover}
                                                </Button>
                                            </Link>
                                            <Button size="sm" variant="outline" onClick={() => handleAction(ticket, "CLOSE")}>
                                                <CheckCircle className="mr-2 h-4 w-4" /> {t.gr.manualClose}
                                            </Button>
                                        </>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {grTickets.length === 0 && (
                    <div className="text-center py-10 text-slate-500">
                        {t.gr.noPending}
                    </div>
                )}
            </div>

            {/* Modal */}
            {modalMode && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg w-full max-w-md">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold">
                                {modalMode === "RECEIVE" ? "Receive Item" :
                                    modalMode === "SEND_DC" ? "Send to DC" : "Send to Vendor"}
                            </h3>
                            <button onClick={() => setModalMode(null)}><X className="h-5 w-5" /></button>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <Label>{t.gr.receiverName}</Label>
                                <Input
                                    value={formData.receiver}
                                    onChange={(e) => setFormData({ ...formData, receiver: e.target.value })}
                                    placeholder="Enter name..."
                                />
                            </div>
                            {modalMode === "RECEIVE" && (
                                <div>
                                    <Label>{t.gr.locationCode}</Label>
                                    <Input
                                        value={formData.locationCode}
                                        onChange={(e) => setFormData({ ...formData, locationCode: e.target.value })}
                                        placeholder="e.g. SHELF-A1"
                                    />
                                </div>
                            )}
                            {modalMode !== "RECEIVE" && (
                                <div>
                                    <Label>Date</Label>
                                    <Input
                                        type="date"
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                    />
                                </div>
                            )}
                            <div className="flex justify-end gap-2 pt-4">
                                <Button variant="outline" onClick={() => setModalMode(null)}>{t.common.cancel}</Button>
                                <Button onClick={handleSubmit}>{t.common.confirm}</Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
