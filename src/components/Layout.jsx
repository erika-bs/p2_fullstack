import { useState } from 'react';
import Sidebar from './Sidebar';

export default function Layout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-base-950 text-ink-100 flex">
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div className="flex-1 min-w-0">
                <header className="lg:hidden flex items-center gap-3 px-4 py-3 border-b border-base-700 bg-base-900">
                    <button
                        onClick={() => setSidebarOpen(true)}
                        aria-label="Abrir menu"
                        className="text-ink-300 hover:text-ink-100 p-1"
                    >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    <span className="font-display font-semibold text-ink-100">Painel</span>
                </header>

                <main className="p-4 sm:p-6 lg:p-8 max-w-5xl">{children}</main>
            </div>
        </div>
    );
}