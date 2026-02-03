"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";

export default function PostbackLogsPage() {
    // In a real app, we would fetch from a database table 'PostbackLog'. 
    // For this task, we'll simulate or fetch from a new endpoint if I created the model.
    // I haven't created a 'PostbackLog' model yet, so I will display the Conversions which are effectively the successful postbacks.

    const [logs, setLogs] = useState<any[]>([]);

    useEffect(() => {
        // Fetch conversions as a proxy for logs
        fetch('/api/stats')
            .then(res => res.json())
            .then(data => {
                // Transform data for log view if needed, or just fetch from a specific log endpoint
                // Let's create a dedicated endpoint for clarity
                fetch('/api/affiliates/postback-logs')
                    .then(r => r.json())
                    .then(d => setLogs(d));
            });
    }, []);

    return (
        <div className="p-8 space-y-8">
            <h2 className="text-3xl font-bold tracking-tight">Postback Dispatches</h2>
            <p className="text-muted-foreground">Log of all server-to-server postbacks sent to affiliates.</p>

            <Card className="glass-card">
                <CardHeader>
                    <CardTitle>Recent Dispatches</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border border-white/10 overflow-hidden">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-zinc-900 text-zinc-400">
                                <tr>
                                    <th className="p-3">Time</th>
                                    <th className="p-3">Affiliate</th>
                                    <th className="p-3">Click ID</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Response</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {logs.map((log, i) => (
                                    <tr key={i} className="hover:bg-white/5">
                                        <td className="p-3 font-mono text-xs">{new Date(log.createdAt).toLocaleString()}</td>
                                        <td className="p-3">{log.affiliateName}</td>
                                        <td className="p-3 font-mono text-xs">{log.clickId}</td>
                                        <td className="p-3">
                                            <Badge variant={log.success ? "default" : "destructive"} className={log.success ? "bg-emerald-500/20 text-emerald-400" : ""}>
                                                {log.success ? "200 OK" : "FAILED"}
                                            </Badge>
                                        </td>
                                        <td className="p-3 text-xs text-zinc-500 truncate max-w-[200px]">{log.responseBody}</td>
                                    </tr>
                                ))}
                                {logs.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="p-8 text-center text-muted-foreground">
                                            No postback logs found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
