import { AgentState } from '@/types/incident';
import { Activity } from 'lucide-react';

interface AgentStatusOrbProps {
  state: AgentState;
  isActive: boolean;
  reduceMotion: boolean;
}

export function AgentStatusOrb({ state, isActive, reduceMotion }: AgentStatusOrbProps) {
  const getStateColor = () => {
    if (!isActive) return 'bg-[#6b7280]';
    
    switch (state) {
      case 'monitoring':
        return 'bg-[#00d9ff]';
      case 'delegating':
        return 'bg-[#ffbe0b]';
      case 'validating':
        return 'bg-[#ff006e]';
      case 'reporting':
        return 'bg-[#8b5cf6]';
    }
  };

  const getStateLabel = () => {
    if (!isActive) return 'PAUSED';
    return state.toUpperCase();
  };

  return (
    <div className="glass-panel rounded-xl p-6 border border-[#2a2f3a]/50 glow-border-cyan">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-[#00d9ff]" />
          Agent Status
        </h2>
      </div>

      <div className="flex flex-col items-center py-8">
        <div className="relative">
          {/* Outer glow ring */}
          <div 
            className={`absolute inset-0 rounded-full blur-2xl opacity-50 ${getStateColor()}`}
            style={{ animation: !reduceMotion && isActive ? 'pulse 2s ease-in-out infinite' : 'none' }}
          />
          
          {/* Main orb */}
          <div 
            className={`relative w-32 h-32 rounded-full ${getStateColor()} flex items-center justify-center shadow-2xl`}
            style={{ 
              animation: !reduceMotion && isActive ? 'rotate-slow 6s linear infinite' : 'none',
              boxShadow: `0 0 40px ${isActive ? 'currentColor' : 'transparent'}`
            }}
          >
            <Activity 
              className="w-16 h-16 text-white" 
              style={{ 
                opacity: isActive ? 1 : 0.3,
                animation: !reduceMotion && isActive ? 'pulse 2s ease-in-out infinite' : 'none'
              }}
            />
          </div>

          {/* Inner pulse rings */}
          {isActive && !reduceMotion && (
            <>
              <div 
                className={`absolute inset-0 rounded-full border-2 ${getStateColor()} opacity-20`}
                style={{ animation: 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite' }}
              />
              <div 
                className={`absolute inset-0 rounded-full border-2 ${getStateColor()} opacity-20`}
                style={{ animation: 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite 1s' }}
              />
            </>
          )}
        </div>

        <div className="mt-6 text-center">
          <p className="text-2xl font-bold text-white font-mono tracking-wider mb-1">
            {getStateLabel()}
          </p>
          <p className="text-sm text-[#a0aec0]">
            {isActive ? 'Autonomous monitoring active' : 'Agent temporarily paused'}
          </p>
        </div>

        {/* State indicators */}
        <div className="mt-6 w-full space-y-2">
          {(['monitoring', 'delegating', 'validating', 'reporting'] as AgentState[]).map((s) => (
            <div 
              key={s}
              className={`flex items-center gap-3 p-2 rounded transition-all ${
                state === s && isActive 
                  ? 'bg-[#00d9ff]/10 border border-[#00d9ff]/40' 
                  : 'opacity-40'
              }`}
            >
              <div className={`w-2 h-2 rounded-full ${
                state === s && isActive ? 'bg-[#00d9ff]' : 'bg-[#6b7280]'
              }`} style={{
                animation: state === s && isActive && !reduceMotion ? 'pulse 1s ease-in-out infinite' : 'none'
              }} />
              <span className="text-xs font-mono text-white uppercase">{s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
