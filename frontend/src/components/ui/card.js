import * as React from "react";
import { cn } from "../../lib/utils";

/* ================= CARD ================= */
const Card = React.forwardRef(
  ({ className, as: Comp = "div", ...props }, ref) => (
    <Comp
      ref={ref}
      className={cn(
        "rounded-2xl border bg-white text-black shadow-md",
        "dark:bg-gray-900 dark:text-gray-100",
        className
      )}
      {...props}
    />
  )
);
Card.displayName = "Card";

/* ================= HEADER ================= */
const CardHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col gap-1.5 p-6", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

/* ================= TITLE ================= */
const CardTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("text-xl font-bold tracking-tight", className)}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

/* ================= DESCRIPTION ================= */
const CardDescription = React.forwardRef(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-gray-500 dark:text-gray-400", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

/* ================= CONTENT ================= */
const CardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("px-6 pt-0 pb-6", className)}
    {...props}
  />
));
CardContent.displayName = "CardContent";

/* ================= FOOTER ================= */
const CardFooter = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex items-center justify-end gap-2 px-6 pt-0 pb-6",
      className
    )}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
};
