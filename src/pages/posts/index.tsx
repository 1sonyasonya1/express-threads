import { useGetAllPostsQuery } from "../../app/services/postsApi"
import { CreatePost } from "../../components/create-post"
import { Card as UserCard } from "../../components/card"

export const Posts = () => {
  const { data } = useGetAllPostsQuery()

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="mb-6 w-full">
        <CreatePost />
      </div>
      {data && data.length > 0
        ? data.map(({
            content,
            author,
            id,
            authorId,
            comments,
            likes,
            likedByUser,
            createdAt,
          }) => (
            <UserCard
              key={id}
              id={id}
              avatarUrl={author.avatarUrl ?? ""}
              content={content}
              name={author.name ?? ""}
              likesCount={likes.length}
              commentCount={comments.length}
              authorId={authorId}
              likedByUser={likedByUser}
              createdAt={createdAt}
              cardFor="post"
            />
          ))
        : null}
    </div>
  )
}
