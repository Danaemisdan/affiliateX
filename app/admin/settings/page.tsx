import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SettingsPage() {
    return (
        <div className="p-8 space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
                    <p className="text-muted-foreground mt-2">Manage your platform configuration.</p>
                </div>
            </div>

            <Tabs defaultValue="general" className="w-full">
                <TabsList className="bg-zinc-900/50">
                    <TabsTrigger value="general">General</TabsTrigger>
                    <TabsTrigger value="payouts">Payouts</TabsTrigger>
                    <TabsTrigger value="notifications">Notifications</TabsTrigger>
                    <TabsTrigger value="security">Security</TabsTrigger>
                </TabsList>

                <TabsContent value="general" className="mt-6">
                    <Card className="glass-card">
                        <CardHeader>
                            <CardTitle>Platform Settings</CardTitle>
                            <CardDescription>
                                Configure general platform details visible to users.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid w-full max-w-sm items-center gap-1.5">
                                <Label htmlFor="platformName">Platform Name</Label>
                                <Input type="text" id="platformName" placeholder="AffiliateX" defaultValue="AffiliateX" />
                            </div>
                            <div className="grid w-full max-w-sm items-center gap-1.5">
                                <Label htmlFor="supportEmail">Support Email</Label>
                                <Input type="email" id="supportEmail" placeholder="support@affiliatex.com" defaultValue="support@affiliatex.com" />
                            </div>
                            <Button variant="secondary">Save Changes</Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="payouts" className="mt-6">
                    <Card className="glass-card">
                        <CardHeader>
                            <CardTitle>Payout Configuration</CardTitle>
                            <CardDescription>
                                Set default commission structures and payment thresholds.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-sm text-muted-foreground text-center py-8">
                                Payout settings are managed by your payment processor.
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="notifications">
                    <Card className="glass-card">
                        <CardContent className="pt-6">
                            <p className="text-muted-foreground">Notification settings placeholder.</p>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="security">
                    <Card className="glass-card">
                        <CardContent className="pt-6">
                            <p className="text-muted-foreground">Security settings placeholder.</p>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
