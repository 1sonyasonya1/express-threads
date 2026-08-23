import { FieldError, InputGroup, Label, TextField } from "@heroui/react"
import { Control, FieldValues, Path, useController } from "react-hook-form"
import { JSX } from "react/jsx-runtime"

type InputProps<T extends FieldValues> = {
  name: Path<T>
  label: string
  placeholder?: string
  type?: string
  control: Control<T>
  required?: string
  endContent?: JSX.Element
}

export const Input = <T extends FieldValues>({
  name,
  label,
  placeholder,
  type,
  control,
  required = "",
  endContent,
}: InputProps<T>) => {
  const {
    field,
    fieldState: { invalid, error },
  } = useController({
    name,
    control,
    rules: { required },
  })
  return (
    <TextField isInvalid={invalid} isRequired={!!required}>
      <Label>{label}</Label>
      <InputGroup>
        <InputGroup.Input {...field} placeholder={placeholder} type={type} />
        {endContent ? (
          <InputGroup.Suffix>{endContent}</InputGroup.Suffix>
        ) : null}
      </InputGroup>
      <FieldError>{error?.message}</FieldError>
    </TextField>
  )
}
