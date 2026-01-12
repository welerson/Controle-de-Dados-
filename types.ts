
export enum Team {
  SENTINELA = 'SENTINELA',
  GRB = 'GRB',
  GETMOR = 'GETMOR'
}

export enum Dobra {
  DOBRA1 = 'DOBRA 1',
  DOBRA2 = 'DOBRA 2'
}

export interface Agent {
  name: string;
  bm: string;
  team: Team;
  dobra: Dobra;
}

export interface ActivityLog {
  id: string;
  agentName: string;
  agentBm: string;
  agentTeam: Team;
  agentDobra: Dobra;
  activityName: string;
  quantity: number;
  timestamp: string; // ISO string
}

export interface ActivityDefinition {
  id: string;
  name: string;
  icon: string;
}
