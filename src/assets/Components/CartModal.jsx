import thumb from '../images/image-product-1-thumbnail.jpg'
import deleteIcon from '../images/icon-delete.svg'

function CartModal({ isOpen, unit, totalPrice, hasItems, clearCart, addToCart }) {
  if (!isOpen) return null

  return (
    <div className="absolute right-9 top-25 bg-white w-76 h-65 rounded-lg shadow-lg z-30
    lg:w-85 lg:h-50">
      <h2 className="border-b border-gray-400 p-4 font-bold text-left text-lg tracking-widest">Cart</h2>

      <div className="p-4 flex flex-col">
        {!hasItems || !addToCart ? (
          <p className="text-center text-gray-500 mt-10 
          tracking-widest text-md font-bold">
            Your cart is empty.
          </p>
        ) : (addToCart) && (
          <>
            <div className="flex  items-center gap-4">
              <img src={thumb} className="w-12 rounded" />
              <div className="flex-1 font-medium lg:text-md tracking-wide text-gray-600">
                Fall Limited Edition Sneakers
                <p className="text-gray-600">
                  $125.00 x {unit}
                  <strong className="ml-2 text-lg">${totalPrice.toFixed(2)}</strong>
                </p>
              </div>
              <button onClick={clearCart}>
                <img src={deleteIcon} />
              </button>
            </div>

            <button className="bg-orange-500 text-md 
            text-white w-3/4 mt-4 mx-auto py-2 rounded-lg font-bold">
              Checkout
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default CartModal
