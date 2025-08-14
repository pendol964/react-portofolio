import { motion } from 'framer-motion'

interface Props {
  darkMode: boolean
  setDarkMode: (val: boolean) => void
}

export default function Navbar({ darkMode, setDarkMode }: Props) {
  const links = ['Home', 'About', 'Skills', 'Projects', 'Contact']
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full z-50 bg-white/70 dark:bg-gray-900/70 backdrop-blur shadow"
    >
      <nav className="flex items-center justify-between max-w-7xl mx-auto px-6 py-4">
        <span className="text-2xl font-bold text-sky-600">M.fausta Riski lavandi</span>
        <ul className="hidden md:flex space-x-6">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} className="hover:text-sky-600 transition">
                {l}
              </a>
            </li>
          ))}
        </ul>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </nav>
    </motion.header>
  )
}