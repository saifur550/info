import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 flex flex-col justify-center items-center text-center p-6"
    >
      <motion.img
        src="/profile1.jpg"  // Replace with your picture
        alt="Saifur Rahman"
        className="w-40 h-40 rounded-full shadow-xl border-4 border-white mb-6"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      />
      <motion.h1
        className="text-4xl md:text-6xl font-bold text-gray-800"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        Hi, I’m <span className="text-blue-600">Md Saifur Rahman</span>
      </motion.h1>
      <p className="mt-4 text-lg md:text-xl text-gray-700">
        Customer Service & Hotel Management Professional
      </p>
      <a
        href="#contact"
        className="btn btn-primary mt-6 shadow-lg hover:scale-105 transition-transform"
      >
        Contact Me
      </a>
    </section>
  );
}
