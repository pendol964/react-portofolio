import { motion } from "framer-motion";

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-slate-900 text-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Projects</h2>

        {/* Proyek 1 */}
        <motion.div
          className="bg-slate-800 rounded-lg shadow-xl p-6 mb-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src="assets/images/projeckabsensidigital.png"
            alt="Absensi Digital"
            className="w-full h-48 object-cover rounded-md mb-4"
          />
          <h3 className="text-xl font-semibold mb-2">Absensi Digital</h3>
          <p className="text-sm text-gray-300 mb-4">html + css + js</p>
          <div className="flex gap-4">
            <a href="#" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Demo</a>
            <a href="#" className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600">GitHub</a>
          </div>
        </motion.div>

        {/* Proyek 2 */}
        <motion.div
          className="bg-slate-800 rounded-lg shadow-xl p-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src="assets/images/projeckkulinernusantara.png"
            alt="Kuliner Nusantara"
            className="w-full h-48 object-cover rounded-md mb-4"
          />
          <h3 className="text-xl font-semibold mb-2">Kuliner Nusantara</h3>
          <p className="text-sm text-gray-300 mb-4">html + css +js </p>
          <div className="flex gap-4">
            <a href="#" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Demo</a>
            <a href="#" className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600">GitHub</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}