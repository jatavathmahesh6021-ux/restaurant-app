import CartContext from '../../context/CartContext'
import './index.css'

const CartItem = props => (
  <CartContext.Consumer>
    {value => {
      const {
        incrementCartItemQuantity,
        decrementCartItemQuantity,
        removeCartItem,
      } = value
      const {cartItemDetails} = props
      const {
        dishId,
        dishName,
        dishImage,
        quantity,
        dishPrice,
        dishCurrency,
      } = cartItemDetails

      const onClickDecrement = () => decrementCartItemQuantity(dishId)
      const onClickIncrement = () => incrementCartItemQuantity(dishId)
      const onRemoveCartItem = () => removeCartItem(dishId)

      return (
        <li className="cart-item">
          <img className="cart-product-image" src={dishImage} alt={dishName} />
          <div className="cart-item-details">
            <h1 className="cart-product-title">{dishName}</h1>
            <p className="cart-total-price">
              {dishCurrency} {dishPrice * quantity}
            </p>
            <div className="cart-quantity-container">
              <button
                type="button"
                className="quantity-controller-btn"
                onClick={onClickDecrement}
              >
                -
              </button>
              <p className="cart-quantity">{quantity}</p>
              <button
                type="button"
                className="quantity-controller-btn"
                onClick={onClickIncrement}
              >
                +
              </button>
            </div>
          </div>
          <button
            className="delete-button"
            type="button"
            onClick={onRemoveCartItem}
          >
            Remove
          </button>
        </li>
      )
    }}
  </CartContext.Consumer>
)

export default CartItem
