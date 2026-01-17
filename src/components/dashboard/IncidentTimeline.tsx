import { Incident } from '@/types/incident';
import { Clock, Download, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

interface IncidentTimelineProps {
  incidents: Incident[];
  onIncidentClick: (incident: Incident) => void;
  onExport: (incident: Incident) => void;
  reduceMotion: boolean;
}

export function IncidentTimeline({ incidents, onIncidentClick, onExport, reduceMotion }: IncidentTimelineProps) {
  const getSeverityColor = (severity: Incident['severity']) => {
    switch (severity) {
      case 'critical':
        return 'bg-[#ff006e]/20 text-[#ff006e] border-[#ff006e]/40';
      case 'warning':
        return 'bg-[#ffbe0b]/20 text-[#ffbe0b] border-[#ffbe0b]/40';
      case 'info':
        return 'bg-[#00d9ff]/20 text-[#00d9ff] border-[#00d9ff]/40';
    }
  };

  return (
    <div className="glass-panel rounded-xl p-6 border border-[#2a2f3a]/50 glow-border-cyan">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-[#00d9ff]" />
          Incident Timeline
        </h2>
        <Badge variant="outline" className="bg-[rgba(15,20,25,0.7)] border-[#00d9ff]/40 text-[#00d9ff]">
          {incidents.length}
        </Badge>
      </div>

      {incidents.length === 0 ? (
        <div className="text-center py-12">
          <AlertCircle className="w-12 h-12 text-[#00d9ff] mx-auto mb-4 opacity-50" />
          <p className="text-[#a0aec0]">No incidents to display</p>
        </div>
      ) : (
        <ScrollArea className="h-[500px] pr-4">
          <div className="space-y-3">
            {incidents.map((incident, index) => (
              <div
                key={incident.id}
                className={`glass-panel rounded-lg p-4 border border-[#2a2f3a]/50 hover:border-[#00d9ff]/40 transition-all duration-200 cursor-pointer ${!reduceMotion ? 'animate-slide-in-right' : ''}`}
                style={!reduceMotion ? { animationDelay: `${index * 30}ms` } : {}}
                onClick={() => onIncidentClick(incident)}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-white font-semibold text-sm flex-1">{incident.title}</h3>
                  <Badge className={getSeverityColor(incident.severity)} style={{ fontSize: '10px', padding: '2px 6px' }}>
                    {incident.severity.toUpperCase()}
                  </Badge>
                </div>

                <p className="text-xs text-[#a0aec0] mb-3 line-clamp-2">{incident.description}</p>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-[#a0aec0]">
                      Router: <span className="text-[#00d9ff]">{incident.routerId}</span>
                    </div>
                    <div className="text-xs font-mono text-[#a0aec0]">
                      PoUW: <span className="text-[#00d9ff]">{incident.pouWScore.toFixed(2)}</span>
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onExport(incident);
                    }}
                    className="text-[#00d9ff] hover:bg-[#00d9ff]/10 h-8 px-2"
                  >
                    <Download className="w-3 h-3" />
                  </Button>
                </div>

                <div className="mt-2 pt-2 border-t border-[#2a2f3a]/50">
                  <span className="text-xs text-[#a0aec0] font-mono">
                    {incident.timestamp.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      )}
    </div>
  );
}
