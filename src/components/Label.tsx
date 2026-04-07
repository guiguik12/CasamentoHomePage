import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { cn } from "@/lib/utils"

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      "text-sm font-medium text-warm-gray leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
      className
    )}
    htmlFor={props.htmlFor}
  />
))
Label.displayName = "Label"

export { Label }
