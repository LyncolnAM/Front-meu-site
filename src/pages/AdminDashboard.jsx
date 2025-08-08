import React, { useState } from "react";
import AdminUserList from "../components/AdminUserList.jsx";
import AdminBudgetList from "../components/AdminBudgetList.jsx";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("budgets");

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold text-red-700 mb-8">
        Painel Administrativo
      </h1>

      <div className="flex border-b border-gray-200 mb-6">
        <button
          onClick={() => setActiveTab("budgets")}
          className={`py-3 px-6 text-lg font-semibold ${
            activeTab === "budgets"
              ? "text-indigo-600 border-b-4 border-indigo-600"
              : "text-gray-500 hover:text-indigo-600"
          }`}
        >
          Orçamentos
        </button>
        <button
          onClick={() => setActiveTab("users")}
          className={`py-3 px-6 text-lg font-semibold ${
            activeTab === "users"
              ? "text-indigo-600 border-b-4 border-indigo-600"
              : "text-gray-500 hover:text-indigo-600"
          }`}
        >
          Usuários
        </button>
      </div>

      <div>
        {activeTab === "budgets" && <AdminBudgetList />}
        {activeTab === "users" && <AdminUserList />}
      </div>
    </div>
  );
};

export default AdminDashboard;
