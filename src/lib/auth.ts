import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { redirect } from 'next/navigation';

const secretKey = "secret"; // TODO: Move to process.env.JWT_SECRET
const key = new TextEncoder().encode(secretKey);

export async function encrypt(payload: any) {
    return await new SignJWT(payload)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('24h') // Session expires in 24 hours
        .sign(key);
}

export async function decrypt(input: string): Promise<any> {
    const { payload } = await jwtVerify(input, key, {
        algorithms: ['HS256'],
    });
    return payload;
}

export async function login(formData: FormData) {
    const username = formData.get("username") as string;
    const password = formData.get("password") as string;

    // Verify User (Simple check, password hashing recommended for production)
    const user = await prisma.user.findFirst({
        where: { username, password }, // Plain text password check for POC
        include: { branch: true }
    });

    if (!user) {
        return { success: false, error: "Invalid credentials" };
    }

    // Create Session
    const session = await encrypt({
        user: {
            id: user.id,
            name: user.name,
            role: user.role,
            branchId: user.branchId,
            branchCode: user.branch?.code || 'Global'
        },
        expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });

    // Save to Cookie
    (await cookies()).set("session", session, { expires: new Date(Date.now() + 24 * 60 * 60 * 1000), httpOnly: true });

    return { success: true, role: user.role };
}

export async function logout() {
    (await cookies()).delete("session");
    redirect("/login");
}

export async function getSession() {
    const session = (await cookies()).get("session")?.value;
    if (!session) return null;
    try {
        return await decrypt(session);
    } catch (error) {
        return null;
    }
}

export async function updateSession(request: NextRequest) {
    const session = request.cookies.get("session")?.value;
    if (!session) return;

    // Refresh session expiration on activity
    const parsed = await decrypt(session);
    parsed.expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const res = NextResponse.next();
    res.cookies.set({
        name: "session",
        value: await encrypt(parsed),
        httpOnly: true,
        expires: parsed.expires,
    });
    return res;
}
