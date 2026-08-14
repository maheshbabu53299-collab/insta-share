import './index.css'
import PostActions from '../PostActions'
import {Link} from 'react-router'

const Post = props => {
  const {details} = props
  const {
    id,
    userName,
    profilePic,
    postDetails,
    userId,
    createdAt,
    likesCount,
    comments,
  } = details
  console.log(comments)
  return (
    <li className="posts-con">
      <Link to={`/users/${userId}`} className="anchortags-posts">
        <div className="posts-user">
          <img
            className="posts-profile"
            src={profilePic}
            alt="post author profile"
          />
          <h4>{userName}</h4>
        </div>
      </Link>
      <img
        className="posts-details-img"
        alt="post"
        src={postDetails.image_url}
      />
      <div className="posts-text-con">
        <PostActions postId={id} likesCount={likesCount} />
        <p>{postDetails.caption}</p>
        <ul>
          {comments.map(item => (
            <li className="comments-list-li" key={item.user_id}>
              <span className="bold-text-posts">{item.user_name} </span>
              <p>{item.comment}</p>
            </li>
          ))}
        </ul>
        <p className="light-text-posts">{createdAt}</p>
      </div>
    </li>
  )
}
export default Post
