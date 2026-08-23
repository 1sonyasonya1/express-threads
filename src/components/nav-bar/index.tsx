import { NavButton } from "../nav-button"
import { BsPostcard } from "react-icons/bs"
import { FiUser } from "react-icons/fi"
import { FaUsers } from "react-icons/fa"

export const NavBar = () => {
  return (
    <nav>
      <ul className="flex flex-col gap-5">
        <li>
          <NavButton href="/" icon={<BsPostcard />}>
            Посты
          </NavButton>{" "}
          <NavButton href="/following" icon={<FiUser />}>
            Подписки
          </NavButton>{" "}
          <NavButton href="/followers" icon={<FaUsers />}>
            Подписчики
          </NavButton>
        </li>
      </ul>
    </nav>
  )
}
