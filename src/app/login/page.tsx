import { login } from "@/lib/auth";
import { Button, Input, Card, CardHeader, CardTitle, CardContent } from "@/components/ui-components";
import { redirect } from "next/navigation";

export default function LoginPage() {
    async function onSubmit(formData: FormData) {
        "use server";
        const result = await login(formData);
        if (result.success) {
            // Redirect based on user role
            const role = result.role;
            if (role === 'CS') redirect("/cs");
            else if (role === 'GR') redirect("/gr");
            else if (role === 'DC') redirect("/dc");
            else if (role === 'VENDOR') redirect("/vendor");
            else redirect("/dashboard");
        } else {
            // Handle error (simple alert for POC, ideally set state)
            console.error("Login failed");
        }
    }

    return (
        <div className="flex h-screen items-center justify-center bg-slate-50">
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle className="text-2xl text-center">Login</CardTitle>
                </CardHeader>
                <CardContent>
                    <form action={onSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label htmlFor="username" className="text-sm font-medium">Username</label>
                            <Input id="username" name="username" placeholder="Enter your username" required />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="password" className="text-sm font-medium">Password</label>
                            <Input id="password" name="password" type="password" placeholder="Enter your password" required />
                        </div>
                        <Button type="submit" className="w-full">Sign In</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
