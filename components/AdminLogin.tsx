
import React, { useState } from 'react';
import { ADMIN_PASSWORD } from '../constants';

interface Props {
  onSuccess: () => void;
  onCancel: () => void;
}

const AdminLogin: React.FC<Props> = ({ onSuccess, onCancel }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      onSuccess();
    } else {
      setError(true);
      setPassword('');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="bg-slate-900 p-6 text-white text-center">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🔑</span>
          </div>
          <h2 className="text-xl font-bold">Acesso Administrativo</h2>
          <p className="text-slate-400 text-sm mt-1">Área restrita para relatórios e gráficos</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Senha de Acesso</label>
            <input
              type="password"
              value={password}
              autoFocus
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              placeholder="Digite a senha"
              className={`w-full px-4 py-3 rounded-lg border ${error ? 'border-red-500 ring-red-100' : 'border-slate-300 focus:ring-blue-500'} focus:ring-2 outline-none transition-all`}
            />
            {error && <p className="text-red-500 text-xs mt-1">Senha incorreta. Tente novamente.</p>}
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-lg transition-all"
            >
              Entrar no Painel
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="w-full text-slate-500 text-sm hover:underline py-2"
            >
              Voltar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
