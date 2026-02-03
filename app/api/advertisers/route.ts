import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Create User + Advertiser Profile
        const user = await prisma.user.create({
            data: {
                name: body.name,
                email: body.email,
                password: body.password, // In prod, hash this
                role: 'ADVERTISER',
                advertiser: {
                    create: {
                        company: body.company || body.name + "'s Company",
                    }
                }
            }
        });

        return NextResponse.json({ success: true, id: user.id });
    } catch (error) {
        console.error("Create Advertiser Error:", error);
        return NextResponse.json({ error: "Creation failed (Email might be taken)" }, { status: 400 });
    }
}
