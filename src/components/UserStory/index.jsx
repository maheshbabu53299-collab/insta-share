import './index.css'
import {Link} from 'react-router'

const UserStory = props => {
  const {stories} = props
  const {userName, userId, imgUrl} = stories
  return (
    <li className="stories">
      <img src={imgUrl} className="storyimg" alt="user story" />
      <Link to={`/users/${userId}`}>
        <p className="story-user-name">{userName}</p>
      </Link>
    </li>
  )
}
export default UserStory
