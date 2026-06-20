import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ICONS = {
    carros: (
        <path d="M5 17h14M6 17a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm12 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM4 13l1.5-5h13L20 13M4 13v3M20 13v3" />
    ),
    motos: (
        <path d="M5 17a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm14 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM7.5 17l2-7h4l3 5M9.5 10h4M13 5h3l1 3" />
    ),
    marcas: (
        <path d="M9 4h6l2 3-3 2v9a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-9L6 7l2-3Z" />
    ),
    usuarios: (
        <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-6 9c0-3 2.7-5 6-5s6 2 6 5M17 11a3 3 0 1 0 0-6M19 20c0-2.4-1.6-4.2-4-4.8" />
    ),
};

const LINKS = [
    { to: '/', label: 'Carros', icon: 'carros' },
    { to: '/motos', label: 'Motos', icon: 'motos' },
    { to: '/marcas-roupa', label: 'Marcas', icon: 'marcas' },
];

function Icon({ name }) {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
            {ICONS[name]}
        </svg>
    );
}

export default function Sidebar({ open, onClose }) {
    const { user, signOut } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    function handleLogout() {
        signOut();
        navigate('/login');
    }

    const links = user?.role === 'admin' ? [...LINKS, { to: '/usuarios', label: 'Usuários', icon: 'usuarios' }] : LINKS;

    return (
        <>
            {open && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 bg-base-950/70 z-40 lg:hidden"
                />
            )}

            <aside
                className={`fixed lg:sticky top-0 left-0 h-screen w-64 lg:w-56 shrink-0 bg-base-900 border-r border-base-700 flex flex-col z-50 transition-transform duration-200 ${
                    open ? 'translate-x-0' : '-translate-x-full'
                } lg:translate-x-0`}
            >
                <div className="px-5 py-5 flex items-center justify-between border-b border-base-700">
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-copper-500 shadow-[0_0_8px_var(--color-copper-500)]" />
                        <span className="font-display font-semibold text-ink-100 tracking-tight">Painel</span>
                    </div>
                    <button
                        onClick={onClose}
                        aria-label="Fechar menu"
                        className="lg:hidden text-ink-500 hover:text-ink-100 p-1"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                    {links.map((link) => {
                        const active = location.pathname === link.to;
                        return (
                            <Link
                                key={link.to}
                                to={link.to}
                                onClick={onClose}
                                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    active
                                        ? 'bg-copper-500/10 text-copper-400'
                                        : 'text-ink-300 hover:text-ink-100 hover:bg-base-800'
                                }`}
                            >
                                <Icon name={link.icon} />
                                {link.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="px-3 py-4 border-t border-base-700">
                    <div className="px-3 mb-3">
                        <p className="text-sm text-ink-100 font-medium truncate">{user?.email}</p>
                        <p className="text-xs text-ink-500 font-mono uppercase">{user?.role}</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-ink-300 hover:bg-brick-500/10 hover:text-brick-400 transition-colors"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                            <path d="M15 17l5-5-5-5M20 12H9M13 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h7" />
                        </svg>
                        Sair
                    </button>
                </div>
            </aside>
        </>
    );
}