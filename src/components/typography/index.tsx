type TypographyProps = {
  children: string
  size: string
}

export const Typography = ({ children, size = "text-xl" }: TypographyProps) => {
  return <p className={`${size}`}>{children}</p>
}
