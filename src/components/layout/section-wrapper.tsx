import { cn } from "@/src/lib/cn";

type Props = {
    children: React.ReactNode;
    className?: string;
};

export function SectionWrapper({
    children,
    className,
}: Props) {
    return (
        <section
        className={cn(
            "container-layout section-gap",
            className
        )}
        >
            {children}
        </section>
    );
}