export type SeverityLevel = 'critical' | 'warning' | 'info';
export type TicketStatus = 'open' | 'investigating' | 'resolved';
export type AgentState = 'monitoring' | 'delegating' | 'validating' | 'reporting';

export interface HealthMetric {
  id: string;
  name: string;
  value: number;
  unit: string;
  status: 'healthy' | 'warning' | 'critical';
  timestamp: Date;
  trend?: number[];
}

export interface Anomaly {
  id: string;
  routerId: string;
  severity: SeverityLevel;
  title: string;
  description: string;
  detectedAt: Date;
  poiValidation: {
    provider1: string;
    provider2: string;
    consensus: boolean;
  };
  rawData: Record<string, any>;
}

export interface Incident {
  id: string;
  routerId: string;
  title: string;
  description: string;
  severity: SeverityLevel;
  pouWScore: number;
  timestamp: Date;
  status: 'active' | 'resolved';
  anomalyIds: string[];
  verifiableReport: string;
}

export interface MockTicket {
  id: string;
  incidentId: string;
  title: string;
  status: TicketStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface NetworkNode {
  id: string;
  type: 'router' | 'validator' | 'miner';
  status: 'healthy' | 'warning' | 'critical';
  connections: string[];
  metrics: {
    latency?: number;
    uptime?: number;
    responseTime?: number;
  };
}
