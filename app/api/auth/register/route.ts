
import { NextResponse } from 'next/server';
import { hash } from 'bcryptjs';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { email, password, name, role, companyName } = body;

        // Validation
        if (!email || !password || !name || !role) {
            return new NextResponse("Missing required fields", { status: 400 });
        }

        const existingUser = await prisma.user.findUnique({
            where: { email }
        });

        if (existingUser) {
            return new NextResponse("User already exists", { status: 400 });
        }

        const hashedPassword = await hash(password, 10);

        // Transaction to ensure atomic creation
        const newUser = await prisma.$transaction(async (tx) => {
            const user = await tx.user.create({
                data: {
                    email,
                    name,
                    password: hashedPassword,
                    role: role.toUpperCase(),
                }
            });

            if (role === 'affiliate') {
                await tx.affiliate.create({
                    data: {
                        userId: user.id,
                        website: '', // Can be updated later
                        totalEarnings: 0,
                    }
                });
            } else if (role === 'advertiser') {
                await tx.advertiser.create({
                    data: {
                        userId: user.id,
                        company: companyName || name + "'s Company",
                        activeOffers: 0,
                    }
                });
            }

            return user;
        });

        return NextResponse.json({
            user: { id: newUser.id, email: newUser.email, role: newUser.role }
        });

    } catch (error) {
        console.error("Registration Error:", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
