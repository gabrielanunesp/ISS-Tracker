import { useEffect, useState } from "react";

const curiosities = [
  "A ISS orbita a Terra a cerca de 28.000 km/h.",
  "Ela completa uma volta na Terra a cada 90 minutos.",
  "A ISS é um laboratório espacial em órbita desde 1998.",
  "A estação tem o tamanho de um campo de futebol.",
  "Astronautas na ISS experimentam 16 nasceres e pores do sol por dia.",
];

export default function Curiosities() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % curiosities.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-xl mx-auto p-4 mt-6 bg-blue-900 text-white rounded-lg shadow-lg text-center">
      <h2 className="text-2xl font-semibold mb-2">Curiosidade da ISS</h2>
      <p className="text-lg">{curiosities[index]}</p>
    </div>
  );
}
