'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MessageCircle, Star, Send, CheckCircle2 } from 'lucide-react';

const RATING_LABELS = {
    design: { label: 'Design & Appearance', description: 'How visually appealing is the app?' },
    usability: { label: 'Ease of Use', description: 'How easy is it to navigate and use features?' },
    clarity: { label: 'Content Clarity', description: 'How clear and understandable is the content?' },
};

export default function FeedbackPage() {
    const [ratings, setRatings] = useState({ design: 0, usability: 0, clarity: 0 });
    const [comments, setComments] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const feedbackData = {
                ratings,
                comments,
                timestamp: new Date().toISOString(),
            };

            const existing = JSON.parse(localStorage.getItem('finlit-feedback') || '[]');
            existing.push(feedbackData);
            localStorage.setItem('finlit-feedback', JSON.stringify(existing));

            setSubmitted(true);
        } catch {
            setSubmitted(true);
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        return (
            <div className="max-w-xl mx-auto px-4 py-20 text-center animate-fade-in">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-8 h-8 text-primary" />
                </div>
                <h1 className="text-3xl font-bold mb-3">Thank You! 🎉</h1>
                <p className="text-muted-foreground mb-8">
                    Your feedback helps us improve FinLit for everyone.
                </p>
                <Button onClick={() => { setSubmitted(false); setRatings({ design: 0, usability: 0, clarity: 0 }); setComments(''); }}>
                    Submit Another
                </Button>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto px-4 md:px-6 py-10">
            {/* Header */}
            <div className="mb-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono tracking-wider mb-4">
                    <MessageCircle className="w-3 h-3" />
                    YOUR VOICE
                </div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Feedback</h1>
                <p className="text-muted-foreground text-sm">Help us improve FinLit with your thoughts.</p>
            </div>

            <form onSubmit={handleSubmit}>
                {/* Ratings */}
                <div className="glass p-6 rounded-2xl mb-6">
                    <h2 className="text-base font-bold mb-1">Rate Your Experience</h2>
                    <p className="text-sm text-muted-foreground mb-6">Click the stars to rate each area</p>

                    <div className="space-y-8">
                        {(Object.entries(RATING_LABELS) as [keyof typeof RATING_LABELS, { label: string; description: string }][]).map(
                            ([key, { label, description }]) => (
                                <div key={key}>
                                    <Label className="text-base font-medium">{label}</Label>
                                    <p className="text-sm text-muted-foreground mb-3">{description}</p>
                                    <div className="flex gap-1">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() =>
                                                    setRatings((prev) => ({ ...prev, [key]: star }))
                                                }
                                                className="p-1 hover:scale-110 transition-transform"
                                            >
                                                <Star
                                                    className={`w-8 h-8 transition-colors ${star <= ratings[key]
                                                            ? 'fill-amber-400 text-amber-400'
                                                            : 'text-muted-foreground/30'
                                                        }`}
                                                />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )
                        )}
                    </div>
                </div>

                {/* Comments */}
                <div className="glass p-6 rounded-2xl mb-6">
                    <h2 className="text-base font-bold mb-1">Comments</h2>
                    <p className="text-sm text-muted-foreground mb-4">
                        Tell us what you liked, disliked, or want to see improved
                    </p>
                    <Textarea
                        value={comments}
                        onChange={(e) => setComments(e.target.value)}
                        placeholder="Your feedback helps us make FinLit better for everyone..."
                        className="min-h-[120px] bg-white/[0.03] border-white/[0.06]"
                    />
                </div>

                <Button
                    type="submit"
                    size="lg"
                    className="w-full gap-2"
                    disabled={loading || Object.values(ratings).every((r) => r === 0)}
                >
                    <Send className="w-4 h-4" /> Submit Feedback
                </Button>
            </form>
        </div>
    );
}
