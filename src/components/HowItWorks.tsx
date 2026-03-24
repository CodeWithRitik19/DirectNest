"use client";

import { motion } from "framer-motion";
import { Search, ShieldAlert, Sparkles, HandCoins } from "lucide-react";

export function HowItWorks() {
    const steps = [
        {
            title: "Discover Without Limits",
            description: "Use our AI-powered semantic search to find properties that match your lifestyle, not just your budget.",
            icon: <Search className="w-6 h-6" />,
            delay: 0
        },
        {
            title: "Verified Authenticity",
            description: "Every listed owner undergoes strict KYC and property deed verification. Say goodbye to fake listings.",
            icon: <ShieldAlert className="w-6 h-6" />,
            delay: 0.1
        },
        {
            title: "Direct Negotiations",
            description: "Chat directly with owners in real-time. Negotiate rent, ask questions, and finalize terms instantly.",
            icon: <Sparkles className="w-6 h-6" />,
            delay: 0.2
        },
        {
            title: "Zero Brokerage",
            description: "Pay absolutely zero percentage-based commissions. Just a flat technology fee when you sign the lease.",
            icon: <HandCoins className="w-6 h-6" />,
            delay: 0.3
        }
    ];

    return (
        <section className="py-24 bg-background relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-[500px] bg-primary/5 -skew-y-6 pointer-events-none" />

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6"
                    >
                        How it works
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
                    >
                        The modern way to rent and buy
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-muted-foreground text-lg"
                    >
                        We&apos;ve completely reimagined the real estate journey by removing the middleman and focusing on transparency.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={step.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: step.delay, duration: 0.6 }}
                            className="relative p-6 rounded-3xl bg-card border border-border/50 shadow-soft hover:shadow-2xl hover:-translate-y-2 transition-all group"
                        >
                            <div className="absolute top-0 right-6 -translate-y-1/2 text-[120px] font-black text-muted/10 pointer-events-none z-0">
                                {idx + 1}
                            </div>
                            <div className="relative z-10">
                                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                                    {step.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
