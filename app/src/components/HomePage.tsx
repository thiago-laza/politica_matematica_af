import React from 'react';

const anos = [
  { ano: '6', titulo: '6º Ano', cor: 'from-blue-500 to-blue-700', icone: '🔢' },
  { ano: '7', titulo: '7º Ano', cor: 'from-green-500 to-green-700', icone: '📐' },
  { ano: '8', titulo: '8º Ano', cor: 'from-purple-500 to-purple-700', icone: '📊' },
  { ano: '9', titulo: '9º Ano', cor: 'from-orange-500 to-orange-700', icone: '🧮' },
];

export const HomePage: React.FC<{ onSelectYear: (year: string) => void }> = ({ onSelectYear }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 dark:from-gray-900 dark:to-gray-800 flex flex-col items-center justify-center p-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-3">
          Plataforma de Matemática
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Selecione o ano para visualizar o conteúdo curricular
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl w-full">
        {anos.map(({ ano, titulo, cor, icone }) => (
          <button
            key={ano}
            onClick={() => onSelectYear(`${ano}º Ano`)}
            className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 focus:outline-none focus:ring-4 focus:ring-blue-300"
          >
            <div className={`bg-gradient-to-br ${cor} p-8 flex flex-col items-center justify-center min-h-[220px]`}>
              <span className="text-5xl mb-4">{icone}</span>
              <h2 className="text-2xl font-bold text-white mb-1">{titulo}</h2>
              <p className="text-white/80 text-sm">Clique para acessar</p>
            </div>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        ))}
      </div>

      <footer className="mt-16 text-center text-gray-500 dark:text-gray-500 text-sm">
        Currículo de Matemática - Anos Finais do Ensino Fundamental
      </footer>
    </div>
  );
};
