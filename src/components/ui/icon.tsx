import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const iconVariants = cva("inline-block shrink-0", {
  variants: {
    size: {
      xs: "size-3",
      sm: "size-4",
      md: "size-5",
      lg: "size-6",
      xl: "size-8",
      "2xl": "size-10",
    },
  },
  defaultVariants: {
    size: "md",
  },
})

type IconSize = NonNullable<VariantProps<typeof iconVariants>["size"]> | number

interface IconProps extends Omit<React.SVGProps<SVGSVGElement>, "color"> {
  /** SVG component: imported from "@zaytun/ui" icons or any *.svg?react */
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  /** Preset (xs…2xl) or exact pixel size */
  size?: IconSize
  /** Any CSS color; Tailwind classes (text-brand-600) work via className */
  color?: string
}

function Icon({ icon: IconComponent, size = "md", color, className, style, ...props }: IconProps) {
  const isNumeric = typeof size === "number"

  return (
    <IconComponent
      data-slot="icon"
      aria-hidden={props["aria-label"] ? undefined : true}
      className={cn(iconVariants({ size: isNumeric ? null : size }), className)}
      style={{
        ...(isNumeric ? { width: size, height: size } : null),
        ...(color ? { color } : null),
        ...style,
      }}
      {...props}
    />
  )
}

type IconComponentProps = Omit<IconProps, "icon">

/**
 * Wraps a raw SVG component so it can be used directly with size/color:
 * `<WalletIcon size="lg" className="text-brand-600" />`.
 * Used by the src/icons generator.
 */
function createIcon(
  SvgComponent: React.ComponentType<React.SVGProps<SVGSVGElement>>,
  displayName: string
): React.FC<IconComponentProps> {
  function IconComponent(props: IconComponentProps) {
    return <Icon icon={SvgComponent} {...props} />
  }
  IconComponent.displayName = displayName
  return IconComponent
}

export {
  Icon,
  createIcon,
  iconVariants,
  type IconProps,
  type IconComponentProps,
}
