import { createUser, getBranches } from "@/lib/actions";
import { Button, Input, Card, CardHeader, CardTitle, CardContent } from "@/components/ui-components";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function NewUserPage() {
    const branches = await getBranches();

    async function onSubmit(formData: FormData) {
        "use server";
        const result = await createUser(formData);
        if (result.success) {
            redirect("/admin/users");
        }
    }

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold">Add New User</h1>
                <p className="text-slate-500">Create a new account for Admin, Staff, or Supervisor.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>User Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <form action={onSubmit} className="space-y-4">
                        <div className="grid gap-2">
                            <label htmlFor="name" className="text-sm font-medium">Full Name</label>
                            <Input id="name" name="name" placeholder="John Doe" required />
                        </div>

                        <div className="grid gap-2">
                            <label htmlFor="username" className="text-sm font-medium">Username</label>
                            <Input id="username" name="username" placeholder="jdoe" required />
                        </div>

                        <div className="grid gap-2">
                            <label htmlFor="password" className="text-sm font-medium">Password</label>
                            <Input id="password" name="password" type="password" required />
                        </div>

                        <div className="grid gap-2">
                            <label htmlFor="role" className="text-sm font-medium">Role</label>
                            <select
                                id="role"
                                name="role"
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
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <option value="">-- No Branch (Global Admin) --</option>
                                {branches.map((branch: any) => (
                                    <option key={branch.id} value={branch.id}>
                                        {branch.name} ({branch.code}) {branch.status === 'CLOSED' ? '(Closed)' : ''}
                                    </option>
                                ))}
                            </select>
                            <p className="text-xs text-slate-500">Optional for Admins, Recommended for Staff/Supervisors.</p>
                        </div>

                        <div className="pt-4 flex justify-end gap-4">
                            <Link href="/admin/users">
                                <Button variant="outline" type="button">Cancel</Button>
                            </Link>
                            <Button type="submit">Create User</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
