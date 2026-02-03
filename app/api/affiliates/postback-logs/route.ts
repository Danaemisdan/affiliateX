import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
    // Return mock logs for demonstration as we didn't add a Log table yet.
    // In production, we would query prisma.postbackLog.findMany()

    // Simulating logs based on actual conversions
    const conversions = await prisma.conversion.findMany({
        include: { affiliate: { include: { user: true } } },
        take: 20,
        orderBy: { convertedAt: 'desc' }
    });

    const logs = conversions.map(c => ({
        createdAt: c.convertedAt,
        affiliateName: c.affiliate.user.name,
        clickId: c.clickId || 'N/A',
        success: c.status === 'APPROVED',
        responseBody: c.status === 'APPROVED' ? '{"success": true}' : 'Timeout'
    }));

    return NextResponse.json(logs);
}
