import { useEffect, useState } from "react";
import { api } from "../services/api";
import { CarCard } from "../components/CarCard";
import type { Car } from "../types";

export default function Showroom() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api<Car[]>("/cars/public")
      .then((data) => setCars(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="info">Carregando vitrine...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section>
      <h1>Vitrine de Carros à Venda</h1>
      {cars.length === 0 && (
        <p className="info">Nenhum veículo anunciado no momento.</p>
      )}
      <div className="car-list">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} showOwner />
        ))}
      </div>
    </section>
  );
}