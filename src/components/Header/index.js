import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import CartContext from '../../context/CartContext'

import './index.css'

const Header = props => {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  return (
    <CartContext.Consumer>
      {value => {
        const {cartList} = value
        const cartItemsCount = cartList.length

        return (
          <nav className="header-container">
            <Link to="/" style={{textDecoration: 'none'}}>
              <h1 className="logo-heading">Resto Cafe</h1>
            </Link>
            <div className="nav-items-container">
              <p className="my-orders-text">My Orders</p>
              <Link to="/cart">
                <button type="button" className="cart-btn" data-testid="cart">
                  <span className="cart-count">{cartItemsCount}</span>
                </button>
              </Link>
              <button
                type="button"
                className="logout-btn"
                onClick={onClickLogout}
              >
                Logout
              </button>
            </div>
          </nav>
        )
      }}
    </CartContext.Consumer>
  )
}

export default withRouter(Header)
