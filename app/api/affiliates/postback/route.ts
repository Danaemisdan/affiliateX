import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
    // Mock user identification - in prod get session
    const affiliate = await prisma.affiliate.findFirst({
        include: { postbackConfig: true }
    });

    if (!affiliate) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    return NextResponse.json({ url: affiliate.postbackConfig?.globalUrl || "" });
}

export async function POST(request: Request) {
    const body = await request.json();
    const affiliate = await prisma.affiliate.findFirst(); // Mock auth

    if (!affiliate) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await prisma.affiliatePostbackConfig.upsert({
        where: { affiliateId: affiliate.id },
        update: { globalUrl: body.url },
        create: {
            affiliateId: affiliate.id,
            globalUrl: body.url
        }
    });

    return NextResponse.json({ success: true });
}
