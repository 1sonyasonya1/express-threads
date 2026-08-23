import { useContext } from "react"
import { ThemeContext } from "../theme-provider"
import { FaRegMoon } from "react-icons/fa"
import { LuSunMedium } from "react-icons/lu"
import { useDispatch, useSelector } from "react-redux"
import { logout, selectIsAuthenticated } from "../../features/user/userSlice"
import { useNavigate } from "react-router-dom"
import { CiLogout } from "react-icons/ci"
import { Button } from "@heroui/react"

export const Header = () => {
  const { theme, toggleTheme } = useContext(ThemeContext)
  const isAuth = useSelector(selectIsAuthenticated)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch(logout())
    localStorage.removeItem("token")
    navigate("/auth")
  }

  return (
    <nav className="flex w-full items-center justify-between px-6 py-4">
      <p className="font-bold">Network Social</p>
      <div className="flex items-center gap-4">
        <div
          className="cursor-pointer text-3xl"
          onClick={() => toggleTheme()}
        >
          {theme === "light" ? <FaRegMoon /> : <LuSunMedium />}
        </div>
        {isAuth && (
          <Button variant="ghost" className="gap-2" onClick={handleLogout}>
            <CiLogout />
            <span>Выйти</span>
          </Button>
        )}
      </div>
    </nav>
  )
}
