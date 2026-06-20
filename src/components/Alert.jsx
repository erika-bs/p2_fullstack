export default function Alert({ type = 'success', message, onClose }) {
    if (!message) return null;

    const isSuccess = type === 'success';

    return (
        <div
            role="status"
            className={`flex items-start gap-3 rounded-lg border-l-4 bg-base-800 px-4 py-3 mb-5 ${
                isSuccess ? 'border-l-moss-500' : 'border-l-brick-500'
            }`}
        >
            <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold font-mono ${
                    isSuccess ? 'bg-moss-500/15 text-moss-400' : 'bg-brick-500/15 text-brick-400'
                }`}
            >
                {isSuccess ? '✓' : '!'}
            </span>
            <span className="flex-1 text-sm text-ink-100 pt-0.5">{message}</span>
            <button
                onClick={onClose}
                aria-label="Fechar aviso"
                className="text-ink-500 hover:text-ink-100 transition-colors text-sm leading-none mt-0.5"
            >
                ✕
            </button>
        </div>
    );
}