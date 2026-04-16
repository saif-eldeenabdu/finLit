'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';
import { lessons } from '@/data/lessons';
import {
    BookOpen,
    Clock,
    CheckCircle2,
    ChevronRight,
    Trophy,
    Sparkles,
    FileQuestion,
} from 'lucide-react';

const COLORS = [
    'from-emerald-500 to-green-600',
    'from-teal-500 to-cyan-600',
    'from-cyan-500 to-blue-600',
    'from-violet-500 to-purple-600',
    'from-amber-500 to-orange-600',
];

export default function LearnPage() {
    const [completed, setCompleted] = useState<Record<string, boolean>>({});

    useEffect(() => {
        const stored = localStorage.getItem('finlit-progress');
        if (stored) {
            try { setCompleted(JSON.parse(stored)); } catch {}
        }
    }, []);

    const completedCount = Object.values(completed).filter(Boolean).length;
    const progressPct = (completedCount / lessons.length) * 100;

    return (
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-10">
            {/* Header */}
            <div className="mb-10">
                <p className="section-label mb-3">CURRICULUM</p>
                <h1 className="text-3xl md:text-4xl font-bold mb-3">Learn</h1>
                <p className="text-muted-foreground max-w-lg text-sm leading-relaxed">
                    Five research-backed lessons covering the fundamentals of personal finance.
                    Each includes quizzes with instant feedback and cited sources.
                </p>

                {/* Progress */}
                {completedCount > 0 && (
                    <div className="glass p-5 mt-6 max-w-lg">
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                                <Trophy className="w-4 h-4 text-primary" />
                                <span className="text-sm font-semibold">Progress</span>
                            </div>
                            <span className="text-xs font-mono text-muted-foreground">
                                {completedCount}/{lessons.length}
                            </span>
                        </div>
                        <Progress value={progressPct} className="h-2" />
                        {completedCount === lessons.length && (
                            <p className="text-primary text-xs font-medium mt-3 flex items-center gap-1.5">
                                <Sparkles className="w-3 h-3" /> All lessons complete!
                            </p>
                        )}
                    </div>
                )}
            </div>

            {/* Bento Lesson Grid */}
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                {lessons.map((lesson, i) => {
                    const isCompleted = completed[lesson.id];
                    // First lesson spans 4, second spans 2, then alternates
                    const span = i === 0 ? 'md:col-span-4' : i === 1 ? 'md:col-span-2' : i === 2 ? 'md:col-span-2' : i === 3 ? 'md:col-span-4' : 'md:col-span-6';

                    return (
                        <Link key={lesson.id} href={`/learn/${lesson.id}`} className={span}>
                            <div className={`bento-card h-full p-7 group relative ${isCompleted ? 'border-primary/15' : ''}`}>
                                {/* Completion badge */}
                                {isCompleted && (
                                    <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-primary-foreground" />
                                    </div>
                                )}

                                <div className="flex items-start gap-4 mb-4">
                                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${COLORS[i]} flex items-center justify-center shadow-lg flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                                        <span className="text-xl">{lesson.icon}</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-lg font-bold mb-1 group-hover:text-primary transition-colors duration-200 leading-snug">
                                            {lesson.title}
                                        </h3>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {lesson.description}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between mt-auto">
                                    <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-3 h-3" /> {lesson.duration}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <FileQuestion className="w-3 h-3" /> {lesson.quiz.length}q
                                        </span>
                                        <span>{lesson.citations.length} sources</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-primary text-xs font-medium opacity-0 group-hover:opacity-100 transition-all duration-200">
                                        {isCompleted ? 'Review' : 'Start'} <ChevronRight className="w-3 h-3" />
                                    </div>
                                </div>

                                {/* Bottom accent line */}
                                <div className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r ${COLORS[i]} opacity-0 group-hover:opacity-40 transition-opacity duration-300`} />
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
