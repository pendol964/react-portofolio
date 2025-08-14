import { motion } from 'framer-motion'
import { useState } from 'react'
import { Code2, Palette, Zap, Settings2, Brush, Sparkles } from 'lucide-react'

const skills = [
  { id: 1, name: 'React', icon: Code2, color: 'text-sky-500' },
  { id: 2, name: 'TypeScript', icon: Code2, color: 'text-blue-500' },
  { id: 3, name: 'Tailwind', icon: Palette, color: 'text-teal-500' },
  { id: 4, name: 'GSAP', icon: Zap, color: 'text-green-500' },
  { id: 5, name: 'Framer', icon: Settings2, color: 'text-purple-500' },
  { id: 6, name: 'Figma', icon: Brush, color: 'text-red-500' },
]

export default function Skills() {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <section id="skills" className="py-24 px-6">
      <h2 className="text-4xl font-bold mb-10 text-center">Skills</h2>

      <div className="relative w-full overflow-hidden">
        <motion.div
          drag="x"
          dragConstraints={{ left: -400, right: 0 }}
          className="flex space-x-8 cursor-grab"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.id}
              className={`flex flex-col items-center p-6 rounded-xl shadow-lg bg-white dark:bg-gray-800 min-w-[200px] transition-transform ${
                selected === skill.id ? 'scale-110 ring-4 ring-sky-500' : 'hover:scale-105'
              }`}
              onClick={() => setSelected(selected === skill.id ? null : skill.id)}
              whileTap={{ scale: 0.95 }}
            >
              <skill.icon size={48} className={`${skill.color} mb-3`} />
              <span className="font-semibold">{skill.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {selected && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 text-center"
        >
          <p className="text-lg">
            Kamu memilih <strong>{skills.find((s) => s.id === selected)?.name}</strong>!
          </p>
        </motion.div>
      )}
    </section>
  )
}