import Link from "next/link";
import { Plus, Search, Filter, Printer, Eye } from "lucide-react";
import { Button, Input, Card, CardHeader, CardTitle, CardContent, Badge } from "@/components/ui-components";
import { getTickets } from "@/lib/actions";

export const dynamic = 'force-dynamic';

export default async function CSPage() {
    const tickets: any[] = await getTickets(); // Casting to any[] for now to bypass strict DB type checks before generation

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">CS Dashboard</h1>
                <Link href="/cs/new">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" /> New Ticket
                    </Button>
                </Link>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                    <Input placeholder="Search ticket number, customer..." className="pl-9" />
                </div>
                <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" /> Filter
                </Button>
            </div>

            <div className="grid gap-4">
                {tickets.length === 0 && (
                    <div className="text-center py-10 text-slate-500">
                        No tickets found. Create one to get started.
                        <br />(Ensure database connection is active)
                    </div>
                )}
                {tickets.map((ticket: any) => (
                    <Card key={ticket.id} className="hover:bg-slate-50 transition-colors cursor-pointer">
                        <CardContent className="p-6 flex items-center justify-between">
                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <span className="font-semibold text-lg">{ticket.ticketNumber}</span>
                                    <Badge variant={
                                        ticket.status === "INITIATED" ? "secondary" :
                                            ticket.status === "QUOTATION_PENDING" ? "warning" : "default"
                                    }>
                                        {ticket.status}
                                    </Badge>
                                </div>
                                <div className="text-sm text-slate-500">
                                    {ticket.product?.model || 'Unknown Product'} - {ticket.customer?.name || 'Unknown Customer'}
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="text-right text-sm text-slate-500">
                                    <div>Created: {new Date(ticket.createdAt).toLocaleDateString()}</div>
                                    <div>Channel: {ticket.channel}</div>
                                </div>
                                <div className="flex gap-2">
                                    <Link href={`/cs/${ticket.id}`} title="View Details">
                                        <Button variant="ghost" size="icon">
                                            <Eye className="h-4 w-4" />
                                        </Button>
                                    </Link>
                                    <Link href={`/cs/print/${ticket.id}`} title="Print Receipt">
                                        <Button variant="outline" size="icon">
                                            <Printer className="h-4 w-4" />
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
