'use client';

import React from 'react';
import { Shield, AlertTriangle } from 'lucide-react';

export default function PrivacyPage() {
    return (
        <div className="max-w-3xl mx-auto px-4 md:px-6 py-10">
            {/* Header */}
            <div className="mb-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono tracking-wider mb-4">
                    <Shield className="w-3 h-3" />
                    TRANSPARENCY
                </div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Privacy Policy</h1>
                <p className="text-muted-foreground text-sm">How FinLit handles your data — plainly and honestly.</p>
            </div>

            <div className="space-y-6">
                {/* Key Notice */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-500/8 to-teal-500/5 border border-emerald-500/20">
                    <div className="flex items-start gap-3">
                        <Shield className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="text-sm font-bold text-emerald-400 mb-1">Auth-Free & Privacy-First</p>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                FinLit requires <strong>no account, no sign-up, and no personal information</strong>. All data
                                is stored locally in your browser. We do not track you, build profiles, or sell data.
                            </p>
                        </div>
                    </div>
                </div>

                <Section title="1. Data We Collect">
                    <p>FinLit stores minimal data — <strong>all client-side</strong> in your browser&apos;s localStorage:</p>
                    <ul className="list-disc ml-5 space-y-1 mt-2">
                        <li><strong>Learning Progress:</strong> Which lessons and quizzes you&apos;ve completed</li>
                        <li><strong>Budget Data:</strong> Allowance amounts, goals, and category splits you create in the Budget Wizard</li>
                        <li><strong>Feedback:</strong> Ratings and comments you voluntarily submit</li>
                        <li><strong>Theme Preference:</strong> Light/dark mode selection</li>
                    </ul>
                    <p className="mt-3 font-medium text-foreground">
                        No email, no name, no identifier is ever collected. There is no account system.
                    </p>
                </Section>

                <Section title="2. How We Use Your Data">
                    <ul className="list-disc ml-5 space-y-1">
                        <li>To remember your lesson progress between visits</li>
                        <li>To persist your budget configuration within the Browser Wizard</li>
                        <li>To store feedback locally (not transmitted to any server by default)</li>
                        <li>To apply your preferred color theme</li>
                    </ul>
                    <p className="mt-3 font-medium text-foreground">
                        We DO NOT sell your data. We DO NOT share data with third parties.
                    </p>
                </Section>

                <Section title="3. Data Storage & Security">
                    <ul className="list-disc ml-5 space-y-1">
                        <li>All data is stored in <strong>browser localStorage</strong> — it never leaves your device unless you explicitly export it</li>
                        <li>No databases, no cloud storage, no analytics trackers</li>
                        <li>Clearing your browser data removes all FinLit data permanently</li>
                        <li>You can also delete all stored data via <strong>Settings → Delete All Local Data</strong></li>
                    </ul>
                </Section>

                <Section title="4. AI Features">
                    <p>When you use the Budget Chatbot:</p>
                    <ul className="list-disc ml-5 space-y-1 mt-2">
                        <li>Your messages are sent to an OpenAI-compatible API for processing</li>
                        <li>Conversations are not stored persistently — they exist only during your session</li>
                        <li>AI responses are <strong>educational only</strong>, not professional financial advice</li>
                        <li>The Discover section uses <strong>pre-written, curated content</strong> — no external API calls</li>
                    </ul>
                </Section>

                <Section title="5. Your Rights">
                    <p>You have complete control over your data:</p>
                    <ul className="list-disc ml-5 space-y-1 mt-2">
                        <li><strong>Access:</strong> View all stored data in Settings → Export Data</li>
                        <li><strong>Export:</strong> Download your data as a JSON file at any time</li>
                        <li><strong>Deletion:</strong> Instantly delete all local data via Settings</li>
                        <li><strong>No account needed:</strong> Since there are no accounts, there is nothing to &ldquo;close&rdquo;</li>
                    </ul>
                </Section>

                <Section title="6. Children's Privacy">
                    <p>
                        FinLit is designed for teenagers (13+). We do not knowingly collect data from children
                        under 13. Since no personal data is collected at all, this risk is inherently minimized.
                    </p>
                </Section>

                <Section title="7. Contact">
                    <p>
                        For privacy-related questions or concerns, contact us at{' '}
                        <a href="mailto:privacy@finlit.app" className="text-primary hover:underline">
                            privacy@finlit.app
                        </a>
                    </p>
                </Section>
            </div>

            <p className="text-xs text-muted-foreground text-center mt-10 font-mono tracking-wider">
                Last updated: April 2026
            </p>
        </div>
    );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div className="glass p-6 rounded-2xl">
            <h2 className="text-lg font-bold mb-3">{title}</h2>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-2">
                {children}
            </div>
        </div>
    );
}
