import {useState} from 'react'
import CartContext from '../../context/CartContext'
import './index.css'

const DishItem = ({dishDetails}) => {
  const [quantity, setQuantity] = useState(0)

  const {
    dishId,
    dishName,
    dishPrice,
    dishCurrency,
    dishDescription,
    dishImage,
    dishCalories,
    addonCat,
    dishAvailability,
  } = dishDetails

  const onIncrease = () => setQuantity(prev => prev + 1)

  const onDecrease = () => {
    if (quantity > 0) {
      setQuantity(prev => prev - 1)
    }
  }

  return (
    <CartContext.Consumer>
      {value => {
        const {addCartItem} = value

        const onClickAddToCart = () => {
          addCartItem({...dishDetails, quantity, dishId})
        }

        return (
          <li className="dish-item-container">
            <div className="dish-details-container">
              <h1 className="dish-name">{dishName}</h1>
              <p className="dish-currency-price">
                {dishCurrency} {dishPrice}
              </p>
              <p className="dish-description">{dishDescription}</p>

              {dishAvailability ? (
                <div className="controller-container">
                  <button
                    type="button"
                    className="control-btn"
                    onClick={onDecrease}
                  >
                    -
                  </button>
                  <p className="quantity">{quantity}</p>
                  <button
                    type="button"
                    className="control-btn"
                    onClick={onIncrease}
                  >
                    +
                  </button>
                </div>
              ) : (
                <p className="not-available-text">Not available</p>
              )}

              {dishAvailability && quantity > 0 && (
                <button
                  type="button"
                  className="add-to-cart-btn"
                  onClick={onClickAddToCart}
                >
                  ADD TO CART
                </button>
              )}

              {addonCat && addonCat.length > 0 && (
                <p className="customizations-text">Customizations available</p>
              )}
            </div>

            <div className="calories-image-container">
              <p className="dish-calories">{dishCalories} calories</p>
              <img src={dishImage} alt={dishName} className="dish-image" />
            </div>
          </li>
        )
      }}
    </CartContext.Consumer>
  )
}

export default DishItem
