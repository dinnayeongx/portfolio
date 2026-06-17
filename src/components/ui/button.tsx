import { cn } from "@/src/lib/cn";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "glass";
};

export function Button({
    className,
    variant = "primary",
    ...props
}: ButtonProps) {
    return (
        <button
            className={cn(
                "rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 active:scale-95",
                variant === "primary" &&
                "bg-white text-black hover:bg-secondary hover:shadow-[0_0_20px_rgba(255,173,225,0.4)]",
                variant === "glass" &&
                "glass text-white hover:border-primary/40",
                className
            )}
            {...props}
        />
    );
}