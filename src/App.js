import {Component} from 'react'
import './App.css'

class App extends Component {
  state = {
    isLoading: true,
    restaurantName: '',
    menuList: [],
    activeCategoryId: '',
    cartData: {}, // This will store quantities like { "100001": 2 }
  }

  componentDidMount() {
    this.fetchRestaurantApi()
  }

  fetchRestaurantApi = async () => {
    const url =
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'
    const response = await fetch(url)
    const data = await response.json()
    const restaurantInfo = data[0]

    this.setState({
      restaurantName: restaurantInfo.restaurant_name,
      menuList: restaurantInfo.table_menu_list,
      activeCategoryId: restaurantInfo.table_menu_list[0].menu_category_id,
      isLoading: false,
    })
  }

  onUpdateActiveCategory = id => {
    this.setState({activeCategoryId: id})
  }

  onIncrementQuantity = dishId => {
    this.setState(prevState => {
      const currentQuantity = prevState.cartData[dishId] || 0
      return {
        cartData: {...prevState.cartData, [dishId]: currentQuantity + 1},
      }
    })
  }

  onDecrementQuantity = dishId => {
    this.setState(prevState => {
      const currentQuantity = prevState.cartData[dishId] || 0
      if (currentQuantity > 0) {
        return {
          cartData: {...prevState.cartData, [dishId]: currentQuantity - 1},
        }
      }
      return null
    })
  }

  getCartCount = () => {
    const {cartData} = this.state
    // Sums up all the quantities in the cart
    return Object.values(cartData).reduce((acc, curr) => acc + curr, 0)
  }

  render() {
    const {
      isLoading,
      restaurantName,
      menuList,
      activeCategoryId,
      cartData,
    } = this.state

    if (isLoading) {
      return (
        <div className="loader-container">
          <p>Loading...</p>
        </div>
      )
    }

    const activeCategory = menuList.find(
      category => category.menu_category_id === activeCategoryId,
    )
    const dishes = activeCategory ? activeCategory.category_dishes : []

    return (
      <div className="app-container">
        {/* HEADER (Tests 2, 3, 31, 32) */}
        <header className="header-container">
          <h1 className="restaurant-name">{restaurantName}</h1>
          <div className="cart-container">
            <p className="my-orders-text">My Orders</p>
            <div className="cart-icon-container">
              <span className="cart-count">{this.getCartCount()}</span>
            </div>
          </div>
        </header>

        {/* MENU TABS (Tests 4, 33) */}
        <ul className="tabs-container">
          {menuList.map(category => (
            <li key={category.menu_category_id}>
              <button
                type="button"
                className={`tab-btn ${
                  activeCategoryId === category.menu_category_id
                    ? 'active-tab'
                    : ''
                }`}
                onClick={() =>
                  this.onUpdateActiveCategory(category.menu_category_id)
                }
              >
                {category.menu_category}
              </button>
            </li>
          ))}
        </ul>

        {/* DISHES LIST (Tests 5 through 30) */}
        <ul className="dishes-container">
          {dishes.map(dish => {
            const quantity = cartData[dish.dish_id] || 0

            return (
              <li key={dish.dish_id} className="dish-item">
                <div className="dish-details">
                  <h1 className="dish-name">{dish.dish_name}</h1>
                  <p className="dish-price">
                    {dish.dish_currency} {dish.dish_price}
                  </p>
                  <p className="dish-description">{dish.dish_description}</p>

                  {/* Test 25, 26, 27: Availability check */}
                  {dish.dish_Availability ? (
                    <div className="quantity-controls">
                      <button
                        type="button"
                        className="control-btn"
                        onClick={() => this.onDecrementQuantity(dish.dish_id)}
                      >
                        -
                      </button>
                      <p className="quantity-text">{quantity}</p>
                      <button
                        type="button"
                        className="control-btn"
                        onClick={() => this.onIncrementQuantity(dish.dish_id)}
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <p className="not-available-text">Not available</p>
                  )}

                  {/* Test 23, 24: Customizations check */}
                  {dish.addonCat && dish.addonCat.length > 0 && (
                    <p className="customizations-text">
                      Customizations available
                    </p>
                  )}
                </div>

                <div className="dish-calories-image">
                  <p className="dish-calories">{dish.dish_calories} calories</p>
                  <img
                    src={dish.dish_image}
                    alt={dish.dish_name}
                    className="dish-image"
                  />
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    )
  }
}

export default App
