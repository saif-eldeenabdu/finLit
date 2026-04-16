'use client';

import React from 'react';
import { lessons } from '@/data/lessons';
import { BookOpen, ExternalLink } from 'lucide-react';

export default function ReferencesPage() {
    const allCitations = lessons.flatMap((lesson) =>
        lesson.citations.map((cite) => ({ ...cite, lessonTitle: lesson.title }))
    );

    const byOrg: Record<string, typeof allCitations> = {};
    allCitations.forEach((cite) => {
        if (!byOrg[cite.organization]) byOrg[cite.organization] = [];
        if (!byOrg[cite.organization].find((c) => c.title === cite.title)) {
            byOrg[cite.organization].push(cite);
        }
    });

    return (
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-10">
            {/* Header */}
            <div className="mb-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono tracking-wider mb-4">
                    <BookOpen className="w-3 h-3" />
                    SOURCES
                </div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">References</h1>
                <p className="text-muted-foreground text-sm max-w-xl leading-relaxed">
                    Every piece of information in FinLit is supported by reputable sources.
                    Below is a comprehensive list of all references used across our lessons.
                </p>
            </div>

            <div className="space-y-6">
                {Object.entries(byOrg).map(([org, citations]) => (
                    <div key={org} className="glass p-6 rounded-2xl">
                        <h2 className="text-base font-bold mb-4">{org}</h2>
                        <div className="space-y-3">
                            {citations.map((cite, i) => (
                                <div
                                    key={i}
                                    className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors"
                                >
                                    <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-[10px] flex items-center justify-center flex-shrink-0 font-mono font-bold mt-0.5">
                                        {i + 1}
                                    </span>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium leading-snug">{cite.title}</p>
                                        <div className="flex items-center gap-3 mt-1.5">
                                            <span className="text-xs text-muted-foreground font-mono">{cite.year}</span>
                                            <span className="text-xs text-muted-foreground">•</span>
                                            <span className="text-xs text-muted-foreground">{cite.lessonTitle}</span>
                                        </div>
                                        <a
                                            href={cite.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-xs text-primary hover:underline flex items-center gap-1 mt-1.5"
                                        >
                                            Visit source <ExternalLink className="w-3 h-3" />
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Stats footer */}
            <div className="mt-10 glass p-5 rounded-2xl text-center">
                <div className="flex justify-center gap-8 text-sm">
                    <div>
                        <span className="text-2xl font-bold text-primary">{allCitations.length}</span>
                        <p className="text-xs text-muted-foreground font-mono tracking-wider mt-1">SOURCES</p>
                    </div>
                    <div className="w-px bg-white/[0.06]" />
                    <div>
                        <span className="text-2xl font-bold text-primary">{Object.keys(byOrg).length}</span>
                        <p className="text-xs text-muted-foreground font-mono tracking-wider mt-1">ORGANIZATIONS</p>
                    </div>
                    <div className="w-px bg-white/[0.06]" />
                    <div>
                        <span className="text-2xl font-bold text-primary">{lessons.length}</span>
                        <p className="text-xs text-muted-foreground font-mono tracking-wider mt-1">LESSONS</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
