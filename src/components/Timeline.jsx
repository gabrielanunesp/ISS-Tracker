import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef } from "react";

const events = [
  { date: "1998", title: "Lançamento da ISS", description: "A Estação Espacial Internacional foi lançada em 1998." },
  { date: "2000", title: "Primeira tripulação", description: "Chegou a primeira tripulação para morar na ISS." },
  { date: "2011", title: "Robô Canadarm2", description: "Instalação do braço robótico Canadarm2." },
  { date: "2020", title: "Experimentos científicos", description: "Diversos experimentos científicos começaram a ser realizados." },
  { date: "2024", title: "Futuro da ISS", description: "Planejamento para expansão e uso comercial." },
];

export default function Timeline() {
  const controls = useAnimation();
  const ref = useRef(null);

  // Detecta quando o componente aparece na viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          controls.start("visible");
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [controls]);

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.3, duration: 0.6 },
    }),
  };

  return (
    <section ref={ref} className="max-w-4xl mx-auto p-4 my-8">
      <h2 className="text-3xl font-orbitron text-center mb-8 text-purple-500">Linha do Tempo da ISS</h2>
      <div className="relative border-l-4 border-purple-500 dark:border-purple-400 ml-4">
        {events.map((event, index) => (
          <motion.div
            key={event.date}
            custom={index}
            initial="hidden"
            animate={controls}
            variants={variants}
            className="mb-10 ml-6"
          >
            <span className="absolute -left-5 top-1 w-10 h-10 bg-purple-500 rounded-full border-4 border-white dark:border-gray-900 dark:bg-purple-400"></span>
            <time className="text-lg font-bold font-orbitron text-purple-700 dark:text-purple-300">{event.date}</time>
            <h3 className="text-xl font-semibold mt-1">{event.title}</h3>
            <p className="mt-2 text-gray-700 dark:text-gray-300">{event.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
