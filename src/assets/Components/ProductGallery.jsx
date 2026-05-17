import { useEffect, useState } from 'react'
import prev from '../images/icon-previous.svg'
import next from '../images/icon-next.svg'
import LightBox from './LightBox'

function ProductGallery({ images, index, setIndex }) {
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const nextImage = () =>
    setIndex((i) => (i + 1) % images.length)

  const prevImage = () =>
    setIndex((i) => (i - 1 + images.length) % images.length)

  // Keyboard support
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight') nextImage()
      if (e.key === 'ArrowLeft') prevImage()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <div className="lg:w-1/3">
      <div
        className="h-72 lg:h-96 bg-cover bg-center rounded-lg relative 
        flex items-center justify-center gap-45 lg:gap-65 cursor-pointer"
        style={{ backgroundImage: `url(${images[index].img})` }}
       
      >
        <button onClick={prevImage} className="slider-btn left-8 bg-amber-50 w-14 h-14 lg:h-10 lg:w-10
         rounded-full flex items-center justify-center cursor-pointer">
          <img src={prev} className='w-4 h-4' />
        </button>
        <button onClick={nextImage} className="slider-btn right-8 bg-amber-50  w-14 h-14 lg:w-10 lg:h-10 
        rounded-full flex items-center justify-center cursor-pointer">
          <img src={next} className='w-4 h-4' />
        </button>
      </div>

      {/* Desktop thumbnails */}
      <div className="hidden lg:flex gap-4 mt-6">
        {images.map((img, i) => (
           <button
            key={img.id}
            onClick={() => setIndex(i)}
             onDoubleClick={()=> setLightboxOpen(true)}
            aria-label={`View image ${i + 1}`}
            className={`rounded-lg overflow-hidden border-3
              ${i === index ? 'border-orange-500 opacity-70' : 'border-transparent'}
            `}
          >
            <img src={img.thumb} className="w-20 h-20" alt="" />
          </button>
        ))}
      </div>
      
       {/* Lightbox modal */}
      <LightBox
        isOpen={lightboxOpen}
        images={images}
        index={index}
        setIndex={setIndex}
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  )
}

export default ProductGallery
