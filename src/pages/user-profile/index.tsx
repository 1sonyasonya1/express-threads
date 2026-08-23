import { useDispatch, useSelector } from "react-redux"
import { useParams } from "react-router-dom"
import { resetUser, selectCurrent } from "../../features/user/userSlice"
import {
  useGetUserbyIdQuery,
  useLazyCurrentQuery,
  useLazyGetUserbyIdQuery,
} from "../../app/services/userApi"
import {
  useFollowUserMutation,
  useUnfollowUserMutation,
} from "../../app/services/followApi"
import { Avatar, Button, Card, useOverlayState } from "@heroui/react"
import { useEffect, useState } from "react"
import { GoBack } from "../../components/go-back"
import { BASE_URL } from "../../constans"
import {
  MdOutlinePersonAddAlt1,
  MdOutlinePersonAddDisabled,
} from "react-icons/md"
import { CiEdit } from "react-icons/ci"
import { ProfileInfo } from "../../components/profile-info"
import { formatToClientDate } from "../../utils/format-to-client-date"
import { CountInfo } from "../../components/count-info"
import { EditProfile } from "../../components/edit-profile"
import { hasErrorField } from "../../utils/has-error-field"
import { ErrorMessage } from "../../components/err-message"

export const UserProfile = () => {
  const { id } = useParams<{ id: string }>()
  const { isOpen, open, close } = useOverlayState()
  const currentUser = useSelector(selectCurrent)
  const { data } = useGetUserbyIdQuery(id ?? "")
  const [followUser] = useFollowUserMutation()
  const [unfollowUser] = useUnfollowUserMutation()
  const [triggerGetUserByIdQuery] = useLazyGetUserbyIdQuery()
  const [triggerCurrentQuery] = useLazyCurrentQuery()
  const [error, setError] = useState("")
  const dispatch = useDispatch()

  useEffect(
    () => () => {
      dispatch(resetUser())
    },
    [],
  )

  if (!data) {
    return null
  }

  const handleFollow = async () => {
    try {
      if (id) {
        data?.isFollowing
          ? await unfollowUser(id).unwrap()
          : await followUser({ followingId: id }).unwrap()

        await triggerGetUserByIdQuery(id)
        await triggerCurrentQuery()
      }
    } catch (error) {
      if (hasErrorField(error)) {
        setError(error.data.error)
      }
    }
  }

  const handleClose = async () => {
    try {
      if (id) {
        await triggerGetUserByIdQuery(id).unwrap()
        await triggerCurrentQuery().unwrap()
        close()
      }
    } catch (error) {
      if (hasErrorField(error)) {
        setError(error.data.error)
      }
    } finally {
      close()
    }
  }

  return (
    <>
      <GoBack />
      <div className="flex items-stretch gap-6">
        <Card className="flex flex-col items-center text-center gap-4 p-6 min-w-[280px] flex-[2]">
          <Avatar className="border-4 border-white size-[200px]">
            <Avatar.Image
              src={`${BASE_URL}${data.avatarUrl}`}
              alt={data?.name}
            />
            <Avatar.Fallback>{data.name?.[0] ?? "?"}</Avatar.Fallback>
          </Avatar>
          <div className="flex flex-col text-2xl font-bold  gap-4 items-center">
            {data.name}
            {currentUser?.id !== id ? (
              <Button
                variant={data.isFollowing ? "secondary" : "primary"}
                className="gap-2"
                onClick={handleFollow}
              >
                {data.isFollowing ? "Отписаться" : "Подписаться"}
                {data.isFollowing ? (
                  <MdOutlinePersonAddDisabled />
                ) : (
                  <MdOutlinePersonAddAlt1 />
                )}
              </Button>
            ) : (
              <Button onClick={() => open()}>
                <CiEdit />
                Редактировать
              </Button>
            )}
          </div>
        </Card>
        <Card className="flex flex-col gap-6 p-6 flex-1">
          <div className="flex flex-col gap-5">
            <ProfileInfo title="Почта" info={data.email} />
            <ProfileInfo title="Местонахождение" info={data.location} />
            <ProfileInfo
              title="Дата Рождения"
              info={formatToClientDate(data.dateOfBirth)}
            />
            <ProfileInfo title="Обо мне" info={data.bio} />
          </div>

          <div className="flex gap-8 mt-auto pt-6 border-t border-default-200">
            <CountInfo count={data.followers.length} title="Подписчики" />
            <CountInfo count={data.following.length} title="Подписки" />
          </div>
        </Card>
      </div>
      <ErrorMessage error={error} />
      <EditProfile isOpen={isOpen} close={handleClose} user={data} />
    </>
  )
}
