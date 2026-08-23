import { useContext, useState } from "react"
import { User } from "../../app/types"
import { ThemeContext } from "../theme-provider"
import { useUpdateUserMutation } from "../../app/services/userApi"
import { useParams } from "react-router-dom"
import { Controller, useForm } from "react-hook-form"
import {
  Button,
  Modal,
  ModalBackdrop,
  ModalCloseTrigger,
  ModalContainer,
  ModalDialog,
  ModalFooter,
  ModalHeader,
  ModalHeading,
  TextArea,
  TextField,
} from "@heroui/react"
import { Input } from "../input"
import { MdOutlineEmail } from "react-icons/md"
import { ErrorMessage } from "../err-message"
import { hasErrorField } from "../../utils/has-error-field"

type EditProfileProps = {
  isOpen: boolean
  close: () => void
  user?: User
}

export const EditProfile = ({ isOpen, close, user }: EditProfileProps) => {
  const { theme } = useContext(ThemeContext)
  const [updateUser, { isLoading }] = useUpdateUserMutation()
  const [error, setError] = useState("")
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const { id } = useParams<{ id: string }>()

  const { handleSubmit, control } = useForm<User>({
    mode: "onChange",
    reValidateMode: "onBlur",
    defaultValues: {
      email: user?.email,
      name: user?.name,
      dateOfBirth: user?.dateOfBirth,
      bio: user?.bio,
      location: user?.location,
    },
  })

  const onSubmit = async (data: User) => {
    if (id) {
      try {
        const formData = new FormData()
        data.name && formData.append("name", data.name)
        data.email &&
          data.email !== user?.email &&
          formData.append("email", data.email)
        data.dateOfBirth &&
          formData.append(
            "dateOfBirth",
            new Date(data.dateOfBirth).toISOString(),
          )
        data.bio && formData.append("bio", data.bio)
        data.location && formData.append("location", data.location)
        selectedFile && formData.append("avatar", selectedFile)

        await updateUser({userData: formData, id}).unwrap()
        close()
      } catch (error) {
        if (hasErrorField(error)) {
          setError(error.data.error)
        }
      }
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files != null) {
      setSelectedFile(e.target.files[0])
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={open => {
        if (!open) close()
      }}
    >
      <ModalBackdrop>
        <ModalContainer className={`${theme} text-foreground`}>
          <ModalDialog>
            <ModalHeader className="flex flex-col gap-4">
              <ModalHeading>Изменение профиля</ModalHeading>
              <ModalCloseTrigger />
            </ModalHeader>
            <Modal.Body>
              <form
                className="flex flex-col gap-4"
                onSubmit={handleSubmit(onSubmit)}
              >
                <Input
                  control={control}
                  name="email"
                  label="Email"
                  type="email"
                  endContent={<MdOutlineEmail />}
                />
                <Input control={control} name="name" label="Имя" type="text" />
                <input
                  type="file"
                  name="avatarUrl"
                  placeholder="Выберите файл"
                  className="text-sm text-default-500 file:mr-4 file:rounded-lg file:border-0 file:bg-default-100 file:px-4 file:py-2 file:text-sm file:font-medium"
                  onChange={handleFileChange}
                />
                <Input
                  control={control}
                  name="dateOfBirth"
                  label="Дата Рождения"
                  type="date"
                  placeholder="Дата Рождения"
                />
                <Controller
                  name="bio"
                  control={control}
                  render={({ field }) => (
                    <TextField className="w-full" fullWidth>
                      <TextArea
                        {...field}
                        placeholder="Ваша биография"
                        fullWidth
                        className="min-h-[120px]"
                      />
                    </TextField>
                  )}
                />
                <Input
                  control={control}
                  name="location"
                  label="Местонахождение"
                  type="text"
                  placeholder="Местонахождение"
                />
                <ErrorMessage error={error} />
                <Button
                  type="submit"
                  fullWidth
                  isPending={isLoading}
                  variant="primary"
                >
                  Обновите профиль
                </Button>
              </form>
            </Modal.Body>
            <ModalFooter>
              <Button variant="danger" onPress={close}>
                Отмена
              </Button>
            </ModalFooter>
          </ModalDialog>
        </ModalContainer>
      </ModalBackdrop>
    </Modal>
  )
}
