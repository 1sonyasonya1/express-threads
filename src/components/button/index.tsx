import { Button as NextButton } from "@heroui/react"
import type { JSX, ReactNode } from "react"

type ButtonProps = {
  children: ReactNode
  icon?: JSX.Element
  className?: string
  type?: "button" | "submit" | "reset"
  fullWidth?: boolean
  variant?:
    | "primary"
    | "secondary"
    | "tertiary"
    | "outline"
    | "ghost"
    | "danger"
    | "danger-soft"
}

export const Button = ({
  children,
  icon,
  className,
  type,
  fullWidth,
  variant,
}: ButtonProps) => {
  return (
    <NextButton
      className={className}
      type={type}
      fullWidth={fullWidth}
      size="lg"
      variant={variant}
    >
      {icon}
      {children}
    </NextButton>
  )
}
