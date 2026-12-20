import * as React from "react";
import { cn } from "../../lib/utils";

const Label = React.forwardRef(
  ({ className, htmlFor, "aria-disabled": ariaDisabled, ...props }, ref) => (
    <label
      ref={ref}
      htmlFor={htmlFor}
      aria-disabled={ariaDisabled}
      className={cn(
        "block text-sm font-medium leading-none",
        "text-gray-700 dark:text-gray-300",
        "peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className
      )}
      {...props}
    />
  )
);

Label.displayName = "Label";

export { Label };
