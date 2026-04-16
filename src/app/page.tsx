'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
    BookOpen,
    Wallet,
    Compass,
    ArrowRight,
    Sparkles,
    GraduationCap,
    TrendingUp,
    Shield,
    ChevronRight,
    X,
    Brain,
    Zap,
} from 'lucide-react';

/* ─── Tour Steps ─── */
const tourSteps = [
    { title: 'Welcome to FinLit', description: 'Your personal AI-powered financial literacy platform. Zero sign-up. Zero friction. Let\'s explore.' },
    { title: 'Three Tools', description: 'Learn with interactive lessons, budget your allowance with AI, and discover answers to any finance question.' },
    { title: 'Ready to go', description: 'Start with the Learn section to build your financial foundation. Everything is free and open.' },
];

export default function HomePage() {
    const [showTour, setShowTour] = useState(false);
    const [tourStep, setTourStep] = useState(0);

    useEffect(() => {
        if (!localStorage.getItem('finlit-toured')) setShowTour(true);
    }, []);

    const closeTour = () => { setShowTour(false); localStorage.setItem('finlit-toured', 'true'); };
    const nextTour = () => { tourStep < tourSteps.length - 1 ? setTourStep(tourStep + 1) : closeTour(); };

    return (
        <div className="min-h-screen">
            {/* ── Tour Modal ── */}
            {showTour && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
                    <div className="glass-strong max-w-md w-full p-8 animate-scale-in">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex gap-1.5">
                                {tourSteps.map((_, i) => (
                                    <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === tourStep ? 'w-8 bg-primary' : 'w-1.5 bg-white/10'}`} />
                                ))}
                            </div>
                            <button onClick={closeTour} className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-lg hover:bg-white/[0.04]">
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                        <h2 className="text-xl font-bold mb-2">{tourSteps[tourStep].title}</h2>
                        <p className="text-muted-foreground mb-8 leading-relaxed text-sm">{tourSteps[tourStep].description}</p>
                        <div className="flex items-center justify-between">
                            <button onClick={closeTour} className="text-xs text-muted-foreground hover:text-foreground transition-colors">Skip</button>
                            <Button onClick={nextTour} size="sm" className="gap-1.5">
                                {tourStep < tourSteps.length - 1 ? 'Next' : 'Get Started'} <ChevronRight className="w-3.5 h-3.5" />
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Hero ── */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
                <div className="absolute top-20 left-[15%] w-[400px] h-[400px] bg-primary/8 rounded-full blur-[150px] pointer-events-none" />
                <div className="absolute bottom-0 right-[10%] w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[180px] pointer-events-none" />

                <div className="relative max-w-7xl mx-auto px-4 md:px-6 pt-20 md:pt-32 pb-16">
                    <div className="text-center max-w-3xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono tracking-wider mb-8 animate-fade-in">
                            <Sparkles className="w-3 h-3" />
                            AI-POWERED FINANCIAL EDUCATION
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 animate-fade-in leading-[1.05]" style={{ animationDelay: '0.1s' }}>
                            Master Your Money,{' '}
                            <span className="bg-gradient-to-r from-emerald-400 via-primary to-teal-400 bg-clip-text text-transparent">
                                Shape Your Future
                            </span>
                        </h1>

                        <p className="text-base md:text-lg text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto opacity-0 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                            Interactive lessons, AI-powered budgeting, and smart financial Q&A — built
                            specifically for teenagers. No sign-up required.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 opacity-0 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                            <Link href="/learn">
                                <Button size="lg" className="gap-2 text-base px-8 shadow-lg shadow-primary/20">
                                    Start Learning <ArrowRight className="w-5 h-5" />
                                </Button>
                            </Link>
                            <Link href="/ask">
                                <Button variant="outline" size="lg" className="text-base px-8 border-white/[0.08] hover:bg-white/[0.04]">
                                    Explore Topics
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Bento Grid ── */}
            <section className="max-w-7xl mx-auto px-4 md:px-6 py-16">
                <div className="text-center mb-12">
                    <p className="section-label mb-3">PLATFORM</p>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need</h2>
                    <p className="text-muted-foreground max-w-lg mx-auto text-sm leading-relaxed">
                        Three tools designed to build your financial literacy from the ground up.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                    {/* Learn — spans 4 cols */}
                    <Link href="/learn" className="md:col-span-4">
                        <div className="bento-card h-full p-8 group">
                            <div className="flex items-start justify-between mb-6">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform duration-300">
                                    <BookOpen className="w-6 h-6 text-white" />
                                </div>
                                <span className="badge bg-emerald-500/10 text-emerald-400 border border-emerald-500/15">5 LESSONS</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-200">Interactive Lessons</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-md">
                                Bite-sized lessons on budgeting, saving, spending traps, and investing.
                                Each includes quizzes and cited sources from CFPB, SEC, and OECD.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {['Budgeting', 'Needs vs Wants', 'Saving', 'Spending Traps', 'Investing'].map(t => (
                                    <span key={t} className="text-xs px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.06] text-muted-foreground font-mono">{t}</span>
                                ))}
                            </div>
                            <div className="flex items-center gap-1 text-primary text-sm font-medium mt-6 group-hover:gap-2 transition-all duration-200">
                                Start Learning <ArrowRight className="w-4 h-4" />
                            </div>
                        </div>
                    </Link>

                    {/* Budget — spans 2 cols */}
                    <Link href="/budget" className="md:col-span-2">
                        <div className="bento-card h-full p-8 group">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-teal-500/20 mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Wallet className="w-6 h-6 text-white" />
                            </div>
                            <span className="badge bg-teal-500/10 text-teal-400 border border-teal-500/15 mb-3">AI POWERED</span>
                            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-200">Budget Tool</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                                Plan your allowance across 8 categories. AI assistant + PDF export.
                            </p>
                            <div className="flex items-center gap-1 text-primary text-sm font-medium group-hover:gap-2 transition-all duration-200">
                                Open Tool <ArrowRight className="w-4 h-4" />
                            </div>
                        </div>
                    </Link>

                    {/* Discover — spans 2 cols */}
                    <Link href="/ask" className="md:col-span-2">
                        <div className="bento-card h-full p-8 group">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/20 mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Compass className="w-6 h-6 text-white" />
                            </div>
                            <span className="badge bg-violet-500/10 text-violet-400 border border-violet-500/15 mb-3">CURATED</span>
                            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-200">Discover</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                                Curated Q&A on finance topics. Tap a question, get expert-level answers.
                            </p>
                            <div className="flex items-center gap-1 text-primary text-sm font-medium group-hover:gap-2 transition-all duration-200">
                                Explore <ArrowRight className="w-4 h-4" />
                            </div>
                        </div>
                    </Link>

                    {/* Stats — spans 4 cols */}
                    <div className="md:col-span-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {[
                            { icon: GraduationCap, label: '5 Lessons', sub: '27 min total', color: 'text-emerald-400' },
                            { icon: Brain, label: '13 Quizzes', sub: 'With explanations', color: 'text-teal-400' },
                            { icon: TrendingUp, label: '15 Sources', sub: 'Cited research', color: 'text-cyan-400' },
                            { icon: Shield, label: 'Privacy First', sub: 'No data collected', color: 'text-violet-400' },
                        ].map(({ icon: Icon, label, sub, color }, i) => (
                            <div key={i} className="glass p-4 text-center">
                                <Icon className={`w-5 h-5 ${color} mx-auto mb-2`} />
                                <p className="text-sm font-semibold">{label}</p>
                                <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 mb-8">
                <div className="relative overflow-hidden rounded-2xl glass-strong p-8 md:p-14">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-emerald-500/5 pointer-events-none" />
                    <div className="absolute top-0 right-0 w-72 h-72 bg-primary/8 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none" />

                    <div className="relative z-10 max-w-2xl">
                        <p className="section-label mb-4">GET STARTED</p>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                            Ready to Take Control<br />of Your Money?
                        </h2>
                        <p className="text-muted-foreground text-base mb-8 leading-relaxed max-w-lg">
                            Jump right in — no account needed. Start with a lesson, build a budget,
                            or explore financial topics at your own pace.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3">
                            <Link href="/learn">
                                <Button size="lg" className="gap-2 text-base font-semibold shadow-lg shadow-primary/20">
                                    <Zap className="w-5 h-5" /> Start Learning
                                </Button>
                            </Link>
                            <Link href="/budget">
                                <Button size="lg" variant="outline" className="gap-2 text-base border-white/[0.08] hover:bg-white/[0.04]">
                                    Build a Budget
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
