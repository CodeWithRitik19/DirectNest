"use client";

import { motion } from "framer-motion";
import { Building2, Handshake, ShieldCheck, Zap } from "lucide-react";

export default function AboutPage() {
    const values = [
        {
            icon: <Building2 className="w-8 h-8 text-primary" />,
            title: "Direct Connection",
            desc: "We eliminate the middleman. Connect instantly with property owners via our secure chat system and save thousands on brokerage."
        },
        {
            icon: <Zap className="w-8 h-8 text-primary" />,
            title: "AI-Powered Intelligence",
            desc: "Our OpenAI-backed engines provide instant property summaries, valuation checks, and smart rent negotiation insights."
        },
        {
            icon: <ShieldCheck className="w-8 h-8 text-primary" />,
            title: "Verified Trust",
            desc: "Every owner and tenant undergoes automated KYC checks. Look for the distinct 'Verified' badge for 100% peace of mind."
        },
        {
            icon: <Handshake className="w-8 h-8 text-primary" />,
            title: "Seamless Experience",
            desc: "From digital agreements to paying the deposit token directly through Stripe, the entire lifecycle happens right here."
        }
    ];

    return (
        <div className="container mx-auto px-4 py-20 max-w-7xl min-h-screen">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Left Text content */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-flex items-center rounded-full border border-border/50 bg-secondary/50 px-3 py-1 text-sm font-medium text-muted-foreground mb-6">
                        Our Mission
                    </div>
                    <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
                        Revolutionizing Real Estate, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">One Home at a time.</span>
                    </h1>
                    <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                        DirectNest was born out of frustration with extreme brokerage fees, fake listings, and poor transparency in the housing market. We envisioned a world where finding a home is as easy as booking a flight.
                    </p>
                    <p className="text-muted-foreground leading-relaxed mb-8">
                        Today, DirectNest connects thousands of buyers and tenants directly with property owners. Our platform brings the entire real estate journey into the 21st century by integrating AI insights, verified KYC matching, immersive 3D mockups, and seamless digital contracts.
                    </p>
                </motion.div>

                {/* Right Abstract Image / Value Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-primary/10 blur-[120px] pointer-events-none rounded-full" />
                    {values.map((v, i) => (
                        <motion.div
                            key={v.title}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="bg-card/80 backdrop-blur-xl border border-border/50 p-6 rounded-3xl shadow-soft hover:shadow-2xl hover:border-primary/50 transition-all hover:-translate-y-2 group"
                        >
                            <div className="bg-background w-14 h-14 rounded-2xl flex items-center justify-center border border-border/50 mb-6 group-hover:scale-110 transition-transform">
                                {v.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{v.title}</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                {v.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>

            </div>
        </div>
    );
}
