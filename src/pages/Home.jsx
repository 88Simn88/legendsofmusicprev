// src/App.jsx
import "../App.css"
import { motion } from "framer-motion";

const App = () => {

const phases = [
  { title: "Phase 1", text: "Card design and initial community building." },
  { title: "Phase 2", text: "Alpha release and marketplace integration." },
  { title: "Phase 3", text: "Beta release and seasonal NFT drops." },
];

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      {/* Hero Section */}
      <header
        className="flex flex-col items-center justify-center text-center py-32 px-6 bg-cover bg-center relative"
        style={{ backgroundImage: "url('./img/fondo1.jpg')" }} // 👉 put hero-bg.jpg in public/
      >
        <div className="absolute inset-0 bg-black/50"></div>
      <motion.div
  className="relative z-10 w-full flex flex-col items-center text-center"
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
>
  {/* Imagen del título */}
  <img
    src="./img/titlesf.png"
    className="h-58 mb-6"
    alt="Legends of Music"
  />

  {/* Texto descriptivo */}
  <p className="text-lg md:text-2xl text-gray-200 mb-8 max-w-xl">
   Music NFT game on Immutable X. Collect, play, and become a musical legend.
  </p>

  {/* Botón */}
  <motion.a
    href="#join"
    className="bg-indigo-600 hover:bg-indigo-700 px-8 py-4 text-lg rounded-2xl shadow-lg inline-block mb-8 transition-transform transform hover:scale-101 hover:shadow-[0_0_20px_#00f0ff]"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    Join the Community
  </motion.a>

  {/* Logo centrado debajo */}
  <div className="mt-8 flex justify-center items-center">
    <div className="h-20 w-20 md:w-20 md:h-20 rounded-full overflow-hidden">
      <img
        src="./img/logo2.png" 
        alt="Project Logo"
        className="h-full w-full object-cover"
      />
    </div>
  </div>
</motion.div>

      </header>

      {/* Features Section */}
      <section className="grid md:grid-cols-3 gap-6 px-8 md:px-20 py-16">
        {[
          {
            title: "Musical NFTs",
            text: "Collect legendary instruments and unique NFT cards with real value on Immutable X",
            img: "./img/card1.png"
          },
          {
            title: "Play & Progress",
            text: "Level up, earn rewards, and unlock epic music as you advance, all secured on Immutable X",
            img: "./img/card2a.jpg"
          },
          {
            title: "Blockchain Power",
            text: "Built on Immutable X blockchain technology to ensure security, zero gas fees, and true ownership.",
            img: "./img/card3.jpg"
          },
        ].map((feature, i) => (
          <motion.div
            key={i}
            className="group relative bg-gray-800/60 backdrop-blur-xl rounded-2xl p-6 text-center cursor-pointer opacity-0 transition-transform transform hover:scale-101 hover:shadow-[0_0_20px_#00f0ff]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-400 pb-4">{feature.text}</p>
            <img src={feature.img} alt="" />
          </motion.div>
        ))}
      </section>

      {/* Roadmap Section */}

      <motion.section
        className="relative text-center py-20 px-8 md:px-20"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
 <div className="absolute top-0 left-0 w-full h-1 neon-line z-10"></div>
        
      
      <h2 className="text-3xl md:text-4xl font-bold mb-16 text-shadow-[0_0_20px_#00f0ff]">Roadmap</h2>

      <div className="relative flex justify-between items-center">
        {/* Línea punteada */}
        <div className="absolute inset-0 flex items-center md:pt-8">
          <div className="w-full border-t-2 border-dashed border-gray-600/50"></div>
        </div>

        {phases.map((phase, i) => (
          <motion.div
            key={i}
            className="relative z-10 flex flex-col items-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.3 }}
            viewport={{ once: true }}
          >
            {/* Punto animado */}
            <motion.div
              className="w-6 h-6 bg-indigo-600 rounded-full border-4 border-gray-900 mb-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.3 }}
            ></motion.div>

            {/* Texto */}
            <h3 className="text-xl font-semibold mb-2 mb-8">{phase.title}</h3>
            <p className="text-gray-300 max-w-xs">{phase.text}</p>
          </motion.div>
        ))}
      </div>
    
    <div className="absolute bottom-0 left-0 w-full h-1 neon-line"></div>

      </motion.section>

     
    </div>
  );
}

export default App