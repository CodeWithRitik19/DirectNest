"use client";

import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import Image from "next/image";

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4 flex h-16 items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <Link href="/" className="flex items-center gap-2 transition-transform hover:scale-105">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-background/50 overflow-hidden">
                            <Image src="/logo.png" alt="DirectNest Logo" width={40} height={40} className="object-contain" />
                        </div>
                        <span className="text-xl font-bold tracking-tight">DirectNest</span>
                    </Link>
                </div>

                {/* Desktop Navigation Links */}
                <nav className="hidden md:flex items-center gap-6">
                    <Link href="/explore" className="relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:origin-bottom-left hover:after:scale-x-100">
                        Explore
                    </Link>
                    <Link href="/pricing" className="relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:origin-bottom-left hover:after:scale-x-100">
                        Pricing
                    </Link>
                    <Link href="/about" className="relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:origin-bottom-left hover:after:scale-x-100">
                        About
                    </Link>
                    <Link href="/dashboard/user" className="relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:origin-bottom-left hover:after:scale-x-100">
                        User Dashboard
                    </Link>
                    <Link href="/dashboard/owner" className="relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:origin-bottom-left hover:after:scale-x-100">
                        Owner Panel
                    </Link>
                </nav>

                {/* Right Side Actions */}
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="md:hidden rounded-full">
                        <Search className="h-5 w-5 text-muted-foreground" />
                    </Button>

                    <ThemeToggle />

                    <div className="hidden sm:flex items-center gap-2 ml-2 border-l border-border pl-4">
                        <Button variant="ghost" className="rounded-xl hover:bg-primary/10 transition-colors duration-300">Log In</Button>
                        <Button className="rounded-xl shadow-soft hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-300 active:scale-95">Sign Up</Button>
                    </div>
                </div>
            </div>
        </header>
    );
}
