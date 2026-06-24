'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input, Card, CardHeader, CardTitle, CardContent } from "@/components/ui-components";
import { useLanguage } from "@/contexts/LanguageContext";

export function LoginForm() {
    const { t } = useLanguage();
    const router = useRouter();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const formData = new FormData(e.currentTarget);
        const res = await fetch('/api/login', {
            method: 'POST',
            body: formData,
        });
        const result = await res.json();

        if (result.success) {
            const role = result.role;
            if (role === 'CS') router.push('/cs');
            else if (role === 'GR') router.push('/gr');
            else if (role === 'DC') router.push('/dc');
            else if (role === 'VENDOR') router.push('/vendor');
            else router.push('/dashboard');
            router.refresh();
        } else {
            setError('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง / Invalid credentials');
            setLoading(false);
        }
    };

    return (
        <Card className="w-full max-w-sm shadow-lg">
            <CardHeader>
                <CardTitle className="text-2xl text-center">{t.login.title}</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <label htmlFor="username" className="text-sm font-medium">{t.login.username}</label>
                        <Input id="username" name="username" placeholder={t.login.usernamePlaceholder} required />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="password" className="text-sm font-medium">{t.login.password}</label>
                        <Input id="password" name="password" type="password" placeholder={t.login.passwordPlaceholder} required />
                    </div>
                    {error && <p className="text-sm text-red-500 text-center">{error}</p>}
                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? t.common.loading : t.login.submit}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
