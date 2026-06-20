import { useState, useEffect } from 'react';
import * as marcaRoupaService from '../services/marcaRoupa.service';
import ConfirmDialog from '../components/ConfirmDialog';
import Alert from '../components/Alert';

const CAMPOS_VAZIOS = { nome: '', pais_origem: '', segmento: '' };

export default function MarcasRoupa() {
    const [marcas, setMarcas] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');
    const [busca, setBusca] = useState('');

    const [modalAberto, setModalAberto] = useState(false);
    const [editandoId, setEditandoId] = useState(null);
    const [form, setForm] = useState(CAMPOS_VAZIOS);

    const [excluindoId, setExcluindoId] = useState(null);

    async function carregarMarcas() {
        try {
            setCarregando(true);
            const data = await marcaRoupaService.getAll();
            setMarcas(data);
        } catch {
            setErro('Erro ao carregar marcas de roupa');
        } finally {
            setCarregando(false);
        }
    }

    useEffect(() => {
        (async () => {
            try {
                setCarregando(true);
                const data = await marcaRoupaService.getAll();
                setMarcas(data);
            } catch {
                setErro('Erro ao carregar marcas de roupa');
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

    function abrirEditar(marca) {
        setForm({ nome: marca.nome, pais_origem: marca.pais_origem, segmento: marca.segmento });
        setEditandoId(marca._id);
        setModalAberto(true);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setErro('');
        try {
            if (editandoId) {
                await marcaRoupaService.update(editandoId, form);
                setSucesso('Marca atualizada com sucesso');
            } else {
                await marcaRoupaService.create(form);
                setSucesso('Marca criada com sucesso');
            }
            setModalAberto(false);
            carregarMarcas();
        } catch (error) {
            setErro(error.response?.data?.message || 'Erro ao salvar marca');
        }
    }

    async function confirmarExclusao() {
        try {
            await marcaRoupaService.remove(excluindoId);
            setSucesso('Marca removida com sucesso');
            setExcluindoId(null);
            carregarMarcas();
        } catch {
            setErro('Erro ao remover marca');
            setExcluindoId(null);
        }
    }

    const marcasFiltradas = marcas.filter((m) =>
        `${m.nome} ${m.pais_origem} ${m.segmento}`.toLowerCase().includes(busca.toLowerCase())
    );

    return (
        <div>
            <h1 className="font-display text-2xl font-semibold text-ink-100 mb-1">Marcas de roupa</h1>
            <p className="text-ink-500 text-sm mb-6">Marcas cadastradas no catálogo.</p>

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
                        placeholder="Buscar por nome, país ou segmento"
                        className="w-full rounded-md bg-base-800 border border-base-700 pl-9 pr-3 py-2 text-sm text-ink-100 placeholder:text-ink-500 outline-none focus:border-denim-500 focus:ring-1 focus:ring-denim-500/40"
                    />
                </div>
                <button
                    onClick={abrirCriar}
                    className="sm:ml-auto bg-denim-500 hover:bg-denim-400 active:scale-[0.98] text-base-950 px-4 py-2 rounded-md text-sm font-display font-semibold transition-all whitespace-nowrap"
                >
                    + Nova marca
                </button>
            </div>

            {carregando ? (
                <p className="text-ink-500 text-sm">Carregando…</p>
            ) : marcasFiltradas.length === 0 ? (
                <div className="border border-dashed border-base-700 rounded-xl p-10 text-center">
                    <p className="text-ink-300 font-medium mb-1">
                        {marcas.length === 0 ? 'Nenhuma marca cadastrada' : 'Nenhum resultado para essa busca'}
                    </p>
                    <p className="text-ink-500 text-sm">
                        {marcas.length === 0 ? 'Use "Nova marca" para adicionar o primeiro registro.' : 'Tente outro termo de busca.'}
                    </p>
                </div>
            ) : (
                <div className="border border-base-700 rounded-lg overflow-x-auto">
                    <table className="w-full text-xs sm:text-sm">
                        <thead>
                            <tr className="bg-base-800 text-left text-ink-500 text-xs uppercase tracking-wide font-mono">
                                <th className="px-2 sm:px-4 py-3 font-medium">Nome</th>
                                <th className="px-2 sm:px-4 py-3 font-medium">País de origem</th>
                                <th className="px-2 sm:px-4 py-3 font-medium">Segmento</th>
                                <th className="px-2 sm:px-4 py-3 font-medium text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {marcasFiltradas.map((marca) => (
                                <tr key={marca._id} className="border-t border-base-700 hover:bg-base-800/60 transition-colors">
                                    <td className="px-2 sm:px-4 py-3 text-ink-100 font-medium">{marca.nome}</td>
                                    <td className="px-2 sm:px-4 py-3 text-ink-300">{marca.pais_origem}</td>
                                    <td className="px-2 sm:px-4 py-3 text-ink-300">{marca.segmento}</td>
                                    <td className="px-2 sm:px-4 py-3 text-right">
                                        <button
                                            onClick={() => abrirEditar(marca)}
                                            className="text-xs text-ink-300 hover:text-denim-400 px-1 sm:px-2 py-1 font-medium transition-colors"
                                        >
                                            Editar
                                        </button>
                                        <button
                                            onClick={() => setExcluindoId(marca._id)}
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
                            {editandoId ? 'Editar marca' : 'Nova marca'}
                        </h2>

                        <div className="grid grid-cols-1 gap-3 mb-4">
                            <input
                                placeholder="Nome"
                                value={form.nome}
                                onChange={(e) => setForm({ ...form, nome: e.target.value })}
                                required
                                className="rounded-md bg-base-900 border border-base-600 px-3 py-2 text-ink-100 placeholder:text-ink-500 text-sm outline-none focus:border-denim-500 focus:ring-1 focus:ring-denim-500/40"
                            />
                            <div className="grid grid-cols-2 gap-3">
                                <input
                                    placeholder="País de origem"
                                    value={form.pais_origem}
                                    onChange={(e) => setForm({ ...form, pais_origem: e.target.value })}
                                    required
                                    className="rounded-md bg-base-900 border border-base-600 px-3 py-2 text-ink-100 placeholder:text-ink-500 text-sm outline-none focus:border-denim-500 focus:ring-1 focus:ring-denim-500/40"
                                />
                                <input
                                    placeholder="Segmento"
                                    value={form.segmento}
                                    onChange={(e) => setForm({ ...form, segmento: e.target.value })}
                                    required
                                    className="rounded-md bg-base-900 border border-base-600 px-3 py-2 text-ink-100 placeholder:text-ink-500 text-sm outline-none focus:border-denim-500 focus:ring-1 focus:ring-denim-500/40"
                                />
                            </div>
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
                                className="px-4 py-2 rounded-md bg-denim-500 hover:bg-denim-400 text-base-950 text-sm font-semibold transition-colors"
                            >
                                Salvar
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <ConfirmDialog
                open={!!excluindoId}
                title="Excluir marca"
                message="Tem certeza que deseja excluir esta marca? Essa ação não pode ser desfeita."
                onConfirm={confirmarExclusao}
                onCancel={() => setExcluindoId(null)}
            />
        </div>
    );
}