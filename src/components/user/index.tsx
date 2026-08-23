import { Avatar } from "@heroui/react"
import { BASE_URL } from "../../constans"

type UserProps = {
  name: string
  avatarUrl: string
  description?: string
  className?: string
}

export const User = ({
  name = "",
  avatarUrl = "",
  description = "",
  className = "",
}: UserProps) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Avatar size="sm">
        <Avatar.Image src={`${BASE_URL}${avatarUrl}`} alt={name} />
        <Avatar.Fallback>{name?.[0] ?? "?"}</Avatar.Fallback>
      </Avatar>
      <div className="flex flex-col">
        <span>{name}</span>
        {description && (
          <span className="text-sm text-default-500">{description}</span>
        )}
      </div>
    </div>
  )
}
