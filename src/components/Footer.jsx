import { motion } from "framer-motion";
import "../App.css"

const Footer = () => {

    return (
        <div 
        className="bg-black relative"
        >
         {/* CTA Final */}
      <motion.section
        id="join"
        className="text-center py-16 bg-indigo-600 flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-shadow-[0_0_20px_#00f0ff]">
          Join our Community
        </h2>
        <p className="mb-8 text-lg max-w-xl mx-auto text-white">
          Be among the first to discover the future of music NFT gaming on the
          blockchain.
        </p>
          <div className="mb-8 w-full flex justify-center items-center">
  <div className="h-20 w-20 md:w-20 md:h-20 rounded-full overflow-hidden">
    <img
      src="./img/logo2.png" 
      alt="Project Logo"
      className="h-full w-full object-cover"
    />
  </div>
</div>
        <motion.a
          href="https://discord.gg/"
          target="_blank"
          rel="noreferrer"
          className="bg-white text-indigo-600 hover:bg-gray-200 px-8 py-4 text-lg rounded-2xl inline-block"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Join Discord
        </motion.a>
      </motion.section>
   
   {/* Linea de neon*/}
      <div className="absolute bottom-0 left-0 w-full h-1 neon-line z-10"></div>

      {/* Footer */}
      <footer className="text-center text-gray-500 py-8 bg-black text-sm relative z-20 ">
        © 2025 Legends of Music. All rights reserved.
      </footer>
        </div>
    )
}

export default Footer