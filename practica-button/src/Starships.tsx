import { useState, useEffect } from "react";
import StarshipCard from "./Starshipcard";

type Starship = {
  name: string;
  model: string;
  manufacturer: string;
};

export default function Starships() {
  const [starships, setStarships] = useState<Starship[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://swapi.dev/api/starships/")
      .then((res) => {
        if (!res.ok) throw new Error("Error al cargar las naves");
        return res.json();
      })
      .then((data) => setStarships(data.results))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Cargando naves...</p>;
  if (error) return <p>Error: {error}</p>; // early return si ocurre un error

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {starships.map((ship) => (
        <StarshipCard
          key={ship.name}
          name={ship.name}
          model={ship.model}
          manufacturer={ship.manufacturer}
        />
      ))}
    </div>
  );
}
