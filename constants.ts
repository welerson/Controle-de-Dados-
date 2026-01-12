
import { Team, Dobra, ActivityDefinition } from './types';

export const TEAMS = [Team.SENTINELA, Team.GRB, Team.GETMOR];
export const DOBRAS = [Dobra.DOBRA1, Dobra.DOBRA2];

export const ACTIVITIES: ActivityDefinition[] = [
  { id: '1', name: 'VIAGEM SEGURA', icon: '🛡️' },
  { id: '2', name: 'PATRULHAMENTO PREVENTIVO', icon: '🚔' },
  { id: '3', name: 'APOIO A FISCALIZAÇÃO', icon: '📋' },
  { id: '4', name: 'IMPORTUNAÇÃO SEXUAL', icon: '🚫' },
  { id: '5', name: 'COMBATE A FLANELINHA', icon: '🅿️' },
  { id: '6', name: 'VISITA TRANQUILIZADORA', icon: '🏠' },
  { id: '7', name: 'ESTACIONAMENTO E PARADA IRREGULAR', icon: '🚧' },
  { id: '8', name: 'ABORDAGEM A SUSPEITO(A)', icon: '🔍' },
  { id: '9', name: 'APOIO A TRANSEUNTE ENFERMO', icon: '🚑' },
  { id: '10', name: 'AUTUAÇÃO DE TRÂNSITO (MULTA)', icon: '📝' },
  { id: '11', name: 'ORIENTAÇÕES DIVERSAS A TRANSEUNTE', icon: '🗣️' },
  { id: '12', name: 'OUTRO', icon: '➕' }
];

export const ADMIN_PASSWORD = 'admin'; // Simples apenas para demonstração
