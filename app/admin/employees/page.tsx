import prisma from "@/lib/prisma";
import EmployeesList from "./employees-list";

export const dynamic = 'force-dynamic';

export default async function EmployeesPage() {
    const employees = await prisma.employee.findMany({
        include: {
            user: true
        },
        orderBy: {
            hireDate: 'desc'
        }
    });

    const formattedEmployees = employees.map(emp => ({
        id: emp.id,
        name: emp.user.name,
        email: emp.user.email,
        role: emp.position,
        joinedAt: emp.hireDate
    }));

    return <EmployeesList initialEmployees={formattedEmployees} />;
}
