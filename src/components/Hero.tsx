import { motion } from 'framer-motion'

const runningText = [
  'React Developer',
  'UI/UX Designer',
  'Tailwindcss',
  'Frontend ',
  'GSAP & Framer Motion',
]


export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center px-6 pt-24">
      <h1 className="text-5xl md:text-7xl font-extrabold">
        Hi, I’m <span className="text-sky-500">M.Fausta Riski Lavandi</span>
      </h1>

      {/* Animasi teks berjalan */}
      <div className="mt-6 w-full max-w-2xl overflow-hidden">
        <motion.div
          className="flex space-x-12 whitespace-nowrap text-xl md:text-2xl text-slate-600 dark:text-slate-300"
          animate={{ x: ['100%', '-100%'] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 12,
              ease: 'linear',
            },
          }}
        >
          {runningText.map((text, idx) => (
            <span key={idx} className="inline-block min-w-max">
              {text}
            </span>
          ))}
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="flex justify-center"
      >
        <img
          src="assets/images/groom_927999.png"
          alt="Developer Avatar"
          className="w-64 h-64 object-contain drop-shadow-2x1"
        />
      </motion.div>

      <div className="mt-8 space-x-4">
        <a href="#contact" className="px-8 py-3 bg-sky-500 text-white rounded-lg shadow hover:bg-sky-600 transition">
          Hire Me
        </a>
        <a href="/cv.pdf" download className="px-8 py-3 border border-sky-500 text-sky-500 rounded-lg hover:bg-sky-500 hover:text-white transition">
          Download CV
        </a>
      </div>
    </section>
  )
}