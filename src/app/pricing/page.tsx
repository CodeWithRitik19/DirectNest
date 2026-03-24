"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PaymentModal } from "@/components/PaymentModal";

export default function PricingPage() {
    const [isPaymentOpen, setIsPaymentOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState({ name: "", price: "" });

    const handlePlanSelect = (name: string, price: string) => {
        if (price === "Free") return;
        setSelectedPlan({ name, price });
        setIsPaymentOpen(true);
    };
    const plans = [
        {
            name: "Tenant/Buyer",
            price: "Free",
            description: "Everything you need to find your dream home.",
            features: [
                "Browse all properties",
                "Direct chat with owners",
                "AI property summaries",
                "Schedule visits",
                "Save to wishlist",
            ],
            notIncluded: ["List properties", "Tenant screening AI"],
            cta: "Sign Up Free",
            popular: false,
        },
        {
            name: "Owner Pro",
            price: "₹1,499",
            period: "/month",
            description: "Advanced tools for property owners and landlords.",
            features: [
                "List up to 5 properties",
                "Tenant screening AI",
                "Smart pricing suggestions",
                "Digital agreement previews",
                "Boosted search visibility",
            ],
            notIncluded: [],
            cta: "Start 14-Day Trial",
            popular: true,
        },
        {
            name: "Enterprise",
            price: "₹4,999",
            period: "/month",
            description: "For users managing large real estate portfolios.",
            features: [
                "Unlimited property listings",
                "Advanced Analytics & Heatmaps",
                "Priority 24/7 Support",
                "API Access Customization",
                "Dedicated Account Manager",
            ],
            notIncluded: [],
            cta: "Contact Sales",
            popular: false,
        }
    ];

    return (
        <div className="container mx-auto px-4 py-20 max-w-7xl min-h-[80vh]">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-5xl font-bold tracking-tight mb-4">Simple, transparent pricing</h1>
                <p className="text-xl text-muted-foreground">Zero hidden fees. Zero brokerage. Just the right tools for your real estate journey.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {plans.map((plan) => (
                    <div
                        key={plan.name}
                        className={`relative flex flex-col p-8 rounded-3xl border ${plan.popular ? 'border-primary shadow-2xl shadow-primary/20 bg-background/80 backdrop-blur-md' : 'border-border/50 bg-card shadow-soft'}`}
                    >
                        {plan.popular && (
                            <div className="absolute -top-4 left-0 right-0 flex justify-center">
                                <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                    Most Popular
                                </span>
                            </div>
                        )}

                        <div className="mb-8">
                            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                            <p className="text-muted-foreground text-sm h-10">{plan.description}</p>
                        </div>

                        <div className="mb-8">
                            <span className="text-5xl font-bold">{plan.price}</span>
                            {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                        </div>

                        <ul className="space-y-4 mb-8 flex-1">
                            {plan.features.map((feature) => (
                                <li key={feature} className="flex items-center text-sm">
                                    <Check className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                            {plan.notIncluded.map((feature) => (
                                <li key={feature} className="flex items-center text-sm text-muted-foreground opacity-60">
                                    <X className="w-5 h-5 mr-3 flex-shrink-0" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <Button
                            size="lg"
                            variant={plan.popular ? "default" : "outline"}
                            onClick={() => handlePlanSelect(plan.name, plan.price)}
                            className={`w-full rounded-2xl h-14 text-md font-semibold ${plan.popular ? 'shadow-lg shadow-primary/20' : 'border-border/50'}`}
                        >
                            {plan.cta}
                        </Button>
                    </div>
                ))}
            </div>

            <PaymentModal
                isOpen={isPaymentOpen}
                onClose={() => setIsPaymentOpen(false)}
                planName={selectedPlan.name}
                price={selectedPlan.price}
            />
        </div>
    );
}
