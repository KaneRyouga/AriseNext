import Link from 'next/link';
import React, { PropsWithChildren, useEffect } from 'react';

export default function Layout({ children }: PropsWithChildren) {
  useEffect(()=>{
    if('serviceWorker' in navigator){ navigator.serviceWorker.register('/sw.js').catch(()=>{}); }
  },[]);

  return (
    <div>
      <header className="border-b border-slate-800">
        <div className="container py-4 flex items-center gap-6">
          <div className="text-xl font-semibold">Arise</div>
          <nav className="flex gap-4 text-sm">
            <Link className="link" href="/">Dashboard</Link>
            <Link className="link" href="/quests">Quests</Link>
            <Link className="link" href="/classes">Classes</Link>
            <Link className="link" href="/shop">Shop</Link>
            <Link className="link" href="/stats">Stats</Link>
          </nav>
        </div>
      </header>
      <main className="container py-6">{children}</main>
      <footer className="container py-8 text-center text-slate-400 text-xs">Offline-first • Local-only v1</footer>
    </div>
  );
}
