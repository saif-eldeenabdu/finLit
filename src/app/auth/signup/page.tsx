'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

/** Auth removed — redirect to home */
export default function SignupPage() {
    const router = useRouter();
    useEffect(() => { router.replace('/'); }, [router]);
    return null;
}
