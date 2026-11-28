import type { Car } from "../types";

interface CarCardProps {
  car: Car;
  showOwner?: boolean;
  onEdit?: (car: Car) => void;
  onToggleSale?: (car: Car) => void;
  onDelete?: (id: number) => void;
}

export function CarCard({
  car,
  showOwner = false,
  onEdit,
  onToggleSale,
  onDelete,
}: CarCardProps) {
  const formattedPrice = car.price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <article className="card">
      <div className="card-header">
        <h2>
          {car.brand} {car.model} ({car.year})
        </h2>
        <span className={car.forSale ? "badge on" : "badge"}>
          {car.forSale ? "À venda" : "Na garagem"}
        </span>
      </div>

      <p className="price">{formattedPrice}</p>

      {showOwner && (
        <small>Proprietário: {car.owner?.name ?? "Não informado"}</small>
      )}

      {(onEdit || onToggleSale || onDelete) && (
        <div className="actions">
          {onEdit && <button onClick={() => onEdit(car)}>Editar</button>}
          {onToggleSale && (
            <button className="secondary" onClick={() => onToggleSale(car)}>
              {car.forSale ? "Retirar anúncio" : "Anunciar"}
            </button>
          )}
          {onDelete && (
            <button className="danger" onClick={() => onDelete(car.id)}>
              Remover
            </button>
          )}
        </div>
      )}
    </article>
  );
}