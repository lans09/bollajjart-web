import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "ghost" | "link";
    size?: "sm" | "md" | "lg";
    as?: React.ElementType;
    href?: string;
    target?: string;
    rel?: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", as: Component = "button", ...props }, ref) => {
        return (
            <Component
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:pointer-events-none font-sans tracking-wide cursor-pointer",
                    {
                        // Primary: Calm, perhaps a soft solid or outline
                        "bg-charcoal text-white hover:bg-black hover:opacity-90": variant === "primary",
                        // Secondary: Outline
                        "border border-charcoal text-charcoal hover:bg-charcoal hover:text-white": variant === "secondary",
                        // Ghost: Text only, subtle hover
                        "bg-transparent text-charcoal hover:bg-black/5": variant === "ghost",
                        // Link: Underline logic
                        "p-0 h-auto underline-offset-4 hover:underline text-charcoal": variant === "link",

                        // Sizes
                        "h-9 px-4 text-sm": size === "sm",
                        "h-11 px-8 text-base": size === "md",
                        "h-14 px-10 text-lg": size === "lg",
                    },
                    className
                )}
                {...props}
            />
        );
    }
);

Button.displayName = "Button";
