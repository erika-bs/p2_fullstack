export default function ConfirmDialog({ open, title, message, onConfirm, onCancel }) {
    if (!open) return null;

    return (
        <div
            className="fixed inset-0 bg-base-950/80 backdrop-blur-sm flex items-center justify-center z-50 px-4"
            onClick={onCancel}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="bg-base-800 border border-base-700 rounded-xl p-6 w-full max-w-sm shadow-2xl"
            >
                <div className="flex items-center gap-3 mb-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brick-500/15 text-brick-400 font-mono text-sm">
                        !
                    </span>
                    <h2 className="font-display font-semibold text-ink-100">{title}</h2>
                </div>
                <p className="text-ink-500 text-sm mb-6 leading-relaxed">{message}</p>
                <div className="flex justify-end gap-2">
                    <button
                        onClick={onCancel}
                        className="px-4 py-2 rounded-md bg-base-700 hover:bg-base-600 text-ink-100 text-sm font-medium transition-colors"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={onConfirm}
                        className="px-4 py-2 rounded-md bg-brick-500 hover:bg-brick-400 text-base-950 text-sm font-semibold transition-colors"
                    >
                        Excluir
                    </button>
                </div>
            </div>
        </div>
    );
}