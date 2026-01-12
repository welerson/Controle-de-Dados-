
import React, { useState, useEffect } from 'react';
import { Agent, ActivityLog, Team, Dobra } from './types';
import AgentRegistration from './components/AgentRegistration';
import ActivityGrid from './components/ActivityGrid';
import AdminDashboard from './components/AdminDashboard';
import AdminLogin from './components/AdminLogin';

const App: React.FC = () => {
  const [currentAgent, setCurrentAgent] = useState<Agent | null>(null);
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [view, setView] = useState<'agent' | 'admin'>('agent');
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  // Load logs from localStorage on mount
  useEffect(() => {
    const savedLogs = localStorage.getItem('activityLogs');
    if (savedLogs) {
      setLogs(JSON.parse(savedLogs));
    }
  }, []);

  // Save logs to localStorage when updated
  useEffect(() => {
    localStorage.setItem('activityLogs', JSON.stringify(logs));
  }, [logs]);

  const handleRegisterAgent = (agent: Agent) => {
    setCurrentAgent(agent);
  };

  const handleAddLog = (activityName: string, quantity: number) => {
    if (!currentAgent) return;

    const newLog: ActivityLog = {
      id: crypto.randomUUID(),
      agentName: currentAgent.name,
      agentBm: currentAgent.bm,
      agentTeam: currentAgent.team,
      agentDobra: currentAgent.dobra,
      activityName,
      quantity,
      timestamp: new Date().toISOString(),
    };

    setLogs(prev => [...prev, newLog]);
    alert(`${activityName}: ${quantity} registrado com sucesso!`);
  };

  const handleAdminSuccess = () => {
    setIsAdminAuthenticated(true);
    setShowAdminLogin(false);
    setView('admin');
  };

  const handleLogoutAgent = () => {
    setCurrentAgent(null);
  };

  const handleBackToAgent = () => {
    setView('agent');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-slate-900 text-white p-4 shadow-md flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">🛡️</div>
          <div>
            <h1 className="text-lg font-bold leading-none">SGAP</h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest">Segurança Pública</p>
          </div>
        </div>
        
        <div className="flex gap-2">
          {view === 'agent' ? (
            <button 
              onClick={() => setShowAdminLogin(true)}
              className="text-xs bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded transition-colors"
            >
              Painel Admin
            </button>
          ) : (
            <button 
              onClick={handleBackToAgent}
              className="text-xs bg-blue-600 hover:bg-blue-500 px-3 py-1.5 rounded transition-colors"
            >
              Voltar ao Início
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6 max-w-4xl">
        {view === 'admin' && isAdminAuthenticated ? (
          <AdminDashboard logs={logs} />
        ) : (
          <>
            {!currentAgent ? (
              <AgentRegistration onRegister={handleRegisterAgent} />
            ) : (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex justify-between items-center">
                  <div>
                    <h2 className="text-sm font-semibold text-slate-500 uppercase">Agente Logado</h2>
                    <p className="text-lg font-bold text-slate-900">
                      {currentAgent.name} <span className="text-slate-400 font-normal">|</span> {currentAgent.bm}
                    </p>
                    <p className="text-xs text-slate-400 uppercase font-medium">
                      {currentAgent.team} • {currentAgent.dobra}
                    </p>
                  </div>
                  <button 
                    onClick={handleLogoutAgent}
                    className="text-red-600 text-sm hover:underline"
                  >
                    Sair
                  </button>
                </div>
                
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
                  <p className="text-blue-700 text-sm font-medium">
                    Toque em uma atividade abaixo para registrar a quantidade realizada hoje.
                  </p>
                </div>

                <ActivityGrid onAddLog={handleAddLog} />
              </div>
            )}
          </>
        )}
      </main>

      {/* Modals */}
      {showAdminLogin && (
        <AdminLogin 
          onSuccess={handleAdminSuccess} 
          onCancel={() => setShowAdminLogin(false)} 
        />
      )}

      {/* Footer */}
      <footer className="bg-slate-100 border-t border-slate-200 p-4 text-center text-slate-500 text-xs">
        &copy; {new Date().getFullYear()} Sistema de Gestão de Atividades Policiais
      </footer>
    </div>
  );
};

export default App;
