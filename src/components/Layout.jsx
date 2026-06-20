import Sidebar from './Sidebar';

export default function Layout({ children }) {
    return (
        <div className="min-h-screen bg-base-950 text-ink-100 flex">
            <Sidebar />
            <main className="flex-1 p-6 lg:p-8 max-w-5xl">{children}</main>
        </div>
    );
}