
import { PrismaClient } from '@prisma/client';
import { PrismaLibSql } from '@prisma/adapter-libsql';
import { hash } from 'bcryptjs';

const adapter = new PrismaLibSql({ url: process.env.DATABASE_URL || "file:./dev.db" });
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log("🌱 Starting seed...");

    // Cleanup existing data
    await prisma.click.deleteMany();
    await prisma.conversion.deleteMany();
    await prisma.offer.deleteMany();
    await prisma.employee.deleteMany();
    await prisma.affiliate.deleteMany();
    await prisma.advertiser.deleteMany();
    await prisma.user.deleteMany();

    // Common password for all demo users
    const HASHED_PASSWORD_ADMIN = await hash('admin123', 10);
    const HASHED_PASSWORD_ADVERTISER = await hash('advertiser123', 10);
    const HASHED_PASSWORD_AFFILIATE = await hash('affiliate123', 10);
    const HASHED_PASSWORD_EMPLOYEE = await hash('employee123', 10);


    // 1. Create Admin User
    const adminUser = await prisma.user.create({
        data: {
            email: 'admin@affiliatex.com',
            name: 'Admin User',
            password: HASHED_PASSWORD_ADMIN,
            role: 'ADMIN'
        }
    });

    // 2. Create Advertiser User & Profile
    const advertiserUser = await prisma.user.create({
        data: {
            email: 'advertiser@futurefinance.com',
            name: 'Sarah Smith',
            password: HASHED_PASSWORD_ADVERTISER,
            role: 'ADVERTISER'
        }
    });

    const advertiser = await prisma.advertiser.create({
        data: {
            userId: advertiserUser.id,
            company: 'Future Finance Ltd',
            website: 'https://futurefinance.com',
            activeOffers: 2
        }
    });

    // 3. Create Affiliate User & Profile
    const affiliateUser = await prisma.user.create({
        data: {
            email: 'affiliate@gmail.com',
            name: 'John Doe',
            password: HASHED_PASSWORD_AFFILIATE,
            role: 'AFFILIATE'
        }
    });

    const affiliate = await prisma.affiliate.create({
        data: {
            userId: affiliateUser.id,
            website: 'https://johndoe-blog.com',
            totalEarnings: 0,
            totalClicks: 0
        }
    });

    // 4. Create Employee User
    const employeeUser = await prisma.user.create({
        data: {
            email: 'support@affiliatex.com',
            name: 'Support Agent',
            password: HASHED_PASSWORD_EMPLOYEE,
            role: 'EMPLOYEE'
        }
    });

    await prisma.employee.create({
        data: {
            userId: employeeUser.id,
            position: 'Support Specialist',
            department: 'Customer Success',
        }
    });


    // 5. Create Offers
    // Offer 1: Finance
    const cryptoOffer = await prisma.offer.create({
        data: {
            name: 'CryptoWealth Pro',
            description: 'High-converting crypto trading course. $150 CPA.',
            category: 'Finance',
            commission: 150.00,
            conversionType: 'CPA',
            visibility: 'PUBLIC',
            url: 'https://cryptowealth.com/landing',
            sku: 'CWP-001',
            advertiserId: advertiser.id,
            isFeatured: true
        }
    });

    // Offer 2: E-commerce
    await prisma.offer.create({
        data: {
            name: 'LuxWatches Affiliate',
            description: 'Premium watch retailer affiliate program.',
            category: 'E-commerce',
            commission: 100.00,
            conversionType: 'CPS',
            visibility: 'PUBLIC',
            url: 'https://luxwatches.com/shop',
            sku: 'LW-002',
            advertiserId: advertiser.id
        }
    });

    // Offer 3: Software (Private)
    await prisma.offer.create({
        data: {
            name: 'TechMaster VPN',
            description: 'Fastest VPN service with high retention.',
            category: 'Software',
            commission: 30.00,
            conversionType: 'CPA',
            visibility: 'PRIVATE', // Testing private logic
            sku: 'TMV-003',
            url: 'https://techmastervpn.net/signup',
            advertiserId: advertiser.id,
            allowedAffiliates: {
                connect: { id: affiliate.id } // Allow our test affiliate
            }
        }
    });

    // Offer 4: Health
    await prisma.offer.create({
        data: {
            name: 'EcoSlim Detox',
            description: 'Organic weight loss supplement.',
            category: 'Health',
            commission: 45.00,
            conversionType: 'CPS',
            visibility: 'PUBLIC',
            url: 'https://ecoslim.org',
            sku: 'ESD-004',
            advertiserId: advertiser.id
        }
    });

    // 6. Create Test Data (Clicks & Conversions)
    // Create some clicks and conversions for the affiliate

    // Create clicks (Randomize to prove it's real)
    const clickCount = 67; // Specific non-round number
    for (let i = 0; i < clickCount; i++) {
        await prisma.click.create({
            data: {
                offerId: cryptoOffer.id,
                affiliateId: affiliate.id,
                ipAddress: `192.168.1.${i}`,
                country: 'US',
            },
        });
    }

    // Create conversions
    await prisma.conversion.create({
        data: {
            offerId: cryptoOffer.id,
            affiliateId: affiliate.id,
            amount: 997,
            commission: 150,
            status: 'APPROVED',
            approvedAt: new Date(),
        },
    });
    await prisma.conversion.create({
        data: {
            offerId: cryptoOffer.id,
            affiliateId: affiliate.id,
            amount: 997,
            commission: 150,
            status: 'APPROVED',
            approvedAt: new Date(),
        },
    });
    // 2 Approved = $300

    // Update affiliate stats (Legacy, but kept for consistency)
    await prisma.affiliate.update({
        where: { id: affiliate.id },
        data: {
            totalClicks: clickCount,
            totalEarnings: 300,
            activeOffers: 1
        }
    });

    console.log("✅ Seed completed!");
    console.log("📊 Created:");
    console.log("- 1 Admin (admin@affiliatex.com / admin123)");
    console.log("- 1 Advertiser (advertiser@futurefinance.com / advertiser123)");
    console.log("- 1 Affiliate (affiliate@gmail.com / affiliate123)");
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
