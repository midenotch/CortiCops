import { useState, useEffect } from 'react';
import { Activity, Settings, Play, Pause } from 'lucide-react';
import { HealthMetric, Anomaly, Incident, MockTicket, AgentState } from '@/types/incident';
import { 
  generateHealthMetrics, 
  generateAnomaly, 
  generateIncident, 
  generateMockTicket,
  updateTicketStatus 
} from '@/lib/mockData';
import { HealthDashboard } from './HealthDashboard';
import { AnomalyPanel } from './AnomalyPanel';
import { IncidentTimeline } from './IncidentTimeline';
import { TicketQueue } from './TicketQueue';
import { AgentStatusOrb } from './AgentStatusOrb';
import { ConfigurationPanel } from './ConfigurationPanel';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export function IncidentCommanderDashboard() {
  const [metrics, setMetrics] = useState<HealthMetric[]>([]);
  const [anomalies, setAnomalies] = useState<Anomaly[]>([]);
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [tickets, setTickets] = useState<MockTicket[]>([]);
  const [agentState, setAgentState] = useState<AgentState>('monitoring');
  const [isAgentActive, setIsAgentActive] = useState(true);
  const [configOpen, setConfigOpen] = useState(false);
  const [selectedAnomaly, setSelectedAnomaly] = useState<Anomaly | null>(null);
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  // Initial data load
  useEffect(() => {
    setMetrics(generateHealthMetrics());
  }, []);

  // Auto-refresh loop
  useEffect(() => {
    if (!isAgentActive) return;

    const interval = setInterval(() => {
      // Update metrics
      setAgentState('monitoring');
      setMetrics(generateHealthMetrics());

      // Random anomaly detection
      if (Math.random() > 0.7) {
        setAgentState('delegating');
        const newAnomaly = generateAnomaly();
        setAnomalies(prev => [newAnomaly, ...prev].slice(0, 10));

        // Generate incident for critical and warning anomalies
        if (newAnomaly.severity !== 'info') {
          setTimeout(() => {
            setAgentState('validating');
            const newIncident = generateIncident(newAnomaly);
            setIncidents(prev => [newIncident, ...prev].slice(0, 20));

            setAgentState('reporting');
            const newTicket = generateMockTicket(newIncident);
            setTickets(prev => [newTicket, ...prev].slice(0, 15));

            if (newAnomaly.severity === 'critical') {
              toast.error('Critical Incident Detected', {
                description: `${newAnomaly.routerId}: ${newAnomaly.title}`,
              });
            }
          }, 1000);
        }
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isAgentActive]);

  const handleForceCheck = () => {
    setMetrics(generateHealthMetrics());
    const newAnomaly = generateAnomaly();
    setAnomalies(prev => [newAnomaly, ...prev].slice(0, 10));
    
    if (newAnomaly.severity !== 'info') {
      const newIncident = generateIncident(newAnomaly);
      setIncidents(prev => [newIncident, ...prev].slice(0, 20));
      
      const newTicket = generateMockTicket(newIncident);
      setTickets(prev => [newTicket, ...prev].slice(0, 15));
    }
    
    toast.success('Manual check completed');
  };

  const handleTicketAction = (ticketId: string, action: 'acknowledge' | 'resolve') => {
    setTickets(prev => prev.map(ticket => {
      if (ticket.id === ticketId) {
        const newStatus = action === 'acknowledge' ? 'investigating' : 'resolved';
        return updateTicketStatus(ticket, newStatus);
      }
      return ticket;
    }));
    toast.success(`Ticket ${action === 'acknowledge' ? 'acknowledged' : 'resolved'}`);
  };

  const handleExportIncident = (incident: Incident) => {
    const blob = new Blob([incident.verifiableReport], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `incident-${incident.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Incident report downloaded');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#1a1f2e] to-[#0a0e1a] relative overflow-hidden">
      {/* Animated mesh gradient background */}
      <div className="fixed inset-0 opacity-30 pointer-events-none">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-[#00d9ff] via-transparent to-[#ff006e]"
          style={{
            animation: 'gradient-shift 30s ease infinite',
            backgroundSize: '200% 200%'
          }}
        />
      </div>

      {/* Noise texture overlay */}
      <div className="fixed inset-0 noise-texture pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="space-y-2">
            <h1 className="text-5xl font-bold text-white tracking-tight flex items-center gap-3">
              <Activity className="w-12 h-12 text-[#00d9ff]" />
              Incident Commander
            </h1>
            <p className="text-[#a0aec0] text-sm font-mono">
              Autonomous Monitoring & Anomaly Detection
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Button
              onClick={handleForceCheck}
              variant="outline"
              className="bg-[rgba(15,20,25,0.7)] border-[#00d9ff]/40 text-[#00d9ff] hover:bg-[rgba(0,217,255,0.1)] backdrop-blur-xl"
            >
              Force Check
            </Button>
            
            <Button
              onClick={() => setIsAgentActive(!isAgentActive)}
              variant="outline"
              className="bg-[rgba(15,20,25,0.7)] border-[#00d9ff]/40 text-white hover:bg-[rgba(0,217,255,0.1)] backdrop-blur-xl"
            >
              {isAgentActive ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
              {isAgentActive ? 'Pause Agent' : 'Resume Agent'}
            </Button>

            <Button
              onClick={() => setConfigOpen(true)}
              variant="outline"
              size="icon"
              className="bg-[rgba(15,20,25,0.7)] border-[#00d9ff]/40 text-white hover:bg-[rgba(0,217,255,0.1)] backdrop-blur-xl"
            >
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Health Metrics - 2x2 grid area */}
          <div className="lg:col-span-8 space-y-6">
            <HealthDashboard 
              metrics={metrics} 
              reduceMotion={reduceMotion}
            />
            
            <AnomalyPanel 
              anomalies={anomalies}
              onAnomalyClick={setSelectedAnomaly}
              reduceMotion={reduceMotion}
            />
          </div>

          {/* Right sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <AgentStatusOrb 
              state={agentState}
              isActive={isAgentActive}
              reduceMotion={reduceMotion}
            />
            
            <IncidentTimeline 
              incidents={incidents}
              onIncidentClick={setSelectedIncident}
              onExport={handleExportIncident}
              reduceMotion={reduceMotion}
            />
            
            <TicketQueue 
              tickets={tickets}
              onAction={handleTicketAction}
              reduceMotion={reduceMotion}
            />
          </div>
        </div>
      </div>

      {/* Configuration Panel */}
      <ConfigurationPanel 
        open={configOpen}
        onClose={() => setConfigOpen(false)}
        reduceMotion={reduceMotion}
        onReduceMotionChange={setReduceMotion}
      />
    </div>
  );
}
