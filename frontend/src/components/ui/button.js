import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        default:
          "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
        outline:
          "border border-gray-400 text-gray-700 hover:bg-gray-100 focus:ring-gray-400",
        destructive:
          "bg-red-500 text-white hover:bg-red-600 focus:ring-red-500",
        ghost:
          "text-gray-700 hover:bg-gray-200 focus:ring-gray-300",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 px-3 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const Button = React.forwardRef(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      disabled = false,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...(!asChild && { disabled })}
        aria-disabled={disabled}
        role={asChild ? "button" : undefined}
        tabIndex={asChild && disabled ? -1 : undefined}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
