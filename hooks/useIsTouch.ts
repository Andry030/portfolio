'use client';

import { useEffect, useState } from 'react';

export function useIsTouch(): boolean {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: none), (pointer: coarse)');
    const update = () => setIsTouch(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isTouch;
}

export function useAuthUser() {
  const [user, setUser] = useState<{ id: string; email: string; name: string; role: 'owner' } | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => {
      try {
        const raw = window.localStorage.getItem('andry_wiki_user_v1');
        setUser(raw ? JSON.parse(raw) : null);
      } catch {
        setUser(null);
      }
      setReady(true);
    };
    sync();
    window.addEventListener('andry-auth-change', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('andry-auth-change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return { user, isOwner: user?.role === 'owner', ready };
}
