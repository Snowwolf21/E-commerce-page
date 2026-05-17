function ProductInfo({ unit, setUnit, setAddToCart}) {
  return (
    <section className="p-6 lg:w-1/3">
      <h2 className="uppercase text-orange-500 font-bold tracking-widest">
        Sneaker Company
      </h2>

      <h1 className="text-3xl font-bold my-4">
        Fall Limited Edition Sneakers
      </h1>

      <p className="text-gray-500">
          These low-profile sneakers are your perfect casual wear companion. Featuring a 
   durable rubber outer sole, they’ll withstand everything the weather can offer.
      </p>

      <div className="flex justify-between items-center my-8">
        <div className="flex items-center gap-4">
          <span className="text-2xl font-bold">$125.00</span>
          <span className="bg-orange-100 text-orange-500 px-2 
          rounded font-bold tracking-wider">
            50%
          </span>
        </div>
        <span className="line-through text-gray-400">$250.00</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex items-center justify-between bg-slate-100 p-4 rounded lg:w-1/2">
          <button onClick={() => setUnit(Math.max(0, unit - 1))}
            className="text-3xl text-orange-400 font-bold cursor-pointer">-</button>
          <span className="font-semibold text-xl">{unit}</span>
          <button onClick={() => setUnit(unit + 1)}
            className="text-3xl text-orange-400 font-bold cursor-pointer">+</button>
        </div>

        <button
          onClick={() => setAddToCart(true)}
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 
          rounded lg:w-1/2 flex justify-center items-center gap-2 shadow-lg cursor-pointer"
        >
          Add to cart
        </button>
      </div>
    </section>
  )
}

export default ProductInfo
