type Props = {
    className?: string;
};

export function GlowBlob({
    className,
}: Props) {
    return (
        <div
        className={`
            absolute rounded-full blur-[120px]
            opacity-30 pointer-events-none
            ${className}
        `}
        />
    );
}