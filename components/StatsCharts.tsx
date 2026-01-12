
import React, { useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  Cell, PieChart, Pie, AreaChart, Area, Legend, LabelList 
} from 'recharts';
import { ActivityLog } from '../types';

interface Props {
  logs: ActivityLog[];
}

// Modern, high-contrast gradient palette
const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b', '#10b981', '#06b6d4'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/90 backdrop-blur-xl p-4 rounded-2xl shadow-2xl border border-white/10 text-white">
        <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">{label}</p>
        <p className="text-xl font-black flex items-center gap-2">
          {payload[0].value}
          <span className="text-xs font-medium text-slate-400">registros</span>
        </p>
      </div>
    );
  }
  return null;
};

const StatsCharts: React.FC<Props> = ({ logs }) => {
  // 1. Activity Distribution (Bar Chart)
  const activityData = useMemo(() => {
    const counts: Record<string, number> = {};
    logs.forEach(log => {
      counts[log.activityName] = (counts[log.activityName] || 0) + log.quantity;
    });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, [logs]);

  // 2. Team Distribution (Donut Chart)
  const teamData = useMemo(() => {
    const counts: Record<string, number> = {};
    logs.forEach(log => {
      counts[log.agentTeam] = (counts[log.agentTeam] || 0) + log.quantity;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [logs]);

  // 3. Activity Peaks (Area Chart)
  const timeData = useMemo(() => {
    const dailyCounts: Record<string, number> = {};
    const last7Days = [...Array(7)].map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      return d.toISOString().split('T')[0];
    });

    last7Days.forEach(date => dailyCounts[date] = 0);
    logs.forEach(log => {
      const date = log.timestamp.split('T')[0];
      if (dailyCounts[date] !== undefined) dailyCounts[date] += log.quantity;
    });

    return Object.entries(dailyCounts).map(([date, value]) => ({
      name: new Date(date + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'short' }),
      value
    }));
  }, [logs]);

  // 4. Dobra Distribution (Vertical Bars with clear labels)
  const dobraData = useMemo(() => {
    const counts: Record<string, number> = { 'DOBRA 1': 0, 'DOBRA 2': 0 };
    logs.forEach(log => {
      if (counts[log.agentDobra] !== undefined) {
        counts[log.agentDobra] += log.quantity;
      }
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [logs]);

  if (logs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-slate-400 bg-white rounded-[3rem] shadow-sm border border-slate-100">
        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6 text-4xl">📊</div>
        <p className="font-bold text-slate-500">Aguardando dados para gerar o Raio-X...</p>
        <p className="text-xs text-slate-400 mt-2 uppercase tracking-widest">Os gráficos aparecerão após os primeiros registros</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
      {/* Chart 1: Area Chart - Picos */}
      <div className="bg-white p-8 rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] border border-slate-100 group">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h4 className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em] mb-1">Temporal</h4>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Picos de Atividade</h3>
          </div>
          <div className="bg-indigo-50 text-indigo-600 p-3 rounded-2xl group-hover:scale-110 transition-transform">📈</div>
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={timeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="peakGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 700, fill: '#94a3b8' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 700, fill: '#94a3b8' }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={5} fillOpacity={1} fill="url(#peakGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Donut Chart - Equipes */}
      <div className="bg-white p-8 rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] border border-slate-100 group">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h4 className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em] mb-1">Unidades</h4>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Carga por Equipe</h3>
          </div>
          <div className="bg-emerald-50 text-emerald-600 p-3 rounded-2xl group-hover:scale-110 transition-transform">🎯</div>
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <defs>
                {COLORS.map((color, i) => (
                  <linearGradient id={`pieGrad${i}`} x1="0" y1="0" x2="1" y2="1" key={i}>
                    <stop offset="0%" stopColor={color} />
                    <stop offset="100%" stopColor={color} stopOpacity={0.6} />
                  </linearGradient>
                ))}
              </defs>
              <Pie
                data={teamData}
                cx="50%"
                cy="50%"
                innerRadius={75}
                outerRadius={105}
                paddingAngle={10}
                dataKey="value"
                stroke="none"
              >
                {teamData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={`url(#pieGrad${index % COLORS.length})`} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend verticalAlign="bottom" iconType="circle" wrapperStyle={{ paddingTop: '20px', fontWeight: 900, fontSize: '11px', textTransform: 'uppercase' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 3: Horizontal Bars - Ocorrências */}
      <div className="bg-white p-8 rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] border border-slate-100 group">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h4 className="text-[10px] font-black text-pink-500 uppercase tracking-[0.2em] mb-1">Principais</h4>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Ranking de Ações</h3>
          </div>
          <div className="bg-pink-50 text-pink-600 p-3 rounded-2xl group-hover:scale-110 transition-transform">🏆</div>
        </div>
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={activityData} layout="vertical" margin={{ left: 20, right: 50, top: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="barGradPink" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} vertical={true} stroke="#f1f5f9" />
              <XAxis type="number" hide />
              <YAxis 
                dataKey="name" 
                type="category" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fontWeight: 800, fill: '#64748b' }}
                width={130}
              />
              <Tooltip cursor={{ fill: '#f8fafc', radius: 10 }} content={<CustomTooltip />} />
              <Bar dataKey="value" fill="url(#barGradPink)" radius={[0, 12, 12, 0]} barSize={24}>
                <LabelList dataKey="value" position="right" style={{ fill: '#64748b', fontSize: '12px', fontWeight: 900 }} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 4: Dobra Comparison - TWO VERTICAL BARS */}
      <div className="bg-white p-8 rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] border border-slate-100 group">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h4 className="text-[10px] font-black text-amber-500 uppercase tracking-[0.2em] mb-1">Escala</h4>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Comparativo por Dobra</h3>
          </div>
          <div className="bg-amber-50 text-amber-600 p-3 rounded-2xl group-hover:scale-110 transition-transform">⚡</div>
        </div>
        <div className="h-[350px] w-full flex flex-col items-center">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dobraData} margin={{ top: 40, right: 30, left: 20, bottom: 20 }}>
              <defs>
                <linearGradient id="gradDobra1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#fbbf24" />
                </linearGradient>
                <linearGradient id="gradDobra2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 14, fontWeight: 900, fill: '#475569' }} 
                dy={15}
              />
              <YAxis hide />
              <Tooltip cursor={{ fill: '#f8fafc', radius: 20 }} content={<CustomTooltip />} />
              <Bar dataKey="value" radius={[20, 20, 0, 0]} barSize={80}>
                {dobraData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 0 ? 'url(#gradDobra1)' : 'url(#gradDobra2)'} />
                ))}
                <LabelList 
                  dataKey="value" 
                  position="top" 
                  style={{ fill: '#1e293b', fontSize: '24px', fontWeight: 900, fontFamily: 'Inter' }} 
                  offset={15}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default StatsCharts;
