import { useForm } from "react-hook-form"
import { Input } from "../../components/input"
import { Button, Link } from "@heroui/react"
import { ErrorMessage } from "../../components/err-message"
import { useRegisterMutation } from "../../app/services/userApi"
import { useState } from "react"
import { hasErrorField } from "../../utils/has-error-field"

type RegisterProps = {
  setSelected: (value: string) => void
}

type Register = {
  name: string
  email: string
  password: string
}

export const Register = ({ setSelected }: RegisterProps) => {
  const { control, handleSubmit } = useForm<Register>({
    mode: "onChange",
    reValidateMode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  })

  const [register, { isLoading }] = useRegisterMutation()
  const [error, setError] = useState("")

  const onSubmit = async (data: Register) => {
    try {
      await register(data).unwrap()
      setSelected("login")
    } catch (error) {
      if (hasErrorField(error)) {
        setError(error.data.error)
      }
    }
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
      <Input
        control={control}
        name="name"
        label="Имя"
        type="text"
        required="Обязательное поле"
      />
      <Input
        control={control}
        name="email"
        label="Email"
        type="email"
        required="Обязательное поле"
      />
      <Input
        control={control}
        name="password"
        label="Password"
        type="password"
        required="Обязательное поле"
      />
      <ErrorMessage error={error} />
      <p className="text-center text-small">
        Уже есть аккаунт?{" "}
        <Link
          className="cursor-pointer text-sm"
          onPress={() => setSelected("login")}
        >
          Войти
        </Link>
      </p>
      <div className="flex gap-2 justify-end">
        <Button fullWidth variant="primary" type="submit" isPending={isLoading}>
          Зарегистрироваться
        </Button>
      </div>
    </form>
  )
}
