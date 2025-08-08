import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/api";
import Spinner from "../components/Spinner";

const BudgetDetails = () => {
  const [budget, setBudget] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { id } = useParams();

  useEffect(() => {
    const fetchBudget = async () => {
      try {
        const res = await api.get(`/budgets/${id}`);
        setBudget(res.data.budget);
      } catch (err) {
        setError(
          "Orçamento não encontrado ou você não tem permissão para vê-lo."
        );
      } finally {
        setLoading(false);
      }
    };
    fetchBudget();
  }, [id]);

  if (loading) {
    return <Spinner />;
  }

  if (error) {
    return (
      <div className="text-center text-red-600 mt-10 text-xl">{error}</div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-10 p-8 bg-white rounded-xl shadow-lg">
      <h1 className="text-4xl font-bold text-indigo-700 mb-6">
        Detalhes do Orçamento
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <h3 className="text-xl font-semibold text-gray-800">Tipo:</h3>
          <p className="text-gray-600">{budget.type}</p>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-800">Status:</h3>
          <p
            className={`text-lg font-semibold ${budget.status === "pending" ? "text-yellow-600" : "text-green-600"}`}
          >
            {budget.status}
          </p>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-800">Páginas:</h3>
          <p className="text-gray-600">{budget.pages}</p>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-800">Orçamento:</h3>
          <p className="text-gray-600">
            R$ {budget.budget ? budget.budget.toFixed(2) : "Não definido"}
          </p>
        </div>
      </div>
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-800">
          Funcionalidades:
        </h3>
        <ul className="list-disc list-inside text-gray-600">
          {budget.features.map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>
      </div>
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-800">Descrição:</h3>
        <p className="text-gray-600 whitespace-pre-wrap">
          {budget.description}
        </p>
      </div>
      <div className="mt-8 flex justify-end">
        <Link
          to={`/budgets/edit/${id}`}
          className="bg-indigo-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Editar Orçamento
        </Link>
      </div>
    </div>
  );
};

export default BudgetDetails;
