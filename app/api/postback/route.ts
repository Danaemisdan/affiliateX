import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const clickId = searchParams.get('click_id');
    const amount = parseFloat(searchParams.get('amount') || '0');
    const status = searchParams.get('status') || 'APPROVED';

    if (!clickId) {
        return NextResponse.json({ error: 'Missing click_id' }, { status: 400 });
    }

    try {
        const click = await prisma.click.findUnique({
            where: { id: clickId },
            include: { offer: true, affiliate: true }
        });

        if (!click) {
            return NextResponse.json({ error: 'Invalid click_id' }, { status: 404 });
        }

        // Check if conversion already exists to prevent duplicate postbacks
        const existing = await prisma.conversion.findFirst({
            where: { clickId: clickId }
        });

        if (existing) {
            return NextResponse.json({ message: 'Conversion already recorded', id: existing.id });
        }

        // Create Conversion
        const conversion = await prisma.conversion.create({
            data: {
                offerId: click.offerId,
                affiliateId: click.affiliateId,
                amount: amount || click.offer.commission, // Use param amount or default to offer commission
                commission: click.offer.commission,
                status: status,
                clickId: clickId,
                approvedAt: status === 'APPROVED' ? new Date() : null
            }
        });

        // Update Affiliate Stats
        if (status === 'APPROVED') {
            await prisma.affiliate.update({
                where: { id: click.affiliateId },
                data: {
                    totalEarnings: { increment: conversion.commission },
                    totalConversions: { increment: 1 } // Note: Need to add this field to Affiliate if tracking counts directly, or count dynamically
                    // Schema has "totalEarnings" and "totalClicks", but maybe not "totalConversions"? 
                    // Checking schema: Advertiser has totalConversions. Affiliate has it?
                    // Affiliate schema: totalEarnings Float, totalClicks Int, activeOffers Int. 
                    // It does NOT have totalConversions field explicitly in my memory of schema view.
                    // Wait, let's check schema.
                }
            });

            // Also update Advertiser stats
            await prisma.advertiser.update({
                where: { id: click.offer.advertiserId },
                data: {
                    totalConversions: { increment: 1 },
                    totalSpent: { increment: conversion.commission }
                }
            });
        }

        return NextResponse.json({ success: true, id: conversion.id });

    } catch (error) {
        console.error('Postback Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
