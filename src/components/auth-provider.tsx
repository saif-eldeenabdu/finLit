'use client';

import React from 'react';

/**
 * Auth-free wrapper. The app is fully public — no sign-in required.
 * This file exists only so existing layout imports don't break.
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
