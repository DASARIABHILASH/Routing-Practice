import './index.css'
import {Link} from 'react-router-dom'

const Header = () => (
  <div className="div2">
    <div className="div3">
      <div className="div4">
        <img
          className="logo1"
          alt="wave"
          src="https://assets.ccbp.in/frontend/react-js/wave-logo-img.png"
        />
        <h1 className="h2">Wave</h1>
      </div>

      <ul className="ul">
        <li className="li">
          <Link className="h1" to="/">
            Home
          </Link>
        </li>
        <li className="li">
          <Link className="h1" to="/about">
            About
          </Link>
        </li>
        <li className="li">
          <Link className="h1" to="/contact">
            Contact
          </Link>
        </li>
      </ul>
    </div>
  </div>
)
export default Header
