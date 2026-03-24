"use client";

import { motion } from "framer-motion";
import { Search, MapPin, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function HeroSection() {
    return (
        <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background">
            {/* Abstract Background Elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />

            <div className="container px-4 md:px-6 relative z-10 flex flex-col items-center flex-1 w-full pt-10 pb-20">

                {/* Animated Badge */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    whileHover={{ scale: 1.05 }}
                    className="inline-flex items-center rounded-full border border-border/50 bg-background/50 backdrop-blur-md px-3 py-1 text-sm font-medium text-primary mb-8 cursor-pointer hover:bg-primary/5 transition-colors duration-300 group"
                >
                    <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse shadow-[0_0_8px_rgba(var(--primary),0.8)]"></span>
                    <span className="group-hover:text-primary transition-colors duration-300 text-muted-foreground">The Future of Real Estate</span>
                </motion.div>

                {/* Hero Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
                    className="text-center text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground max-w-4xl mb-6 leading-tight"
                >
                    Find Your Dream Home. <br className="hidden md:block" />
                    <span className="inline-block hover:scale-105 transition-transform duration-500 cursor-default text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary/80 to-primary/50 hover:to-primary">
                        Directly from Owners.
                    </span>
                </motion.h1>

                {/* Hero Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
                    className="text-center text-lg md:text-xl text-muted-foreground max-w-2xl mb-12"
                >
                    Zero brokerage. AI-powered recommendations. Instant direct communication. Experience the most advanced property platform.
                </motion.p>

                {/* Search Bar Glassmorphism Card */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                    whileHover={{ boxShadow: "0 25px 50px -12px rgba(var(--primary), 0.15)" }}
                    className="w-full max-w-3xl p-2 md:p-4 rounded-3xl bg-background/60 backdrop-blur-xl border border-border/50 shadow-xl flex flex-col md:flex-row items-center gap-3 transition-shadow duration-500"
                >
                    {/* Location Input */}
                    <div className="flex-1 w-full relative flex items-center rounded-2xl bg-background border border-border/50 hover:border-primary/50 transition-colors group">
                        <MapPin className="absolute left-4 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <Input
                            type="text"
                            placeholder="Enter locality, city, or landmark..."
                            className="w-full h-14 pl-12 pr-4 border-none bg-transparent focus-visible:ring-0 text-md rounded-2xl"
                        />
                    </div>

                    {/* Property Type Select (Simplified as input/button here) */}
                    <div className="flex-1 w-full relative flex items-center rounded-2xl bg-background border border-border/50 hover:border-primary/50 transition-colors group hidden sm:flex">
                        <Home className="absolute left-4 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <Input
                            type="text"
                            placeholder="Property type..."
                            className="w-full h-14 pl-12 pr-4 border-none bg-transparent focus-visible:ring-0 text-md rounded-2xl cursor-pointer"
                            readOnly
                            value="Any type"
                        />
                    </div>

                    <Button size="lg" className="w-full md:w-auto h-14 rounded-2xl px-8 text-base shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-1 active:scale-95 group relative overflow-hidden">
                        <Search className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform duration-300" /> Search
                    </Button>
                </motion.div>

                {/* Floating Quick Stats */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16 text-center"
                >
                    {[
                        { label: "Direct Owners", value: "10k+" },
                        { label: "Saved in Brokerage", value: "₹15Cr+" },
                        { label: "Verified Properties", value: "50k+" }
                    ].map((stat, i) => (
                        <motion.div 
                            key={i} 
                            className="flex flex-col items-center group cursor-default"
                            whileHover={{ y: -5, scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-foreground to-muted-foreground group-hover:from-primary group-hover:to-primary/60 transition-all duration-300">{stat.value}</span>
                            <span className="text-sm font-medium text-muted-foreground mt-1 group-hover:text-foreground transition-colors duration-300">{stat.label}</span>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </div>
    );
}
