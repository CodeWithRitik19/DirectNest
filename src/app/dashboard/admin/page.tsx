"use client";

import { useState } from "react";
import { Users, Building, AlertTriangle, ShieldCheck, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sampleProperties } from "@/lib/mock";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PropertyCard } from "@/components/PropertyCard";

export default function AdminDashboard() {
    const [, setActiveTab] = useState("overview");

    // Mock Admin Data
    const pendingApprovals = sampleProperties.slice(10, 14);
    const totalUsers = 15342;
    const activeListings = sampleProperties.length; // 1000
    const reportedListings = 12;

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl min-h-screen">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Admin Control Panel</h1>
                    <p className="text-muted-foreground mt-1">Platform overview, user management, and moderation.</p>
                </div>
                <div className="flex items-center gap-3 bg-secondary/50 px-4 py-2 rounded-xl">
                    <ShieldCheck className="text-green-500 w-5 h-5" />
                    <span className="font-semibold text-sm">Super Admin</span>
                </div>
            </div>

            <Tabs defaultValue="overview" className="space-y-8" onValueChange={setActiveTab}>
                <div className="border-b border-border/50 pb-2 overflow-x-auto hide-scrollbar">
                    <TabsList className="bg-transparent space-x-2 inline-flex w-max min-w-full">
                        <TabsTrigger
                            value="overview"
                            className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary rounded-lg text-sm font-semibold px-4 py-2"
                        >
                            System Overview
                        </TabsTrigger>
                        <TabsTrigger
                            value="approvals"
                            className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary rounded-lg text-sm font-semibold px-4 py-2"
                        >
                            Pending Approvals
                            <span className="ml-2 bg-yellow-500 text-black text-xs px-1.5 py-0.5 rounded-full">{pendingApprovals.length}</span>
                        </TabsTrigger>
                        <TabsTrigger
                            value="users"
                            className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary rounded-lg text-sm font-semibold px-4 py-2"
                        >
                            User Management
                        </TabsTrigger>
                        <TabsTrigger
                            value="reports"
                            className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary rounded-lg text-sm font-semibold px-4 py-2"
                        >
                            Reports
                            <span className="ml-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">{reportedListings}</span>
                        </TabsTrigger>
                    </TabsList>
                </div>

                {/* Overview Content */}
                <TabsContent value="overview">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <div className="bg-card p-6 rounded-3xl border border-border/50 shadow-soft">
                            <div className="flex items-center justify-between mb-4">
                                <div className="bg-primary/10 p-3 rounded-xl"><Users className="w-5 h-5 text-primary" /></div>
                            </div>
                            <h3 className="text-3xl font-bold">{totalUsers.toLocaleString()}</h3>
                            <p className="text-muted-foreground text-sm font-medium mt-1">Total Verified Users</p>
                        </div>

                        <div className="bg-card p-6 rounded-3xl border border-border/50 shadow-soft">
                            <div className="flex items-center justify-between mb-4">
                                <div className="bg-primary/10 p-3 rounded-xl"><Building className="w-5 h-5 text-primary" /></div>
                            </div>
                            <h3 className="text-3xl font-bold">{activeListings.toLocaleString()}</h3>
                            <p className="text-muted-foreground text-sm font-medium mt-1">Active Properties</p>
                        </div>

                        <div className="bg-card p-6 rounded-3xl border border-border/50 shadow-soft">
                            <div className="flex items-center justify-between mb-4">
                                <div className="bg-yellow-500/10 p-3 rounded-xl"><AlertTriangle className="w-5 h-5 text-yellow-500" /></div>
                            </div>
                            <h3 className="text-3xl font-bold">{pendingApprovals.length}</h3>
                            <p className="text-muted-foreground text-sm font-medium mt-1">Pending KYC Approvals</p>
                        </div>

                        <div className="bg-card p-6 rounded-3xl border border-border/50 shadow-soft">
                            <div className="flex items-center justify-between mb-4">
                                <div className="bg-green-500/10 p-3 rounded-xl"><BarChart3 className="w-5 h-5 text-green-500" /></div>
                            </div>
                            <h3 className="text-3xl font-bold">₹35Cr</h3>
                            <p className="text-muted-foreground text-sm font-medium mt-1">Platform GMV (Monthly)</p>
                        </div>
                    </div>
                </TabsContent>

                {/* Approvals Content */}
                <TabsContent value="approvals">
                    <div className="bg-card rounded-3xl border border-border/50 shadow-soft overflow-hidden p-6 gap-6 flex flex-col">
                        <h2 className="text-xl font-bold">Properties Pending Review</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {pendingApprovals.map((prop, idx) => (
                                <div key={prop.id} className="relative">
                                    <PropertyCard property={prop} index={idx} />
                                    <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px] rounded-3xl flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                        <div className="flex gap-2">
                                            <Button className="bg-green-500 hover:bg-green-600 text-white shadow-lg">Approve</Button>
                                            <Button variant="destructive" className="shadow-lg">Reject</Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </TabsContent>

            </Tabs>
        </div>
    );
}
