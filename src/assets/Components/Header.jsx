import menuIcon from '../images/icon-menu.svg'
import cartIcon from '../images/icon-cart.svg'
import avatar from '../images/image-avatar.png'
import MobileMenu from './MobileMenu'

function Header({
  unit,
  isMenuOpen,
  setIsMenuOpen,
  isCartOpen,
  setIsCartOpen
}) {

  return (
    <header className="flex items-center justify-between px-6 py-4 lg:border-b lg:mx-4">
      <div className="flex items-center gap-4">
        <button className="lg:hidden" onClick={() => setIsMenuOpen(true)}>
          <img src={menuIcon} />
        </button>
        <h1 className="text-2xl font-bold tracking-wider">sneakers</h1>

        {/* Desktop nav */}
        <nav className="hidden lg:flex gap-6 ml-12 text-gray-800">
          {['Collections', 'Men', 'Women', 'About', 'Contact'].map(link => (
            <a key={link} href="#" className="hover:text-black tracking-widest
            text-md font-semibold">
              {link}
            </a>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-6 relative">
        <button onClick={() => setIsCartOpen(!isCartOpen)}>
          <img src={cartIcon} />
          {unit > 0 && (
            <span className="absolute -top-1 right-12 bg-orange-500 text-white text-xs px-2 rounded-full">
              {unit}
            </span>
          )}
        </button>
        <img src={avatar} className="w-8 h-8 rounded-full" />
      </div>

      {isMenuOpen && <MobileMenu close={() => {
        setIsMenuOpen(false);
       
      } } />}
    </header>
  )
}

export default Header
