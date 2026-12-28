import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-full border-[3px] border-ink font-heading whitespace-nowrap shadow-[0_4px_0_var(--ink)] transition-[transform,box-shadow,filter] outline-none select-none hover:brightness-105 focus-visible:ring-4 focus-visible:ring-ring active:translate-y-[3px] active:shadow-[0_1px_0_var(--ink)] disabled:pointer-events-none disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        ghost: "border-transparent shadow-none hover:bg-muted active:shadow-none",
      },
      size: {
        default: "h-11 gap-2 px-5 text-base",
        lg: "h-14 gap-2.5 px-8 text-xl",
        icon: "size-11",
        "icon-sm": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button }
