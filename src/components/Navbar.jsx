import React from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow-lg p-4 mb-8">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          Orçamentos
        </Link>
        <div className="flex items-center space-x-6">
          {!user ? (
            <>
              <Link
                to="/login"
                className="text-gray-600 hover:text-indigo-600 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-all"
              >
                Registrar
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/my-budgets"
                className="text-gray-600 hover:text-indigo-600 transition-colors"
              >
                Meus Orçamentos
              </Link>
              <Link
                to="/create-budget"
                className="text-gray-600 hover:text-indigo-600 transition-colors"
              >
                Criar Orçamento
              </Link>
              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="text-red-500 font-semibold hover:text-red-700 transition-colors"
                >
                  Admin
                </Link>
              )}
              <button
                onClick={logout}
                className="text-gray-600 hover:text-indigo-600 transition-colors"
              >
                Sair
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
