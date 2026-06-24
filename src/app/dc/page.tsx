"use client";

import { useState, useEffect } from "react";
import { Package, Truck, Clock, AlertTriangle, CheckCircle2, Play, Check, ChevronRight } from "lucide-react";
import { Button, Card, CardHeader, CardTitle, CardContent, Badge, Input, Label } from "@/components/ui-components";
import { getTickets, updateTicketStatus, getVendors } from "@/lib/actions";
import { RepairStatus } from "@/types/repair";

export default function DCPage() {
    const [tickets, setTickets] = useState<any[]>([]);
    const [vendors, setVendors] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<"INBOUND" | "DISPATCH" | "PROGRESS">("INBOUND");
    const [selectedTicket, setSelectedTicket] = useState<any>(null);
    const [modalMode, setModalMode] = useState<"RECEIVE" | "DISPATCH" | "PROGRESS_START" | "PROGRESS_END" | null>(null);
    
    // Form fields
    const [formData, setFormData] = useState({
        receiver: "",
        vendorId: "",
        notes: "",
        date: new Date().toISOString().split('T')[0]
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        const ticketData = await getTickets();
        const vendorData = await getVendors();
        setTickets(ticketData);
        setVendors(vendorData.filter((v: any) => v.status === "ACTIVE"));
        setLoading(false);
    };

    const handleAction = (ticket: any, mode: "RECEIVE" | "DISPATCH" | "PROGRESS_START" | "PROGRESS_END") => {
        setSelectedTicket(ticket);
        setModalMode(mode);
        setFormData({
            receiver: "",
            vendorId: ticket.vendorId || "",
            notes: "",
            date: new Date().toISOString().split('T')[0]
        });
    };

    const handleSubmit = async () => {
        if (!selectedTicket || !modalMode) return;

        let status = "";
        let additionalData: any = {};
        let notes = formData.notes;

        if (modalMode === "RECEIVE") {
            status = RepairStatus.ST3_DC_RECEIVED;
            additionalData = {
                dcReceiver: formData.receiver || "DC Staff",
                dcReceiveDate: new Date(formData.date)
            };
            notes = notes || `DC received product. Receiver: ${formData.receiver || "DC Staff"}`;
        } else if (modalMode === "DISPATCH") {
            status = RepairStatus.ST4_WAIT_VENDOR;
            additionalData = {
                vendorId: formData.vendorId,
                vendorNotifiedAt: new Date(formData.date)
            };
            const vendorName = vendors.find(v => v.id === formData.vendorId)?.name || "Vendor";
            notes = notes || `Dispatched to Vendor: ${vendorName}`;
        } else if (modalMode === "PROGRESS_START") {
            status = RepairStatus.ST5_UNDER_REPAIR;
            notes = notes || "Vendor started repair work.";
        } else if (modalMode === "PROGRESS_END") {
            status = RepairStatus.ST6_REPAIR_COMPLETE;
            notes = notes || "Repair completed by vendor.";
        }

        await updateTicketStatus(selectedTicket.id, status, notes, additionalData);
        setModalMode(null);
        fetchData();
    };

    // Filter tickets per tab
    const inboundTickets = tickets.filter(t => t.status === RepairStatus.ST2_GR_RECEIVED);
    const dispatchTickets = tickets.filter(t => t.status === RepairStatus.ST3_DC_RECEIVED);
    const progressTickets = tickets.filter(t => 
        t.status === RepairStatus.ST4_WAIT_VENDOR || t.status === RepairStatus.ST5_UNDER_REPAIR
    );

    const overdueCount = tickets.filter(t => t.overdueDays > 0).length;

    if (loading) return <div className="p-8 text-center">Loading DC Dashboard...</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">Distribution Center (DC) Portal</h1>
                {overdueCount > 0 && (
                    <Badge variant="destructive" className="animate-bounce py-1.5 px-3">
                        <AlertTriangle className="mr-1.5 h-4 w-4" /> {overdueCount} Overdue SLA
                    </Badge>
                )}
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="bg-blue-50 border-blue-100">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-blue-600">Pending Inbound</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-900">{inboundTickets.length}</div>
                        <p className="text-xs text-blue-500 mt-1">Awaiting DC receipt</p>
                    </CardContent>
                </Card>
                <Card className="bg-amber-50 border-amber-100">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-amber-600">Pending Dispatch</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-amber-900">{dispatchTickets.length}</div>
                        <p className="text-xs text-amber-500 mt-1">At DC, ready for Vendor</p>
                    </CardContent>
                </Card>
                <Card className="bg-purple-50 border-purple-100">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-purple-600">Under Repair</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-purple-900">{progressTickets.length}</div>
                        <p className="text-xs text-purple-500 mt-1">Currently with Vendor</p>
                    </CardContent>
                </Card>
                <Card className={overdueCount > 0 ? "bg-red-50 border-red-100 animate-pulse" : "bg-green-50 border-green-100"}>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium className={overdueCount > 0 ? 'text-red-600' : 'text-green-600'}">SLA Overdue</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className={`text-2xl font-bold ${overdueCount > 0 ? 'text-red-900' : 'text-green-900'}`}>{overdueCount}</div>
                        <p className={`text-xs ${overdueCount > 0 ? 'text-red-500 font-medium' : 'text-green-500'} mt-1`}>
                            {overdueCount > 0 ? "Attention required" : "All clean"}
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Tabs */}
            <div className="border-b border-slate-200">
                <nav className="-mb-px flex space-x-8">
                    <button
                        onClick={() => setActiveTab("INBOUND")}
                        className={`pb-4 px-1 border-b-2 font-medium text-sm transition-all ${
                            activeTab === "INBOUND" 
                            ? "border-blue-600 text-blue-600" 
                            : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
                        }`}
                    >
                        1. Inbound Receive ({inboundTickets.length})
                    </button>
                    <button
                        onClick={() => setActiveTab("DISPATCH")}
                        className={`pb-4 px-1 border-b-2 font-medium text-sm transition-all ${
                            activeTab === "DISPATCH" 
                            ? "border-blue-600 text-blue-600" 
                            : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
                        }`}
                    >
                        2. Vendor Dispatch ({dispatchTickets.length})
                    </button>
                    <button
                        onClick={() => setActiveTab("PROGRESS")}
                        className={`pb-4 px-1 border-b-2 font-medium text-sm transition-all ${
                            activeTab === "PROGRESS" 
                            ? "border-blue-600 text-blue-600" 
                            : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
                        }`}
                    >
                        3. Repair Progress ({progressTickets.length})
                    </button>
                </nav>
            </div>

            {/* Tab Panels */}
            <div className="grid gap-4">
                {activeTab === "INBOUND" && (
                    <>
                        {inboundTickets.map((ticket) => (
                            <Card key={ticket.id}>
                                <CardContent className="p-6 flex items-center justify-between">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <Badge variant="outline">{ticket.ticketNumber}</Badge>
                                            <Badge variant="secondary">{ticket.status}</Badge>
                                        </div>
                                        <div className="text-sm font-medium text-slate-900">{ticket.product.model}</div>
                                        <div className="text-xs text-slate-500">Customer: {ticket.customer.name} | Warranty: {ticket.product.warrantyStatus}</div>
                                    </div>
                                    <Button size="sm" onClick={() => handleAction(ticket, "RECEIVE")}>
                                        <Package className="mr-2 h-4 w-4" /> Confirm DC Receive
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                        {inboundTickets.length === 0 && (
                            <div className="text-center py-10 text-slate-500">No pending inbound goods from branches.</div>
                        )}
                    </>
                )}

                {activeTab === "DISPATCH" && (
                    <>
                        {dispatchTickets.map((ticket) => (
                            <Card key={ticket.id}>
                                <CardContent className="p-6 flex items-center justify-between">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <Badge variant="outline">{ticket.ticketNumber}</Badge>
                                            <Badge variant="info">{ticket.status}</Badge>
                                        </div>
                                        <div className="text-sm font-medium text-slate-900">{ticket.product.model}</div>
                                        <div className="text-xs text-slate-500">SLA Days: {ticket.product?.productTypeRelation?.slaInWarrantyDays || 15} days | Deadline: {ticket.repairDeadline ? new Date(ticket.repairDeadline).toLocaleDateString() : 'N/A'}</div>
                                    </div>
                                    <Button size="sm" variant="default" onClick={() => handleAction(ticket, "DISPATCH")}>
                                        <Truck className="mr-2 h-4 w-4" /> Dispatch to Vendor
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                        {dispatchTickets.length === 0 && (
                            <div className="text-center py-10 text-slate-500">No goods currently at DC waiting for dispatch.</div>
                        )}
                    </>
                )}

                {activeTab === "PROGRESS" && (
                    <>
                        {progressTickets.map((ticket) => (
                            <Card key={ticket.id} className={ticket.overdueDays > 0 ? "border-red-200 bg-red-50/10" : ""}>
                                <CardContent className="p-6 flex items-center justify-between">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <Badge variant="outline">{ticket.ticketNumber}</Badge>
                                            <Badge variant={ticket.status === RepairStatus.ST5_UNDER_REPAIR ? "default" : "warning"}>
                                                {ticket.status}
                                            </Badge>
                                            {ticket.overdueDays > 0 && (
                                                <Badge variant="destructive" className="animate-pulse">
                                                    Overdue {ticket.overdueDays} Days
                                                </Badge>
                                            )}
                                        </div>
                                        <div className="text-sm font-medium text-slate-900">{ticket.product.model}</div>
                                        <div className="text-xs text-slate-500 space-y-0.5">
                                            <div>Vendor: {ticket.vendor?.name || "Direct / Assigning"}</div>
                                            <div>Deadline: {ticket.repairDeadline ? new Date(ticket.repairDeadline).toLocaleDateString() : 'N/A'}</div>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        {ticket.status === RepairStatus.ST4_WAIT_VENDOR && (
                                            <Button size="sm" onClick={() => handleAction(ticket, "PROGRESS_START")}>
                                                <Play className="mr-2 h-4 w-4" /> Start Repair
                                            </Button>
                                        )}
                                        <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleAction(ticket, "PROGRESS_END")}>
                                            <Check className="mr-2 h-4 w-4" /> Complete Repair
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                        {progressTickets.length === 0 && (
                            <div className="text-center py-10 text-slate-500">No active repair orders at vendors.</div>
                        )}
                    </>
                )}
            </div>

            {/* Action Modals */}
            {modalMode && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-xl border border-slate-100">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-slate-900">
                                {modalMode === "RECEIVE" && "Confirm DC Inbound Receive"}
                                {modalMode === "DISPATCH" && "Dispatch to Repair Vendor"}
                                {modalMode === "PROGRESS_START" && "Confirm Vendor Started Repair"}
                                {modalMode === "PROGRESS_END" && "Confirm Repair Completed"}
                            </h3>
                        </div>
                        <div className="space-y-4">
                            {modalMode === "RECEIVE" && (
                                <div>
                                    <Label>Receiver / Operator Name</Label>
                                    <Input 
                                        value={formData.receiver} 
                                        onChange={(e) => setFormData({ ...formData, receiver: e.target.value })}
                                        placeholder="Enter name..."
                                    />
                                </div>
                            )}

                            {modalMode === "DISPATCH" && (
                                <div>
                                    <Label>Select Repair Vendor</Label>
                                    <select
                                        value={formData.vendorId}
                                        onChange={(e) => setFormData({ ...formData, vendorId: e.target.value })}
                                        className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-slate-950 mt-1"
                                        required
                                    >
                                        <option value="">Select Vendor...</option>
                                        {vendors.map(v => (
                                            <option key={v.id} value={v.id}>{v.name} ({v.code})</option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <div>
                                <Label>Notes / Observations (Optional)</Label>
                                <Input 
                                    value={formData.notes} 
                                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                    placeholder="Enter details..."
                                />
                            </div>

                            {modalMode === "RECEIVE" || modalMode === "DISPATCH" ? (
                                <div>
                                    <Label>Date</Label>
                                    <Input 
                                        type="date"
                                        value={formData.date} 
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                    />
                                </div>
                            ) : null}

                            <div className="flex justify-end gap-2 pt-4 border-t border-slate-100">
                                <Button variant="outline" onClick={() => setModalMode(null)}>Cancel</Button>
                                <Button onClick={handleSubmit}>Confirm</Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
