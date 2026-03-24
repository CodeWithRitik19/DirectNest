"use client";

import Link from "next/link";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import Image from "next/image";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";

export default function Footer() {
    return (
        <footer className="w-full border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-8">
            <div className="container mx-auto px-4 flex flex-col items-center justify-center space-y-4">
                {/* Brand Logo */}
                <Link href="/" className="flex items-center gap-2 mb-2 transition-transform hover:scale-105">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-background/50 overflow-hidden">
                        <Image src="/logo.png" alt="DirectNest Logo" width={40} height={40} className="object-contain" />
                    </div>
                    <span className="text-2xl font-bold tracking-tight">DirectNest</span>
                </Link>

                {/* Copyright */}
                <p className="text-sm text-muted-foreground font-medium">
                    © 2026 DirectNest. All rights reserved.
                </p>

                {/* Developer Attribution */}
                <div className="flex items-center space-x-1 text-sm text-muted-foreground/80 dark:drop-shadow-[0_0_8px_rgba(255,255,255,0.1)]">
                    <span>Website development by</span>

                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Link
                                href="https://ritik.edtech-community.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative inline-flex items-center font-medium text-foreground transition-all duration-300 hover:text-primary"
                            >
                                {/* Developer Name */}
                                <span className="relative z-10 px-1">Ritik Kumar</span>

                                {/* Animated Shimmer Effect */}
                                <span className="absolute inset-0 z-0 h-full w-full bg-gradient-to-r from-transparent via-primary/10 to-transparent opacity-0 group-hover:animate-shimmer group-hover:opacity-100 rounded" />

                                {/* Underline Hover Animation */}
                                <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-primary transition-all duration-300 group-hover:w-full" />

                                {/* Verified Badge */}
                                <BadgeCheck className="w-3.5 h-3.5 ml-0.5 text-primary" />

                                {/* Arrow Icon Hover */}
                                <ArrowUpRight className="w-3 h-3 ml-0.5 opacity-0 -translate-y-1 translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0" />
                            </Link>
                        </TooltipTrigger>
                        <TooltipContent side="top" className="bg-foreground text-background font-medium border-none shadow-lg shadow-black/10">
                            <p>View Developer Portfolio</p>
                        </TooltipContent>
                    </Tooltip>
                </div>
            </div>
        </footer>
    );
}
