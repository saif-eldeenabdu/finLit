'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/components/theme-provider';
import { Button } from '@/components/ui/button';
import {
    Wallet,
    BookOpen,
    Compass,
    Sun,
    Moon,
    Menu,
    X,
    FileText,
    MessageCircle,
    ClipboardCheck,
    Settings,
    Shield,
    Leaf,
} from 'lucide-react';

const primaryNav = [
    { href: '/learn', label: 'Learn', icon: BookOpen },
    { href: '/budget', label: 'Budget', icon: Wallet },
    { href: '/ask', label: 'Discover', icon: Compass },
];

const secondaryNav = [
    { href: '/references', label: 'References', icon: FileText },
    { href: '/feedback', label: 'Feedback', icon: MessageCircle },
    { href: '/review', label: 'Review', icon: ClipboardCheck },
    { href: '/settings', label: 'Settings', icon: Settings },
    { href: '/privacy', label: 'Privacy', icon: Shield },
];

export default function Navbar() {
    const pathname = usePathname();
    const { theme, toggleTheme } = useTheme();
    const [mobileOpen, setMobileOpen] = useState(false);

    const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

    return (
        <>
            <header className="sticky top-0 z-50 w-full border-b border-white/[0.06] bg-background/70 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto flex items-center justify-between h-14 px-4 md:px-6">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2.5 group">
                        <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                            <Leaf className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-bold text-base hidden sm:block">
                            <span className="text-primary">Fin</span>
                            <span className="text-foreground">Lit</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-0.5">
                        {primaryNav.map(({ href, label, icon: Icon }) => (
                            <Link key={href} href={href}>
                                <button
                                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                                        isActive(href)
                                            ? 'bg-primary/10 text-primary'
                                            : 'text-muted-foreground hover:text-foreground hover:bg-white/[0.04]'
                                    }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    {label}
                                </button>
                            </Link>
                        ))}
                    </nav>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center gap-1">
                        <button
                            onClick={toggleTheme}
                            aria-label="Toggle theme"
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/[0.04] transition-all duration-200"
                        >
                            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                        </button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/[0.04] transition-colors"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </header>

            {/* Mobile Sidebar */}
            {mobileOpen && (
                <div className="fixed inset-0 z-40 md:hidden">
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => setMobileOpen(false)}
                    />
                    <div className="absolute right-0 top-0 h-full w-72 bg-background border-l border-white/[0.06] shadow-2xl animate-slide-in-right p-6 pt-20 overflow-y-auto">
                        <div className="flex flex-col gap-1">
                            <p className="section-label mb-3 px-1">Navigate</p>
                            {primaryNav.map(({ href, label, icon: Icon }) => (
                                <Link key={href} href={href} onClick={() => setMobileOpen(false)}>
                                    <button
                                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                                            isActive(href)
                                                ? 'bg-primary/10 text-primary'
                                                : 'text-muted-foreground hover:text-foreground hover:bg-white/[0.04]'
                                        }`}
                                    >
                                        <Icon className="w-4 h-4" />
                                        {label}
                                    </button>
                                </Link>
                            ))}

                            <div className="my-4 border-t border-white/[0.06]" />

                            <p className="section-label mb-3 px-1">More</p>
                            {secondaryNav.map(({ href, label, icon: Icon }) => (
                                <Link key={href} href={href} onClick={() => setMobileOpen(false)}>
                                    <button
                                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                                            isActive(href)
                                                ? 'bg-white/[0.06] text-foreground'
                                                : 'text-muted-foreground hover:text-foreground hover:bg-white/[0.04]'
                                        }`}
                                    >
                                        <Icon className="w-4 h-4" />
                                        {label}
                                    </button>
                                </Link>
                            ))}

                            <div className="my-4 border-t border-white/[0.06]" />

                            <div className="flex items-center justify-between px-1">
                                <span className="text-sm text-muted-foreground">Theme</span>
                                <button
                                    onClick={toggleTheme}
                                    className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/[0.04] transition-colors"
                                >
                                    {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
