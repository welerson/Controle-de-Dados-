
import React, { useState, useMemo } from 'react';
import { ActivityLog, Team } from '../types';
import { TEAMS } from '../constants';
import StatsCharts from './StatsCharts';

interface Props {
  logs: ActivityLog[];
}

const AdminDashboard: React.FC<Props> = ({ logs }) => {
  const [filterTeam, setFilterTeam] = useState<string>('ALL');
  const [filterDate, setFilterDate] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredLogs = useMemo(() => {
    return logs.filter(log => {
      const matchTeam = filterTeam === 'ALL' || log.agentTeam === filterTeam;
      const matchDate = !filterDate || log.timestamp.startsWith(filterDate);
      const matchSearch = !searchTerm || 
        log.agentBm.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.agentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.activityName.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchTeam && matchDate && matchSearch;
    }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [logs, filterTeam, filterDate, searchTerm]);

  const totalActivities = filteredLogs.reduce((sum, log) => sum + log.quantity, 0);

  const formatDateTime = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleString('pt-BR');
  };

  const handleExportCSV = () => {
    const headers = ['ID', 'Nome Agente', 'BM Agente', 'Equipe', 'Dobra', 'Atividade', 'Quantidade', 'Data/Hora'];
    const rows = filteredLogs.map(log => [
      log.id,
      log.agentName,
      log.agentBm,
      log.agentTeam,
      log.agentDobra,
      log.activityName,
      log.quantity,
      formatDateTime(log.timestamp)
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `relatorio_atividades_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <span className="bg-indigo-100 text-indigo-700 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest mb-3 inline-block">Módulo Administrativo</span>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Painel de Controle</h2>
          <p className="text-slate-500 font-medium text-lg">Visão estratégica e análise de dados (Raio-X).</p>
        </div>
        <button 
          onClick={handleExportCSV}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-xl shadow-indigo-200 hover:scale-105 active:scale-95"
        >
          📥 Baixar Planilha
        </button>
      </div>

      {/* Stats Cards - Modern Floating Style */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: 'Total Registros', val: filteredLogs.length, color: 'text-indigo-600', icon: '📝' },
          { label: 'Volume Total', val: totalActivities, color: 'text-emerald-600', icon: '📊' },
          { label: 'Eficiência Méd.', val: filteredLogs.length > 0 ? (totalActivities / filteredLogs.length).toFixed(1) : '0', color: 'text-amber-600', icon: '⚡' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[2rem] shadow-[0_15px_40px_rgba(0,0,0,0.04)] border border-slate-100 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 text-4xl opacity-10 group-hover:scale-125 transition-transform duration-500">{stat.icon}</div>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
            <p className={`text-4xl font-black ${stat.color}`}>{stat.val}</p>
          </div>
        ))}
      </div>

      {/* Visualizations Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="h-px bg-slate-200 flex-1"></div>
          <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.3em]">Métricas e Tendências</h3>
          <div className="h-px bg-slate-200 flex-1"></div>
        </div>
        <StatsCharts logs={filteredLogs} />
      </div>

      {/* Filters - Glassmorphism style */}
      <div className="bg-slate-900/95 backdrop-blur-xl p-8 rounded-[3rem] shadow-2xl text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-500/10 to-transparent pointer-events-none"></div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
          <div>
            <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Filtrar por Equipe</label>
            <select
              value={filterTeam}
              onChange={(e) => setFilterTeam(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all appearance-none"
            >
              <option value="ALL">Todas as Equipes</option>
              {TEAMS.map(t => <option key={t} value={t} className="bg-slate-900">{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Filtrar por Data</label>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all [color-scheme:dark]"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Busca Inteligente</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Pesquisar nome, BM ou atividade..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-3 pl-10 text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">🔍</span>
            </div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="space-y-4">
         <h3 className="text-xl font-bold text-slate-800 px-2">Histórico de Registros</h3>
         <div className="bg-white rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.03)] border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50/50">
                  <tr>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Agente</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Unidade</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Atividade</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Quantidade</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Data/Hora</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredLogs.length > 0 ? (
                    filteredLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-50/80 transition-all group">
                        <td className="px-8 py-6">
                          <div className="flex flex-col">
                            <span className="font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors">{log.agentName}</span>
                            <span className="text-[10px] font-bold text-slate-400">BM: {log.agentBm}</span>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex flex-col">
                            <span className="text-xs font-black text-slate-600">{log.agentTeam}</span>
                            <span className="text-[10px] font-medium text-slate-400">{log.agentDobra}</span>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className="text-sm font-bold text-slate-700">{log.activityName}</span>
                        </td>
                        <td className="px-8 py-6 text-center">
                          <span className="bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-xl text-xs font-black shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all">
                            {log.quantity}
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          <span className="text-xs font-medium text-slate-500">{formatDateTime(log.timestamp)}</span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-8 py-20 text-center text-slate-400 font-medium italic">
                        Nenhum registro encontrado para estes filtros.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
         </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
