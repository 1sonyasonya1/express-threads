import { useSelector } from "react-redux"
import { selectCurrent } from "../../features/user/userSlice"
import { Avatar, Card, CardContent, CardHeader } from "@heroui/react"
import { BASE_URL } from "../../constans"
import { Link } from "react-router-dom"
import { MdAlternateEmail } from "react-icons/md"

export const Profile = () => {
  const current = useSelector(selectCurrent)

  if (!current) {
    return null
  }

  const { name, email, avatarUrl, id } = current

  return (
    <Card className="w-full py-4">
      <CardHeader className="pb-2 px-4 flex flex-col items-center">
        <Avatar size="lg">
          <Avatar.Image src={`${BASE_URL}${avatarUrl}`} alt="Card Profile" />
          <Avatar.Fallback>{name?.[0] ?? "?"}</Avatar.Fallback>
        </Avatar>
      </CardHeader>
      <CardContent className="px-4 flex flex-col items-center text-center gap-1">
        <Link to={`/users/${id}`}>
          <h4 className="font-bold text-large">{name}</h4>
        </Link>
        <p className="text-default-500 flex items-center gap-2">
          <MdAlternateEmail />
          {email}
        </p>
      </CardContent>
    </Card>
  )
}
