import { Anomaly } from '@/types/incident';
import { AlertTriangle, Info, XCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface AnomalyPanelProps {
  anomalies: Anomaly[];
  onAnomalyClick: (anomaly: Anomaly) => void;
  reduceMotion: boolean;
}

export function AnomalyPanel({ anomalies, onAnomalyClick, reduceMotion }: AnomalyPanelProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const getSeverityIcon = (severity: Anomaly['severity']) => {
    switch (severity) {
      case 'critical':
        return <XCircle className="w-5 h-5 text-[#ff006e]" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-[#ffbe0b]" />;
      case 'info':
        return <Info className="w-5 h-5 text-[#00d9ff]" />;
    }
  };

  const getSeverityColor = (severity: Anomaly['severity']) => {
    switch (severity) {
      case 'critical':
        return 'bg-[#ff006e]/20 text-[#ff006e] border-[#ff006e]/40';
      case 'warning':
        return 'bg-[#ffbe0b]/20 text-[#ffbe0b] border-[#ffbe0b]/40';
      case 'info':
        return 'bg-[#00d9ff]/20 text-[#00d9ff] border-[#00d9ff]/40';
    }
  };

  const getSeverityBorder = (severity: Anomaly['severity']) => {
    switch (severity) {
      case 'critical':
        return 'glow-border-magenta';
      case 'warning':
        return 'glow-border-amber';
      case 'info':
        return 'glow-border-cyan';
    }
  };

  if (anomalies.length === 0) {
    return (
      <div className="glass-panel rounded-xl p-8 border border-[#2a2f3a]/50 text-center">
        <Info className="w-12 h-12 text-[#00d9ff] mx-auto mb-4" />
        <p className="text-[#a0aec0]">No anomalies detected</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-[#ffbe0b]" />
          Anomaly Detection Panel
        </h2>
        <Badge variant="outline" className="bg-[rgba(15,20,25,0.7)] border-[#00d9ff]/40 text-[#00d9ff]">
          {anomalies.length} Active
        </Badge>
      </div>

      <div className="space-y-3">
        {anomalies.map((anomaly, index) => (
          <div
            key={anomaly.id}
            className={`glass-panel rounded-xl p-5 border border-[#2a2f3a]/50 ${getSeverityBorder(anomaly.severity)} transition-all duration-200 hover:scale-[1.01] cursor-pointer ${!reduceMotion ? 'animate-slide-in-right' : ''}`}
            style={!reduceMotion ? { animationDelay: `${index * 50}ms` } : {}}
            onClick={() => setExpandedId(expandedId === anomaly.id ? null : anomaly.id)}
          >
            <div className="flex items-start gap-4">
              {getSeverityIcon(anomaly.severity)}
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex-1">
                    <h3 className="text-white font-semibold text-lg mb-1">{anomaly.title}</h3>
                    <p className="text-sm text-[#a0aec0] font-mono">{anomaly.routerId}</p>
                  </div>
                  <Badge className={getSeverityColor(anomaly.severity)}>
                    {anomaly.severity.toUpperCase()}
                  </Badge>
                </div>

                <p className="text-sm text-[#a0aec0] mb-3">{anomaly.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-mono px-2 py-1 rounded ${anomaly.poiValidation.consensus ? 'bg-[#00d9ff]/20 text-[#00d9ff]' : 'bg-[#ff006e]/20 text-[#ff006e]'}`}>
                      PoI: {anomaly.poiValidation.consensus ? 'VERIFIED' : 'UNVERIFIED'}
                    </span>
                    <span className="text-xs text-[#a0aec0] font-mono">
                      {anomaly.detectedAt.toLocaleTimeString()}
                    </span>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-[#00d9ff] hover:bg-[#00d9ff]/10"
                  >
                    {expandedId === anomaly.id ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </Button>
                </div>

                {expandedId === anomaly.id && (
                  <div className="mt-4 pt-4 border-t border-[#2a2f3a]/50 space-y-3">
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-2">PoI Validation</h4>
                      <div className="space-y-1 text-xs font-mono">
                        <div className="flex justify-between text-[#a0aec0]">
                          <span>Provider 1:</span>
                          <span className="text-[#00d9ff]">{anomaly.poiValidation.provider1}</span>
                        </div>
                        <div className="flex justify-between text-[#a0aec0]">
                          <span>Provider 2:</span>
                          <span className="text-[#00d9ff]">{anomaly.poiValidation.provider2}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-white mb-2">Raw Data</h4>
                      <pre className="text-xs font-mono text-[#a0aec0] bg-[#0a0e1a]/50 p-3 rounded overflow-x-auto">
                        {JSON.stringify(anomaly.rawData, null, 2)}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
