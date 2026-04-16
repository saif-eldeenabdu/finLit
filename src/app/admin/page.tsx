'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, MessageCircle, ClipboardCheck, Star, Trash2 } from 'lucide-react';

interface FeedbackEntry {
    ratings: { design: number; usability: number; clarity: number };
    comments: string;
    userId: string;
    timestamp: string;
}

interface ReviewEntry {
    reviewerName: string;
    role: string;
    organization: string;
    feedback: string;
    permissionToUse: boolean;
    timestamp: string;
}

export default function AdminPage() {
    const [feedback, setFeedback] = useState<FeedbackEntry[]>([]);
    const [reviews, setReviews] = useState<ReviewEntry[]>([]);
    const [authorized, setAuthorized] = useState(false);
    const [pin, setPin] = useState('');

    useEffect(() => {
        const isAuth = sessionStorage.getItem('finlit-admin') === 'true';
        if (isAuth) {
            setAuthorized(true);
            loadData();
        }
    }, []);

    const loadData = () => {
        setFeedback(JSON.parse(localStorage.getItem('finlit-feedback') || '[]'));
        setReviews(JSON.parse(localStorage.getItem('finlit-reviews') || '[]'));
    };

    const handleAuth = () => {
        // Simple admin PIN — in production, use proper admin auth
        if (pin === '1234') {
            setAuthorized(true);
            sessionStorage.setItem('finlit-admin', 'true');
            loadData();
        } else {
            alert('Invalid PIN. Default is 1234 for demo.');
        }
    };

    const clearFeedback = () => {
        if (confirm('Clear all feedback?')) {
            localStorage.removeItem('finlit-feedback');
            setFeedback([]);
        }
    };

    const clearReviews = () => {
        if (confirm('Clear all reviews?')) {
            localStorage.removeItem('finlit-reviews');
            setReviews([]);
        }
    };

    if (!authorized) {
        return (
            <div className="max-w-md mx-auto px-4 py-16 text-center">
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-6">
                    <Shield className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-2xl font-bold mb-2">Admin Access</h1>
                <p className="text-muted-foreground mb-6">Enter admin PIN to continue</p>
                <div className="flex gap-2 max-w-xs mx-auto">
                    <input
                        type="password"
                        value={pin}
                        onChange={(e) => setPin(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAuth()}
                        placeholder="Admin PIN"
                        className="flex-1 h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <Button onClick={handleAuth}>Enter</Button>
                </div>
                <p className="text-xs text-muted-foreground mt-3">Default PIN: 1234</p>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-8">
            <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                    <p className="text-muted-foreground">View feedback and professional reviews</p>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 mb-8">
                <Card className="border-border/50">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                            <MessageCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                            <p className="text-3xl font-bold">{feedback.length}</p>
                            <p className="text-sm text-muted-foreground">Feedback Entries</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-border/50">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                            <ClipboardCheck className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                            <p className="text-3xl font-bold">{reviews.length}</p>
                            <p className="text-sm text-muted-foreground">Professional Reviews</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Feedback */}
            <div className="mb-10">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <MessageCircle className="w-5 h-5 text-primary" /> User Feedback
                    </h2>
                    {feedback.length > 0 && (
                        <Button variant="outline" size="sm" onClick={clearFeedback} className="gap-1 text-destructive">
                            <Trash2 className="w-3 h-3" /> Clear
                        </Button>
                    )}
                </div>
                {feedback.length === 0 ? (
                    <p className="text-muted-foreground text-sm p-8 text-center bg-muted/30 rounded-lg">
                        No feedback received yet.
                    </p>
                ) : (
                    <div className="space-y-3">
                        {feedback.map((fb, i) => (
                            <Card key={i} className="border-border/50">
                                <CardContent className="p-4">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-xs text-muted-foreground">
                                            {new Date(fb.timestamp).toLocaleString()}
                                        </span>
                                        <span className="text-xs text-muted-foreground">{fb.userId}</span>
                                    </div>
                                    <div className="flex gap-6 mb-3">
                                        {Object.entries(fb.ratings).map(([key, val]) => (
                                            <div key={key} className="flex items-center gap-1">
                                                <span className="text-xs capitalize text-muted-foreground">{key}:</span>
                                                <div className="flex">
                                                    {[1, 2, 3, 4, 5].map((s) => (
                                                        <Star
                                                            key={s}
                                                            className={`w-3.5 h-3.5 ${s <= val ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/20'
                                                                }`}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    {fb.comments && (
                                        <p className="text-sm text-muted-foreground">{fb.comments}</p>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>

            {/* Reviews */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <ClipboardCheck className="w-5 h-5 text-primary" /> Professional Reviews
                    </h2>
                    {reviews.length > 0 && (
                        <Button variant="outline" size="sm" onClick={clearReviews} className="gap-1 text-destructive">
                            <Trash2 className="w-3 h-3" /> Clear
                        </Button>
                    )}
                </div>
                {reviews.length === 0 ? (
                    <p className="text-muted-foreground text-sm p-8 text-center bg-muted/30 rounded-lg">
                        No professional reviews received yet.
                    </p>
                ) : (
                    <div className="space-y-3">
                        {reviews.map((rev, i) => (
                            <Card key={i} className="border-border/50">
                                <CardContent className="p-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <div>
                                            <p className="font-semibold">{rev.reviewerName}</p>
                                            <p className="text-sm text-muted-foreground">
                                                {rev.role} at {rev.organization}
                                            </p>
                                        </div>
                                        <span className="text-xs text-muted-foreground">
                                            {new Date(rev.timestamp).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <p className="text-sm text-muted-foreground mt-3">{rev.feedback}</p>
                                    <p className="text-xs text-primary mt-2">
                                        {rev.permissionToUse ? '✅ Permission granted to display' : '❌ No display permission'}
                                    </p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
