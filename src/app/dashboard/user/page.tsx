"use client";

import { useState } from "react";
import {
    Heart,
    Clock,
    MessageSquare,
    Settings,
    Bell,
    Search,
    Building
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { sampleProperties } from "@/lib/mock";
import { PropertyCard } from "@/components/PropertyCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";

export default function UserDashboard() {
    const [, setActiveTab] = useState("saved");

    // Mock data
    const savedProperties = sampleProperties.slice(2, 6);
    const recentlyViewed = sampleProperties.slice(6, 9);
    const messages = [
        { id: 1, owner: "Sarah Jenkins", property: "Luxury Oceanview Apartment", unread: true, time: "2h ago" },
        { id: 2, owner: "David Chen", property: "Modern Downtown Loft", unread: false, time: "1d ago" }
    ];

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl min-h-screen">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-bold text-2xl border border-primary/20">
                        JD
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Welcome back, John</h1>
                        <p className="text-muted-foreground mt-1">Manage your property search journey.</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <Link href="/explore">
                        <Button variant="outline" className="rounded-xl border-border/50 hover:bg-secondary/50 shadow-soft">
                            <Search className="w-4 h-4 mr-2" /> Continue Search
                        </Button>
                    </Link>
                    <Button size="icon" variant="ghost" className="rounded-full relative border border-border/50 shadow-soft">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-primary rounded-full animate-pulse border-2 border-background"></span>
                    </Button>
                </div>
            </div>

            {/* Main Tabs Layout */}
            <Tabs defaultValue="saved" className="space-y-8" onValueChange={setActiveTab}>
                <div className="border-b border-border/50 pb-2 overflow-x-auto hide-scrollbar">
                    <TabsList className="bg-transparent space-x-2 inline-flex w-max min-w-full">
                        <TabsTrigger
                            value="saved"
                            className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary rounded-lg text-sm font-semibold px-4 py-2"
                        >
                            <Heart className="w-4 h-4 mr-2" /> Saved Properties
                        </TabsTrigger>
                        <TabsTrigger
                            value="recent"
                            className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary rounded-lg text-sm font-semibold px-4 py-2"
                        >
                            <Clock className="w-4 h-4 mr-2" /> Recently Viewed
                        </TabsTrigger>
                        <TabsTrigger
                            value="messages"
                            className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary rounded-lg text-sm font-semibold px-4 py-2"
                        >
                            <MessageSquare className="w-4 h-4 mr-2" /> Messages
                            <span className="ml-2 bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded-full">1</span>
                        </TabsTrigger>
                        <TabsTrigger
                            value="settings"
                            className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary rounded-lg text-sm font-semibold px-4 py-2"
                        >
                            <Settings className="w-4 h-4 mr-2" /> Preferences
                        </TabsTrigger>
                    </TabsList>
                </div>

                {/* Saved Properties Tab */}
                <TabsContent value="saved" className="space-y-6 animate-in fade-in-50 duration-500">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold">Your Wishlist ({savedProperties.length})</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {savedProperties.map((prop, idx) => (
                            <PropertyCard key={prop.id} property={prop} index={idx} />
                        ))}
                    </div>
                </TabsContent>

                {/* Recently Viewed Tab */}
                <TabsContent value="recent" className="space-y-6 animate-in fade-in-50 duration-500">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold">Recently Browsed</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {recentlyViewed.map((prop, idx) => (
                            <PropertyCard key={prop.id} property={prop} index={idx} />
                        ))}
                    </div>
                </TabsContent>

                {/* Messages Tab */}
                <TabsContent value="messages" className="animate-in fade-in-50 duration-500">
                    <div className="bg-card rounded-3xl border border-border/50 shadow-soft overflow-hidden">
                        <div className="grid grid-cols-1 md:grid-cols-3 h-[600px]">

                            {/* Inbox List */}
                            <div className="border-r border-border/50 flex flex-col">
                                <div className="p-4 border-b border-border/50 font-bold text-lg">Inbox</div>
                                <div className="flex-1 overflow-y-auto">
                                    {messages.map((msg, idx) => (
                                        <div
                                            key={msg.id}
                                            className={`p-4 border-b border-border/50 cursor-pointer hover:bg-secondary/50 transition-colors ${idx === 0 ? 'bg-secondary/30' : ''}`}
                                        >
                                            <div className="flex justify-between items-start mb-1">
                                                <span className={`font-semibold ${msg.unread ? 'text-foreground' : 'text-muted-foreground'}`}>
                                                    {msg.owner}
                                                </span>
                                                <span className="text-xs text-muted-foreground">{msg.time}</span>
                                            </div>
                                            <p className="text-xs text-primary mb-2 line-clamp-1">{msg.property}</p>
                                            <p className="text-sm text-muted-foreground line-clamp-1">
                                                {msg.unread ? "Are you still interested in scheduling a viewing?" : "Thanks for visiting!"}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Chat Area Mock */}
                            <div className="col-span-2 hidden md:flex flex-col bg-background/50">
                                <div className="p-4 border-b border-border/50 flex items-center justify-between bg-card">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                                            SJ
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-sm">Sarah Jenkins</h3>
                                            <p className="text-xs text-muted-foreground">Owner • Luxury Oceanview Apartment</p>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="icon" className="rounded-full">
                                        <Building className="w-4 h-4" />
                                    </Button>
                                </div>

                                <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-4">
                                    {/* Messages */}
                                    <div className="flex justify-start">
                                        <div className="bg-secondary/80 text-foreground px-4 py-2 rounded-2xl rounded-tl-sm max-w-[80%] text-sm">
                                            Hi John, I saw you saved my property. Would you like to schedule a viewing this weekend?
                                        </div>
                                    </div>
                                    <div className="flex justify-end">
                                        <div className="bg-primary text-primary-foreground px-4 py-2 rounded-2xl rounded-tr-sm max-w-[80%] text-sm">
                                            Yes, that would be great. Is Saturday afternoon available?
                                        </div>
                                    </div>
                                    <div className="flex justify-start">
                                        <div className="bg-secondary/80 text-foreground px-4 py-2 rounded-2xl rounded-tl-sm max-w-[80%] text-sm">
                                            Are you still interested in scheduling a viewing? I have an opening at 2 PM.
                                        </div>
                                    </div>
                                </div>

                                <div className="p-4 border-t border-border/50 bg-card">
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="text"
                                            placeholder="Type a message..."
                                            className="flex-1 bg-secondary/50 border-none rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
                                        />
                                        <Button className="rounded-xl px-6">Send</Button>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </TabsContent>

            </Tabs>
        </div>
    );
}
