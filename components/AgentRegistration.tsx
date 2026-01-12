
import React, { useState } from 'react';
import { Team, Dobra, Agent } from '../types';
import { TEAMS, DOBRAS } from '../constants';

interface Props {
  onRegister: (agent: Agent) => void;
}

const AgentRegistration: React.FC<Props> = ({ onRegister }) => {
  const [name, setName] = useState('');
  const [bm, setBm] = useState('');
  const [team, setTeam] = useState<Team>(Team.SENTINELA);
  const [dobra, setDobra] = useState<Dobra>(Dobra.DOBRA1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('Por favor, informe o nome do agente.');
      return;
    }
    if (!bm.trim()) {
      alert('Por favor, informe o BM.');
      return;
    }
    onRegister({ name, bm, team, dobra });
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-slate-900 p-6 text-white text-center">
        <h2 className="text-2xl font-bold">Acesso do Agente</h2>
        <p className="text-slate-400 text-sm mt-1">Identifique-se para iniciar os registros</p>
      </div>
      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Nome Completo</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nome do Agente"
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Identificação (BM)</label>
          <input
            type="text"
            value={bm}
            onChange={(e) => setBm(e.target.value)}
            placeholder="Ex: 123456"
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Equipe</label>
            <select
              value={team}
              onChange={(e) => setTeam(e.target.value as Team)}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            >
              {TEAMS.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Dobra</label>
            <select
              value={dobra}
              onChange={(e) => setDobra(e.target.value as Dobra)}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            >
              {DOBRAS.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg transition-all shadow-lg hover:shadow-blue-500/20 active:scale-[0.98]"
        >
          Iniciar Atividades
        </button>
      </form>
    </div>
  );
};

export default AgentRegistration;
