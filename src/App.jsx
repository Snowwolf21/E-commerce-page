import { useState } from 'react'
import './App.css'
import Header from './assets/Components/Header'
import CartModal from './assets/Components/cartModal'
import ProductGallery from './assets/Components/productGallery'
import ProductInfo from './assets/Components/ProductInfo'
import { productImages } from './assets/data/productImages'



   
 
function App() {
  const [unit, setUnit] = useState(0)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [addToCart, setAddToCart] = useState(false)
  const [imageIndex, setImageIndex] = useState(0)
  
  const PRICE = 125
  const totalPrice = unit * PRICE
  const hasItems = unit > 0

  return (
    <div className="min-h-screen bg-slate-100">
      <Header
        unit={unit}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
      />

      <CartModal
        isOpen={isCartOpen}
        unit={unit}
        totalPrice={totalPrice}
        hasItems={hasItems}
        clearCart={() => setUnit(0)}
        addToCart = {addToCart}
      />

      <main className="lg:flex lg:items-center lg:justify-center lg:gap-30 lg:px-15 lg:py-12">
        <ProductGallery
          images={productImages}
          index={imageIndex}
          setIndex={setImageIndex}
        />

        <ProductInfo
          unit={unit}
          setUnit={setUnit}
          setAddToCart={setAddToCart}
        />
      </main>
    </div>
  )
}

export default App


//  Collections
//   Men
//   Women
//   About
//   Contact

//   Sneaker Company

//   Fall Limited Edition Sneakers

//   These low-profile sneakers are your perfect casual wear companion. Featuring a 
//   durable rubber outer sole, they’ll withstand everything the weather can offer.

//   $125.00
//   50%
//   $250.00

//   0
//   Add to cart
  
  // <div class="attribution">
  //   Challenge by <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">Frontend Mentor</a>. 
  //   Coded by <a href="#">Your Name Here</a>.
  // </div>


