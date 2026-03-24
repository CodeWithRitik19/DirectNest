"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, BedDouble, Bath, Maximize, Heart, Star } from "lucide-react";
import { Property } from "@/lib/mock";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface PropertyCardProps {
    property: Property;
    index: number;
}

export function PropertyCard({ property, index }: PropertyCardProps) {
    const [isSaved, setIsSaved] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="group bg-card rounded-3xl overflow-hidden border border-border/50 shadow-soft hover:shadow-2xl hover:border-primary/50 transition-all duration-300 flex flex-col h-full cursor-pointer"
        >
            {/* Image Container */}
            <div className="relative h-64 w-full overflow-hidden">
                <Image
                    src={property.images[0]}
                    alt={property.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                    <Badge className="bg-background/80 backdrop-blur-md text-foreground hover:bg-background/90 font-medium">
                        {property.type}
                    </Badge>
                    <Badge className="bg-primary/90 backdrop-blur-md text-primary-foreground font-medium">
                        Verified Owner
                    </Badge>
                </div>
                <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-4 right-4 h-10 w-10 rounded-full bg-background/50 backdrop-blur-md hover:bg-background/80 text-foreground transition-all"
                    onClick={(e) => {
                        e.preventDefault();
                        setIsSaved(!isSaved);
                    }}
                >
                    <Heart className={`w-5 h-5 ${isSaved ? "fill-red-500 text-red-500" : ""}`} />
                </Button>
            </div>

            {/* Content Container */}
            <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                        {property.title}
                    </h3>
                    <div className="flex items-center gap-1 bg-secondary px-2 py-1 rounded-lg">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-semibold">{property.rating}</span>
                    </div>
                </div>

                <div className="flex items-center text-muted-foreground mb-4">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span className="text-sm line-clamp-1">{property.city}</span>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6 bg-secondary/30 p-3 rounded-2xl">
                    <div className="flex items-center gap-1">
                        <BedDouble className="w-4 h-4" /> <span>{property.bedrooms} Beds</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Bath className="w-4 h-4" /> <span>{property.bathrooms} Baths</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Maximize className="w-4 h-4" /> <span>{property.area} sqft</span>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                    <div>
                        <span className="text-xs text-muted-foreground block">Rent</span>
                        <span className="text-2xl font-bold text-primary">₹{property.price.toLocaleString("en-IN")}</span>
                        <span className="text-sm text-muted-foreground">/mo</span>
                    </div>
                    <Link href={`/property/${property.id}`}>
                        <Button className="rounded-xl shadow-soft group-hover:shadow-primary/20">
                            View Details
                        </Button>
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}
