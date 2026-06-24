import { login } from "@/lib/auth";
import { Button, Input, Card, CardHeader, CardTitle, CardContent } from "@/components/ui-components";
import { redirect } from "next/navigation";
import { LoginForm } from "./LoginForm";

export default function LoginPage() {
    return (
        <div className="flex h-screen items-center justify-center bg-slate-50">
            <LoginForm />
        </div>
    );
}
