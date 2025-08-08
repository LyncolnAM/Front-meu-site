import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import MyBudgets from "./pages/MyBudgets";
import BudgetForm from "./pages/BudgetForm";
import BudgetDetails from "./pages/BudgetDetails";
import AdminDashboard from "./pages/AdminDashboard";
import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <AuthProvider>
        <Navbar />
        <div className="bg-gray-50 min-h-screen pb-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />

            {/* Rotas Privadas (apenas para usuários logados) */}
            <Route path="/" element={<PrivateRoute />}>
              <Route path="/my-budgets" element={<MyBudgets />} />
              <Route path="/create-budget" element={<BudgetForm />} />
              <Route path="/budgets/:id" element={<BudgetDetails />} />
              <Route path="/budgets/edit/:id" element={<BudgetForm />} />
            </Route>

            {/* Rotas Protegidas por Perfil (apenas admin) */}
            <Route path="/" element={<ProtectedRoute roles={["admin"]} />}>
              <Route path="/admin" element={<AdminDashboard />} />
            </Route>
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
