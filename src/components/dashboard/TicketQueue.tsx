import { MockTicket } from '@/types/incident';
import { Ticket, CheckCircle, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

interface TicketQueueProps {
  tickets: MockTicket[];
  onAction: (ticketId: string, action: 'acknowledge' | 'resolve') => void;
  reduceMotion: boolean;
}

export function TicketQueue({ tickets, onAction, reduceMotion }: TicketQueueProps) {
  const getStatusColor = (status: MockTicket['status']) => {
    switch (status) {
      case 'open':
        return 'bg-[#ff006e]/20 text-[#ff006e] border-[#ff006e]/40';
      case 'investigating':
        return 'bg-[#ffbe0b]/20 text-[#ffbe0b] border-[#ffbe0b]/40';
      case 'resolved':
        return 'bg-[#00d9ff]/20 text-[#00d9ff] border-[#00d9ff]/40';
    }
  };

  const openTickets = tickets.filter(t => t.status !== 'resolved');

  return (
    <div className="glass-panel rounded-xl p-6 border border-[#2a2f3a]/50 glow-border-amber">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Ticket className="w-5 h-5 text-[#ffbe0b]" />
          Ticket Queue
        </h2>
        <Badge variant="outline" className="bg-[rgba(15,20,25,0.7)] border-[#ffbe0b]/40 text-[#ffbe0b]">
          {openTickets.length} Open
        </Badge>
      </div>

      {tickets.length === 0 ? (
        <div className="text-center py-12">
          <Ticket className="w-12 h-12 text-[#ffbe0b] mx-auto mb-4 opacity-50" />
          <p className="text-[#a0aec0]">No tickets in queue</p>
        </div>
      ) : (
        <ScrollArea className="h-[300px] pr-4">
          <div className="space-y-3">
            {tickets.map((ticket, index) => (
              <div
                key={ticket.id}
                className={`glass-panel rounded-lg p-4 border border-[#2a2f3a]/50 transition-all duration-200 ${!reduceMotion ? 'animate-fade-in-up' : ''}`}
                style={!reduceMotion ? { animationDelay: `${index * 30}ms` } : {}}
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="text-white font-semibold text-sm flex-1">{ticket.title}</h3>
                  <Badge className={getStatusColor(ticket.status)} style={{ fontSize: '10px', padding: '2px 6px' }}>
                    {ticket.status.toUpperCase()}
                  </Badge>
                </div>

                <div className="text-xs font-mono text-[#a0aec0] mb-3 space-y-1">
                  <div>ID: <span className="text-[#00d9ff]">{ticket.id.slice(0, 20)}...</span></div>
                  <div>Created: {ticket.createdAt.toLocaleString()}</div>
                </div>

                {ticket.status !== 'resolved' && (
                  <div className="flex gap-2">
                    {ticket.status === 'open' && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onAction(ticket.id, 'acknowledge')}
                        className="flex-1 bg-[rgba(255,190,11,0.1)] border-[#ffbe0b]/40 text-[#ffbe0b] hover:bg-[rgba(255,190,11,0.2)] text-xs h-8"
                      >
                        <AlertCircle className="w-3 h-3 mr-1" />
                        Acknowledge
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onAction(ticket.id, 'resolve')}
                      className="flex-1 bg-[rgba(0,217,255,0.1)] border-[#00d9ff]/40 text-[#00d9ff] hover:bg-[rgba(0,217,255,0.2)] text-xs h-8"
                    >
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Resolve
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      )}
    </div>
  );
}
