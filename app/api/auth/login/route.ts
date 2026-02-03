import { NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { comparePassword, signToken } from '@/app/lib/auth';
import { z } from 'zod';
import { cookies } from 'next/headers';

const loginSchema = z.object({
    emailAddress: z.string().email(),
    password: z.string(),
});

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const result = loginSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json({ error: "Invalid input" }, { status: 400 });
        }

        const { emailAddress, password } = result.data;

        console.log("Login attempt for:", emailAddress);

        const user = await prisma.user.findUnique({
            where: { emailAddress },
        });

        console.log("User found:", user ? "Yes" : "No");

        if (!user) {
            return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
        }

        console.log("Stored hash:", user.password);
        console.log("Input password:", password);

        const isValid = await comparePassword(password, user.password);

        console.log("Password valid:", isValid);

        if (!isValid) {
            return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
        }

        const token = signToken({ userId: user.userId, email: user.emailAddress, name: user.userName });

        const cookieStore = await cookies();
        cookieStore.set('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 24 * 7, // 1 week
            path: '/',
        });

        return NextResponse.json({ message: "Login successful", user: { id: user.userId, name: user.userName, email: user.emailAddress } });

    } catch (error) {
        console.error("Login Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
