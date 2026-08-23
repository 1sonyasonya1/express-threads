import type { PropsWithChildren } from "react"

export const Container = ({ children }: PropsWithChildren) => {
  return (
    <div className="mx-auto mt-10 flex w-full max-w-7xl items-start">
      {children}
    </div>
  )
}
