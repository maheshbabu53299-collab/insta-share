import './index.css'

import {FaSearch} from 'react-icons/fa'
import {Link} from 'react-router'
import Cookie from 'js-cookie'
import {useNavigate} from 'react-router'
import {useState} from 'react'
import {TiDelete} from 'react-icons/ti'

const Header = props => {
  const {onSearchPosts} = props

  const [searchInput, setSearchInput] = useState('')
  const [menucard, setMenuCard] = useState(false)
  const [menusearch, setMenuSearch] = useState(false)

  const navigate = useNavigate()
  const logoutApp = () => {
    Cookie.remove('jwt_token')
    navigate('/login', {replace: true})
  }
  const onSearch = () => onSearchPosts(searchInput)
  const expandSearch = () => {
    setMenuSearch(prev => !prev)
  }
  const hideList = () => setMenuCard(false)
  const expandList = () => {
    setMenuCard(true)
    return
  }

  const renderMobileView = () => (
    <>
      <section className="header">
        <div className="header-logo">
          <Link to="/">
            <img
              src="https://res.cloudinary.com/danbzhmg7/image/upload/v1785905009/logo_gtr4id.png"
              alt="website logo"
              className="logo"
            />
          </Link>
          <h3>Insta Share</h3>
        </div>
        <div>
          <button className="three-lines" onClick={expandList}>
            ☰
          </button>
        </div>
      </section>

      <section>
        {menucard && (
          <ul className="header-lists">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li onClick={expandSearch}>Search</li>
            <li>
              <Link to="/my-profile">Profile</Link>
            </li>
            <li>
              <button className="logout" onClick={logoutApp}>
                Logout
              </button>
            </li>
            <li onClick={hideList} className="hide-list">
              <TiDelete />
            </li>
          </ul>
        )}
      </section>
      {menusearch && (
        <div className="search-icon">
          <input
            type="search"
            className="input"
            placeholder="Search Caption"
            value={searchInput}
            onChange={event => setSearchInput(event.target.value)}
          />
          <button
            type="button"
            className="search"
            data-testid="searchIcon"
            onClick={onSearch}
          >
            <FaSearch />
          </button>
        </div>
      )}
    </>
  )

  const renderDesktopView = () => (
    <section className="header">
      <div className="header-logo">
        <Link to="/">
          <img
            src="https://res.cloudinary.com/danbzhmg7/image/upload/v1785905009/logo_gtr4id.png"
            alt="website logo"
            className="logo"
          />
        </Link>
        <h3>Insta Share</h3>
      </div>
      <div className="lists">
        <div className="search-icon">
          <input
            type="search"
            className="input"
            placeholder="Search Caption"
            value={searchInput}
            onChange={event => setSearchInput(event.target.value)}
          />
          <button
            type="button"
            className="search"
            data-testid="searchIcon"
            onClick={onSearch}
          >
            <FaSearch />
          </button>
        </div>
        <ul className="lists">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/my-profile">Profile</Link>
          </li>
          <li>
            <button className="logout" onClick={logoutApp}>
              Logout
            </button>
          </li>
        </ul>
      </div>
    </section>
  )

  return (
    <>
      <section className="desktop-header">{renderDesktopView()}</section>

      <section className="mobile-header">{renderMobileView()}</section>
    </>
  )
}
export default Header
