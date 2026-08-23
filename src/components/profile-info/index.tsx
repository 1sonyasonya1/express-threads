type ProfileInfoProps = {
  title: string
  info?: string
}

export const ProfileInfo = ({ title, info }: ProfileInfoProps) => {
  if (!info) {
    return null
  }

  return (
    <div className="flex flex-col gap-1">
      <span className="text-sm text-default-500">{title}</span>
      <span className="font-semibold">{info}</span>
    </div>
  )
}
