"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CreditCard, Loader2, CheckCircle2, X, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PaymentModalProps {
    isOpen: boolean;
    onClose: () => void;
    planName: string;
    price: string;
}

export function PaymentModal({ isOpen, onClose, planName, price }: PaymentModalProps) {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handlePayment = async () => {
        setLoading(true);
        // Simulate payment API call
        setTimeout(() => {
            setLoading(false);
            setSuccess(true);
            setTimeout(() => {
                setSuccess(false);
                onClose();
            }, 2000);
        }, 1500);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                        onClick={onClose}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-card w-full max-w-md rounded-3xl border border-border/50 shadow-2xl overflow-hidden"
                        >
                            <div className="p-6 border-b border-border/50 flex items-center justify-between">
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    <CreditCard className="w-5 h-5 text-primary" />Secure Payment
                                </h2>
                                <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
                                    <X className="w-4 h-4" />
                                </Button>
                            </div>

                            <div className="p-6">
                                {success ? (
                                    <motion.div
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        className="flex flex-col items-center justify-center py-8 text-center"
                                    >
                                        <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-4">
                                            <CheckCircle2 className="w-8 h-8" />
                                        </div>
                                        <h3 className="text-xl font-bold mb-2">Payment Successful!</h3>
                                        <p className="text-muted-foreground">Your {planName} plan is now active.</p>
                                    </motion.div>
                                ) : (
                                    <div className="space-y-6">
                                        <div className="bg-secondary/50 p-4 rounded-2xl flex justify-between items-center">
                                            <div>
                                                <p className="font-semibold">{planName}</p>
                                                <p className="text-sm text-muted-foreground">Billed now</p>
                                            </div>
                                            <div className="text-2xl font-bold">{price}</div>
                                        </div>

                                        <div className="space-y-4">
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2 col-span-2">
                                                    <label className="text-sm font-medium">Card Number</label>
                                                    <div className="h-12 border border-border/50 rounded-xl bg-background flex items-center px-4 text-muted-foreground">
                                                        •••• •••• •••• 4242
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-sm font-medium">Expiry</label>
                                                    <div className="h-12 border border-border/50 rounded-xl bg-background flex items-center px-4 text-muted-foreground">
                                                        12/26
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-sm font-medium">CVC</label>
                                                    <div className="h-12 border border-border/50 rounded-xl bg-background flex items-center px-4 text-muted-foreground">
                                                        •••
                                                    </div>
                                                </div>
                                            </div>
                                            <p className="text-xs text-center text-muted-foreground flex items-center justify-center gap-1">
                                                <ShieldCheck className="w-3 h-3" /> Payments are secure and encrypted
                                            </p>
                                        </div>

                                        <Button
                                            className="w-full h-12 rounded-xl text-base font-semibold shadow-lg shadow-primary/20"
                                            onClick={handlePayment}
                                            disabled={loading}
                                        >
                                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : `Pay ${price}`}
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
