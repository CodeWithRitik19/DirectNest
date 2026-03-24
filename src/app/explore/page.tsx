"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { sampleProperties } from "@/lib/mock";
import { PropertyCard } from "@/components/PropertyCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal, Map as MapIcon } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ExplorePage() {
    const [view, setView] = useState<"list" | "map">("list");
    const [searchQuery, setSearchQuery] = useState("");
    const [propertyType, setPropertyType] = useState<string>("All");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const filteredProperties = sampleProperties.filter(p => {
        const matchesSearch = p.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesType = propertyType === "All" || p.type === propertyType;

        const price = p.price;
        const min = minPrice ? parseInt(minPrice) : 0;
        const max = maxPrice ? parseInt(maxPrice) : Infinity;
        const matchesPrice = price >= min && price <= max;

        return matchesSearch && matchesType && matchesPrice;
    });

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl min-h-screen">

            {/* Header & Search */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Explore Properties</h1>
                    <p className="text-muted-foreground mt-1 text-sm">Find your perfect home directly from verified owners.</p>
                </div>

                <div className="flex w-full md:w-auto items-center gap-2">
                    <Tabs value={view} onValueChange={(v) => setView(v as "list" | "map")} className="hidden sm:block">
                        <TabsList className="grid w-32 grid-cols-2 rounded-xl">
                            <TabsTrigger value="list" className="rounded-lg">List</TabsTrigger>
                            <TabsTrigger value="map" className="rounded-lg">Map</TabsTrigger>
                        </TabsList>
                    </Tabs>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">

                {/* Sidebar Filters */}
                <motion.aside
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="w-full lg:w-64 space-y-6 flex-shrink-0"
                >
                    <div className="relative">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search city, area..."
                            className="pl-9 rounded-xl bg-secondary/50 border-none h-11 focus-visible:ring-primary/50"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="bg-card border border-border/50 rounded-2xl p-5 shadow-soft">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-semibold text-foreground">Filters</h3>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                                <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
                            </Button>
                        </div>

                        <div className="space-y-4">
                            {/* Type */}
                            <div className="space-y-2">
                                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Property Type</label>
                                <div className="grid grid-cols-2 gap-2">
                                    {["All", "Apartment", "House", "Villa", "Studio"].map((type) => (
                                        <Button
                                            key={type}
                                            onClick={() => setPropertyType(type)}
                                            variant={type === propertyType ? "default" : "outline"}
                                            className={`h-9 text-xs rounded-xl ${type !== propertyType && "bg-transparent border-border hover:bg-secondary/50"}`}
                                        >
                                            {type}
                                        </Button>
                                    ))}
                                </div>
                            </div>

                            {/* Price Range */}
                            <div className="space-y-2 pt-2">
                                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Price Range</label>
                                <div className="flex items-center gap-2 mt-2">
                                    <Input
                                        type="number"
                                        placeholder="₹Min"
                                        value={minPrice}
                                        onChange={(e) => setMinPrice(e.target.value)}
                                        className="h-9 rounded-xl text-xs bg-background"
                                    />
                                    <span className="text-muted-foreground">-</span>
                                    <Input
                                        type="number"
                                        placeholder="₹Max"
                                        value={maxPrice}
                                        onChange={(e) => setMaxPrice(e.target.value)}
                                        className="h-9 rounded-xl text-xs bg-background"
                                    />
                                </div>
                            </div>

                            <Button
                                variant="outline"
                                className="w-full mt-4 rounded-xl border-border/50"
                                onClick={() => {
                                    setSearchQuery("");
                                    setPropertyType("All");
                                    setMinPrice("");
                                    setMaxPrice("");
                                }}
                            >
                                Reset Filters
                            </Button>
                        </div>
                    </div>
                </motion.aside>

                {/* Main Content Area */}
                <div className="flex-1">
                    {view === "list" ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {filteredProperties.map((property, idx) => (
                                <PropertyCard key={property.id} property={property} index={idx} />
                            ))}
                            {filteredProperties.length === 0 && (
                                <div className="col-span-full py-20 text-center text-muted-foreground">
                                    No properties found matching your criteria.
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="w-full h-[600px] bg-secondary/30 rounded-3xl border border-border/50 flex items-center justify-center relative overflow-hidden">
                            <MapIcon className="w-16 h-16 text-muted-foreground/30 absolute" />
                            <p className="z-10 bg-background/80 backdrop-blur-md px-6 py-3 rounded-full text-sm font-medium border border-border/50 shadow-soft">
                                Google Maps Integration Mock
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
