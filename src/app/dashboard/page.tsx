import { getTickets } from "@/lib/actions";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui-components";
import { BarChart3, Activity, AlertCircle, CheckCircle } from "lucide-react";
import { DashboardChart } from "@/components/dashboard-chart";

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
    // Fetch tickets from Server Action (DB)
    const tickets: any[] = await getTickets();

    // Basic stats calculation based on DB data
    const totalTickets = tickets.length;
    // Statuses considered 'active' (not closed)
    const pendingCount = tickets.filter((t: any) => !["CLOSED", "REPAIR_COMPLETED"].includes(t.status)).length;
    // Statuses needing attention
    const criticalCount = tickets.filter((t: any) => ["QUOTATION_PENDING", "WAITING_FOR_APPROVAL"].includes(t.status)).length;
    // Statuses considered completed
    const completedCount = tickets.filter((t: any) => ["CLOSED", "REPAIR_COMPLETED"].includes(t.status)).length;

    // Group tickets by status for the chart
    const statusCounts = tickets.reduce((acc: any, ticket: any) => {
        acc[ticket.status] = (acc[ticket.status] || 0) + 1;
        return acc;
    }, {});

    const chartData = Object.keys(statusCounts).map(key => ({
        name: key.replace(/_/g, ' '),
        value: statusCounts[key]
    })).sort((a, b) => b.value - a.value);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Tickets</CardTitle>
                        <BarChart3 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalTickets}</div>
                        <p className="text-xs text-muted-foreground">All time</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{pendingCount}</div>
                        <p className="text-xs text-muted-foreground">Currently in progress</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Attention Needed</CardTitle>
                        <AlertCircle className="h-4 w-4 text-yellow-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{criticalCount}</div>
                        <p className="text-xs text-muted-foreground">Quotations/Approvals pending</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Completed</CardTitle>
                        <CheckCircle className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{completedCount}</div>
                        <p className="text-xs text-muted-foreground">Successfully closed</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-8">
                            {tickets.slice(0, 5).map((ticket: any) => (
                                <div key={ticket.id} className="flex items-center">
                                    <div className="w-2 h-2 rounded-full bg-slate-400 mr-2" />
                                    <div className="ml-4 space-y-1">
                                        <p className="text-sm font-medium leading-none">{ticket.ticketNumber}</p>
                                        <p className="text-sm text-muted-foreground">
                                            {ticket.status}
                                        </p>
                                    </div>
                                    <div className="ml-auto font-medium text-sm text-slate-600">
                                        {ticket.customer?.name || 'Unknown Customer'}
                                    </div>
                                    <div className="ml-4 text-xs text-slate-400">
                                        {new Date(ticket.updatedAt).toLocaleDateString()}
                                    </div>
                                </div>
                            ))}
                            {tickets.length === 0 && (
                                <div className="text-center text-sm text-slate-500">No recent activity</div>
                            )}
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col">
                    <CardHeader>
                        <CardTitle>Tickets by Status</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col items-center justify-center">
                        <DashboardChart data={chartData} />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
