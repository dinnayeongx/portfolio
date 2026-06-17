type Props = {
    children: React.ReactNode;
};

export function Chip({ children }: Props) {
    return (
        <div className="rounded-2xl border border-white/10 bg-surface-high px-4 py-2 text-sm text-white">
            {children}
        </div>
    );
}