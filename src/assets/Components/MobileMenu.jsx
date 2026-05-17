import closeIcon from '../images/icon-close.svg'

function MobileMenu({ close}) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 shadow-lg flex lg:hidden">
      <aside className="bg-white w-3/4 h-full p-8  text-left">
        <button onClick={close} className='w-5 h-5 mt-4'>
          <img src={closeIcon} className='w-full h-full' />
        </button>

        <ul className="mt-8 space-y-4 font-bold text-center text-xl">
          {['Collections', 'Men', 'Women', 'About', 'Contact'].map(link => (
            <li key={link}
            className='tracking-widest'>{link}</li>
          ))}
        </ul>
      </aside>
    </div>
  )
}

export default MobileMenu
