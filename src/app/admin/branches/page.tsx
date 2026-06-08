import { createBranch, getBranches, toggleBranchStatus } from "@/lib/actions";
import { Button, Input, Card, CardHeader, CardTitle, CardContent, Badge } from "@/components/ui-components";
import { Building2, Power, Users } from "lucide-react";
import { redirect } from "next/navigation";

export const dynamic = 'force-dynamic';

export default async function BranchesPage() {
    const branches = await getBranches();

    async function onCreate(formData: FormData) {
        "use server";
        await createBranch(formData);
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Branch Management</h1>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Create Branch Form */}
                <Card className="md:col-span-1 h-fit">
                    <CardHeader>
                        <CardTitle className="text-lg">Add New Branch</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form action={onCreate} className="space-y-4">
                            <div className="grid gap-2">
                                <label htmlFor="name" className="text-sm font-medium">Branch Name</label>
                                <Input id="name" name="name" placeholder="Headquarters" required />
                            </div>
                            <div className="grid gap-2">
                                <label htmlFor="shortName" className="text-sm font-medium">Short Name / Prefix</label>
                                <Input id="shortName" name="shortName" placeholder="e.g. BNN" required maxLength={5} className="uppercase" />
                                <p className="text-xs text-slate-500">Code will be generated (e.g. BNN-001)</p>
                            </div>
                            <Button type="submit" className="w-full">
                                <Building2 className="mr-2 h-4 w-4" /> Create Branch
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Branch List */}
                <div className="md:col-span-2 space-y-4">
                    <h2 className="text-xl font-semibold">All Branches</h2>
                    <div className="grid gap-4">
                        {branches.map((branch: any) => (
                            <Card key={branch.id} className={branch.status === "CLOSED" ? "opacity-75 bg-slate-50" : ""}>
                                <CardContent className="p-6 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className={`p-3 rounded-full ${branch.status === "OPEN" ? "bg-blue-100 text-blue-600" : "bg-slate-200 text-slate-500"}`}>
                                            <Building2 className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg">{branch.name}</h3>
                                            <div className="flex items-center gap-2 text-sm text-slate-500">
                                                <Badge variant="outline">{branch.code}</Badge>
                                                <span className="flex items-center gap-1">
                                                    <Users className="h-3 w-3" /> {branch._count.users} Users
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <Badge variant={branch.status === "OPEN" ? "default" : "secondary"}>
                                            {branch.status}
                                        </Badge>

                                        <form action={async () => {
                                            "use server";
                                            await toggleBranchStatus(branch.id, branch.status);
                                        }}>
                                            <Button variant="outline" size="sm" type="submit"
                                                className={branch.status === "OPEN" ? "text-red-500 hover:text-red-600" : "text-green-600 hover:text-green-700"}
                                            >
                                                <Power className="mr-2 h-4 w-4" />
                                                {branch.status === "OPEN" ? "Close" : "Open"}
                                            </Button>
                                        </form>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                        {branches.length === 0 && (
                            <div className="text-center py-10 text-slate-500 bg-slate-50 rounded-lg border border-dashed">
                                No branches configured yet.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
