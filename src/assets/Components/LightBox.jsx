import { motion, AnimatePresence } from 'framer-motion'
import closeIcon from '../images/icon-close.svg'

function Lightbox({ isOpen, images, index, setIndex, onClose }) {
  if (!isOpen) return null

  const next = () =>
    setIndex((i) => (i + 1) % images.length)

  const prev = () =>
    setIndex((i) => (i - 1 + images.length) % images.length)

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="w-112.5"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.8 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            aria-label="Close image viewer"
            onClick={onClose}
            className="mb-4 ml-auto block brightness-150"
          >
            <img src={closeIcon} />
          </button>

          <img
            src={images[index].img}
            className="rounded-lg"
            alt="Product preview"
          />

          <div className="flex gap-4 mt-6 justify-center">
            {images.map((img, i) => (
              <button
                key={img.id}
                onClick={() => setIndex(i)}
                aria-label={`View image ${i + 1}`}
              >
                <img
                  src={img.thumb}
                  className={`w-20 rounded ${
                    i === index
                      ? 'ring-3 ring-orange-500 opacity-70'
                      : ''
                  }`}
                />
              </button>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default Lightbox
