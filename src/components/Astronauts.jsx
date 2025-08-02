import { useEffect, useState } from "react";

const astronautCountryMap = {
  "Chris Cassidy": "US",
  "Anatoly Ivanishin": "RU",
  "Ivan Vagner": "RU",
  "Jessica Meir": "US",
  "Oleg Novitskiy": "RU",
  "Pyotr Dubrov": "RU",
  // Adicione aqui outros nomes que aparecerem no seu JSON da API
};

function countryCodeToEmoji(countryCode) {
  if (!countryCode) return "🏳️"; // bandeira branca se não tiver código
  return countryCode
    .toUpperCase()
    .replace(/./g, char =>
      String.fromCodePoint(127397 + char.charCodeAt())
    );
}

export default function Astronauts() {
  const [astronauts, setAstronauts] = useState([]);

  useEffect(() => {
    async function fetchAstronauts() {
      try {
        const res = await fetch("/astros.json");  // seu proxy local pra evitar CORS
        const data = await res.json();
        const issAstronauts = data.people.filter(p => p.craft === "ISS");
        setAstronauts(issAstronauts);
      } catch (error) {
        console.error("Erro ao buscar astronautas:", error);
      }
    }

    fetchAstronauts();
    const interval = setInterval(fetchAstronauts, 120000); // atualiza a cada 2 min
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-xl mx-auto mt-8 p-4 bg-gray-800 text-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-semibold mb-4 text-center">Astronautas a bordo da ISS</h2>
      {astronauts.length === 0 ? (
        <p className="text-center">Carregando...</p>
      ) : (
        <ul className="list-disc list-inside space-y-2">
          {astronauts.map(({ name }) => {
            const country = astronautCountryMap[name];
            const flag = countryCodeToEmoji(country);
            return (
              <li key={name} className="text-lg flex items-center gap-2">
                <span>{flag}</span> {name}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
