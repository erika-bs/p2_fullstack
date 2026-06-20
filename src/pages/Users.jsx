import { useState, useEffect } from 'react';
import * as userService from '../services/user.service';
import * as authService from '../services/auth.service';
import ConfirmDialog from '../components/ConfirmDialog';
import Alert from '../components/Alert';

const CAMPOS_CRIACAO_VAZIOS = { nome: '', email: '', senha: '', role: 'user' };

export default function Users() {
    const [users, setUsers] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');
    const [busca, setBusca] = useState('');

    const [modalAberto, setModalAberto] = useState(false);
    const [editandoId, setEditandoId] = useState(null);
    const [form, setForm] = useState(CAMPOS_CRIACAO_VAZIOS);

    const [excluindoId, setExcluindoId] = useState(null);

    async function carregarUsers() {
        try {
            setCarregando(true);
            const data = await userService.getAll();
            setUsers(data);
        } catch {
            setErro('Erro ao carregar usuários');
        } finally {
            setCarregando(false);
        }
    }

    useEffect(() => {
        (async () => {
            try {
                setCarregando(true);
                const data = await userService.getAll();
                setUsers(data);
            } catch {
                setErro('Erro ao carregar usuários');
            } finally {
                setCarregando(false);
            }
        })();
    }, []);

    function abrirCriar() {
        setForm(CAMPOS_CRIACAO_VAZIOS);
        setEditandoId(null);
        setModalAberto(true);
    }

    function abrirEditar(user) {
        setForm({ nome: user.nome, email: user.email, senha: '', role: user.role });
        setEditandoId(user.id);
        setModalAberto(true);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setErro('');
        try {
            if (editandoId) {
                await userService.update(editandoId, { nome: form.nome, email: form.email });
                setSucesso('Usuário atualizado com sucesso');
            } else {
                await authService.register(form.nome, form.email, form.senha, form.role);
                setSucesso('Usuário criado com sucesso');
            }
            setModalAberto(false);
            carregarUsers();
        } catch (error) {
            setErro(error.response?.data?.message || 'Erro ao salvar usuário');
        }
    }

    async function confirmarExclusao() {
        try {
            await userService.remove(excluindoId);
            setSucesso('Usuário removido com sucesso');
            setExcluindoId(null);
            carregarUsers();
        } catch {
            setErro('Erro ao remover usuário');
            setExcluindoId(null);
        }
    }

    const usersFiltrados = users.filter((u) =>
        `${u.nome} ${u.email}`.toLowerCase().includes(busca.toLowerCase())
    );

    return (
        <div>
            <h1 className="font-display text-2xl font-semibold text-ink-100 mb-1">Usuários</h1>
            <p className="text-ink-500 text-sm mb-6">Pessoas com acesso ao sistema.</p>

            <Alert type="success" message={sucesso} onClose={() => setSucesso('')} />
            <Alert type="error" message={erro} onClose={() => setErro('')} />

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
                <div className="relative flex-1 sm:max-w-xs">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-500">
                        <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" />
                    </svg>
                    <input
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                        placeholder="Buscar por nome ou email"
                        className="w-full rounded-md bg-base-800 border border-base-700 pl-9 pr-3 py-2 text-sm text-ink-100 placeholder:text-ink-500 outline-none focus:border-copper-500 focus:ring-1 focus:ring-copper-500/40"
                    />
                </div>
                <button
                    onClick={abrirCriar}
                    className="sm:ml-auto bg-copper-500 hover:bg-copper-400 active:scale-[0.98] text-base-950 px-4 py-2 rounded-md text-sm font-display font-semibold transition-all whitespace-nowrap"
                >
                    + Novo usuário
                </button>
            </div>

            {carregando ? (
                <p className="text-ink-500 text-sm">Carregando…</p>
            ) : usersFiltrados.length === 0 ? (
                <div className="border border-dashed border-base-700 rounded-xl p-10 text-center">
                    <p className="text-ink-300 font-medium mb-1">
                        {users.length === 0 ? 'Nenhum usuário cadastrado' : 'Nenhum resultado para essa busca'}
                    </p>
                    <p className="text-ink-500 text-sm">
                        {users.length === 0 ? 'Use "Novo usuário" para adicionar o primeiro registro.' : 'Tente outro termo de busca.'}
                    </p>
                </div>
            ) : (
                <div className="space-y-2">
                    {usersFiltrados.map((user) => (
                        <div
                            key={user.id}
                            className="flex items-center justify-between gap-4 bg-base-800 border border-base-700 rounded-lg px-4 py-3"
                        >
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="h-9 w-9 rounded-full bg-copper-500/15 text-copper-400 flex items-center justify-center font-display font-semibold text-sm shrink-0">
                                    {user.nome?.[0]?.toUpperCase()}
                                </div>
                                <div className="min-w-0">
                                    <p className="text-ink-100 font-medium truncate">{user.nome}</p>
                                    <p className="text-ink-500 text-sm truncate">{user.email}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                                <span
                                    className={`text-[10px] font-mono uppercase tracking-wide px-2 py-0.5 rounded-full ${
                                        user.role === 'admin'
                                            ? 'bg-copper-500/15 text-copper-400'
                                            : 'bg-base-700 text-ink-500'
                                    }`}
                                >
                                    {user.role}
                                </span>
                                <button
                                    onClick={() => abrirEditar(user)}
                                    className="text-xs text-ink-300 hover:text-copper-400 px-2 py-1 font-medium transition-colors"
                                >
                                    Editar
                                </button>
                                <button
                                    onClick={() => setExcluindoId(user.id)}
                                    className="text-xs text-ink-300 hover:text-brick-400 px-2 py-1 font-medium transition-colors"
                                >
                                    Excluir
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {modalAberto && (
                <div className="fixed inset-0 bg-base-950/80 backdrop-blur-sm flex items-center justify-center z-50 px-4">
                    <form
                        onSubmit={handleSubmit}
                        className="bg-base-800 border border-base-700 rounded-xl p-6 w-full max-w-sm shadow-2xl"
                    >
                        <h2 className="font-display text-lg font-semibold text-ink-100 mb-4">
                            {editandoId ? 'Editar usuário' : 'Novo usuário'}
                        </h2>

                        <input
                            placeholder="Nome"
                            value={form.nome}
                            onChange={(e) => setForm({ ...form, nome: e.target.value })}
                            required
                            className="w-full mb-3 rounded-md bg-base-900 border border-base-600 px-3 py-2 text-ink-100 placeholder:text-ink-500 text-sm outline-none focus:border-copper-500 focus:ring-1 focus:ring-copper-500/40"
                        />
                        <input
                            type="email"
                            placeholder="Email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            required
                            className="w-full mb-3 rounded-md bg-base-900 border border-base-600 px-3 py-2 text-ink-100 placeholder:text-ink-500 text-sm outline-none focus:border-copper-500 focus:ring-1 focus:ring-copper-500/40"
                        />

                        {!editandoId && (
                            <>
                                <input
                                    type="password"
                                    placeholder="Senha"
                                    value={form.senha}
                                    onChange={(e) => setForm({ ...form, senha: e.target.value })}
                                    required
                                    className="w-full mb-3 rounded-md bg-base-900 border border-base-600 px-3 py-2 text-ink-100 placeholder:text-ink-500 text-sm outline-none focus:border-copper-500 focus:ring-1 focus:ring-copper-500/40"
                                />
                                <select
                                    value={form.role}
                                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                                    className="w-full mb-4 rounded-md bg-base-900 border border-base-600 px-3 py-2 text-ink-100 text-sm outline-none focus:border-copper-500 focus:ring-1 focus:ring-copper-500/40"
                                >
                                    <option value="user">Usuário comum</option>
                                    <option value="admin">Administrador</option>
                                </select>
                            </>
                        )}

                        <div className="flex justify-end gap-2">
                            <button
                                type="button"
                                onClick={() => setModalAberto(false)}
                                className="px-4 py-2 rounded-md bg-base-700 hover:bg-base-600 text-ink-100 text-sm font-medium transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 rounded-md bg-copper-500 hover:bg-copper-400 text-base-950 text-sm font-semibold transition-colors"
                            >
                                Salvar
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <ConfirmDialog
                open={!!excluindoId}
                title="Excluir usuário"
                message="Tem certeza que deseja excluir este usuário? Essa ação não pode ser desfeita."
                onConfirm={confirmarExclusao}
                onCancel={() => setExcluindoId(null)}
            />
        </div>
    );
}