"use client";

import { useState } from "react";
import { Plus, Home, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sampleProperties } from "@/lib/mock";
import { PropertyCard } from "@/components/PropertyCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function OwnerDashboard() {
    const [, setActiveTab] = useState("overview");
    const myProperties = sampleProperties.slice(0, 3); // Mock owner properties

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl min-h-screen">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Owner Dashboard</h1>
                    <p className="text-muted-foreground mt-1">Manage your properties and analyze performance.</p>
                </div>
                <Button size="lg" className="rounded-xl shadow-soft shadow-primary/20">
                    <Plus className="w-5 h-5 mr-2" /> Add New Property
                </Button>
            </div>

            {/* Tabs Layout */}
            <Tabs defaultValue="overview" className="space-y-8" onValueChange={setActiveTab}>
                <div className="border-b border-border/50 pb-2">
                    <TabsList className="bg-transparent space-x-2">
                        <TabsTrigger
                            value="overview"
                            className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary rounded-lg text-sm font-semibold px-4 py-2"
                        >
                            Overview
                        </TabsTrigger>
                        <TabsTrigger
                            value="properties"
                            className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary rounded-lg text-sm font-semibold px-4 py-2"
                        >
                            My Properties
                        </TabsTrigger>
                        <TabsTrigger
                            value="inbox"
                            className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary rounded-lg text-sm font-semibold px-4 py-2"
                        >
                            Tenant Requests
                        </TabsTrigger>
                        <TabsTrigger
                            value="settings"
                            className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary rounded-lg text-sm font-semibold px-4 py-2"
                        >
                            Settings
                        </TabsTrigger>
                    </TabsList>
                </div>

                {/* Overview Content */}
                <TabsContent value="overview">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-card p-6 rounded-3xl border border-border/50 shadow-soft">
                            <div className="flex justify-between items-start mb-4">
                                <div className="bg-primary/10 p-3 rounded-xl">
                                    <Home className="w-6 h-6 text-primary" />
                                </div>
                                <span className="text-sm font-semibold text-green-500 bg-green-500/10 px-2 py-1 rounded-md">+2 this month</span>
                            </div>
                            <h3 className="text-3xl font-bold">{myProperties.length}</h3>
                            <p className="text-muted-foreground text-sm font-medium mt-1">Active Listings</p>
                        </div>

                        <div className="bg-card p-6 rounded-3xl border border-border/50 shadow-soft">
                            <div className="flex justify-between items-start mb-4">
                                <div className="bg-primary/10 p-3 rounded-xl">
                                    <Users className="w-6 h-6 text-primary" />
                                </div>
                                <span className="text-sm font-semibold text-green-500 bg-green-500/10 px-2 py-1 rounded-md">+15%</span>
                            </div>
                            <h3 className="text-3xl font-bold">1,204</h3>
                            <p className="text-muted-foreground text-sm font-medium mt-1">Total Profile Views</p>
                        </div>

                        <div className="bg-card p-6 rounded-3xl border border-border/50 shadow-soft">
                            <div className="flex justify-between items-start mb-4">
                                <div className="bg-primary/10 p-3 rounded-xl">
                                    <TrendingUp className="w-6 h-6 text-primary" />
                                </div>
                            </div>
                            <h3 className="text-3xl font-bold">14</h3>
                            <p className="text-muted-foreground text-sm font-medium mt-1">Pending Inquiries</p>
                        </div>
                    </div>

                    <div className="bg-card p-6 rounded-3xl border border-border/50 shadow-soft">
                        <h3 className="text-xl font-bold mb-4">Recent Inquiries</h3>
                        <div className="space-y-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="flex items-center justify-between p-4 bg-secondary/50 rounded-2xl hover:bg-secondary transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">T{i}</div>
                                        <div>
                                            <p className="font-semibold text-sm">Tenant {i}</p>
                                            <p className="text-xs text-muted-foreground">Interested in {myProperties[0].title}</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm" className="rounded-xl border-border/50">View Details</Button>
                                </div>
                            ))}
                        </div>
                    </div>
                </TabsContent>

                {/* Properties Content */}
                <TabsContent value="properties">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {myProperties.map((prop, idx) => (
                            <PropertyCard key={prop.id} property={prop} index={idx} />
                        ))}
                    </div>
                </TabsContent>
            </Tabs>

        </div>
    );
}
