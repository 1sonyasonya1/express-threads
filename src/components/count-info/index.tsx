type CountInfoProps = {
  count: number
  title: string
}

export const CountInfo = ({ count, title }: CountInfoProps) => {
  return (
    <div className="flex flex-col items-center gap-1 px-4">
      <span className="text-4xl font-semibold">{count}</span>
      <span className="text-sm text-default-500">{title}</span>
    </div>
  )
}
