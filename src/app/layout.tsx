import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { AuthProvider } from '@/components/auth-provider';
import Navbar from '@/components/layout/navbar';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'FinLit — Teen Financial Literacy',
    description:
        'AI-powered financial literacy app for teenagers. Learn budgeting, saving, and smart money habits with interactive lessons and AI assistance.',
    keywords: ['financial literacy', 'teens', 'budgeting', 'saving', 'AI', 'education'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className="min-h-screen bg-background antialiased">
                <ThemeProvider>
                    <AuthProvider>
                        <div className="flex flex-col min-h-screen">
                            <Navbar />
                            <main className="flex-1">{children}</main>
                            <footer className="border-t border-white/[0.06] bg-card/30">
                                <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
                                    <div className="flex flex-col md:flex-row items-start justify-between gap-10">
                                        {/* Brand */}
                                        <div className="space-y-3 max-w-xs">
                                            <span className="font-bold text-lg">
                                                <span className="text-primary">Fin</span>
                                                <span className="text-foreground">Lit</span>
                                            </span>
                                            <p className="text-sm text-muted-foreground leading-relaxed">
                                                AI-powered financial literacy for teens.
                                                Zero sign-up. Zero friction. Just learn.
                                            </p>
                                        </div>

                                        {/* Links */}
                                        <div className="flex flex-wrap gap-12">
                                            <div className="space-y-3">
                                                <p className="section-label">Learn</p>
                                                <div className="flex flex-col gap-2">
                                                    <Link href="/learn" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Lessons</Link>
                                                    <Link href="/ask" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Discover</Link>
                                                    <Link href="/budget" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Budget Tool</Link>
                                                </div>
                                            </div>
                                            <div className="space-y-3">
                                                <p className="section-label">About</p>
                                                <div className="flex flex-col gap-2">
                                                    <Link href="/references" className="text-sm text-muted-foreground hover:text-foreground transition-colors">References</Link>
                                                    <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy</Link>
                                                    <Link href="/feedback" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Feedback</Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
                                        <p className="text-xs text-muted-foreground font-mono">
                                            © {new Date().getFullYear()} FinLit
                                        </p>
                                        <p className="text-xs text-muted-foreground text-center sm:text-right max-w-sm">
                                            Educational purposes only — not professional financial advice.
                                        </p>
                                    </div>
                                </div>
                            </footer>
                        </div>
                    </AuthProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
