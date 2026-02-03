import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const employees = await prisma.employee.findMany({
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        createdAt: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });

        // Transform to match frontend expectations
        const transformedEmployees = employees.map((emp) => ({
            id: emp.id,
            name: emp.user.name,
            email: emp.user.email,
            role: emp.position,
            joinedAt: emp.hireDate.toISOString(),
        }));

        return NextResponse.json(transformedEmployees);
    } catch (error) {
        console.error('Error fetching employees:', error);
        return NextResponse.json({ error: 'Failed to fetch employees' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Create user first
        const user = await prisma.user.create({
            data: {
                email: body.email,
                name: body.name,
                role: 'EMPLOYEE',
                password: body.password || 'changeme123', // In production, hash this!
            },
        });

        // Create employee profile
        const employee = await prisma.employee.create({
            data: {
                userId: user.id,
                position: body.role,
                department: body.department || 'General',
                phone: body.phone,
                salary: body.salary ? parseFloat(body.salary) : null,
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        createdAt: true,
                    },
                },
            },
        });

        // Transform response
        const transformedEmployee = {
            id: employee.id,
            name: employee.user.name,
            email: employee.user.email,
            role: employee.position,
            joinedAt: employee.hireDate.toISOString(),
        };

        return NextResponse.json(transformedEmployee, { status: 201 });
    } catch (error) {
        console.error('Error creating employee:', error);
        return NextResponse.json({ error: 'Failed to create employee' }, { status: 500 });
    }
}
