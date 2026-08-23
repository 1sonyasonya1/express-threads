import type { JSX, ReactNode } from "react"
import { Button } from "../button"
import { Link } from "react-router-dom"

type NavButtonProps = {
  children: ReactNode
  icon: JSX.Element
  href: string
}

export const NavButton = ({ children, icon, href }: NavButtonProps) => {
  return (
    <Link to={href}>
      <Button className="flex justify-start text-xl" variant="ghost" icon={icon}>
        {children}
      </Button>
    </Link>
  )
}
