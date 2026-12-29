'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, Lock, LogIn } from 'lucide-react';
import { db } from '@/lib/db';
import { PERSON } from '@/lib/data';
import { useAuthUser } from '@/hooks/useIsTouch';
import Footer from '@/components/Footer';

export default function LoginPage() {
  const router = useRouter();
  const { isOwner } = useAuthUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOwner) {
      router.replace('/admin');
    }
  }, [isOwner, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const result = await db.login(email, password);
    setLoading(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    router.push('/admin');
  };

  return (
    <>
      <main className="flex-1 flex items-center justify-center px-5 pt-28 pb-20">
        <div className="w-full max-w-md terminal-card rounded-2xl overflow-hidden">
          <div className="px-4 py-3 bg-surface-2 border-b border-border flex items-center justify-between font-mono text-xs text-muted">
            <span>andry@andry:~$ sudo auth</span>
            <Lock className="w-3.5 h-3.5" />
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
            <div>
              <h1 className="font-mono text-xl font-bold text-text">
                Owner Login
              </h1>
              <p className="mt-1.5 text-sm text-muted leading-relaxed">
                Sign in to create, edit, schedule, and manage wiki articles. Visitors can read all published notes without an account.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-700 dark:text-red-300"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label htmlFor="login-email" className="block font-mono text-xs text-muted mb-1.5">
                Owner Email
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={PERSON.email}
                className="w-full min-h-[44px] px-4 rounded-xl bg-card border border-border text-sm text-text focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="block font-mono text-xs text-muted mb-1.5">
                Passcode
              </label>
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full min-h-[44px] px-4 rounded-xl bg-card border border-border text-sm text-text focus:border-accent focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="accent-btn btn-shine w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-xl text-sm disabled:opacity-60"
            >
              <LogIn className="w-4 h-4" />
              <span>{loading ? 'Signing in...' : 'Sign in'}</span>
            </button>

            <div className="pt-4 border-t border-border text-xs font-mono text-muted leading-relaxed">
              Local persistence mode active. Demo owner email:{' '}
              <code className="text-text">{PERSON.email}</code> · passcode:{' '}
              <code className="text-text">andry-admin</code>. Swap{' '}
              <code>lib/db.ts</code> with Firebase Auth for production.
            </div>

            <div className="text-center">
              <Link href="/blog" className="font-mono text-xs text-link hover:underline">
                Back to public wiki
              </Link>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
