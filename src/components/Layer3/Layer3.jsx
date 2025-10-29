import React, { useEffect, useState } from 'react'
import './Layer3.css'

const Layer3 = () => {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [totalProducts,setTotalProducts] = useState(0);
  const [options, setOptions] = useState('RECOMMENDED')
  const menuOptions = ["RECOMMENDED", "NEWESTFIRST", "POPULAR", "PRICE : HIGH TO LOW", "PRICE: LOW TO HIGH"]

  const [showFilter, setShowFilter] = useState(false)
  const [selectedCategories, setSelectedCategories] = useState([])

  
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const resp = await fetch("https://fakestoreapi.com/products")
        const data = await resp.json()
        setProducts(data)
        setTotalProducts(data.length)
        setFilteredProducts(data)
      } catch (err) {
        console.error("Error occurred", err)
      }
    }

    fetchProducts()
  }, [])

  
  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    )
  }

  
  useEffect(() => {
    let result = [...products]

    
    if (selectedCategories.length > 0) {
      result = result.filter((item) =>
        selectedCategories.some((sel) =>
          item.category.toLowerCase().includes(sel.toLowerCase())
        )
      )
    }

    
    switch (options) {
      case "PRICE : HIGH TO LOW":
        result.sort((a, b) => b.price - a.price)
        break
      case "PRICE: LOW TO HIGH":
        result.sort((a, b) => a.price - b.price)
        break
      case "NEWESTFIRST":
        result.sort((a, b) => b.id - a.id)
        break
      case "POPULAR":
        result.sort((a, b) => b.rating.rate - a.rating.rate)
        break
      default:
        result.sort((a, b) => a.id - b.id) 
    }

    setFilteredProducts(result)
  }, [selectedCategories, options, products])

  const handleSelectChange = (e) => {
    setOptions(e.target.value)
  }

  return (
    <div>
    
      <div className="filter-section">

        
        <p className="filter-toggler" onClick={() => setShowFilter((prev) => !prev)}>
          {showFilter ? "HIDE FILTER" : "SHOW FILTER"}

          <span style={{margin: "10px", fontWeight:'bold'}}>{totalProducts} ITEMS</span>
        </p>

        <div className="dropdown">
          <select value={options} onChange={handleSelectChange}>
            {menuOptions.map((opt, id) => (
              <option key={id} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      </div>

      
      {showFilter && (
        <div className="filter-sidebar">
          <label>
            <input
              type="checkbox"
              checked={selectedCategories.includes("men")}
              onChange={() => handleCategoryChange("men")}
            /> Men
          </label>
          <label>
            <input
              type="checkbox"
              checked={selectedCategories.includes("women")}
              onChange={() => handleCategoryChange("women")}
            /> Women
          </label>
          <label>
            <input
              type="checkbox"
              checked={selectedCategories.includes("jewelery")}
              onChange={() => handleCategoryChange("jewelery")}
            /> Jewellery
          </label>
          <label>
            <input
              type="checkbox"
              checked={selectedCategories.includes("electronics")}
              onChange={() => handleCategoryChange("electronics")}
            /> Electronics
          </label>
        </div>
      )}

      
      <div className={`container ${showFilter ? "with-filter" : "no-filter"}`}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map(({ id, title, image, price, category, rating }) => (
            <div key={id} className="allProducts">
              <img src={image} alt={title} />
              <h2>{title.slice(0, 15)}...</h2>
              <p className="category">{category}</p>
              <p className="price">${price}</p>
              <p className="rating">stars {rating?.rate || 0}</p>
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center", gridColumn: "1 / -1" }}>No products found</p>
        )}
      </div>
    </div>
  )
}

export default Layer3
