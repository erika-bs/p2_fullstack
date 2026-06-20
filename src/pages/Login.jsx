import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(false);

    const { signIn } = useAuth();
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setErro('');
        setCarregando(true);

        try {
            await signIn(email, senha);
            navigate('/');
        } catch (error) {
            const mensagem = error.response?.data?.message || 'Não foi possível entrar. Confira o email e a senha.';
            setErro(mensagem);
        } finally {
            setCarregando(false);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-base-950 px-4 relative overflow-hidden">
            <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-64 w-64 rounded-full bg-copper-500/10 blur-3xl" />

            <form
                onSubmit={handleSubmit}
                className="relative bg-base-800 border border-base-700 rounded-2xl p-8 w-full max-w-sm shadow-2xl"
            >
                <div className="flex items-center gap-2 mb-1">
                    <span className="h-2 w-2 rounded-full bg-copper-500 shadow-[0_0_8px_var(--color-copper-500)]" />
                    <span className="text-xs font-mono text-ink-500 uppercase tracking-wider">Painel de Cadastro</span>
                </div>
                <h1 className="font-display text-2xl font-semibold text-ink-100 mb-6">Login</h1>

                {erro && (
                    <div className="flex items-start gap-3 rounded-lg border-l-4 border-l-brick-500 bg-base-700/60 px-4 py-3 mb-5">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brick-500/15 text-brick-400 text-[11px] font-bold font-mono">
                            !
                        </span>
                        <span className="text-sm text-ink-100 pt-0.5">{erro}</span>
                    </div>
                )}

                <label htmlFor="email" className="block text-sm text-ink-300 mb-1.5" placeholder="digite o email cadastrado">Email</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                    className="w-full mb-4 rounded-md bg-base-900 border border-base-600 px-3 py-2.5 text-ink-100 placeholder:text-ink-500 outline-none focus:border-copper-500 focus:ring-1 focus:ring-copper-500/40 transition-colors"
                />

                <label htmlFor="senha" className="block text-sm text-ink-300 mb-1.5" placeholder="digite sua senha">Senha</label>
                <input
                    id="senha"
                    name="senha"
                    type="password"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    required
                    autoComplete="current-password"
                    className="w-full mb-6 rounded-md bg-base-900 border border-base-600 px-3 py-2.5 text-ink-100 placeholder:text-ink-500 outline-none focus:border-copper-500 focus:ring-1 focus:ring-copper-500/40 transition-colors"
                />

                <button
                    type="submit"
                    disabled={carregando}
                    className="w-full bg-copper-500 hover:bg-copper-400 active:scale-[0.98] disabled:opacity-50 disabled:active:scale-100 text-base-950 font-display font-semibold py-2.5 rounded-md transition-all"
                >
                    {carregando ? 'Entrando…' : 'Entrar'}
                </button>
            </form>
        </div>
    );
}