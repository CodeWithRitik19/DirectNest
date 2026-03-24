"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { sampleProperties } from "@/lib/mock";
import { MapPin, BedDouble, Bath, Maximize, Star, ShieldCheck, CalendarClock, MessageSquare, Phone, Wand2, Calculator, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function PropertyDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    // Mock resolving params since it's an async component in app router ideally, but using React.use for client side.
    const { id } = use(params);
    const property = sampleProperties.find((p) => p.id === id) || sampleProperties[0];

    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl min-h-screen">

            {/* Back & Breadcrumb */}
            <div className="mb-6 flex items-center gap-2">
                <Link href="/explore">
                    <Button variant="ghost" size="sm" className="pl-0 hover:bg-transparent hover:text-primary transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-1" /> Back to Explore
                    </Button>
                </Link>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Left Content Area */}
                <div className="flex-1 space-y-8">

                    {/* Main Image Gallery Mock */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="w-full h-[400px] md:h-[500px] relative rounded-3xl overflow-hidden group border border-border/50 shadow-2xl"
                    >
                        <Image
                            src={property.images[0]}
                            alt={property.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute top-4 left-4 flex gap-2">
                            <Badge className="bg-background/80 backdrop-blur-md text-foreground font-semibold px-3 py-1 text-sm">{property.type}</Badge>
                        </div>
                        {/* 360 Viewer / Gallery toggle mock */}
                        <div className="absolute bottom-4 right-4 flex gap-2">
                            <Button variant="secondary" className="backdrop-blur-md bg-secondary/80 text-foreground hover:bg-secondary rounded-xl font-medium shadow-lg">
                                View 3D Tour
                            </Button>
                            <Button variant="secondary" className="backdrop-blur-md bg-secondary/80 text-foreground hover:bg-secondary rounded-xl font-medium shadow-lg">
                                10 Photos
                            </Button>
                        </div>
                    </motion.div>

                    {/* Header Info */}
                    <div>
                        <div className="flex justify-between items-start mb-2">
                            <h1 className="text-3xl md:text-5xl font-bold text-foreground">{property.title}</h1>
                            <div>
                                <p className="text-3xl font-bold tracking-tight text-primary">₹{property.price.toLocaleString("en-IN")}<span className="text-lg text-muted-foreground font-medium">/mo</span></p>
                                <p className="text-sm text-muted-foreground mt-1">Zero brokerage fees</p>
                            </div>
                        </div>
                        <div className="flex items-center text-muted-foreground mt-4 gap-2 text-lg">
                            <MapPin className="w-5 h-5" />
                            <span>{property.city}</span>
                            <span className="mx-2 text-border">•</span>
                            <div className="flex items-center gap-1 text-yellow-500 font-semibold bg-yellow-500/10 px-2 py-0.5 rounded-lg text-sm">
                                <Star className="w-4 h-4 fill-yellow-500" /> {property.rating}
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-foreground my-8 p-6 bg-secondary/30 rounded-3xl border border-border/50">
                        <div className="flex flex-col items-center gap-2 flex-1 min-w-[80px]">
                            <div className="bg-background rounded-full p-3 shadow-soft border border-border/50">
                                <BedDouble className="w-6 h-6 text-primary" />
                            </div>
                            <span className="font-medium text-muted-foreground">{property.bedrooms} Beds</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 flex-1 min-w-[80px]">
                            <div className="bg-background rounded-full p-3 shadow-soft border border-border/50">
                                <Bath className="w-6 h-6 text-primary" />
                            </div>
                            <span className="font-medium text-muted-foreground">{property.bathrooms} Baths</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 flex-1 min-w-[80px]">
                            <div className="bg-background rounded-full p-3 shadow-soft border border-border/50">
                                <Maximize className="w-6 h-6 text-primary" />
                            </div>
                            <span className="font-medium text-muted-foreground">{property.area} sqft</span>
                        </div>
                    </div>

                    {/* AI Summary Block */}
                    <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 rounded-3xl p-6 relative overflow-hidden">
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 blur-3xl rounded-full"></div>
                        <div className="bg-primary/5 p-4 rounded-2xl border border-primary/10">
                            <h4 className="font-semibold mb-2 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-primary" />AI Property Analysis</h4>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                This {property.type.toLowerCase()} in {property.city} offers excellent value at ₹{property.price.toLocaleString("en-IN")}/mo, approx 15% below market average for {property.bedrooms} bed units in this specific locale. High walkability score. Ideal for young professionals or small families seeking premium amenities.
                            </p>
                        </div>
                    </div>

                    {/* Amenities */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">Top Amenities</h3>
                        <div className="flex flex-wrap gap-3">
                            {property.amenities.map(a => (
                                <Badge key={a} variant="outline" className="px-4 py-2 text-sm rounded-xl border-border/50 bg-background hover:bg-secondary/50 transition-colors">
                                    {a}
                                </Badge>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Right Sidebar - Sticky Contact/Action Area */}
                <div className="w-full lg:w-[400px]">
                    <div className="sticky top-24 bg-card border border-border/50 rounded-3xl p-6 shadow-2xl flex flex-col gap-6">

                        {/* Owner Section */}
                        <div className="flex items-start gap-4 pb-6 border-b border-border/50">
                            <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary font-bold text-2xl">
                                {property.ownerName.charAt(0)}
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <h3 className="font-bold text-lg">{property.ownerName}</h3>
                                    <ShieldCheck className="w-5 h-5 text-green-500" />
                                </div>
                                <p className="text-sm text-muted-foreground">Direct Owner • Verified KYC</p>
                                <div className="mt-2 text-xs font-semibold text-primary bg-primary/10 inline-flex px-2 py-1 rounded-md">
                                    Responds in 1 hr
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col gap-3">
                            <Button size="lg" className="w-full text-base h-14 rounded-2xl shadow-primary/20 hover:shadow-primary/40 transition-shadow">
                                <MessageSquare className="w-5 h-5 mr-2" /> Chat with Owner
                            </Button>
                            <div className="flex gap-3">
                                <Button variant="outline" size="lg" className="w-full flex-1 h-14 rounded-2xl border-border/50 hover:bg-secondary/50">
                                    <Phone className="w-5 h-5 mr-2" /> Call
                                </Button>
                                <Button variant="outline" size="lg" className="w-full flex-1 h-14 rounded-2xl border-border/50 hover:bg-secondary/50">
                                    <CalendarClock className="w-5 h-5 mr-2" /> Visit
                                </Button>
                            </div>
                        </div>

                        {/* EMI Calculator Teaser */}
                        <div className="mt-4 bg-secondary/50 p-4 rounded-2xl flex items-center justify-between border border-border/50 group cursor-pointer hover:border-primary/50 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-background rounded-lg border border-border/50 shadow-sm">
                                    <Calculator className="w-5 h-5 text-muted-foreground" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold">Affordability Check</p>
                                    <p className="text-xs text-muted-foreground">Calculate your rent/EMI</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
