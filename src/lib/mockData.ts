import { HealthMetric, Anomaly, Incident, MockTicket, NetworkNode, SeverityLevel, TicketStatus } from '@/types/incident';

const ROUTER_IDS = ['RTR-001', 'RTR-002', 'RTR-003', 'RTR-004', 'RTR-005'];
const VALIDATOR_IDS = ['VAL-001', 'VAL-002', 'VAL-003'];

export function generateHealthMetrics(): HealthMetric[] {
  return [
    {
      id: 'metric-1',
      name: 'Router Latency',
      value: Math.random() * 100 + 20,
      unit: 'ms',
      status: Math.random() > 0.8 ? 'warning' : 'healthy',
      timestamp: new Date(),
      trend: Array.from({ length: 10 }, () => Math.random() * 100 + 20)
    },
    {
      id: 'metric-2',
      name: 'Validator Uptime',
      value: Math.random() * 10 + 95,
      unit: '%',
      status: Math.random() > 0.9 ? 'critical' : 'healthy',
      timestamp: new Date(),
      trend: Array.from({ length: 10 }, () => Math.random() * 10 + 90)
    },
    {
      id: 'metric-3',
      name: 'Miner Response Time',
      value: Math.random() * 500 + 100,
      unit: 'ms',
      status: Math.random() > 0.85 ? 'warning' : 'healthy',
      timestamp: new Date(),
      trend: Array.from({ length: 10 }, () => Math.random() * 500 + 100)
    },
    {
      id: 'metric-4',
      name: 'Active Connections',
      value: Math.floor(Math.random() * 50 + 150),
      unit: '',
      status: 'healthy',
      timestamp: new Date(),
      trend: Array.from({ length: 10 }, () => Math.random() * 50 + 150)
    }
  ];
}

export function generateAnomaly(): Anomaly {
  const severities: SeverityLevel[] = ['critical', 'warning', 'info'];
  const severity = severities[Math.floor(Math.random() * severities.length)];
  const routerId = ROUTER_IDS[Math.floor(Math.random() * ROUTER_IDS.length)];
  
  const titles: Record<SeverityLevel, string[]> = {
    critical: ['High Latency Detected', 'Connection Failure', 'Timeout Exceeded'],
    warning: ['Increased Response Time', 'Memory Usage High', 'CPU Spike Detected'],
    info: ['Load Balancing Triggered', 'Routine Maintenance', 'Configuration Updated']
  };
  
  return {
    id: `anomaly-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    routerId,
    severity,
    title: titles[severity][Math.floor(Math.random() * titles[severity].length)],
    description: `Anomaly detected in ${routerId} with severity level: ${severity}`,
    detectedAt: new Date(),
    poiValidation: {
      provider1: 'Cortensor-Node-A',
      provider2: 'Cortensor-Node-B',
      consensus: Math.random() > 0.2
    },
    rawData: {
      latency: Math.random() * 1000,
      throughput: Math.random() * 1000,
      errorRate: Math.random() * 0.1
    }
  };
}

export function generateIncident(anomaly: Anomaly): Incident {
  return {
    id: `incident-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    routerId: anomaly.routerId,
    title: anomaly.title,
    description: anomaly.description,
    severity: anomaly.severity,
    pouWScore: Math.random() * 100,
    timestamp: new Date(),
    status: 'active',
    anomalyIds: [anomaly.id],
    verifiableReport: JSON.stringify({
      anomalyId: anomaly.id,
      timestamp: new Date().toISOString(),
      verification: anomaly.poiValidation,
      cryptoHash: Math.random().toString(36).substr(2, 32)
    }, null, 2)
  };
}

export function generateMockTicket(incident: Incident): MockTicket {
  return {
    id: `ticket-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    incidentId: incident.id,
    title: incident.title,
    status: 'open',
    createdAt: new Date(),
    updatedAt: new Date()
  };
}

export function generateNetworkTopology(): NetworkNode[] {
  const routers: NetworkNode[] = ROUTER_IDS.map((id, index) => ({
    id,
    type: 'router',
    status: Math.random() > 0.85 ? 'warning' : 'healthy',
    connections: VALIDATOR_IDS.slice(0, Math.floor(Math.random() * 3) + 1),
    metrics: {
      latency: Math.random() * 100 + 20,
      uptime: Math.random() * 10 + 95
    }
  }));
  
  const validators: NetworkNode[] = VALIDATOR_IDS.map(id => ({
    id,
    type: 'validator',
    status: Math.random() > 0.9 ? 'critical' : 'healthy',
    connections: ROUTER_IDS.slice(0, Math.floor(Math.random() * 4) + 2),
    metrics: {
      uptime: Math.random() * 10 + 95,
      responseTime: Math.random() * 500 + 100
    }
  }));
  
  return [...routers, ...validators];
}

export function updateTicketStatus(ticket: MockTicket, status: TicketStatus): MockTicket {
  return {
    ...ticket,
    status,
    updatedAt: new Date()
  };
}
