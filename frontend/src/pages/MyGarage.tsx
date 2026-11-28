import { useEffect, useState, type FormEvent } from "react";
import { api } from "../services/api";
import { CarCard } from "../components/CarCard";
import type { Car } from "../types";

export default function MyGarage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [price, setPrice] = useState("");
  const [forSale, setForSale] = useState(false);


  const [editingId, setEditingId] = useState<number | null>(null);
  const [editBrand, setEditBrand] = useState("");
  const [editModel, setEditModel] = useState("");
  const [editYear, setEditYear] = useState("");
  const [editPrice, setEditPrice] = useState("");

  async function loadCars() {
    setLoading(true);
    try {
      const data = await api<Car[]>("/cars");
      setCars(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCars();
  }, []);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      await api("/cars", {
        method: "POST",
        body: JSON.stringify({
          brand,
          model,
          year: Number(year),
          price: Number(price),
          forSale,
        }),
      });

      setBrand("");
      setModel("");
      setYear("");
      setPrice("");
      setForSale(false);
      setSuccess("Veículo adicionado à garagem!");
      await loadCars();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  function startEdit(car: Car) {
    setEditingId(car.id);
    setEditBrand(car.brand);
    setEditModel(car.model);
    setEditYear(String(car.year));
    setEditPrice(String(car.price));
    setError("");
    setSuccess("");
  }

  async function handleSave(id: number) {
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      await api(`/cars/${id}`, {
        method: "PATCH",
        body: JSON.stringify({
          brand: editBrand,
          model: editModel,
          year: Number(editYear),
          price: Number(editPrice),
        }),
      });

      setEditingId(null);
      setSuccess("Dados do veículo atualizados!");
      await loadCars();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleSale(car: Car) {
    setError("");
    setSuccess("");
    try {
      await api(`/cars/${car.id}`, {
        method: "PATCH",
        body: JSON.stringify({ forSale: !car.forSale }),
      });
      setSuccess(
        !car.forSale ? "Veículo publicado na vitrine!" : "Anúncio retirado."
      );
      await loadCars();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Deseja realmente remover este carro da garagem?")) return;

    setError("");
    setSuccess("");
    try {
      await api(`/cars/${id}`, { method: "DELETE" });
      setSuccess("Veículo removido com sucesso.");
      await loadCars();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <section>
      <h1>Cadastro Veículo</h1>

      <form onSubmit={handleCreate} className="form">
        <div className="form-row">
          <input
            placeholder="Marca (ex: Honda)"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            required
          />
          <input
            placeholder="Modelo (ex: Civic)"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            required
          />
        </div>
        <div className="form-row">
          <input
            type="number"
            placeholder="Ano (ex: 2022)"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            required
          />
          <input
            type="number"
            step="0.01"
            placeholder="Preço (R$)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={forSale}
            onChange={(e) => setForSale(e.target.checked)}
          />
          Disponibilizar na vitrine pública (à venda)
        </label>
        <button type="submit" disabled={submitting}>
          {submitting ? "Salvando..." : "Adicionar veículo"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}

      {loading ? (
        <p className="info">Carregando seus veículos...</p>
      ) : cars.length === 0 ? (
        <p className="info">Sua garagem ainda está vazia.</p>
      ) : (
        <div className="car-list">
          {cars.map((car) =>
            editingId === car.id ? (
              <article key={car.id} className="card">
                <div className="form-row">
                  <input
                    value={editBrand}
                    onChange={(e) => setEditBrand(e.target.value)}
                    placeholder="Marca"
                  />
                  <input
                    value={editModel}
                    onChange={(e) => setEditModel(e.target.value)}
                    placeholder="Modelo"
                  />
                </div>
                <div className="form-row">
                  <input
                    type="number"
                    value={editYear}
                    onChange={(e) => setEditYear(e.target.value)}
                    placeholder="Ano"
                  />
                  <input
                    type="number"
                    step="0.01"
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                    placeholder="Preço"
                  />
                </div>
                <div className="actions">
                  <button
                    onClick={() => handleSave(car.id)}
                    disabled={submitting}
                  >
                    Salvar
                  </button>
                  <button
                    className="secondary"
                    onClick={() => setEditingId(null)}
                  >
                    Cancelar
                  </button>
                </div>
              </article>
            ) : (
              <CarCard
                key={car.id}
                car={car}
                onEdit={startEdit}
                onToggleSale={toggleSale}
                onDelete={handleDelete}
              />
            )
          )}
        </div>
      )}
    </section>
  );
}