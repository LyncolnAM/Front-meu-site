import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import Spinner from "../components/Spinner";

const MyBudgets = () => {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBudgets = async () => {
      try {
        const res = await api.get("/budgets");
        setBudgets(res.data.budgets);
      } catch (err) {
        setError("Erro ao carregar seus orçamentos.");
      } finally {
        setLoading(false);
      }
    };
    fetchBudgets();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Tem certeza que deseja remover este orçamento?")) {
      try {
        await api.delete(`/budgets/${id}`);
        setBudgets(budgets.filter((budget) => budget._id !== id));
      } catch (err) {
        setError("Erro ao remover o orçamento.");
      }
    }
  };

  if (loading) {
    return <Spinner />;
  }

  if (error) {
    return (
      <div className="text-center text-red-600 mt-10 text-xl">{error}</div>
    );
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold text-indigo-700 mb-8">
        Meus Orçamentos
      </h1>
      {budgets.length === 0 ? (
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <p className="text-xl text-gray-600">
            Você ainda não criou nenhum orçamento.
          </p>
          <Link
            to="/create-budget"
            className="mt-4 inline-block bg-indigo-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Criar Orçamento
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {budgets.map((budget) => (
            <div
              key={budget._id}
              className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300"
            >
              <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                {budget.type}
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                Status:{" "}
                <span
                  className={`font-semibold ${budget.status === "pending" ? "text-yellow-600" : "text-green-600"}`}
                >
                  {budget.status}
                </span>
              </p>
              <p className="text-gray-700 mb-4">
                Orçamento: R${" "}
                {budget.budget ? budget.budget.toFixed(2) : "Não definido"}
              </p>
              <div className="flex space-x-4">
                <Link
                  to={`/budgets/${budget._id}`}
                  className="flex-1 bg-indigo-600 text-white text-center py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Ver Detalhes
                </Link>
                <Link
                  to={`/budgets/edit/${budget._id}`}
                  className="flex-1 bg-yellow-500 text-white text-center py-2 rounded-lg hover:bg-yellow-600 transition-colors"
                >
                  Editar
                </Link>
                <button
                  onClick={() => handleDelete(budget._id)}
                  className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                  Excluir
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBudgets;
