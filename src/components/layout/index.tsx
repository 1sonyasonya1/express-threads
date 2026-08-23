import { Header } from "../header"
import { Container } from "../container"
import { NavBar } from "../nav-bar"
import { Outlet, useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { selectIsAuthenticated } from "../../features/user/userSlice"
import { useEffect } from "react"
import { Profile } from "../profile"

export const Layout = () => {
  const isAuth = useSelector(selectIsAuthenticated)
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuth) {
      navigate("/auth")
    }
  }, [])

  return (
    <>
      <Header></Header>
      <Container>
        <div className="min-w-0 flex-[1] p-4">
          <NavBar />
        </div>
        <div className="min-w-0 flex-[2] p-4">
          <Outlet />
        </div>
        <div className="min-w-0 flex-[1] p-4">
          {isAuth && <Profile />}
        </div>
      </Container>
    </>
  )
}
