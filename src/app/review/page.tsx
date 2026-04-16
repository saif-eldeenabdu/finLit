'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ClipboardCheck, CheckCircle2, Send, Users } from 'lucide-react';

const reviewSchema = z.object({
    reviewerName: z.string().min(2, 'Name must be at least 2 characters'),
    role: z.string().min(2, 'Role is required'),
    organization: z.string().min(2, 'Organization is required'),
    feedback: z.string().min(10, 'Please provide at least 10 characters of feedback'),
    permissionToUse: z.boolean().refine((val) => val === true, {
        message: 'You must grant permission to use your review',
    }),
});

type ReviewForm = z.infer<typeof reviewSchema>;

export default function ReviewPage() {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<ReviewForm>({
        resolver: zodResolver(reviewSchema),
    });

    const onSubmit = async (data: ReviewForm) => {
        setLoading(true);
        try {
            const reviewData = {
                ...data,
                timestamp: new Date().toISOString(),
            };

            const existing = JSON.parse(localStorage.getItem('finlit-reviews') || '[]');
            existing.push(reviewData);
            localStorage.setItem('finlit-reviews', JSON.stringify(existing));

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
                <h1 className="text-3xl font-bold mb-3">Review Submitted! 🎉</h1>
                <p className="text-muted-foreground mb-8">
                    Thank you for your professional review. Your feedback is invaluable to improving FinLit.
                </p>
                <Button
                    onClick={() => {
                        setSubmitted(false);
                        reset();
                    }}
                >
                    Submit Another Review
                </Button>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto px-4 md:px-6 py-10">
            {/* Header */}
            <div className="mb-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono tracking-wider mb-4">
                    <ClipboardCheck className="w-3 h-3" />
                    EXPERT REVIEW
                </div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Professional Review</h1>
                <p className="text-muted-foreground text-sm">
                    Request or submit a professional review of FinLit&apos;s educational content.
                </p>
            </div>

            {/* Info banner */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-violet-500/8 to-purple-500/5 border border-violet-500/20 mb-8">
                <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-violet-400 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground leading-relaxed">
                        We welcome feedback from financial educators, teachers, counselors, and professionals in the
                        field. Your review helps validate our content and improve the learning experience.
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
                {/* Reviewer Info */}
                <div className="glass p-6 rounded-2xl mb-6">
                    <h2 className="text-base font-bold mb-1">Reviewer Information</h2>
                    <p className="text-sm text-muted-foreground mb-5">Please provide your professional details</p>

                    <div className="space-y-5">
                        <div>
                            <Label htmlFor="reviewerName">Full Name *</Label>
                            <Input
                                id="reviewerName"
                                placeholder="e.g. Dr. Sarah Ahmed"
                                {...register('reviewerName')}
                                className="mt-2 bg-white/[0.03] border-white/[0.06]"
                            />
                            {errors.reviewerName && (
                                <p className="text-sm text-destructive mt-1">{errors.reviewerName.message}</p>
                            )}
                        </div>

                        <div>
                            <Label htmlFor="role">Role / Title *</Label>
                            <Input
                                id="role"
                                placeholder="e.g. Financial Literacy Teacher"
                                {...register('role')}
                                className="mt-2 bg-white/[0.03] border-white/[0.06]"
                            />
                            {errors.role && (
                                <p className="text-sm text-destructive mt-1">{errors.role.message}</p>
                            )}
                        </div>

                        <div>
                            <Label htmlFor="organization">Organization *</Label>
                            <Input
                                id="organization"
                                placeholder="e.g. King Abdulaziz University"
                                {...register('organization')}
                                className="mt-2 bg-white/[0.03] border-white/[0.06]"
                            />
                            {errors.organization && (
                                <p className="text-sm text-destructive mt-1">{errors.organization.message}</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Review content */}
                <div className="glass p-6 rounded-2xl mb-6">
                    <h2 className="text-base font-bold mb-1">Your Review</h2>
                    <p className="text-sm text-muted-foreground mb-5">
                        Share your professional assessment of FinLit&apos;s content and approach
                    </p>

                    <div className="space-y-5">
                        <div>
                            <Label htmlFor="feedback">Feedback *</Label>
                            <Textarea
                                id="feedback"
                                placeholder="Please share your assessment of the content accuracy, educational value, age-appropriateness, and any suggestions for improvement..."
                                {...register('feedback')}
                                className="mt-2 min-h-[160px] bg-white/[0.03] border-white/[0.06]"
                            />
                            {errors.feedback && (
                                <p className="text-sm text-destructive mt-1">{errors.feedback.message}</p>
                            )}
                        </div>

                        <div className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                            <input
                                type="checkbox"
                                id="permissionToUse"
                                {...register('permissionToUse')}
                                className="mt-1 accent-primary w-4 h-4"
                            />
                            <div>
                                <Label htmlFor="permissionToUse" className="cursor-pointer">
                                    I grant permission to use my review
                                </Label>
                                <p className="text-xs text-muted-foreground mt-1">
                                    I consent to having my name, role, organization, and feedback displayed on
                                    FinLit as a professional endorsement/review.
                                </p>
                            </div>
                        </div>
                        {errors.permissionToUse && (
                            <p className="text-sm text-destructive">{errors.permissionToUse.message}</p>
                        )}
                    </div>
                </div>

                <Button
                    type="submit"
                    size="lg"
                    className="w-full gap-2"
                    disabled={loading}
                >
                    <Send className="w-4 h-4" /> Submit Review
                </Button>
            </form>
        </div>
    );
}
