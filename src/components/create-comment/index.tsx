import { Controller, useForm } from "react-hook-form"
import { useLazyGetPostByIdQuery } from "../../app/services/postsApi"
import { Button, TextArea, TextField } from "@heroui/react"
import { ErrorMessage } from "../err-message"
import { IoMdCreate } from "react-icons/io"
import { useParams } from "react-router-dom"
import { useCreateCommentMutation } from "../../app/services/commentsApi"
import { useState } from "react"
import { hasErrorField } from "../../utils/has-error-field"

export const CreateComment = () => {
  const { id } = useParams<{ id: string }>()
  const [createComment] = useCreateCommentMutation()
  const [triggerGetPostById] = useLazyGetPostByIdQuery()
  const [error, setError] = useState("")

  const {
    handleSubmit,
    control,
    formState: { errors },
    setValue,
  } = useForm()

  const onSubmit = handleSubmit(async data => {
    try {
      if (id) {
        await createComment({ content: data.comment, postId: id }).unwrap()
        setValue("comment", "")
        await triggerGetPostById(id).unwrap()
      }
    } catch (err) {
      if (hasErrorField(err)) {
        setError(err.data.error)
      }
    }
  })

  const errorMessage = error || (errors?.comment?.message as string)

  return (
    <form className="flex w-full flex-col" onSubmit={onSubmit}>
      <Controller
        name="comment"
        control={control}
        defaultValue=""
        rules={{ required: "Обязательное поле" }}
        render={({ field }) => (
          <TextField className="mb-5 w-full" fullWidth>
            <TextArea
              fullWidth
              className="min-h-[120px]"
              {...field}
              placeholder="Напишите свой комментарий"
            />
          </TextField>
        )}
      />
      <ErrorMessage error={errorMessage} />
      <Button className="self-end shrink-0" type="submit">
        Ответить
        <IoMdCreate />
      </Button>
    </form>
  )
}
