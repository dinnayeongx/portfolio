import { cn } from "@/src/lib/cn";

type Props = {
    children: React.ReactNode;
    className?: string;
};

export function SectionContainer({
    children,
    className,
}: Props) {
    return (
        <section
        className={cn(
            "container-layout",
            className
        )}
        >
            {children}
        </section>
    );
}