"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus, Search, UserCog, Mail } from "lucide-react";
import { useState } from "react";

type Employee = {
    id: string;
    name: string;
    email: string;
    role: string;
    joinedAt: string | Date;
}

export default function EmployeesList({ initialEmployees }: { initialEmployees: Employee[] }) {
    const [employeeList, setEmployeeList] = useState(initialEmployees);

    return (
        <div className="p-8 space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Employees</h2>
                    <p className="text-muted-foreground">Manage your internal team and permissions.</p>
                </div>
                <Button className="font-bold">
                    <Plus className="mr-2 h-4 w-4" /> Add Employee
                </Button>
            </div>

            <Card className="glass-card">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>Team Members ({employeeList.length})</CardTitle>
                        </div>
                        <div className="flex w-full max-w-sm items-center space-x-2">
                            <Input placeholder="Search employees..." className="w-[300px]" />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {employeeList.map((emp) => (
                            <div key={emp.id} className="flex items-center justify-between p-4 rounded-lg bg-zinc-900/30 border border-white/5">
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-500 font-bold">
                                        <UserCog className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white">{emp.name}</h4>
                                        <div className="flex items-center text-xs text-muted-foreground">
                                            <Mail className="h-3 w-3 mr-1" />
                                            {emp.email}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-8">
                                    <div className="text-center">
                                        <p className="text-xs text-muted-foreground">Role</p>
                                        <span className="inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 text-xs font-semibold text-white">
                                            {emp.role}
                                        </span>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-xs text-muted-foreground">Joined</p>
                                        <p className="font-mono text-xs">
                                            {new Date(emp.joinedAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300">
                                        Remove
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
