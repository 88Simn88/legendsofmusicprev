

import { motion } from "framer-motion";

const cards = [
  { id: 1, title: "Song", img: "/img/cardb1.jpg" },
  { id: 2, title: "Legendary Guitar", img: "/img/cardb4.jpg" },
  { id: 3, title: "Legendary Piano", img: "/img/cardb3.png" },
  { id: 4, title: "Guitar", img: "/img/cardb2.jpg" },
   { id: 5, title: "Epic Conducer", img: "/img/cardb5.jpg" },
  { id: 6, title: "Legendary Guitar", img: "/img/cardb8.png" },
  { id: 7, title: "Epic Violin", img: "/img/cardb7.jpg" },
  { id: 8, title: "Legendary Instruments", img: "/img/cardb9.jpg" },
  { id: 9, title: "Epic Drums", img: "/img/cardb10.png" },
   { id: 10, title: "Epic Saxophone", img: "/img/cardb11.png" },
    { id: 11, title: "Song", img: "/img/cardb12.jpg" },
   { id: 12, title: "Collaboration", img: "/img/card1.png" },
];

const Cards = () => {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-white pt-24 pb-10"
      style={{
        backgroundImage: "url('/img/fondo2.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay oscuro para mejor contraste */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-shadow-[0_0_20px_#00f0ff]">
          Explore the NFT Cards
        </h2>

        {/* Grid de cartas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={card.id}
              className="bg-gray-900/60 backdrop-blur-xl rounded-2xl p-4 shadow-lg hover:scale-105 transition-transform hover:shadow-[0_0_20px_#00f0ff]"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
            >
              <img
                src={card.img}
                alt={card.title}
                className="rounded-xl mb-4 w-full"
              />
              <h3 className="text-center font-semibold">{card.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cards;
