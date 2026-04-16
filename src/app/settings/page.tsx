'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/components/theme-provider';
import {
    Settings,
    Moon,
    Sun,
    Trash2,
    Download,
    Palette,
    Database,
    Sparkles,
} from 'lucide-react';

export default function SettingsPage() {
    const { theme, toggleTheme } = useTheme();

    const handleExportData = () => {
        const data = {
            progress: JSON.parse(localStorage.getItem('finlit-progress') || '{}'),
            feedback: JSON.parse(localStorage.getItem('finlit-feedback') || '[]'),
            reviews: JSON.parse(localStorage.getItem('finlit-reviews') || '[]'),
            exportDate: new Date().toISOString(),
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'finlit-data-export.json';
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleDeleteData = () => {
        if (confirm('Are you sure you want to delete all your local data? This cannot be undone.')) {
            localStorage.removeItem('finlit-progress');
            localStorage.removeItem('finlit-feedback');
            localStorage.removeItem('finlit-reviews');
            localStorage.removeItem('finlit-toured');
            localStorage.removeItem('theme');
            alert('All local data has been deleted.');
            window.location.reload();
        }
    };

    return (
        <div className="max-w-2xl mx-auto px-4 md:px-6 py-10">
            {/* Header */}
            <div className="mb-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono tracking-wider mb-4">
                    <Settings className="w-3 h-3" />
                    PREFERENCES
                </div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Settings</h1>
                <p className="text-muted-foreground text-sm">Customize your experience and manage local data.</p>
            </div>

            <div className="space-y-6">
                {/* Appearance */}
                <div className="glass p-6 rounded-2xl">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg">
                            <Palette className="w-4 h-4 text-white" />
                        </div>
                        <div>
                            <h2 className="text-base font-bold">Appearance</h2>
                            <p className="text-xs text-muted-foreground">Customize how FinLit looks</p>
                        </div>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                        <div>
                            <p className="text-sm font-medium">Theme</p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                                {theme === 'light' ? 'Light mode' : 'Dark mode with emerald accents'}
                            </p>
                        </div>
                        <Button variant="outline" size="sm" onClick={toggleTheme} className="gap-2 border-white/[0.1]">
                            {theme === 'light' ? (
                                <>
                                    <Moon className="w-4 h-4" /> Dark
                                </>
                            ) : (
                                <>
                                    <Sun className="w-4 h-4" /> Light
                                </>
                            )}
                        </Button>
                    </div>
                </div>

                {/* Data */}
                <div className="glass p-6 rounded-2xl">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg">
                            <Database className="w-4 h-4 text-white" />
                        </div>
                        <div>
                            <h2 className="text-base font-bold">Data Management</h2>
                            <p className="text-xs text-muted-foreground">Export or delete your locally stored data</p>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            All data (progress, feedback, reviews) is stored in your browser&apos;s localStorage. Nothing is sent to a server.
                        </p>
                        <Button variant="outline" className="w-full gap-2 border-white/[0.1] justify-start" onClick={handleExportData}>
                            <Download className="w-4 h-4 text-primary" /> Export Data (JSON)
                        </Button>
                        <Button
                            variant="outline"
                            className="w-full gap-2 text-destructive hover:text-destructive border-destructive/30 hover:bg-destructive/10 justify-start"
                            onClick={handleDeleteData}
                        >
                            <Trash2 className="w-4 h-4" /> Delete All Local Data
                        </Button>
                    </div>
                </div>

                {/* Info */}
                <div className="flex items-center gap-2 justify-center text-xs text-muted-foreground pt-4">
                    <Sparkles className="w-3 h-3 text-primary" />
                    FinLit — Auth-free, privacy-first educational app
                </div>
            </div>
        </div>
    );
}
