import { useState, useEffect } from 'react';
import * as carService from '../services/car.service';
import ConfirmDialog from '../components/ConfirmDialog';
import Alert from '../components/Alert';

const CAMPOS_VAZIOS = { marca: '', modelo: '', ano: '', cor: '' };

export default function Cars() {
    const [cars, setCars] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');
    const [busca, setBusca] = useState('');

    const [modalAberto, setModalAberto] = useState(false);
    const [editandoId, setEditandoId] = useState(null);
    const [form, setForm] = useState(CAMPOS_VAZIOS);

    const [excluindoId, setExcluindoId] = useState(null);

    async function carregarCars() {
        try {
            setCarregando(true);
            const data = await carService.getAll();
            setCars(data);
        } catch {
            setErro('Erro ao carregar carros');
        } finally {
            setCarregando(false);
        }
    }

    useEffect(() => {
        (async () => {
            try {
                setCarregando(true);
                const data = await carService.getAll();
                setCars(data);
            } catch {
                setErro('Erro ao carregar carros');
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

    function abrirEditar(car) {
        setForm({ marca: car.marca, modelo: car.modelo, ano: car.ano, cor: car.cor });
        setEditandoId(car._id);
        setModalAberto(true);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setErro('');
        try {
            const payload = { ...form, ano: Number(form.ano) };
            if (editandoId) {
                await carService.update(editandoId, payload);
                setSucesso('Carro atualizado com sucesso');
            } else {
                await carService.create(payload);
                setSucesso('Carro criado com sucesso');
            }
            setModalAberto(false);
            carregarCars();
        } catch (error) {
            setErro(error.response?.data?.message || 'Erro ao salvar carro');
        }
    }

    async function confirmarExclusao() {
        try {
            await carService.remove(excluindoId);
            setSucesso('Carro removido com sucesso');
            setExcluindoId(null);
            carregarCars();
        } catch {
            setErro('Erro ao remover carro');
            setExcluindoId(null);
        }
    }

    const carsFiltrados = cars.filter((c) =>
        `${c.marca} ${c.modelo} ${c.cor}`.toLowerCase().includes(busca.toLowerCase())
    );

    return (
        <div>
            <h1 className="font-display text-2xl font-semibold text-ink-100 mb-1">Carros</h1>
            <p className="text-ink-500 text-sm mb-6">Veículos cadastrados na frota.</p>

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
                        placeholder="Buscar por marca, modelo ou cor"
                        className="w-full rounded-md bg-base-800 border border-base-700 pl-9 pr-3 py-2 text-sm text-ink-100 placeholder:text-ink-500 outline-none focus:border-copper-500 focus:ring-1 focus:ring-copper-500/40"
                    />
                </div>
                <button
                    onClick={abrirCriar}
                    className="sm:ml-auto bg-copper-500 hover:bg-copper-400 active:scale-[0.98] text-base-950 px-4 py-2 rounded-md text-sm font-display font-semibold transition-all whitespace-nowrap"
                >
                    + Novo carro
                </button>
            </div>

            {carregando ? (
                <p className="text-ink-500 text-sm">Carregando…</p>
            ) : carsFiltrados.length === 0 ? (
                <div className="border border-dashed border-base-700 rounded-xl p-10 text-center">
                    <p className="text-ink-300 font-medium mb-1">
                        {cars.length === 0 ? 'Nenhum carro cadastrado' : 'Nenhum resultado para essa busca'}
                    </p>
                    <p className="text-ink-500 text-sm">
                        {cars.length === 0 ? 'Use "Novo carro" para adicionar o primeiro registro.' : 'Tente outro termo de busca.'}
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
                                <th className="px-2 sm:px-4 py-3 font-medium">Cor</th>
                                <th className="px-2 sm:px-4 py-3 font-medium text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {carsFiltrados.map((car) => (
                                <tr key={car._id} className="border-t border-base-700 hover:bg-base-800/60 transition-colors">
                                    <td className="px-2 sm:px-4 py-3 text-ink-100 font-medium">{car.marca}</td>
                                    <td className="px-2 sm:px-4 py-3 text-ink-300">{car.modelo}</td>
                                    <td className="px-1.5 sm:px-4 py-3 text-ink-300 font-mono">{car.ano}</td>
                                    <td className="px-2 sm:px-4 py-3 text-ink-300">{car.cor}</td>
                                    <td className="px-2 sm:px-4 py-3 text-right">
                                        <button
                                            onClick={() => abrirEditar(car)}
                                            className="text-xs text-ink-300 hover:text-copper-400 px-1 sm:px-2 py-1 font-medium transition-colors"
                                        >
                                            Editar
                                        </button>
                                        <button
                                            onClick={() => setExcluindoId(car._id)}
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
                            {editandoId ? 'Editar carro' : 'Novo carro'}
                        </h2>

                        <div className="grid grid-cols-2 gap-3 mb-4">
                            <input
                                placeholder="Marca"
                                value={form.marca}
                                onChange={(e) => setForm({ ...form, marca: e.target.value })}
                                required
                                className="rounded-md bg-base-900 border border-base-600 px-3 py-2 text-ink-100 placeholder:text-ink-500 text-sm outline-none focus:border-copper-500 focus:ring-1 focus:ring-copper-500/40"
                            />
                            <input
                                placeholder="Modelo"
                                value={form.modelo}
                                onChange={(e) => setForm({ ...form, modelo: e.target.value })}
                                required
                                className="rounded-md bg-base-900 border border-base-600 px-3 py-2 text-ink-100 placeholder:text-ink-500 text-sm outline-none focus:border-copper-500 focus:ring-1 focus:ring-copper-500/40"
                            />
                            <input
                                type="number"
                                placeholder="Ano"
                                value={form.ano}
                                onChange={(e) => setForm({ ...form, ano: e.target.value })}
                                required
                                className="rounded-md bg-base-900 border border-base-600 px-3 py-2 text-ink-100 placeholder:text-ink-500 text-sm outline-none focus:border-copper-500 focus:ring-1 focus:ring-copper-500/40"
                            />
                            <input
                                placeholder="Cor"
                                value={form.cor}
                                onChange={(e) => setForm({ ...form, cor: e.target.value })}
                                required
                                className="rounded-md bg-base-900 border border-base-600 px-3 py-2 text-ink-100 placeholder:text-ink-500 text-sm outline-none focus:border-copper-500 focus:ring-1 focus:ring-copper-500/40"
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
                title="Excluir carro"
                message="Tem certeza que deseja excluir este carro? Essa ação não pode ser desfeita."
                onConfirm={confirmarExclusao}
                onCancel={() => setExcluindoId(null)}
            />
        </div>
    );
}