import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap text-sm font-bold ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-nauber-primary)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-[var(--color-nauber-primary)] text-white shadow-xl shadow-[var(--color-nauber-primary)]/20 hover:bg-[#096617] scale-100 hover:scale-105 active:scale-95 transition-all duration-300",
        destructive: "bg-red-500 text-slate-50 shadow-sm hover:bg-red-500/90",
        outline: "border-2 border-white/10 bg-transparent text-white hover:bg-white/10 hover:border-white/20 active:scale-95 transition-all duration-300",
        secondary: "bg-white/10 text-white shadow-xl shadow-black/20 hover:bg-white/20 hover:scale-105 active:scale-95 transition-all duration-300 border border-white/5",
        ghost: "hover:bg-white/10 text-white hover:text-white active:scale-95 transition-all duration-300",
        link: "text-white underline-offset-4 hover:underline",
      },
      size: {
        default: "h-12 px-6 py-2 rounded-full",
        sm: "h-10 px-4 rounded-full text-xs",
        lg: "h-14 px-8 rounded-full text-lg",
        icon: "h-12 w-12 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
