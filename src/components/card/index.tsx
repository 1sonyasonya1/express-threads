import {
  CardContent,
  CardFooter,
  CardHeader,
  Card as NextUiCard,
  Spinner,
  Typography,
} from "@heroui/react"
import {
  useLikePostMutation,
  useUnlikePostMutation,
} from "../../app/services/likesApi"
import {
  useDeletePostMutation,
  useLazyGetAllPostsQuery,
  useLazyGetPostByIdQuery,
} from "../../app/services/postsApi"
import { useDeleteCommentMutation } from "../../app/services/commentsApi"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { selectCurrent } from "../../features/user/userSlice"
import { User } from "../user"
import { formatToClientDate } from "../../utils/format-to-client-date"
import { RiDeleteBinLine } from "react-icons/ri"
import { FcDislike } from "react-icons/fc"
import { MdOutlineFavoriteBorder } from "react-icons/md"
import { MetaInfo } from "../meta-info"
import { FaRegComment } from "react-icons/fa"
import { ErrorMessage } from "../err-message"
import { hasErrorField } from "../../utils/has-error-field"

type CardProps = {
  avatarUrl: string
  name: string
  authorId: string
  content: string
  commentId?: string
  likesCount?: number
  commentCount?: number
  createdAt?: Date
  id?: string
  cardFor: "comment" | "post" | "current-post"
  likedByUser?: boolean
}

export const Card = ({
  avatarUrl = "",
  name = "",
  authorId = "",
  content = "",
  commentId = "",
  likesCount = 0,
  commentCount = 0,
  createdAt,
  id = "",
  cardFor = "post",
  likedByUser = false,
}: CardProps) => {
  const [likePost] = useLikePostMutation()
  const [unLikePost] = useUnlikePostMutation()
  const [triggerGetAllPosts] = useLazyGetAllPostsQuery()
  const [triggerGetPostById] = useLazyGetPostByIdQuery()
  const [deletePost, deletePostStatus] = useDeletePostMutation()
  const [deleteComment, deleteCommentStatus] = useDeleteCommentMutation()
  const [error, setError] = useState("")
  const navigate = useNavigate()
  const currentUser = useSelector(selectCurrent)

  const refetchPosts = async () => {
    switch (cardFor) {
      case "post":
        await triggerGetAllPosts().unwrap()
        break
      case "comment":
        await triggerGetPostById(id).unwrap()
        break
      case "current-post":
        await triggerGetAllPosts().unwrap()
        break
      default:
        throw new Error("Неверный аргумент CardFor")
    }
  }

  const handleClick = async () => {
    try {
      likedByUser
        ? await unLikePost(id).unwrap()
        : await likePost({ postId: id }).unwrap()

      if (cardFor === "current-post") {
        await triggerGetPostById(id).unwrap()
      }

      if (cardFor === "post") {
        await triggerGetAllPosts().unwrap()
      }
    } catch (error) {
      if (hasErrorField(error)) {
        setError(error.data.error)
      } else {
        setError(error as string)
      }
    }
  }

  const handleDelete = async () => {
    try {
      switch (cardFor) {
        case "post":
          await deletePost(id).unwrap()
          await refetchPosts()
          break
        case "comment":
          await deleteComment(commentId).unwrap()
          await refetchPosts()
          break
        case "current-post":
          await deletePost(id).unwrap()
          navigate("/")
          break
        default:
          throw new Error("Неверный аргумент CardFor")
      }
    } catch (error) {
      if (hasErrorField(error)) {
        setError(error.data.error)
      } else {
        setError(error as string)
      }
    }
  }

  return (
    <NextUiCard className="w-full">
      <CardHeader className="flex w-full flex-row justify-between items-center gap-3 bg-transparent px-4 pt-4">
        <Link to={`/users/${authorId}`} className="min-w-0 flex-1">
          <User
            name={name}
            className="text-small font-semibold leading-none text-default-600"
            avatarUrl={avatarUrl}
            description={createdAt && formatToClientDate(createdAt)}
          />
        </Link>
        {authorId === currentUser?.id && (
          <div className="shrink-0 cursor-pointer" onClick={handleDelete}>
            {deletePostStatus.isLoading || deleteCommentStatus.isLoading ? (
              <Spinner />
            ) : (
              <RiDeleteBinLine />
            )}
          </div>
        )}
      </CardHeader>
      <CardContent className="px-4 py-2">
        <Typography>{content}</Typography>
      </CardContent>
      {cardFor !== "comment" && (
        <CardFooter className="flex gap-5 items-center px-4 pb-4">
          <div onClick={handleClick}>
            <MetaInfo
              count={likesCount}
              Icon={likedByUser ? FcDislike : MdOutlineFavoriteBorder}
            />
          </div>
          <Link to={`/posts/${id}`}>
            <MetaInfo count={commentCount} Icon={FaRegComment} />
          </Link>
          <ErrorMessage error={error} />
        </CardFooter>
      )}
    </NextUiCard>
  )
}
