import Link from "next/link";

import { updateUser, getUser, getBranches } from "@/lib/actions";
import { Button, Input, Card, CardHeader, CardTitle, CardContent } from "@/components/ui-components";
import { redirect } from "next/navigation";

export default async function EditUserPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const user = await getUser(id);
    const branches = await getBranches();

    if (!user) {
        return <div>User not found</div>;
    }

    async function onSubmit(formData: FormData) {
        "use server";
        const result = await updateUser(id, formData);
        if (result.success) {
            redirect("/admin/users");
        }
    }

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold">Edit User</h1>
                <p className="text-slate-500">Update user details and branch assignment.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>User Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <form action={onSubmit} className="space-y-4">
                        <div className="grid gap-2">
                            <label htmlFor="name" className="text-sm font-medium">Full Name</label>
                            <Input id="name" name="name" defaultValue={user.name} required />
                        </div>

                        <div className="grid gap-2">
                            <label htmlFor="username" className="text-sm font-medium">Username</label>
                            <Input id="username" name="username" defaultValue={user.username} required />
                        </div>

                        <div className="grid gap-2">
                            <label htmlFor="password" className="text-sm font-medium">New Password</label>
                            <Input id="password" name="password" type="password" placeholder="Leave blank to keep unchanged" />
                        </div>

                        <div className="grid gap-2">
                            <label htmlFor="role" className="text-sm font-medium">Role</label>
                            <select
                                id="role"
                                name="role"
                                defaultValue={user.role}
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                required
                            >
                                <option value="STAFF">Staff</option>
                                <option value="SUPERVISOR">Supervisor</option>
                                <option value="ADMIN">Admin</option>
                            </select>
                        </div>

                        <div className="grid gap-2">
                            <label htmlFor="branchId" className="text-sm font-medium">Branch Assignment</label>
                            <select
                                id="branchId"
                                name="branchId"
                                defaultValue={user.branchId || ""}
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <option value="">-- No Branch (Global Admin) --</option>
                                {branches.map((branch: any) => (
                                    <option key={branch.id} value={branch.id}>
                                        {branch.name} ({branch.code}) {branch.status === 'CLOSED' ? '(Closed)' : ''}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="pt-4 flex justify-end gap-4">
                            <Link href="/admin/users">
                                <Button variant="outline" type="button">Cancel</Button>
                            </Link>
                            <Button type="submit">Update User</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
