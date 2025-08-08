import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/api";

const BudgetForm = () => {
  const [formData, setFormData] = useState({
    type: "",
    pages: "",
    features: [],
    deadline: "",
    budget: "",
    description: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { id } = useParams(); // Para edição

  useEffect(() => {
    if (id) {
      const fetchBudget = async () => {
        try {
          const res = await api.get(`/budgets/${id}`);
          const budgetData = res.data.budget;
          setFormData({
            type: budgetData.type,
            pages: budgetData.pages,
            features: budgetData.features || [],
            deadline: budgetData.deadline
              ? new Date(budgetData.deadline).toISOString().slice(0, 10)
              : "",
            budget: budgetData.budget,
            description: budgetData.description,
          });
        } catch (err) {
          setError("Erro ao buscar orçamento para edição.");
        }
      };
      fetchBudget();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFeatureChange = (e) => {
    const { value, checked } = e.target;
    let newFeatures = [...formData.features];
    if (checked) {
      newFeatures.push(value);
    } else {
      newFeatures = newFeatures.filter((feature) => feature !== value);
    }
    setFormData({ ...formData, features: newFeatures });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await api.put(`/budgets/${id}`, formData);
        setMessage("Orçamento atualizado com sucesso!");
      } else {
        await api.post("/budgets", formData);
        setMessage("Orçamento criado com sucesso!");
      }
      setError("");
      setTimeout(() => navigate("/my-budgets"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Erro ao salvar orçamento.");
      setMessage("");
    }
  };

  const availableFeatures = [
    "Login/Registro",
    "Pagamento Online",
    "Painel Admin",
    "Blog",
    "Outros",
  ];

  return (
    <div className="max-w-2xl mx-auto mt-10 p-8 bg-white rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-center text-indigo-700 mb-6">
        {id ? "Editar Orçamento" : "Criar Novo Orçamento"}
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="type">
              Tipo do Projeto
            </label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            >
              <option value="">Selecione...</option>
              <option value="Website">Website</option>
              <option value="Landing Page">Landing Page</option>
              <option value="e-Commerce">e-Commerce</option>
              <option value="Aplicativo Móvel">Aplicativo Móvel</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="pages">
              Número de Páginas
            </label>
            <input
              type="number"
              id="pages"
              name="pages"
              value={formData.pages}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
              min="1"
            />
          </div>
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 mb-2">Funcionalidades</label>
          <div className="flex flex-wrap gap-4">
            {availableFeatures.map((feature) => (
              <label key={feature} className="inline-flex items-center">
                <input
                  type="checkbox"
                  name="features"
                  value={feature}
                  checked={formData.features.includes(feature)}
                  onChange={handleFeatureChange}
                  className="form-checkbox h-5 w-5 text-indigo-600"
                />
                <span className="ml-2 text-gray-700">{feature}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="budget">
              Orçamento Estimado (R$)
            </label>
            <input
              type="number"
              id="budget"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="deadline">
              Prazo de Entrega
            </label>
            <input
              type="date"
              id="deadline"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 mb-2" htmlFor="description">
            Descrição do Projeto
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Descreva seu projeto em detalhes..."
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          {id ? "Salvar Alterações" : "Enviar Orçamento"}
        </button>
      </form>
      {message && <p className="mt-4 text-green-600 text-center">{message}</p>}
      {error && <p className="mt-4 text-red-600 text-center">{error}</p>}
    </div>
  );
};

export default BudgetForm;
