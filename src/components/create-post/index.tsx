import { Controller, useForm } from "react-hook-form"
import {
  useCreatePostMutation,
  useLazyGetAllPostsQuery,
} from "../../app/services/postsApi"
import { Button, TextArea, TextField } from "@heroui/react"
import { ErrorMessage } from "../err-message"
import { IoMdCreate } from "react-icons/io"
import { useState } from "react"
import { hasErrorField } from "../../utils/has-error-field"

export const CreatePost = () => {
  const [createPost] = useCreatePostMutation()
  const [triggerAllPosts] = useLazyGetAllPostsQuery()
  const [error, setError] = useState("")

  const {
    handleSubmit,
    control,
    formState: { errors },
    setValue,
  } = useForm()

  const onSubmit = handleSubmit(async data => {
    try {
      await createPost({ content: data.post }).unwrap()
      setValue("post", "")
      await triggerAllPosts().unwrap()
    } catch (err) {
      if (hasErrorField(err)) {
        setError(err.data.error)
      }
    }
  })

  const errorMessage = error || (errors?.post?.message as string)

  return (
    <form className="flex w-full flex-col" onSubmit={onSubmit}>
      <Controller
        name="post"
        control={control}
        defaultValue=""
        rules={{ required: "Обязательное поле" }}
        render={({ field }) => (
          <TextField className="mb-5 w-full" fullWidth>
            <TextArea
              fullWidth
              className="min-h-[120px]"
              {...field}
              placeholder="О чем думаете?"
            />
          </TextField>
        )}
      />
      <ErrorMessage error={errorMessage} />
      <Button className="self-end shrink-0" type="submit">
        Добавить пост
        <IoMdCreate />
      </Button>
    </form>
  )
}
