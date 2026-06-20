import { useState, useEffect } from 'react';
import * as motoService from '../services/moto.service';
import ConfirmDialog from '../components/ConfirmDialog';
import Alert from '../components/Alert';

const CAMPOS_VAZIOS = { marca: '', modelo: '', ano: '', cilindrada: '' };

export default function Motos() {
    const [motos, setMotos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');
    const [busca, setBusca] = useState('');

    const [modalAberto, setModalAberto] = useState(false);
    const [editandoId, setEditandoId] = useState(null);
    const [form, setForm] = useState(CAMPOS_VAZIOS);

    const [excluindoId, setExcluindoId] = useState(null);

    async function carregarMotos() {
        try {
            setCarregando(true);
            const data = await motoService.getAll();
            setMotos(data);
        } catch {
            setErro('Erro ao carregar motos');
        } finally {
            setCarregando(false);
        }
    }

    useEffect(() => {
        (async () => {
            try {
                setCarregando(true);
                const data = await motoService.getAll();
                setMotos(data);
            } catch {
                setErro('Erro ao carregar motos');
            } finally {
                setCarregando(false);
            }
        })();
    }, []);

    function abrirCriar() {
        setForm(CAMPOS_VAZIOS);
        setEditandoId(null);
        setModalAberto(true);
    }

    function abrirEditar(moto) {
        setForm({ marca: moto.marca, modelo: moto.modelo, ano: moto.ano, cilindrada: moto.cilindrada });
        setEditandoId(moto._id);
        setModalAberto(true);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setErro('');
        try {
            const payload = { ...form, ano: Number(form.ano), cilindrada: Number(form.cilindrada) };
            if (editandoId) {
                await motoService.update(editandoId, payload);
                setSucesso('Moto atualizada com sucesso');
            } else {
                await motoService.create(payload);
                setSucesso('Moto criada com sucesso');
            }
            setModalAberto(false);
            carregarMotos();
        } catch (error) {
            setErro(error.response?.data?.message || 'Erro ao salvar moto');
        }
    }

    async function confirmarExclusao() {
        try {
            await motoService.remove(excluindoId);
            setSucesso('Moto removida com sucesso');
            setExcluindoId(null);
            carregarMotos();
        } catch {
            setErro('Erro ao remover moto');
            setExcluindoId(null);
        }
    }

    const motosFiltradas = motos.filter((m) =>
        `${m.marca} ${m.modelo}`.toLowerCase().includes(busca.toLowerCase())
    );

    return (
        <div>
            <h1 className="font-display text-2xl font-semibold text-ink-100 mb-1">Motos</h1>
            <p className="text-ink-500 text-sm mb-6">Veículos de duas rodas cadastrados na frota.</p>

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
                        placeholder="Buscar por marca ou modelo"
                        className="w-full rounded-md bg-base-800 border border-base-700 pl-9 pr-3 py-2 text-sm text-ink-100 placeholder:text-ink-500 outline-none focus:border-moss-500 focus:ring-1 focus:ring-moss-500/40"
                    />
                </div>
                <button
                    onClick={abrirCriar}
                    className="sm:ml-auto bg-moss-500 hover:bg-moss-400 active:scale-[0.98] text-base-950 px-4 py-2 rounded-md text-sm font-display font-semibold transition-all whitespace-nowrap"
                >
                    + Nova moto
                </button>
            </div>

            {carregando ? (
                <p className="text-ink-500 text-sm">Carregando…</p>
            ) : motosFiltradas.length === 0 ? (
                <div className="border border-dashed border-base-700 rounded-xl p-10 text-center">
                    <p className="text-ink-300 font-medium mb-1">
                        {motos.length === 0 ? 'Nenhuma moto cadastrada' : 'Nenhum resultado para essa busca'}
                    </p>
                    <p className="text-ink-500 text-sm">
                        {motos.length === 0 ? 'Use "Nova moto" para adicionar o primeiro registro.' : 'Tente outro termo de busca.'}
                    </p>
                </div>
            ) : (
                <div className="border border-base-700 rounded-lg overflow-x-auto">
                    <table className="w-full text-xs sm:text-sm">
                        <thead>
                            <tr className="bg-base-800 text-left text-ink-500 text-xs uppercase tracking-wide font-mono">
                                <th className="px-2 sm:px-4 py-3 font-medium">Marca</th>
                                <th className="px-2 sm:px-4 py-3 font-medium">Modelo</th>
                                <th className="px-1.5 sm:px-4 py-3 font-medium">Ano</th>
                                <th className="px-2 sm:px-4 py-3 font-medium">Cilindrada</th>
                                <th className="px-2 sm:px-4 py-3 font-medium text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {motosFiltradas.map((moto) => (
                                <tr key={moto._id} className="border-t border-base-700 hover:bg-base-800/60 transition-colors">
                                    <td className="px-2 sm:px-4 py-3 text-ink-100 font-medium">{moto.marca}</td>
                                    <td className="px-2 sm:px-4 py-3 text-ink-300">{moto.modelo}</td>
                                    <td className="px-1.5 sm:px-4 py-3 text-ink-300 font-mono">{moto.ano}</td>
                                    <td className="px-2 sm:px-4 py-3 text-ink-300 font-mono">{moto.cilindrada}cc</td>
                                    <td className="px-2 sm:px-4 py-3 text-right">
                                        <button
                                            onClick={() => abrirEditar(moto)}
                                            className="text-xs text-ink-300 hover:text-moss-400 px-1 sm:px-2 py-1 font-medium transition-colors"
                                        >
                                            Editar
                                        </button>
                                        <button
                                            onClick={() => setExcluindoId(moto._id)}
                                            className="text-xs text-ink-300 hover:text-brick-400 px-1 sm:px-2 py-1 font-medium transition-colors"
                                        >
                                            Excluir
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {modalAberto && (
                <div className="fixed inset-0 bg-base-950/80 backdrop-blur-sm flex items-center justify-center z-50 px-4">
                    <form
                        onSubmit={handleSubmit}
                        className="bg-base-800 border border-base-700 rounded-xl p-6 w-full max-w-md shadow-2xl"
                    >
                        <h2 className="font-display text-lg font-semibold text-ink-100 mb-4">
                            {editandoId ? 'Editar moto' : 'Nova moto'}
                        </h2>

                        <div className="grid grid-cols-2 gap-3 mb-4">
                            <input
                                placeholder="Marca"
                                value={form.marca}
                                onChange={(e) => setForm({ ...form, marca: e.target.value })}
                                required
                                className="rounded-md bg-base-900 border border-base-600 px-3 py-2 text-ink-100 placeholder:text-ink-500 text-sm outline-none focus:border-moss-500 focus:ring-1 focus:ring-moss-500/40"
                            />
                            <input
                                placeholder="Modelo"
                                value={form.modelo}
                                onChange={(e) => setForm({ ...form, modelo: e.target.value })}
                                required
                                className="rounded-md bg-base-900 border border-base-600 px-3 py-2 text-ink-100 placeholder:text-ink-500 text-sm outline-none focus:border-moss-500 focus:ring-1 focus:ring-moss-500/40"
                            />
                            <input
                                type="number"
                                placeholder="Ano"
                                value={form.ano}
                                onChange={(e) => setForm({ ...form, ano: e.target.value })}
                                required
                                className="rounded-md bg-base-900 border border-base-600 px-3 py-2 text-ink-100 placeholder:text-ink-500 text-sm outline-none focus:border-moss-500 focus:ring-1 focus:ring-moss-500/40"
                            />
                            <input
                                type="number"
                                placeholder="Cilindrada (cc)"
                                value={form.cilindrada}
                                onChange={(e) => setForm({ ...form, cilindrada: e.target.value })}
                                required
                                className="rounded-md bg-base-900 border border-base-600 px-3 py-2 text-ink-100 placeholder:text-ink-500 text-sm outline-none focus:border-moss-500 focus:ring-1 focus:ring-moss-500/40"
                            />
                        </div>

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
                                className="px-4 py-2 rounded-md bg-moss-500 hover:bg-moss-400 text-base-950 text-sm font-semibold transition-colors"
                            >
                                Salvar
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <ConfirmDialog
                open={!!excluindoId}
                title="Excluir moto"
                message="Tem certeza que deseja excluir esta moto? Essa ação não pode ser desfeita."
                onConfirm={confirmarExclusao}
                onCancel={() => setExcluindoId(null)}
            />
        </div>
    );
}