'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { lessons } from '@/data/lessons';
import {
    ArrowLeft,
    BookOpen,
    ExternalLink,
    CheckCircle2,
    XCircle,
    ChevronRight,
    Trophy,
    RotateCcw,
    Clock,
    FileQuestion,
} from 'lucide-react';

export default function LessonDetailPage() {
    const params = useParams();
    const router = useRouter();
    const lesson = lessons.find((l) => l.id === params.id);
    const [showQuiz, setShowQuiz] = useState(false);
    const [currentQ, setCurrentQ] = useState(0);
    const [selected, setSelected] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [quizDone, setQuizDone] = useState(false);
    const [answers, setAnswers] = useState<(number | null)[]>([]);

    useEffect(() => { window.scrollTo(0, 0); }, []);

    if (!lesson) {
        return (
            <div className="max-w-3xl mx-auto px-4 py-16 text-center">
                <h1 className="text-2xl font-bold mb-4">Lesson Not Found</h1>
                <Button onClick={() => router.push('/learn')} variant="outline">Back to Lessons</Button>
            </div>
        );
    }

    const q = lesson.quiz[currentQ];
    const scorePct = quizDone ? (score / lesson.quiz.length) * 100 : 0;
    const scoreLabel = scorePct >= 80 ? 'Excellent!' : scorePct >= 60 ? 'Good job!' : 'Keep practicing!';

    const handleAnswer = (idx: number) => {
        if (selected !== null) return;
        setSelected(idx);
        setAnswers([...answers, idx]);
        if (idx === q.correctIndex) setScore((s) => s + 1);
    };

    const nextQuestion = () => {
        if (currentQ < lesson.quiz.length - 1) { setCurrentQ((c) => c + 1); setSelected(null); }
        else {
            setQuizDone(true);
            const stored = localStorage.getItem('finlit-progress');
            const progress = stored ? JSON.parse(stored) : {};
            progress[lesson.id] = true;
            localStorage.setItem('finlit-progress', JSON.stringify(progress));
        }
    };

    const resetQuiz = () => { setCurrentQ(0); setSelected(null); setScore(0); setQuizDone(false); setAnswers([]); };

    const renderContent = (content: string) => {
        return content.split('\n').map((line, i) => {
            if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-bold mt-10 mb-4 text-foreground border-b border-white/[0.06] pb-2">{line.slice(3)}</h2>;
            if (line.startsWith('### ')) return <h3 key={i} className="text-lg font-semibold mt-7 mb-3 text-foreground">{line.slice(4)}</h3>;
            if (line.startsWith('> ')) return <blockquote key={i} className="border-l-2 border-primary/50 pl-4 py-3 my-4 bg-primary/5 rounded-r-lg text-sm text-muted-foreground italic">{line.slice(2)}</blockquote>;
            if (line.startsWith('- ')) return <li key={i} className="ml-1 text-muted-foreground leading-relaxed list-none flex items-start gap-2.5 my-1.5"><span className="w-1 h-1 rounded-full bg-primary mt-2.5 flex-shrink-0" /><span>{renderInline(line.slice(2))}</span></li>;
            if (line.startsWith('| ')) return null;
            if (line.trim() === '') return <div key={i} className="h-2" />;
            if (/^\d+\. /.test(line)) return <li key={i} className="ml-4 text-muted-foreground leading-relaxed list-decimal">{renderInline(line.replace(/^\d+\. /, ''))}</li>;
            return <p key={i} className="text-muted-foreground leading-relaxed text-[15px]">{renderInline(line)}</p>;
        });
    };

    const renderInline = (text: string) => {
        return text.split(/\*\*(.*?)\*\*/g).map((part, i) =>
            i % 2 === 1 ? <strong key={i} className="font-semibold text-foreground">{part}</strong> : part
        );
    };

    const renderTable = (content: string) => {
        const lines = content.split('\n');
        const tables: string[][] = [];
        let ct: string[] = [];
        lines.forEach((l) => { if (l.startsWith('| ')) ct.push(l); else if (ct.length > 0) { tables.push([...ct]); ct = []; } });
        if (ct.length > 0) tables.push(ct);
        return tables.map((table, ti) => {
            const rows = table.filter((r) => !r.match(/^\|[\s-|]+\|$/));
            const header = rows[0]?.split('|').filter((c) => c.trim()).map((c) => c.trim());
            const body = rows.slice(1).map((r) => r.split('|').filter((c) => c.trim()).map((c) => c.trim()));
            return (
                <div key={ti} className="my-6 overflow-x-auto rounded-xl glass">
                    <table className="w-full text-sm">
                        <thead><tr className="border-b border-white/[0.06]">{header?.map((h, i) => <th key={i} className="text-left p-3 font-semibold text-foreground text-xs">{renderInline(h)}</th>)}</tr></thead>
                        <tbody>{body.map((row, ri) => <tr key={ri} className={`border-b border-white/[0.04] ${ri % 2 ? 'bg-white/[0.01]' : ''}`}>{row.map((cell, ci) => <td key={ci} className="p-3 text-muted-foreground text-xs">{renderInline(cell)}</td>)}</tr>)}</tbody>
                    </table>
                </div>
            );
        });
    };

    return (
        <div className="max-w-3xl mx-auto px-4 md:px-6 py-8">
            <button onClick={() => router.push('/learn')} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6 -ml-1">
                <ArrowLeft className="w-4 h-4" /> Back to Lessons
            </button>

            {/* Header */}
            <div className="glass p-6 mb-8">
                <div className="flex items-start gap-4">
                    <span className="text-4xl mt-1 flex-shrink-0">{lesson.icon}</span>
                    <div className="flex-1 min-w-0">
                        <h1 className="text-2xl md:text-3xl font-bold mb-2 leading-tight">{lesson.title}</h1>
                        <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{lesson.description}</p>
                        <div className="flex flex-wrap gap-2">
                            {[
                                { icon: Clock, label: `${lesson.duration} read` },
                                { icon: FileQuestion, label: `${lesson.quiz.length} questions` },
                                { icon: BookOpen, label: `${lesson.citations.length} sources` },
                            ].map(({ icon: Icon, label }, idx) => (
                                <span key={idx} className="flex items-center gap-1.5 text-xs text-muted-foreground bg-white/[0.04] px-2.5 py-1 rounded-md border border-white/[0.06] font-mono">
                                    <Icon className="w-3 h-3" /> {label}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Content or Quiz */}
            {!showQuiz ? (
                <>
                    <article className="space-y-1">
                        {renderContent(lesson.content)}
                        {renderTable(lesson.content)}
                    </article>

                    {/* Citations */}
                    <div className="glass p-6 mt-10">
                        <h3 className="text-sm font-semibold flex items-center gap-2 mb-4">
                            <BookOpen className="w-4 h-4 text-primary" /> Sources & References
                        </h3>
                        <div className="space-y-2">
                            {lesson.citations.map((cite, i) => (
                                <div key={i} className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-white/[0.02] transition-colors">
                                    <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-[10px] flex items-center justify-center flex-shrink-0 font-mono font-bold">{i + 1}</span>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium leading-snug">{cite.title}</p>
                                        <p className="text-xs text-muted-foreground mt-0.5">{cite.organization} · {cite.year}</p>
                                        <a href={cite.url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline flex items-center gap-1 mt-1 w-fit">
                                            Visit source <ExternalLink className="w-2.5 h-2.5" />
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <Button size="lg" onClick={() => setShowQuiz(true)} className="gap-2 shadow-lg shadow-primary/20">
                            Take the Quiz <ChevronRight className="w-5 h-5" />
                        </Button>
                        <p className="text-xs text-muted-foreground mt-3 font-mono">{lesson.quiz.length} QUESTIONS</p>
                    </div>
                </>
            ) : quizDone ? (
                <div className="glass p-8 text-center">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                        <Trophy className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold mb-1">Quiz Complete!</h2>
                    <p className="text-muted-foreground text-sm mb-2">{scoreLabel}</p>
                    <p className="text-4xl font-bold text-primary mb-6 font-mono">
                        {score}<span className="text-xl text-muted-foreground font-normal">/{lesson.quiz.length}</span>
                    </p>
                    <Progress value={scorePct} className="max-w-xs mx-auto mb-8 h-2.5" />
                    <div className="flex items-center justify-center gap-3">
                        <Button variant="outline" onClick={resetQuiz} className="gap-2 border-white/[0.08]"><RotateCcw className="w-4 h-4" /> Try Again</Button>
                        <Button onClick={() => router.push('/learn')} className="gap-2"><ArrowLeft className="w-4 h-4" /> Back to Lessons</Button>
                    </div>
                </div>
            ) : (
                <div className="glass p-6">
                    <div className="flex items-center justify-between mb-4">
                        <p className="section-label">QUESTION {currentQ + 1} OF {lesson.quiz.length}</p>
                        <span className="badge bg-primary/10 text-primary border-primary/15 font-mono">{score}/{currentQ + (selected !== null ? 1 : 0)}</span>
                    </div>
                    <Progress value={((currentQ + 1) / lesson.quiz.length) * 100} className="h-1.5 mb-6" />

                    <h3 className="text-lg font-semibold mb-6 leading-snug">{q.question}</h3>
                    <div className="space-y-2.5">
                        {q.options.map((opt, i) => {
                            let cls = 'w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center gap-3';
                            if (selected === null) cls += ' border-white/[0.06] hover:border-primary/30 hover:bg-white/[0.02] cursor-pointer';
                            else if (i === q.correctIndex) cls += ' border-emerald-500/50 bg-emerald-500/10';
                            else if (i === selected) cls += ' border-red-400/50 bg-red-500/10';
                            else cls += ' border-white/[0.04] opacity-40';

                            return (
                                <button key={i} className={cls} onClick={() => handleAnswer(i)} disabled={selected !== null}>
                                    <span className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold flex-shrink-0 font-mono transition-colors ${
                                        selected === null ? 'border-white/[0.1]' :
                                        i === q.correctIndex ? 'border-emerald-500 bg-emerald-500 text-white' :
                                        i === selected ? 'border-red-400 bg-red-400 text-white' : 'border-white/[0.06]'
                                    }`}>{String.fromCharCode(65 + i)}</span>
                                    <span className={`flex-1 text-sm leading-snug ${
                                        selected !== null && i === q.correctIndex ? 'text-emerald-300 font-medium' :
                                        selected !== null && i === selected && i !== q.correctIndex ? 'text-red-400' : ''
                                    }`}>{opt}</span>
                                    {selected !== null && i === q.correctIndex && <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />}
                                    {selected !== null && i === selected && i !== q.correctIndex && <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />}
                                </button>
                            );
                        })}
                    </div>

                    {selected !== null && (
                        <div className={`mt-5 p-4 rounded-xl border text-sm ${
                            selected === q.correctIndex ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-amber-500/5 border-amber-500/20'
                        }`}>
                            <p className={`font-semibold mb-1 ${selected === q.correctIndex ? 'text-emerald-400' : 'text-amber-400'}`}>
                                {selected === q.correctIndex ? '✓ Correct!' : '✗ Not quite.'}
                            </p>
                            <p className="text-muted-foreground">{q.explanation}</p>
                        </div>
                    )}

                    {selected !== null && (
                        <div className="mt-5 flex justify-end">
                            <Button onClick={nextQuestion} className="gap-2">
                                {currentQ < lesson.quiz.length - 1 ? 'Next Question' : 'See Results'} <ChevronRight className="w-4 h-4" />
                            </Button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
