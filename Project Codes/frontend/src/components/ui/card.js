import * as React from "react";
import { cn } from "../../lib/utils"; // ✅ Fixed import

// ✅ Main Card Container
const Card = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-2xl border bg-white text-black shadow-md dark:bg-card dark:text-card-foreground",
      className
    )}
    {...props}
  />
));
Card.displayName = "Card";

// ✅ Card Header
const CardHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col gap-1.5 p-6", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

// ✅ Card Title
const CardTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("text-xl font-bold tracking-tight", className)}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

// ✅ Card Description
const CardDescription = React.forwardRef(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

// ✅ Card Content
const CardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("px-6 pt-0 pb-6", className)}
    {...props}
  />
));
CardContent.displayName = "CardContent";

// ✅ Card Footer
const CardFooter = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center justify-end px-6 pt-0 pb-6 gap-2", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

// ✅ Export all
export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter
};
