import { cn } from "@/src/lib/cn";

type Props = {
    children: React.ReactNode;
    className?: string;
};

export function GlassCard({ children, className }: Props) {
    return (
        <div
        className={cn(
            "glass rounded-[28px] border border-white/10",
            className
        )}
        >
            {children}
        </div>
    );
}