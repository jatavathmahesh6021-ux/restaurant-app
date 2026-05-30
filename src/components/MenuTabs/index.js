import React from 'react'
import './index.css'

const MenuTabs = ({categories, activeCategoryId, setActiveCategoryId}) => (
  <div className="tabs-container">
    <ul className="tabs-list">
      {categories.map(category => (
        <li key={category.menu_category_id} className="tab-item-container">
          <button
            type="button"
            className={`tab-item ${
              activeCategoryId === category.menu_category_id ? 'active' : ''
            }`}
            onClick={() => setActiveCategoryId(category.menu_category_id)}
          >
            {category.menu_category}
          </button>
        </li>
      ))}
    </ul>
  </div>
)

export default MenuTabs
