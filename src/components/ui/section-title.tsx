import { cn } from "@/src/lib/cn";

type Props = {
    title: string;
    className?: string;
};

export function SectionTitle({ title, className }: Props) {
    return (
        <h2
        className={cn(
            "text-3xl md:text-5xl font-black tracking-tight",
            className
        )}
        >
            {title}
        </h2>
    );
}