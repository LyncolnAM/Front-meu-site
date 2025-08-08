import React from "react";

const Home = () => {
  return (
    <div className="container mx-auto p-8 text-center">
      <h1 className="text-5xl font-extrabold text-indigo-700 mb-4">
        Bem-vindo ao Gerenciador de Orçamentos
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        Faça login ou registre-se para começar a criar e gerenciar seus
        orçamentos de projetos.
      </p>
      <div className="flex justify-center space-x-4">
        <a
          href="/login"
          className="bg-indigo-600 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-indigo-700 transition-transform transform hover:scale-105"
        >
          Fazer Login
        </a>
        <a
          href="/register"
          className="bg-gray-200 text-gray-800 font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-gray-300 transition-transform transform hover:scale-105"
        >
          Registrar-se
        </a>
      </div>
    </div>
  );
};

export default Home;
