"use client";

import { motion } from "framer-motion";
import { PropertyCard } from "./PropertyCard";
import { sampleProperties } from "@/lib/mock";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function FeaturedProperties() {
    const featured = sampleProperties.slice(0, 3); // Top 3 properties

    return (
        <section className="py-24 bg-secondary/30 relative">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                                Handpicked collections
                            </h2>
                            <p className="text-muted-foreground text-lg">
                                Discover the finest properties directly from verified owners. No brokers, no hidden fees.
                            </p>
                        </motion.div>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <Link href="/explore">
                            <Button variant="ghost" className="rounded-xl group hover:bg-primary/5 transition-colors duration-300">
                                View All <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:text-primary transition-all duration-300" />
                            </Button>
                        </Link>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featured.map((prop, idx) => (
                        <PropertyCard key={prop.id} property={prop} index={idx} />
                    ))}
                </div>
            </div>
        </section>
    );
}
