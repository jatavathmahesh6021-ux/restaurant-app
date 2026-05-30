import {Component} from 'react'
import Header from '../Header'
import DishItem from '../DishItem'
import './index.css'

class Home extends Component {
  state = {
    isLoading: true,
    restaurantData: [],
    activeCategoryId: '',
  }

  componentDidMount() {
    this.fetchRestaurantApi()
  }

  fetchRestaurantApi = async () => {
    const url =
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'
    const response = await fetch(url)
    const data = await response.json()

    const updatedData = data[0].table_menu_list.map(eachMenu => ({
      menuCategory: eachMenu.menu_category,
      menuCategoryId: eachMenu.menu_category_id,
      categoryDishes: eachMenu.category_dishes.map(eachDish => ({
        dishId: eachDish.dish_id,
        dishName: eachDish.dish_name,
        dishPrice: eachDish.dish_price,
        dishImage: eachDish.dish_image,
        dishCurrency: eachDish.dish_currency,
        dishCalories: eachDish.dish_calories,
        dishDescription: eachDish.dish_description,
        dishAvailability: eachDish.dish_Availability,
        addonCat: eachDish.addonCat,
      })),
    }))

    this.setState({
      restaurantData: updatedData,
      activeCategoryId: updatedData[0].menuCategoryId,
      isLoading: false,
    })
  }

  updateActiveCategoryId = id => {
    this.setState({activeCategoryId: id})
  }

  renderTabMenuList = () => {
    const {restaurantData, activeCategoryId} = this.state
    return (
      <ul className="tabs-list-container">
        {restaurantData.map(eachCategory => {
          const isActive = activeCategoryId === eachCategory.menuCategoryId
          return (
            <li key={eachCategory.menuCategoryId} className="tab-item">
              <button
                type="button"
                className={isActive ? 'tab-button active-tab' : 'tab-button'}
                onClick={() =>
                  this.updateActiveCategoryId(eachCategory.menuCategoryId)
                }
              >
                {eachCategory.menuCategory}
              </button>
            </li>
          )
        })}
      </ul>
    )
  }

  renderDishes = () => {
    const {restaurantData, activeCategoryId} = this.state
    const activeCategory = restaurantData.find(
      eachCategory => eachCategory.menuCategoryId === activeCategoryId,
    )

    return (
      <ul className="dishes-list-container">
        {activeCategory.categoryDishes.map(eachDish => (
          <DishItem key={eachDish.dishId} dishDetails={eachDish} />
        ))}
      </ul>
    )
  }

  render() {
    const {isLoading} = this.state
    return isLoading ? (
      <div className="loader-container">
        <div className="loader">Loading...</div>
      </div>
    ) : (
      <div className="home-container">
        <Header />
        {this.renderTabMenuList()}
        {this.renderDishes()}
      </div>
    )
  }
}

export default Home
