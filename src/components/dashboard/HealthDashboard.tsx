import { HealthMetric } from '@/types/incident';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts';

interface HealthDashboardProps {
  metrics: HealthMetric[];
  reduceMotion: boolean;
}

export function HealthDashboard({ metrics, reduceMotion }: HealthDashboardProps) {
  const getStatusColor = (status: HealthMetric['status']) => {
    switch (status) {
      case 'healthy':
        return 'text-[#00d9ff] glow-border-cyan';
      case 'warning':
        return 'text-[#ffbe0b] glow-border-amber';
      case 'critical':
        return 'text-[#ff006e] glow-border-magenta';
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-white flex items-center gap-2">
        <Activity className="w-6 h-6 text-[#00d9ff]" />
        Live Health Dashboard
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {metrics.map((metric, index) => {
          const trendData = metric.trend?.map((value, i) => ({ x: i, y: value })) || [];
          const isIncreasing = metric.trend && metric.trend[metric.trend.length - 1] > metric.trend[0];
          
          return (
            <div
              key={metric.id}
              className={`glass-panel rounded-xl p-6 border border-[#2a2f3a]/50 ${getStatusColor(metric.status)} transition-all duration-200 hover:scale-[1.02] hover:shadow-2xl ${!reduceMotion ? 'animate-fade-in-up' : ''}`}
              style={!reduceMotion ? { animationDelay: `${index * 100}ms` } : {}}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-[#a0aec0] text-sm font-medium mb-1">{metric.name}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold font-mono">
                      {metric.value.toFixed(1)}
                    </span>
                    {metric.unit && (
                      <span className="text-lg text-[#a0aec0] font-mono">{metric.unit}</span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-1 text-sm">
                  {isIncreasing ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                </div>
              </div>

              {metric.trend && metric.trend.length > 0 && (
                <div className="h-16 -mx-2 -mb-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trendData}>
                      <Line
                        type="monotone"
                        dataKey="y"
                        stroke="currentColor"
                        strokeWidth={2}
                        dot={false}
                        filter="drop-shadow(0 0 4px currentColor)"
                      />
                      <Tooltip
                        contentStyle={{
                          background: 'rgba(15, 20, 25, 0.9)',
                          border: '1px solid rgba(0, 217, 255, 0.3)',
                          borderRadius: '8px',
                          backdropFilter: 'blur(20px)',
                          color: '#fff'
                        }}
                        labelStyle={{ color: '#a0aec0' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}

              <div className="mt-4 pt-4 border-t border-[#2a2f3a]/50">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#a0aec0] font-mono">
                    Status: <span className="uppercase font-bold">{metric.status}</span>
                  </span>
                  <span className="text-[#a0aec0] font-mono">
                    {metric.timestamp.toLocaleTimeString()}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
